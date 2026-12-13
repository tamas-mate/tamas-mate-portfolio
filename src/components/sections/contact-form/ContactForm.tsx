import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import FieldErrorMessage from "./FieldErrorMessage";

import type { ContactFormValues } from "@/types";
import { cl, collapseTrim, getFormattedDate, INPUTLIMITS, trimEnds } from "@/utils/utils";

// reCAPTCHA v2 has no "challenge closed" callback: if the visitor closes the image challenge,
// executeAsync() never settles. Racing it against a timer guarantees the submission always ends.
const RECAPTCHA_TIMEOUT_MS = 60_000;

const getRecaptchaToken = async (recaptcha: ReCAPTCHA) => {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<null>((resolve) => {
		timer = setTimeout(() => resolve(null), RECAPTCHA_TIMEOUT_MS);
	});

	return Promise.race([recaptcha.executeAsync(), timeout]).finally(() => clearTimeout(timer));
};

const ContactForm = () => {
	const recaptcha = useRef<ReCAPTCHA | null>(null);
	const panelRef = useRef<HTMLDivElement | null>(null);
	const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
	const { t } = useTranslation();
	const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
	const {
		register,
		handleSubmit,
		reset,
		formState: { isSubmitting, errors },
	} = useForm<ContactFormValues>({
		defaultValues: {
			name: "",
			email: "",
			subject: "",
			message: "",
		},
	});

	useEffect(() => {
		const panelRefCurrent = panelRef.current;

		const createObserver = () => {
			const handleIntersect = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
				if (entries[0].isIntersecting) {
					setHasEnteredViewport(true);
					observer.unobserve(entries[0].target);
				}
			};

			const options = {
				root: null,
				rootMargin: "0px",
				threshold: 0.25,
			};

			const observer = new IntersectionObserver(handleIntersect, options);

			if (panelRefCurrent) {
				observer.observe(panelRefCurrent);
			}

			return observer;
		};

		const observer = createObserver();

		return () => {
			if (panelRefCurrent) {
				observer.unobserve(panelRefCurrent);
			}
		};
	}, []);

	// React Hook Form keeps isSubmitting true until this promise settles, so it is the single "pending" owner.
	const onSubmit = async (data: ContactFormValues) => {
		try {
			const token = recaptcha.current ? await getRecaptchaToken(recaptcha.current) : null;

			if (!token) {
				toast.error(t("contact_modal.validation.recaptcha_failed"));
				return;
			}

			// Loaded on send, not at startup: emailjs reads localStorage when it loads, which throws when site data is blocked.
			const { default: emailjs } = await import("@emailjs/browser");
			const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
			const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
			const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

			if (!serviceId || !templateId || !publicKey) {
				toast.error(t("contact_modal.validation.send_failed"));
				console.error("Missing EmailJS configuration in environment variables.");
				return;
			}

			// EmailJS 5 resolves only for 2xx responses and rejects otherwise, so reaching the next line means "sent".
			await emailjs.send(
				serviceId,
				templateId,
				{
					name: data.name,
					email: data.email,
					title: data.subject,
					message: data.message,
					time: getFormattedDate(),
					"g-recaptcha-response": token,
				},
				{
					publicKey: publicKey,
				},
			);

			toast.success(t("contact_modal.validation.success"));
			reset();
		} catch (error) {
			toast.error(t("contact_modal.validation.send_failed"));
			console.error("Failed to send the message! Error:", error);
		} finally {
			// Runs after success, failure, AND the early return above: a token is single-use either way.
			recaptcha.current?.reset();
		}
	};

	return (
		<PortfolioSection id="contact" title={t("main.sections.contact")} iconName="contact">
			<Panel
				ref={panelRef}
				className={cl(
					"flex justify-center duration-1000 motion-safe:transition-opacity motion-reduce:opacity-100 motion-reduce:transition-none",
					hasEnteredViewport ? "opacity-100" : "opacity-0",
				)}
				onFocusCapture={() => setHasEnteredViewport(true)}
			>
				<div className="w-full sm:w-9/12">
					{/* HOF that returns an event handler which gets immediately called with the form event */}
					{/* onSubmit never rejects (it catches everything), so the returned promise can be ignored on purpose. */}
					<form className="relative flex flex-col gap-y-4" onSubmit={(event) => void handleSubmit(onSubmit)(event)}>
						<div className="flex flex-col gap-y-2">
							<label htmlFor="name" className="text-xl font-bold text-accent">
								{t("contact_modal.form.name")}
							</label>
							<input
								{...register("name", {
									setValueAs: collapseTrim,
									required: { value: true, message: "contact_modal.validation.name_required" },
									maxLength: { value: INPUTLIMITS.name.max, message: "contact_modal.validation.name_max" },
								})}
								id="name"
								className="input"
								type="text"
								autoComplete="name"
								placeholder={t("contact_modal.form.name_placeholder")}
								aria-invalid={!!errors.name}
								aria-describedby={errors.name ? "name-error" : undefined}
							/>
							<FieldErrorMessage id="name-error" field="name" error={errors.name} t={t} />
						</div>
						<div className="flex flex-col gap-y-2">
							<label htmlFor="email" className="text-xl font-bold text-accent">
								{t("contact_modal.form.e_mail")}
							</label>
							<input
								{...register("email", {
									setValueAs: collapseTrim,
									required: { value: true, message: "contact_modal.validation.e_mail_required" },
									pattern: {
										value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
										message: "contact_modal.validation.e_mail_invalid",
									},
									minLength: { value: INPUTLIMITS.email.min, message: "contact_modal.validation.e_mail_min" },
									maxLength: { value: INPUTLIMITS.email.max, message: "contact_modal.validation.e_mail_max" },
								})}
								id="email"
								className="input"
								type="email"
								autoComplete="email"
								placeholder={t("contact_modal.form.e_mail_placeholder")}
								aria-invalid={!!errors.email}
								aria-describedby={errors.email ? "email-error" : undefined}
							/>
							<FieldErrorMessage id="email-error" field="email" error={errors.email} t={t} />
						</div>
						<div className="flex flex-col gap-y-2">
							<label htmlFor="subject" className="text-xl font-bold text-accent">
								{t("contact_modal.form.subject")}
							</label>
							<input
								{...register("subject", {
									setValueAs: collapseTrim,
									required: "contact_modal.validation.subject_required",
									maxLength: { value: INPUTLIMITS.subject.max, message: "contact_modal.validation.subject_max" },
								})}
								id="subject"
								className="input"
								type="text"
								autoComplete="off"
								placeholder={t("contact_modal.form.subject")}
								aria-invalid={!!errors.subject}
								aria-describedby={errors.subject ? "subject-error" : undefined}
							/>
							<FieldErrorMessage id="subject-error" field="subject" error={errors.subject} t={t} />
						</div>
						<div className="flex flex-col gap-y-2">
							<label htmlFor="message" className="text-xl font-bold text-accent">
								{t("contact_modal.form.message")}
							</label>
							<textarea
								{...register("message", {
									required: "contact_modal.validation.message_required",
									setValueAs: trimEnds,
									maxLength: { value: INPUTLIMITS.message.max, message: "contact_modal.validation.message_max" },
									validate: {
										minLength: (value) =>
											String(collapseTrim(value)).length >= INPUTLIMITS.message.min ||
											"contact_modal.validation.message_min",
									},
								})}
								id="message"
								className="resize-y input"
								autoComplete="off"
								placeholder={t("contact_modal.form.message_placeholder")}
								rows={4}
								aria-invalid={!!errors.message}
								aria-describedby={errors.message ? "message-error" : undefined}
							/>
							<FieldErrorMessage id="message-error" field="message" error={errors.message} t={t} />
						</div>
						<span id="form-status" aria-live="polite" className="sr-only">
							{isSubmitting ? t("contact_modal.button.sending") : ""}
						</span>
						<div className="flex flex-col gap-y-4">
							<div id="captcha-help" className="sr-only">
								{t("contact_modal.form.recaptcha")}
							</div>
							{siteKey && (
								<ReCAPTCHA
									ref={recaptcha}
									sitekey={siteKey}
									size="invisible"
									badge="inline"
									aria-describedby="captcha-help"
								/>
							)}
							<button
								type="submit"
								disabled={isSubmitting}
								className="group flex-center w-full rounded-full bg-accent-strong px-4 py-2 hover:cursor-pointer hover:bg-accent-strong-hover disabled:cursor-not-allowed md:w-1/3"
							>
								<span className="text-lg leading-10 font-bold text-on-accent">
									{isSubmitting ? t("contact_modal.button.sending") : t("contact_modal.button.send")}
								</span>
							</button>
						</div>
					</form>
				</div>
			</Panel>
		</PortfolioSection>
	);
};

export default ContactForm;

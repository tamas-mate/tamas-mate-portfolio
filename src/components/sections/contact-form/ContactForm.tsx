import { useEffect, useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import FormField from "./FormField";

import { collapseTrim, type ContactFormValues, INPUTLIMITS, trimEnds } from "./contactFormHelpers";
import { useContactSubmission } from "./useContactSubmission";

import { cl } from "@/utils/utils";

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

	const submitMessage = useContactSubmission(recaptcha);

	// React Hook Form keeps isSubmitting true until this promise settles, so it is the single "pending" owner.
	const onSubmit = async (values: ContactFormValues) => {
		if (await submitMessage(values)) reset();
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
						<FormField name="name" label={t("contact_modal.form.name")} error={errors.name} t={t}>
							{(controlProps) => (
								<input
									{...register("name", {
										setValueAs: collapseTrim,
										required: { value: true, message: "contact_modal.validation.name_required" },
										maxLength: { value: INPUTLIMITS.name.max, message: "contact_modal.validation.name_max" },
									})}
									{...controlProps}
									className="input"
									type="text"
									autoComplete="name"
									placeholder={t("contact_modal.form.name_placeholder")}
								/>
							)}
						</FormField>
						<FormField name="email" label={t("contact_modal.form.e_mail")} error={errors.email} t={t}>
							{(controlProps) => (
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
									{...controlProps}
									className="input"
									type="email"
									autoComplete="email"
									placeholder={t("contact_modal.form.e_mail_placeholder")}
								/>
							)}
						</FormField>
						<FormField name="subject" label={t("contact_modal.form.subject")} error={errors.subject} t={t}>
							{(controlProps) => (
								<input
									{...register("subject", {
										setValueAs: collapseTrim,
										required: { value: true, message: "contact_modal.validation.subject_required" },
										maxLength: { value: INPUTLIMITS.subject.max, message: "contact_modal.validation.subject_max" },
									})}
									{...controlProps}
									className="input"
									type="text"
									autoComplete="off"
									placeholder={t("contact_modal.form.subject")}
								/>
							)}
						</FormField>
						<FormField name="message" label={t("contact_modal.form.message")} error={errors.message} t={t}>
							{(controlProps) => (
								<textarea
									{...register("message", {
										required: { value: true, message: "contact_modal.validation.message_required" },
										setValueAs: trimEnds,
										maxLength: { value: INPUTLIMITS.message.max, message: "contact_modal.validation.message_max" },
										validate: {
											minLength: (value) =>
												String(collapseTrim(value)).length >= INPUTLIMITS.message.min ||
												"contact_modal.validation.message_min",
										},
									})}
									{...controlProps}
									className="resize-y input"
									autoComplete="off"
									placeholder={t("contact_modal.form.message_placeholder")}
									rows={4}
								/>
							)}
						</FormField>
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

import type { RefObject } from "react";
import type ReCAPTCHA from "react-google-recaptcha";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import type { ContactFormValues } from "@/types";
import { getFormattedDate } from "@/utils/utils";

/* reCAPTCHA v2 has no "challenge closed" callback:
 if the visitor closes the image challenge, executeAsync() never settles.
 Racing it against a timer guarantees the submission always ends. */
const RECAPTCHA_TIMEOUT_MS = 60_000;

const getRecaptchaToken = async (recaptcha: ReCAPTCHA) => {
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeout = new Promise<null>((resolve) => {
		timer = setTimeout(() => resolve(null), RECAPTCHA_TIMEOUT_MS);
	});

	return Promise.race([recaptcha.executeAsync(), timeout]).finally(() => clearTimeout(timer));
};

/** Verifies with reCAPTCHA, sends with EmailJS and reports the outcome.
 * Resolves to true when the message was sent. */
export const useContactSubmission = (recaptchaRef: RefObject<ReCAPTCHA | null>) => {
	const { t } = useTranslation();

	return async (values: ContactFormValues): Promise<boolean> => {
		try {
			const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
			const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
			const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

			if (!serviceId || !templateId || !publicKey) {
				toast.error(t("contact_modal.validation.send_failed"));
				console.error("Missing EmailJS configuration in environment variables.");
				return false;
			}

			const token = recaptchaRef.current ? await getRecaptchaToken(recaptchaRef.current) : null;

			if (!token) {
				toast.error(t("contact_modal.validation.recaptcha_failed"));
				return false;
			}

			// Loaded on send, not at startup:
			// emailjs reads localStorage when it loads, which throws when site data is blocked.
			const { default: emailjs } = await import("@emailjs/browser");

			// EmailJS 5 resolves only for 2xx responses and rejects otherwise, so reaching the next line means "sent".
			await emailjs.send(
				serviceId,
				templateId,
				{
					name: values.name,
					email: values.email,
					title: values.subject,
					message: values.message,
					time: getFormattedDate(),
					"g-recaptcha-response": token,
				},
				{
					publicKey,
				},
			);

			toast.success(t("contact_modal.validation.success"));
			return true;
		} catch (error) {
			toast.error(t("contact_modal.validation.send_failed"));
			console.error("Failed to send the message! Error:", error);
			return false;
		} finally {
			// Runs after success, failure, AND the early returns above: a token is single-use either way.
			recaptchaRef.current?.reset();
		}
	};
};

/** What the visitor types. Template-only values (time, CAPTCHA token) are added when sending. */
export type ContactFormValues = {
	name: string;
	email: string;
	subject: string;
	message: string;
};

export const getFormattedDate = () => {
	const now = new Date();
	return now
		.toLocaleString("en-GB", {
			day: "2-digit",
			month: "short",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		})
		.replace(",", "");
};

export const INPUTLIMITS = {
	name: { max: 50 },
	email: { min: 3, max: 100 },
	subject: { max: 100 },
	message: { min: 10, max: 1000 },
};

export const collapseTrim = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : value);

/** For the message: trims the ends only, so line breaks and paragraphs survive. */
export const trimEnds = (value: unknown) => (typeof value === "string" ? value.trim() : value);

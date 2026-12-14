import type { FieldError } from "react-hook-form";

import { INPUTLIMITS } from "./contactFormHelpers";

export type FieldErrorMessageProps = {
	id: string;
	field: keyof typeof INPUTLIMITS;
	error?: FieldError;
	t: (key: string, option?: { value: number }) => string;
};

const FieldErrorMessage = ({ id, field, error, t }: FieldErrorMessageProps) => {
	if (!error?.message) return null;

	const num =
		error.type === "maxLength"
			? INPUTLIMITS[field].max
			: error.type === "minLength"
				? (INPUTLIMITS[field] as { min: number }).min
				: undefined;

	return (
		<span id={id} role="alert" className="text-xs text-red-600 dark:text-red-400">
			{t(error.message as string, num ? { value: num } : undefined)}
		</span>
	);
};

export default FieldErrorMessage;

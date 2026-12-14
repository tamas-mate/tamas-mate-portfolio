import type { ReactNode } from "react";
import type { FieldError } from "react-hook-form";

import FieldErrorMessage from "./FieldErrorMessage";

import type { FieldErrorMessageProps } from "@/types";

/** The props every field control needs so its label, error and invalid state stay connected. */
type FieldControlProps = {
	id: string;
	"aria-invalid": boolean;
	"aria-describedby": string | undefined;
};

type FormFieldProps = {
	name: FieldErrorMessageProps["field"];
	label: string;
	error?: FieldError;
	t: FieldErrorMessageProps["t"];
	/** Render the control yourself (so React Hook Form's register stays visible) and spread these props on it. */
	children: (controlProps: FieldControlProps) => ReactNode;
};

const FormField = ({ name, label, error, t, children }: FormFieldProps) => {
	const errorId = `${name}-error`;

	return (
		<div className="flex flex-col gap-y-2">
			<label htmlFor={name} className="text-xl font-bold text-accent">
				{label}
			</label>
			{children({ id: name, "aria-invalid": !!error, "aria-describedby": error ? errorId : undefined })}
			<FieldErrorMessage id={errorId} field={name} error={error} t={t} />
		</div>
	);
};

export default FormField;

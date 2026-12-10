import type { ComponentProps } from "react";

import { cl } from "@/utils/utils";

/** The bordered surface used by most sections. Layout inside stays at the call site. */
const Panel = ({ className, ...props }: ComponentProps<"div">) => {
	return (
		<div
			className={cl("bg-secondary border-border-gray rounded-sm border border-solid px-6 py-7.5 sm:px-12", className)}
			{...props}
		/>
	);
};

export default Panel;

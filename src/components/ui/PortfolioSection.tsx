import type { ReactNode } from "react";

import SectionTitle from "./SectionTitle";

import type { IconName } from "@/types/content";

type PortfolioSectionProps = {
	id: string;
	title: string;
	iconName: IconName;
	stroke?: boolean;
	children: ReactNode;
};

/** Owns what every section repeats: the id, the heading, the heading association, and the spacing. */
const PortfolioSection = ({ id, title, iconName, stroke, children }: PortfolioSectionProps) => {
	const titleId = `${id}-title`;

	return (
		<section id={id} aria-labelledby={titleId} className="flex flex-col gap-y-7.5">
			<SectionTitle id={titleId} title={title} iconName={iconName} stroke={stroke} />
			{children}
		</section>
	);
};

export default PortfolioSection;

import { useTranslation } from "react-i18next";

import OverviewContent from "./OverviewContent";

import PortfolioSection from "@/components/ui/PortfolioSection";
import type { OverviewEntry } from "@/types/content";

type OverviewProps = {
	overview: OverviewEntry[];
};

const Overview = ({ overview }: OverviewProps) => {
	const { t } = useTranslation();

	return (
		<PortfolioSection id="overview" title={t("main.sections.overview")} iconName="overview">
			<div className="flex flex-col gap-y-7.5">
				{overview.map((item) => {
					return <OverviewContent key={item.description} {...item} />;
				})}
			</div>
		</PortfolioSection>
	);
};
export default Overview;

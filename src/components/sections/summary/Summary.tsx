import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";

import type { SummaryProps } from "@/types";

const Summary = ({ summary }: SummaryProps) => {
	const { t } = useTranslation();

	return (
		<PortfolioSection id="summary" title={t("main.sections.summary")} iconName="summary">
			<Panel>
				<p className="leading-relaxed text-pretty">{t(summary)}</p>
			</Panel>
		</PortfolioSection>
	);
};

export default Summary;

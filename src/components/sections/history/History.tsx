import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import HistoryRow from "./HistoryRow";

import { toHistoryItems } from "./historyItems";

import type { Content } from "@/types/content";

type HistoryProps = {
	timeline: Content["main"]["timeline"];
};

const History = ({ timeline }: HistoryProps) => {
	const { t } = useTranslation();
	const items = toHistoryItems(timeline);

	return (
		<PortfolioSection id="timeline" title={t("main.sections.timeline")} iconName="timeline" stroke>
			<Panel>
				<ol className="history-wrapper">
					{items.map((item, index) => (
						<HistoryRow key={item.id} index={index} item={item} />
					))}
				</ol>
			</Panel>
		</PortfolioSection>
	);
};

export default History;

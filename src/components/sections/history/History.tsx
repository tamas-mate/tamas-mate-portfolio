import { useTranslation } from "react-i18next";

import SectionTitle from "../../ui/SectionTitle";
import { toHistoryItems } from "./historyItems";
import HistoryRow from "./HistoryRow";

import type { HistoryProps } from "@/types";

const History = ({ timeline }: HistoryProps) => {
	const { t } = useTranslation();
	const items = toHistoryItems(timeline);

	return (
		<section id="timeline" aria-labelledby="timeline-title" className="flex flex-col gap-y-7.5">
			<SectionTitle id="timeline-title" title={t("main.sections.timeline")} iconName={"timeline"} stroke />
			<ol className="history-wrapper">
				{items.map((item, index) => (
					<HistoryRow key={item.id} index={index} item={item} />
				))}
			</ol>
		</section>
	);
};

export default History;

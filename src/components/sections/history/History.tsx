import { useTranslation } from "react-i18next";

import SectionTitle from "../../ui/SectionTitle";
import HistoryRow from "./HistoryRow";

import type { HistoryProps } from "@/types";
import { toHistoryItems } from "./historyItems";

const History = ({ timeline, onClick }: HistoryProps) => {
	const { t } = useTranslation();
	const timelineItems = toHistoryItems(timeline);

	return (
		<section id="timeline" className="flex flex-col gap-y-7.5">
			<SectionTitle title={t("main.sections.timeline")} iconName={"timeline"} stroke />
			<div className="history-wrapper">
				{timelineItems.map((item, index) => (
					<HistoryRow key={item.id} index={index} item={item} onClick={onClick} />
				))}
			</div>
		</section>
	);
};

export default History;

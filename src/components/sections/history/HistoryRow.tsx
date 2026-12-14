import { useTranslation } from "react-i18next";

import SVGComponent from "../../ui/SVGComponent";

import type { HistoryItem } from "./historyItems";

import { cl } from "@/utils/utils";
import icons from "../../../assets/icons/data.json";

type HistoryRowProps = {
	index: number;
	item: HistoryItem;
};

const HistoryRow = ({ index, item }: HistoryRowProps) => {
	const { t } = useTranslation();

	return (
		<li className="history-row-wrapper">
			<div
				className={cl(
					"group relative flex w-full justify-center lg:w-1/2",
					index % 2 === 0 ? "lg:justify-end lg:pr-10" : "lg:justify-start lg:pl-10",
				)}
			>
				{/* A real link: reachable with Tab, announced as a link, works with middle-click and the URL. */}
				<a href={`#${item.sectionId}`} className="history-row-item">
					<div className="mt-1.5 rounded-sm bg-light-blue p-3 group-hover:bg-primary dark:bg-primary/50 dark:group-hover:bg-surface-muted">
						<SVGComponent className={"size-6 fill-accent"} {...icons[item.icon]} />
					</div>
					<div className="flex flex-col gap-y-2">
						<p className="text-base font-bold">{t(item.shortTitle ?? item.title)}</p>
						<span>{t(item.shortSubTitle ?? item.subTitle)}</span>
						<span>{t(item.location)}</span>
						<span className="text-muted">{item.date}</span>
					</div>
				</a>
				<div
					aria-hidden="true"
					className={cl(
						"absolute top-[calc(50%-0.5rem)] hidden size-4 rounded-full bg-border-gray duration-300 group-hover:bg-accent lg:block dark:bg-gray",
						index % 2 === 0 ? "-right-2.5" : "-left-1.5",
					)}
				></div>
			</div>
		</li>
	);
};

export default HistoryRow;

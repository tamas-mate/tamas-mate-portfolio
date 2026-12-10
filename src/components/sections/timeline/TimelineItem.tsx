import { useTranslation } from "react-i18next";

import Panel from "@/components/ui/Panel";
import SVGComponent from "../../ui/SVGComponent";
import TimelineItemDetails from "./TimelineItemDetails";

import icons from "@/assets/icons/data.json";
import type { TimelineEntry } from "@/types";
import { cl } from "@/utils/utils";

const TimelineItem = ({ id, icon, title, subTitle, location, date, extra_content: extraContentKey }: TimelineEntry) => {
	const { t } = useTranslation();

	return (
		<li>
			<Panel
				className={cl(
					"grid grid-cols-[auto_1fr] items-start gap-x-10",
					extraContentKey && "lg:grid-cols-[auto_12.5rem_1fr]",
				)}
			>
				<div className="bg-light-blue dark:bg-lighter-dark3 mt-1.5 rounded-sm p-3">
					<SVGComponent className="fill-accent size-6" {...icons[icon]} />
				</div>
				<div className="flex flex-col gap-y-2">
					<h3 className="text-base font-bold">{t(title)}</h3>
					<span>{t(subTitle)}</span>
					<span>{t(location)}</span>
					<span className="text-muted">{date}</span>
				</div>
				{/* One disclosure, placed by the grid: below the text on small screens, its own column from lg. */}
				{extraContentKey && (
					<div className="col-start-2 lg:col-start-3 lg:row-start-1">
						<TimelineItemDetails id={`${id}-details`} extraContentKey={extraContentKey} />
					</div>
				)}
			</Panel>
		</li>
	);
};

export default TimelineItem;

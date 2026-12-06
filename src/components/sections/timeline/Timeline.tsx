import SectionTitle from "../../ui/SectionTitle";
import TimelineItem from "./TimelineItem";

import type { TimeLineProps } from "@/types";

const Timeline = ({ sectionId, title, iconName, timelineContent }: TimeLineProps) => {
	return (
		<section id={sectionId} className="flex flex-col gap-y-7.5">
			<SectionTitle title={title} iconName={iconName} />
			<ol className="flex flex-col gap-y-7.5">
				{timelineContent.map((entry) => {
					return <TimelineItem key={entry.id} {...entry} />;
				})}
			</ol>
		</section>
	);
};
export default Timeline;

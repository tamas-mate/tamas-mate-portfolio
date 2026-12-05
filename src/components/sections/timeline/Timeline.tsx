import SectionTitle from "../../ui/SectionTitle";
import TimelineItem from "./TimelineItem";

import type { TimeLineProps } from "@/types";

const Timeline = ({ ref, sectionId, title, iconName, timelineContent }: TimeLineProps) => {
	return (
		<section ref={ref} id={sectionId} className="flex flex-col gap-y-7.5">
			<SectionTitle title={title} iconName={iconName} />
			{timelineContent.map((entry) => {
				return <TimelineItem key={entry.id} {...entry} />;
			})}
		</section>
	);
};
export default Timeline;

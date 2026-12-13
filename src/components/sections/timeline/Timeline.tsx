import PortfolioSection from "@/components/ui/PortfolioSection";
import TimelineItem from "./TimelineItem";

import type { TimeLineProps } from "@/types";

const Timeline = ({ sectionId, title, iconName, timelineContent }: TimeLineProps) => {
	return (
		<PortfolioSection id={sectionId} title={title} iconName={iconName}>
			<ol className="flex flex-col gap-y-7.5">
				{timelineContent.map((entry) => {
					return <TimelineItem key={entry.id} {...entry} />;
				})}
			</ol>
		</PortfolioSection>
	);
};
export default Timeline;

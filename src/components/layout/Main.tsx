import { useTranslation } from "react-i18next";

import ContactForm from "@/components/sections/contact-form/ContactForm";
import History from "@/components/sections/history/History";
import Languages from "@/components/sections/languages/Languages";
import Overview from "@/components/sections/overview/Overview";
import Projects from "@/components/sections/projects/Projects";
import Quote from "@/components/sections/quote/Quote";
import Skills from "@/components/sections/skills/Skills";
import Summary from "@/components/sections/summary/Summary";
import Timeline from "@/components/sections/timeline/Timeline";
import MobileMenu from "@/components/layout/sidenav/MobileMenu";
import SideNav from "@/components/layout/sidenav/SideNav";

import type { Content } from "@/types/content";

type MainProps = Content["main"];

const Main = ({ navItems, summary, projects, overview, timeline, skills, languages, quote }: MainProps) => {
	const { t } = useTranslation();

	return (
		<main id="main-content" tabIndex={-1} className="flex w-full max-w-260 flex-col gap-y-15 sm:px-7.5 xl:px-0">
			<SideNav navItems={navItems} />
			<MobileMenu navItems={navItems} />
			<Summary summary={summary} />
			<Projects projects={projects} />
			<Overview overview={overview} />
			<Timeline
				sectionId="work_history"
				title={t("main.sections.work_history")}
				iconName="work"
				timelineContent={timeline.work}
			/>
			<Timeline
				sectionId="education"
				title={t("main.sections.education")}
				iconName="education"
				timelineContent={timeline.education}
			/>
			<Skills skills={skills} />
			<Languages languages={languages} />
			<Quote {...quote} />
			<History timeline={timeline} />
			<ContactForm />
		</main>
	);
};

export default Main;

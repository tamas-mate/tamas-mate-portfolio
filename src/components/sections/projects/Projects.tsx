import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import ProjectItem from "./ProjectItem";

import type { Project } from "@/types/content";

type ProjectsProps = {
	projects: Project[];
};

/** Moves focus to the chosen project after a bullet press. Dragging, swiping and gallery arrows never click a bullet. */
const focusProjectOnBulletPress = ({ target, currentTarget }: MouseEvent<HTMLElement>) => {
	if (!(target instanceof Element) || !target.closest(".swiper-pagination-bullet")) return;

	// Next frame: Swiper has changed the slide and React has removed `inert` from the new one.
	requestAnimationFrame(() => {
		const slider = currentTarget.querySelector(".project-slider");
		const project = slider?.querySelector<HTMLElement>(":scope > .swiper-wrapper > :not([inert])");
		if (!slider || !project) return;

		project.focus({ preventScroll: true });
		// The bullets sit below a tall project, so bring its start into view.
		if (slider.getBoundingClientRect().top < 0) slider.scrollIntoView();
	});
};

/** Swiper's arrows and bullets are not real <button>s, so without this Space would also scroll the page. */
const preventSpaceScroll = (event: KeyboardEvent<HTMLElement>) => {
	if (event.key === " " && event.target instanceof Element && event.target.matches('[role="button"]')) {
		event.preventDefault();
	}
};

const Projects = ({ projects }: ProjectsProps) => {
	const { t, i18n } = useTranslation();
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<PortfolioSection id="projects" title={t("main.sections.projects")} iconName="projects">
			<Panel onClick={focusProjectOnBulletPress} onKeyDown={preventSpaceScroll}>
				{projects.length === 1 ? (
					<ProjectItem {...projects[0]} />
				) : (
					<Swiper
						// Swiper writes its a11y labels only when it starts, so a new language restarts it, on the same project.
						key={i18n.language}
						initialSlide={activeIndex}
						modules={[A11y, Pagination]}
						pagination={{ clickable: true }}
						a11y={{
							containerRoleDescriptionMessage: t("a11y.carousel"),
							itemRoleDescriptionMessage: t("a11y.slide"),
							paginationBulletMessage: t("a11y.projects.go_to"),
							slideLabelMessage: t("a11y.projects.slide_label"),
							// A bullet press moves focus to the project, so a live region would announce it a second time.
							wrapperLiveRegion: false,
						}}
						noSwipingSelector=".project-carousel"
						grabCursor
						spaceBetween={25}
						autoHeight
						className="project-slider"
						onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
					>
						{projects.map((project, index) => (
							<SwiperSlide key={project.title} inert={index !== activeIndex} tabIndex={-1} className="w-full p-1">
								<ProjectItem {...project} />
							</SwiperSlide>
						))}
					</Swiper>
				)}
			</Panel>
		</PortfolioSection>
	);
};

export default Projects;

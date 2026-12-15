import { useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import "swiper/css";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import Panel from "@/components/ui/Panel";
import PortfolioSection from "@/components/ui/PortfolioSection";
import ProjectItem from "./ProjectItem";

import type { Project } from "@/types/content";
import type { Swiper as SwiperInstance } from "swiper";

type ProjectsProps = {
	projects: Project[];
};

/** The gallery's Swiper arrows are not real <button>s, so without this Space would also scroll the page. */
const preventSpaceScroll = (event: KeyboardEvent<HTMLElement>) => {
	if (event.key === " " && event.target instanceof Element && event.target.matches('[role="button"]')) {
		event.preventDefault();
	}
};

const Projects = ({ projects }: ProjectsProps) => {
	const { t, i18n } = useTranslation();
	const [activeIndex, setActiveIndex] = useState(0);
	const swiperRef = useRef<SwiperInstance>(null);

	const goToProject = (index: number) => {
		const swiper = swiperRef.current;
		if (!swiper) return;

		swiper.slideTo(index);

		// Next frame: React has removed `inert` from the new project, so it can take focus.
		requestAnimationFrame(() => {
			swiper.slides[index]?.focus({ preventScroll: true });
			// The buttons sit below a tall project, so bring its start into view.
			if (swiper.el.getBoundingClientRect().top < 0) swiper.el.scrollIntoView();
		});
	};

	return (
		<PortfolioSection id="projects" title={t("main.sections.projects")} iconName="projects">
			<Panel onKeyDown={preventSpaceScroll}>
				{projects.length === 1 ? (
					<ProjectItem {...projects[0]} />
				) : (
					<>
						<Swiper
							// Swiper writes its a11y labels only when it starts, so a new language restarts it, on the same project.
							key={i18n.language}
							initialSlide={activeIndex}
							modules={[A11y]}
							a11y={{
								containerRoleDescriptionMessage: t("a11y.carousel"),
								itemRoleDescriptionMessage: t("a11y.slide"),
								slideLabelMessage: t("a11y.projects.slide_label"),
								// A button press moves focus to the project, so a live region would announce it a second time.
								wrapperLiveRegion: false,
							}}
							noSwipingSelector=".project-carousel"
							grabCursor
							spaceBetween={25}
							autoHeight
							className="project-slider"
							onSwiper={(swiper) => {
								swiperRef.current = swiper;
							}}
							onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
						>
							{projects.map((project, index) => (
								<SwiperSlide key={project.title} inert={index !== activeIndex} tabIndex={-1} className="w-full p-1">
									<ProjectItem {...project} />
								</SwiperSlide>
							))}
						</Swiper>
						<div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-accent-strong">
							{activeIndex > 0 && (
								<button
									type="button"
									className="cursor-pointer hover:underline"
									onClick={() => goToProject(activeIndex - 1)}
								>
									<span aria-hidden="true">← </span>
									{t("a11y.projects.previous")}
								</button>
							)}
							{activeIndex < projects.length - 1 && (
								<button
									type="button"
									className="cursor-pointer hover:underline"
									onClick={() => goToProject(activeIndex + 1)}
								>
									{t("a11y.projects.next")}
									<span aria-hidden="true"> →</span>
								</button>
							)}
						</div>
					</>
				)}
			</Panel>
		</PortfolioSection>
	);
};

export default Projects;

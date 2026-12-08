import { useState } from "react";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import SectionTitle from "../../ui/SectionTitle";
import SectionWrapper from "../../ui/SectionWrapper";
import ProjectItem from "./ProjectItem";

import type { ProjectsProps } from "@/types";

const Projects = ({ projects }: ProjectsProps) => {
	const { t } = useTranslation();
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<section id="projects" aria-labelledby="projects-title" className="flex flex-col gap-y-7.5">
			<SectionTitle id="projects-title" title={t("main.sections.projects")} iconName="projects" />
			<SectionWrapper>
				{projects.length === 1 ? (
					<ProjectItem {...projects[0]} />
				) : (
					<Swiper
						modules={[A11y, Pagination]}
						pagination={{ clickable: true }}
						a11y={{
							containerRoleDescriptionMessage: t("a11y.carousel"),
							itemRoleDescriptionMessage: t("a11y.slide"),
							paginationBulletMessage: t("a11y.projects.go_to"),
							slideLabelMessage: t("a11y.projects.slide_label"),
						}}
						noSwipingSelector=".project-carousel"
						grabCursor
						spaceBetween={25}
						autoHeight
						className="project-slider"
						onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
					>
						{projects.map((project, index) => (
							<SwiperSlide key={project.title} inert={index !== activeIndex} className="w-full p-1">
								<ProjectItem {...project} />
							</SwiperSlide>
						))}
					</Swiper>
				)}
			</SectionWrapper>
		</section>
	);
};

export default Projects;

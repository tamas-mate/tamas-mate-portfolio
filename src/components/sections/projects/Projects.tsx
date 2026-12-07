import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import SectionTitle from "../../ui/SectionTitle";
import SectionWrapper from "../../ui/SectionWrapper";
import ProjectItemWrapper from "./ProjectItemWrapper";

import type { ProjectsProps } from "@/types";

const Projects = ({ projects }: ProjectsProps) => {
	const { t } = useTranslation();

	return (
		<section id="projects" className="flex flex-col gap-y-7.5">
			<SectionTitle title={t("main.sections.projects")} iconName="projects" />
			<SectionWrapper>
				{projects.length === 1 ? (
					<ProjectItemWrapper {...projects[0]} />
				) : (
					<Swiper
						modules={[Pagination]}
						pagination={{ clickable: true }}
						noSwipingSelector=".project-carousel"
						grabCursor
						spaceBetween={25}
						autoHeight
						className="project-slider"
					>
						{projects.map((project) => (
							<SwiperSlide key={project.title} className="w-full p-1">
								<ProjectItemWrapper {...project} />
							</SwiperSlide>
						))}
					</Swiper>
				)}
			</SectionWrapper>
		</section>
	);
};

export default Projects;

import { lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";

import type { Project } from "@/types";
import { resolveImages } from "@/utils/utils";

const ProjectCarousel = lazy(() => import("./ProjectCarousel"));

const ProjectItem = ({ title, description, images, technologies, status }: Project) => {
	const { t } = useTranslation();
	const titleTxt = t(title);
	const imageUrls = resolveImages(images);

	return (
		<div className="flex flex-col gap-y-4">
			{imageUrls.length > 0 && (
				<Suspense
					fallback={
						<div className="bg-light-blue dark:bg-lighter-dark3 h-80 w-full rounded-md motion-safe:animate-pulse lg:h-160" />
					}
				>
					<ProjectCarousel images={imageUrls} title={titleTxt} />
				</Suspense>
			)}
			<h3 className="text-xl font-semibold">{titleTxt}</h3>
			<p className="text-pretty">{t(description)}</p>
			<ul className="flex flex-wrap gap-4">
				{technologies.map((tech) => (
					<li key={tech} className="bg-accent rounded-full px-3 py-1 text-black">
						{tech}
					</li>
				))}
			</ul>
			<p className="text-base">
				{status.link ? (
					<a href={status.link} target="_blank" rel="noreferrer" className="text-accent-strong hover:underline">
						{t(status.text)}
					</a>
				) : (
					t(status.text)
				)}
			</p>
		</div>
	);
};

export default ProjectItem;

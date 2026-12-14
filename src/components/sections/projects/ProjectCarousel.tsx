import { useState } from "react";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/navigation";
import { A11y, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

type ProjectCarouselProps = {
	/** Resolved image URLs, not file names. */
	images: string[];
	/** Already translated project title. */
	title: string;
};

const ProjectCarousel = ({ images, title }: ProjectCarouselProps) => {
	const { t, i18n } = useTranslation();
	const [activeIndex, setActiveIndex] = useState(0);

	return (
		<Swiper
			// Swiper writes its a11y labels only when it starts, so a new language restarts it, on the same screenshot.
			key={i18n.language}
			initialSlide={activeIndex}
			modules={[A11y, Navigation]}
			navigation
			a11y={{
				containerRoleDescriptionMessage: t("a11y.carousel"),
				itemRoleDescriptionMessage: t("a11y.slide"),
				prevSlideMessage: t("a11y.gallery.previous"),
				nextSlideMessage: t("a11y.gallery.next"),
				// loop has no first/last slide
				// and Swiper's isEnd/isBeginning stay stuck after a wrap: never announce them.
				firstSlideMessage: "",
				lastSlideMessage: "",
				slideLabelMessage: t("a11y.gallery.slide_label"),
			}}
			loop
			nested
			grabCursor
			spaceBetween={25}
			className="project-carousel h-80 w-full lg:h-160"
			onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
		>
			{images.map((image, index) => (
				<SwiperSlide key={image} inert={index !== activeIndex}>
					<img
						src={image}
						alt={t("a11y.gallery.image", { title, index: index + 1 })}
						loading="lazy"
						decoding="async"
						className="h-full w-full object-contain"
					/>
				</SwiperSlide>
			))}
		</Swiper>
	);
};

export default ProjectCarousel;

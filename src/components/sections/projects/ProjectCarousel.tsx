import "swiper/css";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { useTheme } from "@/context/theme/theme-context";

import type { ProjectCarouselProps } from "@/types";
import { cl } from "@/utils/utils";

const ProjectCarousel = ({ images, title }: ProjectCarouselProps) => {
	const { isDark } = useTheme();

	return (
		<Swiper
			modules={[Autoplay, Navigation]}
			autoplay={{
				delay: 5000,
				disableOnInteraction: true,
			}}
			loop
			navigation
			nested
			grabCursor
			spaceBetween={25}
			className={cl("project-carousel h-80 w-full lg:h-160", isDark && "project-swiper-dark")}
		>
			{images.map((image, index) => (
				<SwiperSlide key={title + " image " + index}>
					<img src={image} alt={title + " image " + index} className="h-full w-full object-contain" />
				</SwiperSlide>
			))}
		</Swiper>
	);
};

export default ProjectCarousel;

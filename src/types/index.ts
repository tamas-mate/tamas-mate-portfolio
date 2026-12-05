import type { ReactNode, Ref } from "react";
import type { FieldError } from "react-hook-form";
import type Swiper from "swiper";

import type icons from "@/assets/icons/data.json";
import type { INPUTLIMITS } from "@/utils/utils";

export type Theme = "light" | "dark" | "system";

export type ThemeContextType = {
	theme: Theme;
	setTheme: (theme: Theme) => void;
	isDark: boolean;
};

export type MobileMenuContextType = {
	isMenuOpen: boolean;
	openMenu: () => void;
	closeMenu: () => void;
};

export type ModalContextType = {
	isModalOpen: boolean;
	openModal: () => void;
	closeModal: () => void;
};

export type SwiperContextType = {
	lockSwiper: () => void;
	unlockSwiper: () => void;
	outerSwiperRef: Ref<Swiper>;
	setSwiperRef: (el: Swiper | null) => void;
};

export type ScrollButtonProps = {
	onClick: () => void;
};

export type ChildrenProvider = {
	children: ReactNode;
};

/** What the visitor types. Template-only values (time, CAPTCHA token) are added when sending. */
export type ContactFormValues = {
	name: string;
	email: string;
	subject: string;
	message: string;
};

export type FieldErrorMessageProps = {
	id: string;
	field: keyof typeof INPUTLIMITS;
	error?: FieldError;
	t: (key: string, option?: { value: number }) => string;
};

export type IconName = keyof typeof icons;

/* ---------- Content records: exactly what content.json and Supabase store ---------- */
export type NavItem = {
	label: string;
	href: string;
};

export type Project = {
	title: string;
	description: string;
	/** File names from src/assets/images, resolved to URLs by resolveImages(). */
	images: string[];
	technologies: string[];
	status: {
		text: string;
		link: string | null;
	};
};

export type OverviewEntry = {
	years: string;
	description: string;
};

export type TimelineEntry = {
	/** Stable identity for React keys and element ids. Never reuse or reorder-dependent. */
	id: string;
	title: string;
	subTitle: string;
	location: string;
	date: string;
	icon: IconName;
	/** Translation key whose value is a list of bullet points. */
	extra_content?: string;
	/** Optional translation keys for the compact History card. */
	shortTitle?: string;
	shortSubTitle?: string;
};

export type TimelineSectionId = "work_history" | "education";

export type Content = {
	header: {
		name: string;
		role: string;
		location: string;
		cta: string;
	};
	main: {
		navItems: NavItem[];
		summary: string;
		projects: Project[];
		overview: OverviewEntry[];
		timeline: {
			work: TimelineEntry[];
			education: TimelineEntry[];
		};
		skills: string;
		languages: string;
		quote: {
			text: string;
			author: string;
		};
	};
	footer: {
		copyright: string;
	};
};

/* ---------- Component props: what a component needs to render ---------- */

export type SectionTitleProps = {
	id?: string;
	title: string;
	iconName: keyof typeof icons;
	stroke?: boolean;
};

export type SVGComponentProps = {
	className: string;
	viewBox: string;
	path?: string;
	children?: ReactNode;
};

export type HeaderProps = Content["header"];

export type MainProps = Content["main"];

export type SideNavProps = {
	navItems: NavItem[];
};

export type SummaryProps = {
	summary: string;
};

export type ProjectCarouselProps = {
	/** Resolved image URLs, not file names. */
	images: string[];
	/** Already translated project title. */
	title: string;
};

export type ProjectsProps = {
	projects: Project[];
};

export type OverviewContentProps = OverviewEntry & {
	className?: string;
};

export type OverviewProps = {
	overview: OverviewEntry[];
};

export type TimeLineProps = {
	ref: Ref<HTMLElement>;
	sectionId: TimelineSectionId;
	title: string;
	iconName: "work" | "education";
	timelineContent: TimelineEntry[];
};

export type SkillsProps = {
	skills: string;
};

export type LanguagesProps = {
	languages: string;
};

export type QuoteProps = Content["main"]["quote"];

/** A timeline entry plus the section it links to. Built for display, never stored. */
export type HistoryItem = TimelineEntry & {
	sectionId: TimelineSectionId;
};

export type HistoryProps = {
	timeline: Content["main"]["timeline"];
	onClick: (id: string) => void;
};

export type HistoryRowProps = {
	index: number;
	item: HistoryItem;
	onClick: (id: string) => void;
};

export type FooterProps = Pick<Content["header"], "name" | "role"> & Content["footer"];

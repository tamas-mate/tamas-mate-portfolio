import type icons from "@/assets/icons/data.json";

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

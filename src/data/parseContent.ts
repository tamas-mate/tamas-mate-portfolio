import icons from "@/assets/icons/data.json";

import type { Content, IconName, NavItem, OverviewEntry, Project, TimelineEntry } from "@/types/content";

export class InvalidContentError extends Error {
	constructor() {
		super("Portfolio content does not match the Content shape");
		this.name = "InvalidContentError";
	}
}

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
	typeof value === "object" && value !== null && !Array.isArray(value);

const isString = (value: unknown): value is string => typeof value === "string";

const isOptionalString = (value: unknown): value is string | undefined => value === undefined || isString(value);

const isArrayOf = <T>(value: unknown, isItem: (item: unknown) => item is T): value is T[] =>
	Array.isArray(value) && value.every(isItem);

const isStringArray = (value: unknown): value is string[] => isArrayOf(value, isString);

const isIconName = (value: unknown): value is IconName => isString(value) && Object.hasOwn(icons, value);

const isNavItem = (value: unknown): value is NavItem =>
	isRecord(value) && isString(value.label) && isString(value.href);

const isProject = (value: unknown): value is Project =>
	isRecord(value) &&
	isString(value.title) &&
	isString(value.description) &&
	isStringArray(value.images) &&
	isStringArray(value.technologies) &&
	isRecord(value.status) &&
	isString(value.status.text) &&
	(value.status.link === null || isString(value.status.link));

const isOverviewEntry = (value: unknown): value is OverviewEntry =>
	isRecord(value) && isString(value.years) && isString(value.description);

const isTimelineEntry = (value: unknown): value is TimelineEntry =>
	isRecord(value) &&
	isString(value.id) &&
	isString(value.title) &&
	isString(value.subTitle) &&
	isString(value.location) &&
	isString(value.date) &&
	isIconName(value.icon) &&
	isOptionalString(value.extra_content) &&
	isOptionalString(value.shortTitle) &&
	isOptionalString(value.shortSubTitle);

/**
 * Checks unknown JSON once, at the boundary, and returns a typed copy.
 * Returns null instead of letting a malformed record reach a component.
 */
export const parseContent = (value: unknown): Content | null => {
	if (!isRecord(value)) return null;

	const { header, main, footer } = value;

	if (!isRecord(header) || !isRecord(main) || !isRecord(footer)) return null;

	const { timeline, quote } = main;

	if (
		!isString(header.name) ||
		!isString(header.role) ||
		!isString(header.location) ||
		!isString(header.cta) ||
		!isArrayOf(main.navItems, isNavItem) ||
		!isString(main.summary) ||
		!isArrayOf(main.projects, isProject) ||
		!isArrayOf(main.overview, isOverviewEntry) ||
		!isRecord(timeline) ||
		!isArrayOf(timeline.work, isTimelineEntry) ||
		!isArrayOf(timeline.education, isTimelineEntry) ||
		!isString(main.skills) ||
		!isString(main.languages) ||
		!isRecord(quote) ||
		!isString(quote.text) ||
		!isString(quote.author) ||
		!isString(footer.copyright)
	) {
		return null;
	}

	return {
		header: { name: header.name, role: header.role, location: header.location, cta: header.cta },
		main: {
			navItems: main.navItems,
			summary: main.summary,
			projects: main.projects,
			overview: main.overview,
			timeline: { work: timeline.work, education: timeline.education },
			skills: main.skills,
			languages: main.languages,
			quote: { text: quote.text, author: quote.author },
		},
		footer: { copyright: footer.copyright },
	};
};

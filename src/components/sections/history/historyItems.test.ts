import { describe, expect, it } from "vitest";

import { toHistoryItems } from "./historyItems";

import type { TimelineEntry } from "@/types/content";

const entry = (id: string, extra?: string): TimelineEntry => ({
	id,
	title: `${id}.title`,
	subTitle: `${id}.subTitle`,
	location: `${id}.location`,
	date: "01.2020 - 02.2021",
	icon: "job1",
	extra_content: extra,
});

describe("toHistoryItems", () => {
	it("links by group, not by optional fields", () => {
		const items = toHistoryItems({
			work: [entry("job-without-details")],
			education: [entry("degree-with-details", "some.key")],
		});

		expect(items.map((item) => item.sectionId)).toEqual(["work_history", "education"]);
	});
});

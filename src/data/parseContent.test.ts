import { describe, expect, it } from "vitest";

import content from "@/data/content.json";
import { parseContent } from "@/data/parseContent";

describe("parseContent", () => {
	it("accepts the shipped fallback content", () => {
		expect(parseContent(content)).not.toBeNull();
	});

	it("rejects projects that are not an array", () => {
		expect(parseContent({ ...content, main: { ...content.main, projects: "volt" } })).toBeNull();
	});

	it("rejects an unknown icon name", () => {
		const [first, ...rest] = content.main.timeline.work;
		const work = [{ ...first, icon: "job3" }, ...rest];

		expect(
			parseContent({ ...content, main: { ...content.main, timeline: { ...content.main.timeline, work } } }),
		).toBeNull();
	});
});

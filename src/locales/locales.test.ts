import { describe, expect, it } from "vitest";

import en from "@/locales/src/i18n/en.json";
import hu from "@/locales/src/i18n/hu.json";
import ro from "@/locales/src/i18n/ro.json";

const leaves = (value: unknown, prefix = ""): string[] =>
	typeof value === "object" && value !== null && !Array.isArray(value)
		? Object.entries(value).flatMap(([key, child]) => leaves(child, `${prefix}${key}.`))
		: [`${prefix.slice(0, -1)}:${Array.isArray(value) ? "array" : typeof value}`];

describe("locales", () => {
	it.each([
		["hu", hu],
		["ro", ro],
	])("%s has exactly the same keys and value kinds as en", (_, locale) => {
		expect(leaves(locale).sort()).toEqual(leaves(en).sort());
	});
});

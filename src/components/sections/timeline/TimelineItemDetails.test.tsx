import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import TimelineItemDetails from "./TimelineItemDetails";

vi.mock("react-i18next", () => ({
	useTranslation: () => ({
		t: (key: string, options?: { returnObjects?: boolean }) =>
			options?.returnObjects ? ["First bullet", "Second bullet"] : key,
	}),
}));

describe("TimelineItemDetails", () => {
	it("connects the button to its panel and toggles aria-expanded", async () => {
		render(<TimelineItemDetails id="job-details" extraContentKey="any.key" />);

		const button = screen.getByRole("button", { name: "main.timeline.details" });

		expect(button).toHaveAttribute("aria-controls", "job-details");
		expect(button).toHaveAttribute("aria-expanded", "false");

		await userEvent.click(button);

		expect(button).toHaveAttribute("aria-expanded", "true");
	});
});

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { forwardRef, useImperativeHandle } from "react";
import { toast } from "react-toastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ContactForm from "./ContactForm";

// vi.hoisted: vi.mock calls are moved to the top of the file, so anything they use must be created there too.
const { send, executeAsync, resetCaptcha } = vi.hoisted(() => ({
	send: vi.fn(),
	executeAsync: vi.fn(),
	resetCaptcha: vi.fn(),
}));

// Fake EmailJS: nothing leaves the machine. The form loads it with import(), and vi.mock covers that too.
vi.mock("@emailjs/browser", () => ({ default: { send } }));

// Fake reCAPTCHA: the real one loads a Google script. The form only uses executeAsync() and reset().
vi.mock("react-google-recaptcha", () => ({
	default: forwardRef((_props, ref) => {
		useImperativeHandle(ref, () => ({ executeAsync, reset: resetCaptcha }));
		return null;
	}),
}));

// Replace only toast and keep the rest of the real module, so its other exports (Bounce, ToastContainer) still work.
vi.mock("react-toastify", async (importOriginal) => ({
	...(await importOriginal<typeof import("react-toastify")>()),
	toast: { success: vi.fn(), error: vi.fn() },
}));

// t() returns the key, so tests check which message was chosen, not its wording.
vi.mock("react-i18next", () => ({ useTranslation: () => ({ t: (key: string) => key }) }));

const fillValidForm = async (user: ReturnType<typeof userEvent.setup>) => {
	await user.type(screen.getByLabelText("contact_modal.form.name"), "Ada Lovelace");
	await user.type(screen.getByLabelText("contact_modal.form.e_mail"), "ada@example.com");
	await user.type(screen.getByLabelText("contact_modal.form.subject"), "Hello");
	await user.type(screen.getByLabelText("contact_modal.form.message"), "A message long enough to pass.");
};

const submit = (user: ReturnType<typeof userEvent.setup>) =>
	user.click(screen.getByRole("button", { name: "contact_modal.button.send" }));

describe("ContactForm", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		// jsdom has no IntersectionObserver; the form only uses it for its fade-in.
		vi.stubGlobal(
			"IntersectionObserver",
			class {
				observe() {}
				unobserve() {}
				disconnect() {}
			},
		);
		// Without a site key the form renders no reCAPTCHA (as in CI, which has no .env.local).
		vi.stubEnv("VITE_RECAPTCHA_SITE_KEY", "test-site-key");
		vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "test-public-key");
		vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "test-service");
		vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "test-template");
		executeAsync.mockResolvedValue("test-token");
		send.mockResolvedValue({ status: 200, text: "OK" });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.unstubAllEnvs();
	});

	it("sends the entered values with the reCAPTCHA token, then clears the form", async () => {
		const user = userEvent.setup();
		render(<ContactForm />);

		await fillValidForm(user);
		await submit(user);

		await waitFor(() => expect(toast.success).toHaveBeenCalledWith("contact_modal.validation.success"));
		expect(send).toHaveBeenCalledTimes(1);
		expect(send).toHaveBeenCalledWith(
			"test-service",
			"test-template",
			expect.objectContaining({
				name: "Ada Lovelace",
				email: "ada@example.com",
				title: "Hello",
				message: "A message long enough to pass.",
				"g-recaptcha-response": "test-token",
			}),
			expect.anything(),
		);
		expect(screen.getByLabelText("contact_modal.form.name")).toHaveValue("");
		expect(resetCaptcha).toHaveBeenCalled();
	});

	it("keeps the message's line breaks and trims only its ends", async () => {
		const user = userEvent.setup();
		render(<ContactForm />);

		await fillValidForm(user);
		const message = screen.getByLabelText("contact_modal.form.message");
		await user.clear(message);
		await user.type(message, "  Hi Ada,{Enter}{Enter}Can we talk?  ");
		await submit(user);

		await waitFor(() => expect(send).toHaveBeenCalledTimes(1));
		expect(send).toHaveBeenCalledWith(
			"test-service",
			"test-template",
			expect.objectContaining({ message: "Hi Ada,\n\nCan we talk?" }),
			expect.anything(),
		);
	});

	it("does not send an empty form and marks the fields invalid", async () => {
		const user = userEvent.setup();
		render(<ContactForm />);

		await submit(user);

		expect(await screen.findByText("contact_modal.validation.name_required")).toBeInTheDocument();
		expect(screen.getByLabelText("contact_modal.form.name")).toHaveAttribute("aria-invalid", "true");
		expect(executeAsync).not.toHaveBeenCalled();
		expect(send).not.toHaveBeenCalled();
	});

	it("does not send without a reCAPTCHA token", async () => {
		executeAsync.mockResolvedValue(null);
		const user = userEvent.setup();
		render(<ContactForm />);

		await fillValidForm(user);
		await submit(user);

		await waitFor(() => expect(toast.error).toHaveBeenCalledWith("contact_modal.validation.recaptcha_failed"));
		expect(send).not.toHaveBeenCalled();
	});

	it("does not ask for reCAPTCHA or send when EmailJS is not configured", async () => {
		vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "");
		vi.spyOn(console, "error").mockImplementation(() => {});
		const user = userEvent.setup();
		render(<ContactForm />);

		await fillValidForm(user);
		await submit(user);

		await waitFor(() => expect(toast.error).toHaveBeenCalledWith("contact_modal.validation.send_failed"));
		expect(executeAsync).not.toHaveBeenCalled();
		expect(send).not.toHaveBeenCalled();
	});

	it("keeps the entered text and shows an error when sending fails", async () => {
		send.mockRejectedValue(new Error("network down"));
		vi.spyOn(console, "error").mockImplementation(() => {});
		const user = userEvent.setup();
		render(<ContactForm />);

		await fillValidForm(user);
		await submit(user);

		await waitFor(() => expect(toast.error).toHaveBeenCalledWith("contact_modal.validation.send_failed"));
		expect(screen.getByLabelText("contact_modal.form.name")).toHaveValue("Ada Lovelace");
		expect(resetCaptcha).toHaveBeenCalled();
	});
});

import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import CommentForm from "./CommentForm";
import { showToast } from "./Toast";

vi.mock("./Toast", () => ({ showToast: vi.fn() }));

describe("CommentForm", () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  it("rejects an invalid email and does not call the API", async () => {
    const user = userEvent.setup();
    render(<CommentForm />);

    await user.type(screen.getByLabelText(/name/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "not-an-email");
    await user.type(screen.getByLabelText(/message/i), "Great smoothies!");
    await user.click(screen.getByRole("button", { name: /send feedback/i }));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("submits valid input, hits the comment endpoint, and resets the form", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({}),
    });
    const user = userEvent.setup();
    render(<CommentForm />);

    await user.type(screen.getByLabelText(/name/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "alex@example.com");
    await user.type(screen.getByLabelText(/message/i), "Great smoothies!");
    await user.click(screen.getByRole("button", { name: /send feedback/i }));

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("/.netlify/functions/send-comment");
    const body = JSON.parse(options.body);
    expect(body).toMatchObject({ name: "Alex", email: "alex@example.com", message: "Great smoothies!" });

    await waitFor(() => expect(screen.getByLabelText(/name/i)).toHaveValue(""));
  });

  it("shows a friendly error instead of a raw parse error when the server returns a non-JSON error body", async () => {
    // Regression: ISSUE-001 — res.json() was called before checking res.ok, so a
    // non-JSON error response (e.g. a plain 404) threw "Unexpected end of JSON
    // input" and that raw message was shown to the user instead of a fallback.
    // Found by /qa on 2026-08-14
    // Report: .gstack/qa-reports/qa-report-localhost-2026-08-14.md
    global.fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: async () => { throw new SyntaxError("Unexpected end of JSON input"); },
    });
    const user = userEvent.setup();
    render(<CommentForm />);

    await user.type(screen.getByLabelText(/name/i), "Alex");
    await user.type(screen.getByLabelText(/email/i), "alex@example.com");
    await user.type(screen.getByLabelText(/message/i), "Great smoothies!");
    await user.click(screen.getByRole("button", { name: /send feedback/i }));

    await waitFor(() => expect(showToast).toHaveBeenCalled());
    const [message] = showToast.mock.calls.at(-1);
    expect(message).toBe("Failed to send");
    expect(message).not.toMatch(/unexpected end of json/i);
  });

  it("keeps the honeypot field out of the tab order and hidden from assistive tech", () => {
    render(<CommentForm />);
    const honeypot = document.querySelector('input[name="website"]');
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot).toHaveAttribute("aria-hidden", "true");
  });
});

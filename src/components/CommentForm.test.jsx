import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import CommentForm from "./CommentForm";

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

  it("keeps the honeypot field out of the tab order and hidden from assistive tech", () => {
    render(<CommentForm />);
    const honeypot = document.querySelector('input[name="website"]');
    expect(honeypot).toHaveAttribute("tabindex", "-1");
    expect(honeypot).toHaveAttribute("aria-hidden", "true");
  });
});

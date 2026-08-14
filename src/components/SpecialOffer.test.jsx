import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import SpecialOffer from "./SpecialOffer";

const offers = [
  {
    id: "offer-1",
    enabled: true,
    badge: "Today's Special",
    emoji: "🍕+🍋",
    deal: "Buy 1 Pizza Get 1 Lemonade Free!",
    description: "Valid for all pizza varieties.",
    buttonText: "Limited Time Offer",
  },
];

describe("SpecialOffer", () => {
  it("scrolls to the menu section when the offer CTA is clicked", async () => {
    // Regression: ISSUE-002 — the CTA button had no onClick handler at all, so
    // it looked interactive (hover/tap animation, cursor-pointer) but did
    // nothing when clicked.
    // Found by /qa on 2026-08-14
    // Report: .gstack/qa-reports/qa-report-localhost-2026-08-14.md
    const menuSection = document.createElement("section");
    menuSection.id = "menu";
    menuSection.scrollIntoView = vi.fn();
    document.body.appendChild(menuSection);

    const user = userEvent.setup();
    render(<SpecialOffer offers={offers} />);

    await user.click(screen.getByRole("button", { name: "Limited Time Offer" }));

    expect(menuSection.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });

    document.body.removeChild(menuSection);
  });
});

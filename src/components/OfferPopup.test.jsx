import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach } from "vitest";
import OfferPopup from "./OfferPopup";

const offers = [
  {
    id: "offer-1",
    enabled: true,
    popup: true,
    badge: "Today's Special",
    title: "Special Offer",
    emoji: "🍕",
    deal: "Buy 1 Pizza Get 1 Lemonade Free!",
    description: "Valid for all pizza varieties.",
    buttonText: "Limited Time Offer",
  },
  {
    id: "offer-2",
    enabled: true,
    popup: true,
    badge: "Weekly Deal",
    title: "Weekend Special",
    emoji: "🍔",
    deal: "Burger Combo at 199 Only!",
    description: "Get a chicken burger + crispy fries + chilled drink.",
    buttonText: "Grab This Deal",
  },
];

describe("OfferPopup", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("has no arrow-button navigation — swipe/drag is the only way to move between offers", () => {
    // The popup was briefly given visible chevron arrow buttons; that was
    // reverted in favor of dragging the card itself (feels snappier, works
    // by grabbing anywhere on the card instead of hunting for a small button).
    render(<OfferPopup offers={offers} />);
    expect(screen.queryByRole("button", { name: "Next offer" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Previous offer" })).not.toBeInTheDocument();
  });

  it("makes the whole card draggable (not just a sub-element) when there is more than one offer", () => {
    const { container } = render(<OfferPopup offers={offers} />);
    const card = container.querySelector(".cursor-grab");
    expect(card).toBeInTheDocument();
    // The draggable element must wrap the full card content, not a strip of it.
    expect(card.textContent).toContain("Buy 1 Pizza Get 1 Lemonade Free!");
    expect(card.textContent).toContain("Limited Time Offer");
  });

  it("lets users jump between offers via the position dots", async () => {
    const user = userEvent.setup();
    render(<OfferPopup offers={offers} />);

    expect(screen.getByText("Buy 1 Pizza Get 1 Lemonade Free!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Go to offer 2" }));
    expect(screen.getByText("Burger Combo at 199 Only!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Go to offer 1" }));
    expect(screen.getByText("Buy 1 Pizza Get 1 Lemonade Free!")).toBeInTheDocument();
  });
});

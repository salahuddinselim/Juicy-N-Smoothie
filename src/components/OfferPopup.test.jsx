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

  it("lets desktop users slide to the next/previous offer with visible arrow buttons", async () => {
    const user = userEvent.setup();
    render(<OfferPopup offers={offers} />);

    expect(screen.getByText("Buy 1 Pizza Get 1 Lemonade Free!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Next offer" }));
    expect(screen.getByText("Burger Combo at 199 Only!")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Previous offer" }));
    expect(screen.getByText("Buy 1 Pizza Get 1 Lemonade Free!")).toBeInTheDocument();
  });

  it("does not render slide arrows when there is only one offer", () => {
    render(<OfferPopup offers={[offers[0]]} />);
    expect(screen.queryByRole("button", { name: "Next offer" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Previous offer" })).not.toBeInTheDocument();
  });
});

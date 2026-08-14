import { render } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Navbar from "./Navbar";

const data = {
  restaurant: { name: "Juicy n Smoothie", tagline: "Digital Menu" },
  categories: [{ id: "all", name: "All" }, { id: "pizza", name: "Pizza" }],
  menu: [],
};

function renderNavbar(props = {}) {
  return render(
    <Navbar
      darkMode={false}
      setDarkMode={() => {}}
      searchQuery=""
      setSearchQuery={() => {}}
      mobileMenuOpen={false}
      setMobileMenuOpen={() => {}}
      activeCategory="all"
      setActiveCategory={() => {}}
      data={data}
      {...props}
    />
  );
}

describe("Navbar", () => {
  it("gives the mobile dropdown an opaque background even at the top of the page", () => {
    // Regression: ISSUE-003 — the nav only got its opaque `glass-nav` background
    // once scrolled > 50px. Opening the mobile menu at the top of the page left
    // the "Browse Categories" dropdown fully transparent, so the hero image and
    // title bled through and the category labels were unreadable.
    // Found by /qa on 2026-08-14
    // Report: .gstack/qa-reports/qa-report-localhost-2026-08-14.md
    const { container } = renderNavbar({ mobileMenuOpen: true });
    const nav = container.querySelector("nav");
    expect(nav.className).toContain("glass-nav");
  });

  it("stays transparent at the top of the page when the mobile menu is closed", () => {
    const { container } = renderNavbar({ mobileMenuOpen: false });
    const nav = container.querySelector("nav");
    expect(nav.className).not.toContain("glass-nav");
  });
});

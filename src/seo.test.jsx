import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Regression: SEO tags pointed at juicynsmoothie.com, a domain that does not
// resolve, so the live page declared a dead URL as its canonical address.
// When a custom domain goes live, update SITE_URL here and the files below.
const SITE_URL = "https://juicynsmoothie.netlify.app/";

const read = (path) => readFileSync(resolve(process.cwd(), path), "utf8");

describe("SEO site URL", () => {
  const doc = new DOMParser().parseFromString(read("index.html"), "text/html");

  it("uses the live URL as canonical", () => {
    expect(doc.querySelector('link[rel="canonical"]').getAttribute("href")).toBe(SITE_URL);
  });

  it("uses the live URL for og:url", () => {
    expect(doc.querySelector('meta[property="og:url"]').getAttribute("content")).toBe(SITE_URL);
  });

  it("uses the live URL in the structured data", () => {
    const jsonLd = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
    expect(jsonLd.url).toBe(SITE_URL);
  });

  it("points robots.txt at the live sitemap", () => {
    expect(read("public/robots.txt").match(/^Sitemap: (.+)$/m)[1].trim()).toBe(`${SITE_URL}sitemap.xml`);
  });

  it("lists only live URLs in the sitemap", () => {
    const locs = [...read("public/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toContain(SITE_URL);
    expect(locs.every((loc) => loc.startsWith(SITE_URL))).toBe(true);
  });
});

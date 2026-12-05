import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { Testimonial } from "@vantage/api-client";
import { Testimonials } from "./Testimonials";

test("attributes only reviews with a BBB source, including when fallback cards fill the row", () => {
  const item: Testimonial = {
    id: "one", source: "BBB", reviewer_name: "First reviewer", review_date: "2026-01-05",
    rating: 5, review_text: "First review.", business_response: null, published: true, featured: false,
  };
  const other = { ...item, id: "two", source: "Other", review_text: "Second review." };
  const html = renderToStaticMarkup(createElement(Testimonials, { items: [item, other] }));
  const cards = html.match(/<figure\b[\s\S]*?<\/figure>/g) ?? [];
  expect(cards).toHaveLength(6);
  expect(cards[0]).toContain("BBB review");
  expect(cards[1]).not.toContain("BBB review");
  expect(cards[2]).toContain("5 out of 5 stars");
  expect(cards[2]).toContain("BBB review");
  for (const card of cards.slice(3)) expect(card).not.toContain("BBB review");
});

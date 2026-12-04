import type { Testimonial } from "@vantage/api-client";
import { reviews } from "@/content/reviews";
import type { Review } from "@/types";
import { TestimonialRow } from "./TestimonialRow";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", year: "numeric", timeZone: "UTC",
});

export function Testimonials({ items = [] }: { items?: Testimonial[] }) {
  const liveReviews: Review[] = items.map(item => {
    const date = Date.parse(item.review_date);
    const source = item.source?.trim();
    const bbbReview = source === "BBB";
    const metadata = [bbbReview ? "" : source, Number.isFinite(date) ? dateFormat.format(date) : ""];
    return {
      name: item.reviewer_name?.trim() || "Vantage customer",
      text: item.review_text.trim(),
      detail: metadata.filter(Boolean).join(" · "),
      rating: item.rating,
      bbbReview,
    };
  });
  const candidates = [...liveReviews, ...reviews];
  const cards: Review[] = [];
  const seen = new Set<string>();
  for (const card of candidates) {
    if (!card.text || seen.has(card.text)) continue;
    seen.add(card.text);
    cards.push(card);
    if (cards.length === 6) break;
  }

  return <TestimonialRow cards={cards} />;
}

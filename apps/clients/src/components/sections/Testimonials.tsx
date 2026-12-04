import type { Testimonial } from "@vantage/api-client";
import { reviews } from "@/content/reviews";
import { TestimonialRow, type ReviewCard } from "./TestimonialRow";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", year: "numeric", timeZone: "UTC",
});

export function Testimonials({ items = [] }: { items?: Testimonial[] }) {
  const liveReviews: ReviewCard[] = items.map(item => {
    const date = Date.parse(item.review_date);
    const metadata = [item.source?.trim(), Number.isFinite(date) ? dateFormat.format(date) : ""];
    return {
      name: item.reviewer_name?.trim() || "Vantage customer",
      text: item.review_text.trim(),
      detail: metadata.filter(Boolean).join(" · "),
      rating: item.rating,
    };
  });
  const candidates = [
    ...liveReviews,
    ...reviews.map(r => ({ name: r.name, text: r.text, detail: r.location, rating: 5 })),
  ];
  const cards: ReviewCard[] = [];
  const seen = new Set<string>();
  for (const card of candidates) {
    if (!card.text || seen.has(card.text)) continue;
    seen.add(card.text);
    cards.push(card);
    if (cards.length === 6) break;
  }

  return <TestimonialRow cards={cards} />;
}

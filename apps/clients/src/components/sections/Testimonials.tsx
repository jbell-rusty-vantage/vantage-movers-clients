import Image from "next/image";
import { bbbReviews, reviews, reviewsIntro } from "@/content/reviews";
import type { Testimonial } from "@vantage/api-client";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Stars } from "@/components/ui/Stars";

interface CardData {
  name: string;
  text: string;
  sublabel: string;
  rating: number;
}

const MAX_TEXT = 320;

function truncate(text: string): string {
  if (text.length <= MAX_TEXT) {
    return text;
  }
  return `${text.slice(0, MAX_TEXT).trimEnd()}…`;
}

function TestimonialCard({ data }: { data: CardData }) {
  return (
    <figure className="tcard">
      <span className="tcard__quote">
        <Icon name="quote" fill="currentColor" stroke="none" />
      </span>
      <Stars size={18} value={data.rating} />
      <blockquote>{data.text}</blockquote>
      <figcaption>
        <span className="tcard__avatar">{data.name[0]}</span>
        <span>
          <b>{data.name}</b>
          <br />
          <span className="tcard__loc">{data.sublabel}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function toCardData(items: Testimonial[]): CardData[] {
  return items.map((t) => ({
    name: t.reviewer_name || "Verified customer",
    text: truncate(t.review_text),
    sublabel: t.source ? `Verified review via ${t.source}` : "Verified review",
    rating: t.rating || 5,
  }));
}

export function Testimonials({
  items = [],
  showBbbReviews = false,
}: { items?: Testimonial[]; showBbbReviews?: boolean }) {
  const candidates = [
    ...toCardData(items),
    ...reviews.map((r) => ({ name: r.name, text: r.text, sublabel: r.location, rating: 5 })),
  ];
  const cards: CardData[] = [];
  const seen = new Set<string>();
  for (const card of candidates) {
    const text = card.text.trim();
    if (!text || seen.has(text)) continue;
    cards.push(card);
    seen.add(text);
    if (cards.length === 6) break;
  }

  return (
    <section className="section testi" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="section__head">
          <Eyebrow center>{reviewsIntro.eyebrow}</Eyebrow>
          <div className="testi__title">
            <h2 id="reviews-title">{reviewsIntro.title}</h2>
            {showBbbReviews && (
              <a className="testi__bbb" href={bbbReviews.href} aria-label={bbbReviews.label}>
                <Image src="/top10/BBB.svg" alt="" width={64} height={40} />
              </a>
            )}
          </div>
          <p>{reviewsIntro.body}</p>
        </div>
        <div className="testi__grid">
          {cards.map((card) => (
            <TestimonialCard key={card.text} data={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

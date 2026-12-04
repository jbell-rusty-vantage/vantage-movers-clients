"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, CircleCheck } from "lucide-react";
import { reviewsIntro } from "@/content/reviews";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Stars } from "@/components/ui/Stars";
import type { Review } from "@/types";

function TestimonialCard({ card }: { card: Review }) {
  const [expanded, setExpanded] = useState(false);
  const quoteId = useId();
  const words = card.name.split(/\s+/);
  const initials = words.length > 1 ? words[0][0] + words[words.length - 1][0] : words[0][0];
  const shorten = card.text.length > 145;
  const preview = card.text.slice(0, 145).replace(/\s+\S*$/, "").trimEnd();

  return (
    <figure className="tcard">
      <figcaption>
        <span className="tcard__avatar" aria-hidden="true">{initials.toUpperCase()}</span>
        <span><b>{card.name}</b>{card.detail && <small>{card.detail}</small>}</span>
      </figcaption>
      <div className="tcard__rating">
        {card.rating > 0 && card.rating <= 5 && <Stars value={card.rating} size={15} />}
        {card.bbbReview && (
          <CircleCheck className="tcard__source" size={16} role="img" aria-label="BBB review" aria-hidden={false} />
        )}
      </div>
      <blockquote id={quoteId}>{shorten && !expanded ? preview + "…" : card.text}</blockquote>
      {shorten && (
        <button className="tcard__more" type="button" aria-expanded={expanded} aria-controls={quoteId}
          aria-label={`${expanded ? "Show less of" : "Read more of"} the review by ${card.name}`}
          onClick={() => setExpanded(!expanded)}>
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </figure>
  );
}

export function TestimonialRow({ cards }: { cards: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const row = track.current;
    if (!row) return;
    function sync() {
      if (!row) return;
      setAtStart(row.scrollLeft <= 1);
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
    }
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(row);
    row.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", sync);
    };
  }, [cards.length]);

  function move(direction: number) {
    const row = track.current;
    const first = row?.firstElementChild;
    const second = first?.nextElementSibling;
    if (!row || !first || !second) return;
    if (direction > 0 && atEnd) {
      row.scrollTo({ left: 0 });
      return;
    }
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    row.scrollBy({ left: direction * step });
  }

  return (
    <section className="testi" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <header className="testi__head">
          <Eyebrow center>{reviewsIntro.eyebrow}</Eyebrow>
          <h2 id="reviews-title">{reviewsIntro.title}</h2>
        </header>
        <div className="testi__carousel">
          <button className="testi__arrow" type="button" aria-label="Previous review" aria-controls="review-row" disabled={atStart} onClick={() => move(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <div ref={track} id="review-row" className="testi__row" role="region" aria-label="Customer reviews" tabIndex={0}>
            {cards.map(card => <TestimonialCard key={card.text} card={card} />)}
          </div>
          <button className="testi__arrow" type="button" aria-label="Next review" aria-controls="review-row" disabled={atStart && atEnd} onClick={() => move(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

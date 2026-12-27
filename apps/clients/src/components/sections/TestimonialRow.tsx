"use client";

import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Review } from "@/types";

export function TestimonialRow({ cards }: { cards: Review[] }) {
  const row = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(true);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const track = row.current;
    if (!track) return;
    function update() {
      if (!track) return;
      setStart(track.scrollLeft <= 2);
      setEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 2);
    }
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [cards]);

  function move(direction: number) {
    const track = row.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reviews__top">
          <header className="section-head">
            <p className="section-head__label">Real Customers. Real Experiences.</p>
            <h2 id="reviews-title">Trusted to Move <span className="nowrap">What Matters.</span></h2>
          </header>
          <div className="reviews__nav">
            <button className="reviews__arrow" type="button" aria-label="Previous reviews"
              aria-controls="review-row" disabled={start} onClick={() => move(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button className="reviews__arrow" type="button" aria-label="More reviews"
              aria-controls="review-row" disabled={end} onClick={() => move(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
        <ul ref={row} className="reviews__row" id="review-row" tabIndex={0} aria-label="Customer reviews">
          {cards.map(card => (
            <li className="review" key={card.text}>
              <span className="review__stars" role="img" aria-label={card.rating + " out of 5 stars"}
                style={{ width: Math.min(card.rating, 5) * 19 }} />
              <blockquote><p>{card.text}</p></blockquote>
              <p className="review__who">
                <span className="review__check" aria-hidden="true"><Check className="icon" strokeWidth={3} /></span>
                <span><strong>{card.name}</strong>{card.bbbReview ? "BBB review " : ""}{card.detail}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { CallLink } from "@/components/ui/CallLink";

export function MovingSavings({ phone }: { phone?: string }) {
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const element = list.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Array.from(element.children).forEach((tag, index) => {
        tag.animate(
          [{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }],
          { duration: 400, delay: index * 80, easing: "ease-out", fill: "backwards" },
        );
      });
    }, { rootMargin: "0px 0px -4% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="moving-savings" className="discounts" aria-labelledby="discounts-title">
      <div className="wrap discounts__grid">
        <header className="section-head discounts__title">
          <p className="section-head__label">Exclusive Savings</p>
          <h2 id="discounts-title">More Reasons to Move <span className="nowrap">With Vantage.</span></h2>
        </header>
        <ul ref={list} className="discounts__list">
          {["Senior", "Military & Veteran", "New Customer"].map(name => (
            <li key={name} className="tag"
              onPointerUp={event => {
                // Touch scrolling cancels the pointer before release. Only animate taps.
                if (event.pointerType === "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  event.currentTarget.classList.add("is-tapped");
                }
              }}
              onAnimationEnd={event => {
                if (event.animationName === "tag-wobble") event.currentTarget.classList.remove("is-tapped");
              }}>
              <span className="tag__eyelet" aria-hidden="true" />
              <span className="tag__name">{name}</span>{" "}
              <span className="tag__kind">Discount</span>
            </li>
          ))}
        </ul>
        <div className="discounts__call">
          <p className="discounts__offer">Speak with a move coordinator about the savings available for your move.</p>
          <div className="discounts__action">
            <CallLink phone={phone} location="discounts" className="btn btn--outline" />
          </div>
        </div>
      </div>
    </section>
  );
}

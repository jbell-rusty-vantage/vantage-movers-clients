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
      element.classList.add("is-visible");
      observer.disconnect();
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
          <li className="tag"><span className="tag__eyelet" aria-hidden="true"></span><span className="tag__name">Senior</span> <span className="tag__kind">Discount</span></li>
          <li className="tag"><span className="tag__eyelet" aria-hidden="true"></span><span className="tag__name">Military &amp; Veteran</span> <span className="tag__kind">Discount</span></li>
          <li className="tag"><span className="tag__eyelet" aria-hidden="true"></span><span className="tag__name">New Customer</span> <span className="tag__kind">Discount</span></li>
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

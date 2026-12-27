"use client";

import { useEffect, useState } from "react";

export function useStickyHeader() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const bar = document.querySelector(".broker-bar");
    if (!bar || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting));
    observer.observe(bar);
    return () => observer.disconnect();
  }, []);
  return stuck;
}

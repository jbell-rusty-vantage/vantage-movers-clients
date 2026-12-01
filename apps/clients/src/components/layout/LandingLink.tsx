"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Leave the Top 10 tracking tag and its number-swapping listeners in their own document. */
export function LandingLink(props: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  if (pathname === "/top10" || pathname === "/top10/") return <a {...props} />;
  return <Link {...props} />;
}

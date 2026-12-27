"use client";

import { resolvePartner } from "@/content/partners";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Each partner's call-tracking listeners belong to its own document. */
export function LandingLink(props: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  if (resolvePartner(pathname).invocaTagId) return <a {...props} />;
  return <Link {...props} />;
}

"use client";

import { usePathname } from "next/navigation";
import WhitePage from "@/components/white-page";
import WhitepageAlmost from "@/components/whitepages/almost";
import WhitepageUp1 from "@/components/whitepages/up1";
import WhitepageUp2 from "@/components/whitepages/up2";

// Safe page for blocked traffic (bots, ad reviewers, filtered visitors), picked by route.
// Rendered directly (no iframe) so crawlers receive the full content in the HTML.
export default function AccessDenied() {
  const pathname = usePathname() || "";

  if (pathname.includes("/almost")) return <WhitepageAlmost />;
  if (pathname.includes("/up2")) return <WhitepageUp2 />;
  if (pathname.includes("/up1")) return <WhitepageUp1 />;
  return <WhitePage />;
}

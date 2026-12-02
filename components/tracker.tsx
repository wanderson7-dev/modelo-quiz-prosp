"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLayer } from "@/context/layer-provider";
import { PX_ENDPOINT } from "@/utils/px-endpoint";

// FUNNEL STEP IDS ("/" route uses LayerProvider page state)
const STEP_IDS = ["tela1", "tela2", "tela3", "tela4", "vsl"];

// KNOWN ROUTE IDS (matched by the last path segment, so it works even when the
// app is served under a proxy prefix like /amz-blk/up1)
const ROUTE_IDS: Record<string, string> = {
  up1: "up1",
  up2: "up2",
  thanks: "thanks",
  almost: "almost",
  ready: "ready",
  promo: "promo",
};

// proxy prefixes / mount points that should be treated as the funnel root
const ROOT_SEGMENTS = new Set(["", "amz-blk"]);

// CHECKOUT LINK PATTERNS
const CHECKOUT_RE = /vendepay|digistore|checkout-ds24|hotmart|clickbank|cartpanda|buygoods/i;

function getSid(): string {
  try {
    let sid = localStorage.getItem("px_sid");
    if (!sid) {
      sid = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : "px" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem("px_sid", sid);
    }
    return sid;
  } catch {
    return "px" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
}

function getSrc(): string {
  try {
    const cached = sessionStorage.getItem("px_src");
    if (cached) return cached;
    const q = new URLSearchParams(window.location.search);
    let src = q.get("utm_source") || "";
    if (!src && document.referrer) {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      if (/tiktok/i.test(host)) src = "tiktok";
      else if (/facebook|fb\.com/i.test(host)) src = "facebook";
      else if (/instagram/i.test(host)) src = "instagram";
      else if (/google/i.test(host)) src = "google";
      else src = host;
    }
    src = src || "direto";
    sessionStorage.setItem("px_src", src);
    return src;
  } catch {
    return "direto";
  }
}

function send(data: Record<string, string>) {
  const body = JSON.stringify(data);
  let ok = false;
  if (navigator.sendBeacon) {
    try { ok = navigator.sendBeacon(PX_ENDPOINT, new Blob([body], { type: "text/plain" })); } catch { ok = false; }
  }
  if (!ok) {
    fetch(PX_ENDPOINT, { method: "POST", body, keepalive: true, mode: "cors" }).catch(() => {});
  }
}

export default function Tracker() {
  const { page, content } = useLayer();
  const pathname = usePathname();
  const lastPage = useRef("");
  const checkoutSent = useRef(false);

  const pageId = useMemo(() => {
    const seg = (pathname || "/").replace(/\/+$/, "").split("/").pop() || "";
    // funnel root ("/" or "/amz-blk"): step comes from the LayerProvider page state
    if (ROOT_SEGMENTS.has(seg)) return STEP_IDS[Math.min(page, STEP_IDS.length - 1)];
    return ROUTE_IDS[seg] || seg.replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "");
  }, [pathname, page]);

  // PAGEVIEW ON STEP/ROUTE CHANGE
  useEffect(() => {
    if (!pageId || pageId === lastPage.current) return;
    lastPage.current = pageId;
    send({ e: "pv", p: pageId, sid: getSid(), src: getSrc(), v: content });
  }, [pageId, content]);

  // PERSIST VARIANT so a same-origin shared page (e.g. the upsell) can attribute
  // the visitor to the right VSL funnel even without its own data-variant.
  useEffect(() => {
    try { if (content) localStorage.setItem("px_variant", content); } catch { /* noop */ }
  }, [content]);

  // HEARTBEAT (active visitors) — includes variant so per-VSL "ao vivo" works
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState === "visible") send({ e: "hb", sid: getSid(), v: content });
    }, 20000);
    return () => clearInterval(interval);
  }, [content]);

  // CHECKOUT CLICK DETECTION (external checkout links)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (checkoutSent.current) return;
      const anchor = (e.target as HTMLElement)?.closest?.("a");
      if (anchor && CHECKOUT_RE.test(anchor.href || "")) {
        checkoutSent.current = true;
        send({ e: "pv", p: "checkout_click", sid: getSid(), src: getSrc(), v: content });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [content]);

  return null;
}

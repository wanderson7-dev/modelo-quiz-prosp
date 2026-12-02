// Client-side event helper for firing tracking events outside the Tracker
// component (e.g. the checkout redirect inside RegistrationModal).
import { PX_ENDPOINT } from "@/utils/px-endpoint";

export function getSid(): string {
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
    return sessionStorage.getItem("px_src") || "direto";
  } catch {
    return "direto";
  }
}

// Fires a pageview-style event. Uses sendBeacon so it survives an immediate
// navigation away (e.g. redirecting to the checkout).
export function pxTrack(page: string, variant?: string) {
  const data: Record<string, string> = { e: "pv", p: page, sid: getSid(), src: getSrc() };
  if (variant) data.v = variant;
  const body = JSON.stringify(data);
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(PX_ENDPOINT, new Blob([body], { type: "text/plain" }))) {
      return;
    }
  } catch { /* fall through */ }
  try {
    fetch(PX_ENDPOINT, { method: "POST", body, keepalive: true, mode: "cors" });
  } catch { /* noop */ }
}

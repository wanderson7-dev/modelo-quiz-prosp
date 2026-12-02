/**
 * Utility for capturing, persisting, and formatting tracking parameters
 * to ensure integrity when navigating to Digistore24 checkout links.
 */

const TRACKING_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "src",
  "campaign_id",
  "adset_id",
  "ad_id",
  "placement",
  "sid1",
  "sid2",
  "sid3",
  "sid4",
  "sid5"
];

/**
 * Safely writes to sessionStorage (with localStorage fallback).
 */
function setStoredValue(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(key, value);
  } catch (e) {
    // sessionStorage failed or disabled (e.g. private mode)
  }
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {
    // localStorage failed or disabled
  }
}

/**
 * Safely reads from sessionStorage (with localStorage fallback).
 */
function getStoredValue(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.sessionStorage.getItem(key);
    if (val !== null) return val;
  } catch (e) {}
  try {
    const val = window.localStorage.getItem(key);
    if (val !== null) return val;
  } catch (e) {}
  return null;
}

/**
 * Initializes tracking on the page load by capturing new URL params.
 * Will NOT overwrite existing stored values with empty/null.
 */
export function initTracking(): void {
  if (typeof window === "undefined") return;
  const searchParams = new URLSearchParams(window.location.search);

  TRACKING_KEYS.forEach((key) => {
    const value = searchParams.get(key);
    // Persist only if value is not null and not empty
    if (value !== null && value.trim() !== "") {
      setStoredValue(key, value.trim());
    }
  });
}

/**
 * Sanitizes a parameter value according to Digistore24 character constraints:
 * Accepts only letters, numbers, and the characters: . , _ -
 */
export function sanitizeDigistoreParam(value: string): string {
  if (!value) return "";
  // Remove everything that is NOT A-Za-z0-9.,_-
  return value.replace(/[^A-Za-z0-9.,_\-]/g, "");
}

/**
 * Checks if a string is purely numeric.
 */
function isNumeric(value: string): boolean {
  return /^\d+$/.test(value);
}

/**
 * Reconstructs a URL preserving and appending tracking query parameters.
 * Validates, sanitizes, and encodes individual elements.
 */
export function buildCheckoutUrl(baseHref: string): string {
  if (typeof window === "undefined") return baseHref;

  // Initialize tracking immediately to capture current URL params before reading storage
  initTracking();

  const [urlPart, queryPart] = baseHref.split("?");
  const baseParams = new URLSearchParams(queryPart || "");

  // 1. Determine base / default fallback for 'src'
  let src = baseParams.get("src") || "";
  const storedSrc = getStoredValue("src");
  if (storedSrc) {
    src = storedSrc;
  }
  src = sanitizeDigistoreParam(src).substring(0, 127);

  // 2. Load standard UTMs
  const utms: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((key) => {
    const val = getStoredValue(key);
    if (val && val.trim() !== "") {
      utms[key] = val.trim();
    }
  });

  // 3. Load identifiers (sids) with fallback to custom sub-ids
  let sid1 = getStoredValue("campaign_id") || getStoredValue("sid1") || "";
  let sid2 = getStoredValue("adset_id") || getStoredValue("sid2") || "";
  let sid3 = getStoredValue("ad_id") || getStoredValue("sid3") || "";
  let sid4 = getStoredValue("placement") || getStoredValue("sid4") || "";
  let sid5 = getStoredValue("sid5") || "";

  // Sanitize sids to ensure they match Digistore24 allowed characters
  sid1 = sanitizeDigistoreParam(sid1);
  sid2 = sanitizeDigistoreParam(sid2);
  sid3 = sanitizeDigistoreParam(sid3);
  sid4 = sanitizeDigistoreParam(sid4);
  sid5 = sanitizeDigistoreParam(sid5);

  // Truncate combined sids to 1000 characters total (Digistore24 limit)
  const combinedSidsLen = sid1.length + sid2.length + sid3.length + sid4.length + sid5.length;
  if (combinedSidsLen > 1000) {
    sid1 = sid1.substring(0, 200);
    sid2 = sid2.substring(0, 200);
    sid3 = sid3.substring(0, 200);
    sid4 = sid4.substring(0, 200);
    sid5 = sid5.substring(0, 200);
  }

  // 4. Construct encoded parts list
  const encodedParts: string[] = [];

  if (src) {
    encodedParts.push(`src=${encodeURIComponent(src)}`);
  }

  Object.entries(utms).forEach(([key, val]) => {
    encodedParts.push(`${key}=${encodeURIComponent(val)}`);
  });

  if (sid1) encodedParts.push(`sid1=${encodeURIComponent(sid1)}`);
  if (sid2) encodedParts.push(`sid2=${encodeURIComponent(sid2)}`);
  if (sid3) encodedParts.push(`sid3=${encodeURIComponent(sid3)}`);
  if (sid4) encodedParts.push(`sid4=${encodeURIComponent(sid4)}`);
  if (sid5) encodedParts.push(`sid5=${encodeURIComponent(sid5)}`);

  if (encodedParts.length === 0) {
    return urlPart;
  }

  return `${urlPart}?${encodedParts.join("&")}`;
}

/**
 * Decorates any URL's query parameters using the persisted tracking parameters.
 * Used for external page redirects (like the SEU-DOMINIO-UPSELL.com upsell redirects).
 */
export function decorateRedirectUrl(url: string): string {
  if (typeof window === "undefined") return url;

  // Initialize tracking immediately to capture current URL params before reading storage
  initTracking();

  const [baseUrl, queryUrl] = url.split("?");
  const searchParams = new URLSearchParams(queryUrl || "");

  TRACKING_KEYS.forEach((key) => {
    const urlVal = searchParams.get(key);
    // If the URL already has this parameter, keep it.
    if (urlVal && urlVal.trim() !== "") {
      return;
    }
    // Fallback to persisted tracking value if URL lacks it
    const storedVal = getStoredValue(key);
    if (storedVal && storedVal.trim() !== "") {
      searchParams.set(key, storedVal);
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

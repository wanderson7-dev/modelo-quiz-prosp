"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLayer } from "@/context/layer-provider";
import VSLMichael, { VSL_MICHAEL_ID } from "@/components/videos/vsl-michael";
import { ACH } from "@/libs/michael-quiz-data";
import { SEEDS, WINNERS, FINAL_ORDER, OFFER } from "@/libs/michael-offer-data";
import { pxTrack, getSid } from "@/utils/px-track";
import s from "./video.module.css";

// VSL (VTurb player, vertical 9:16)
const VSL = VSLMichael;
const VIDEO_ID = VSL_MICHAEL_ID;
// Seconds of VSL watched before the "Make your choice" seeds appear. 0 = always visible.
// (The old VSL used 797; the new one is shorter, so the seeds are shown from the start.)
const PITCH_TIME = 0;

type QuizState = { fromQuiz?: boolean; name?: string; balance?: number; unlocked?: string[] };

/* Picture with graceful fallback: real image when the file exists, otherwise the children. */
function Pic({ src, alt, className, children }: { src: string; alt: string; className: string; children?: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={className}>
      {children}
      {!failed && <img src={src} alt={alt} onError={() => setFailed(true)} />}
    </div>
  );
}

/* Seed card art: the seed image as background with the label and price over a dark gradient at the
   bottom; while the image is missing, a centered golden placeholder with a sprout. */
function SeedArt({ seed }: { seed: { amount: string; img: string } }) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      {!failed && <img src={"/offer/" + seed.img} alt={`Seed of Faith $${seed.amount}`} onError={() => setFailed(true)} />}
      <div className={failed ? s.seedFallback : s.seedOverlay}>
        {failed && <span className={s.em}>🌱</span>}
        <span className={s.lbl}>Seed of Faith</span>
        <span className={s.amt}>${seed.amount}</span>
      </div>
    </>
  );
}

const initials = (name: string) =>
  name.split(/[\s,]+/).filter(w => w && w !== "&").slice(0, 2).map(w => w[0]).join("").toUpperCase();

export default function Page() {

  // IMPORT CONTEXT DATA
  const { content, promoLink } = useLayer();
  const router = useRouter();

  // COMPONENT STATES
  const [visible, setVisible] = useState<boolean>(PITCH_TIME <= 0);
  const [quiz, setQuiz] = useState<QuizState | null>(null);
  const [today, setToday] = useState("");
  const [logoFailed, setLogoFailed] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  // dark page background while the offer is mounted (no light flash / overscroll)
  useEffect(() => {
    const el = document.documentElement, body = document.body;
    const prev = el.style.background, prevBody = body.style.background;
    el.style.background = "#050402";
    body.style.background = "#050402";
    return () => { el.style.background = prev; body.style.background = prevBody; };
  }, []);

  // HAND-OFF FROM THE QUIZ (name / balance / unlocked portals)
  useEffect(() => {
    try { setQuiz(JSON.parse(sessionStorage.getItem("michael_quiz") || "null")); } catch { /* noop */ }
    setToday(new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
  }, []);

  // VIDEO VERIFY (VTurb stores the resume position in localStorage)
  useEffect(() => {
    if (visible) return;
    const intervalId = setInterval(() => {
      const storedVideoTime = Number(localStorage.getItem(VIDEO_ID + "-resume"));
      if (storedVideoTime > PITCH_TIME) setVisible(true);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [visible]);

  // BACK REDIRECT
  useEffect(() => {
    history.pushState(null, "", location.href);
    const handlePopState = () => { router.push("/promo"); };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [promoLink, router]);

  const name = (quiz?.name || "").trim().toUpperCase();
  const fromQuiz = !!quiz?.fromQuiz;

  // Checkout link with the landing-page tracking params (UTMs, click ids) + sid/variant appended.
  // The original URL is kept verbatim (e.g. valueless flags like `hide_plans`); params are only added.
  const withTracking = (url: string) => {
    const extra = new URLSearchParams();
    try {
      const existing = new URLSearchParams(url.split("?")[1] || "");
      const q = new URLSearchParams(window.location.search);
      ["xtest", "xcat", "cat"].forEach(k => q.delete(k));
      q.forEach((v, k) => { if (v && !existing.has(k)) extra.set(k, v); });
    } catch { /* noop */ }
    extra.set("sid", getSid());
    extra.set("v", content);
    const qs = extra.toString();
    return qs ? url + (url.includes("?") ? "&" : "?") + qs : url;
  };
  // GUARANTEED CHECKOUT NAVIGATION. The UTMify pixel intercepts clicks on checkout links:
  // it calls preventDefault, waits for its own tracking request and only then navigates. On a
  // slow or blocked network that wait can hang and the tap looks dead. This capture listener
  // (document level, so it runs before UTMify's) gives the pixel a moment to fire and then
  // navigates itself if the page is still here.
  useEffect(() => {
    let leaving = false;
    const onUnload = () => { leaving = true; };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a.checkout-btn") as HTMLAnchorElement | null;
      if (!a || !a.href) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      pxTrack("checkout_click", content);
      window.setTimeout(() => {
        if (!leaving) window.location.href = a.href;
      }, 1200);
    };
    window.addEventListener("beforeunload", onUnload);
    window.addEventListener("pagehide", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      window.removeEventListener("pagehide", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [content]);

  // Renders a seed control as a link when a checkout URL exists, or as an inert button while it is empty.
  const SeedLink = ({ seed, className, children }: { seed: typeof SEEDS[number]; className: string; children: React.ReactNode }) =>
    seed.link ? (
      <a href={withTracking(seed.link)} className={`${className} checkout-btn`} data-amt={seed.amount}>{children}</a>
    ) : (
      <button type="button" className={`${className} checkout-btn`} data-amt={seed.amount}>{children}</button>
    );


  return (
    <>
      <div className={s.bg} aria-hidden="true">
        {!bgFailed && <img src={OFFER.background} alt="" onError={() => setBgFailed(true)} />}
      </div>

      <div className={s.wrap}>

        {!logoFailed && (
          <img src={OFFER.logo} alt="Time To Thrive" className={s.logo} onError={() => setLogoFailed(true)} />
        )}
        <h1 className={s.h1}>{name ? OFFER.headlineNamed(name) : OFFER.headline}</h1>
        <div className={s.sub}>Today is <b>{today}</b> – the first day of your new reality.</div>

        <div className={s.videobox}>
          <VSL />
        </div>


        {fromQuiz ? (
          <>
            <h2 className={s.h2}>🏆 Recent Winners</h2>
            <div className={s.winners}>
              {WINNERS.map(w => (
                <div key={w.name} className={s.winner}>
                  <Pic src={"/offer/" + w.img} alt={w.name} className={s.pic}>{initials(w.name)}</Pic>
                  <div className={s.wname}>{w.name}</div>
                </div>
              ))}
            </div>

            <h2 className={s.h2}>🏆 Your Unlocked Prosperity Portals:</h2>
            <div className={s.portals} lang="en">
              {FINAL_ORDER.map(k => (
                <div key={k} className={s.portal}>
                  <Pic src={"/achievements/" + ACH[k].img} alt={ACH[k].name} className={s.ptile}>{ACH[k].emoji}</Pic>
                  <span className={s.pname}>{ACH[k].name}</span>
                </div>
              ))}
            </div>

            <div className={s.warning}>
              <span className={s.wtitle}>{OFFER.warning.title}</span>
              If you feel you are <b>NOT ready</b> to have the next <b>6 months of your life completely changed</b> — by an abundance so unusual it will seem strange to those who know you — we recommend that you <b>ignore this message of choice</b>.
            </div>
          </>
        ) : (
          <>
            <div className={s.info}>
              <b>What you receive:</b> a personalized digital inspirational Script and the complete{" "}
              <b>Faith &amp; Abundance Blueprint</b> — a 200+ page biblical guide of prayers, scriptures,
              and daily declarations for every area of your life.
            </div>
            <div className={s.badges}>
              {OFFER.info.badges.map(b => <div key={b} className={s.badge}>{b}</div>)}
            </div>
            <div className={s.guarantee}>Backed by our 7-day money-back guarantee — see our <a href="/refund">Refund Policy</a>.</div>
          </>
        )}

        {visible ? (
          <>
            <h2 id="seeds" className={s.h2}>{name ? OFFER.chooseHeadNamed(name) : OFFER.chooseHead}</h2>
            <div className={s.seeds}>
              {SEEDS.map(seed => (
                <div key={seed.amount} className={s.seedBlock}>
                  {/* "checkout-btn" is read by the UTMify pixel (InitiateCheckout); keep the class name. */}
                  <SeedLink seed={seed} className={s.seedCard}>
                    <SeedArt seed={seed} />
                  </SeedLink>
                  <SeedLink seed={seed} className={s.seedCta}>{OFFER.seedCta(seed.amount)}</SeedLink>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className={s.waitNote}>Watch the message above until the end to receive your choice.</div>
        )}

        <footer className={s.footer}>
          <div className={s.footLinks}>
            {OFFER.footer.links.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
          </div>
          <div className={s.footLegal}>{OFFER.footer.delivery}</div>
          <div className={s.footDisc}>{OFFER.footer.disclaimer}</div>
        </footer>

      </div>

    </>
  );

};

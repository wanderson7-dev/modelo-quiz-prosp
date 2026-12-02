"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { useLayer } from "@/context/layer-provider";
import {
  QUESTIONS, tagFor, ACH, UNLOCK_AFTER, CLIPS, CLIP_ORDER,
  MEDIA_PATH, MEDIA_V, BGM_SRC, LOADING_STAGES,
} from "@/libs/michael-quiz-data";
import s from "./quiz.module.css";

// Page index of the VSL in app/page.tsx (the quiz occupies the pages before it)
const VSL_PAGE = 4;
const MUS_VOL = 0.10;

type Screen = "entrance" | "affirmation" | "question" | "loading";
type Modal = { key: string; mode: "ach" | "money" } | null;

const fmt = (n: number) =>
  "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nextKey = (k: string) => { const i = CLIP_ORDER.indexOf(k); return i >= 0 ? CLIP_ORDER[i + 1] : undefined; };
const clipSrc = (k: string) => MEDIA_PATH + k + ".mp4" + MEDIA_V;

function prime(el: HTMLVideoElement | null, key?: string) {
  if (!el || !key) return;
  el.src = clipSrc(key);
  try { el.load(); } catch { /* noop */ }
}

/* Achievement picture: real image from /public/achievements when present,
   emoji on a golden gradient otherwise. */
function AchPicture({ keyName, className }: { keyName: string; className: string }) {
  const [failed, setFailed] = useState(false);
  const a = ACH[keyName];
  return (
    <div className={className}>
      <span>{a.emoji}</span>
      {!failed && (
        <img src={"/achievements/" + a.img} alt="" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function Page() {

  // IMPORT CONTEXT DATA
  const { setPage } = useLayer();

  // FLOW STATE
  const [gate, setGate] = useState(true);
  const [screen, setScreen] = useState<Screen>("entrance");
  const [waiting, setWaiting] = useState(true);      // Michael is speaking: hide the controls
  const [showVid, setShowVid] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [kbOpen, setKbOpen] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const [nameInput, setNameInput] = useState("");
  const [numInput, setNumInput] = useState("");
  const [userName, setUserName] = useState("");
  const [current, setCurrent] = useState(0);
  const [balance, setBalance] = useState(0);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [modal, setModal] = useState<Modal>(null);

  const [loadPct, setLoadPct] = useState(0);
  const [loadStatus, setLoadStatus] = useState(LOADING_STAGES[0][1]);

  // MEDIA REFS
  const appRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const backdropRef = useRef<HTMLVideoElement>(null);
  const gateOpen = useRef(false);
  const vid0 = useRef<HTMLVideoElement>(null);
  const vid1 = useRef<HTMLVideoElement>(null);
  const musRef = useRef<HTMLAudioElement>(null);
  const audioCtx = useRef<AudioContext | null>(null);
  const musGain = useRef<GainNode | null>(null);
  const soundOn = useRef(false);
  const mutedRef = useRef(false);
  const vi = useRef(0);                                  // which player speaks next
  const speech = useRef<HTMLVideoElement | null>(null);  // player of the current speech (loading bar reads its duration)
  const answers = useRef<(string | number)[]>([]);
  const modalDone = useRef<(() => void) | null>(null);

  const vids = useCallback((i: number) => (i === 0 ? vid0.current : vid1.current), []);

  // dark page background while the funnel is mounted (no light flash / overscroll)
  useEffect(() => {
    const el = document.documentElement, body = document.body;
    const prev = el.style.background, prevBody = body.style.background;
    el.style.background = "#050402";
    body.style.background = "#050402";
    return () => { el.style.background = prev; body.style.background = prevBody; };
  }, []);

  // desktop only: ambient backdrop behind the column (never loaded on phones)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 761px)");
    const apply = () => setDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  /* ---------- real visible-area height (browser bar + keyboard) ----------
     On iPhone, focusing a field makes Safari shift the window up without changing
     the document size; without compensating offsetTop the app disappears. */
  useEffect(() => {
    let fullHeight = 0;
    const fix = () => {
      const vv = window.visualViewport;
      const h = vv ? vv.height : window.innerHeight;
      if (h > fullHeight) fullHeight = h;                 // tallest height seen = no keyboard
      const app = appRef.current;
      if (app) {
        app.style.setProperty("--vvh", h + "px");
        if (vv) app.style.top = vv.offsetTop + "px";
      }
      setKbOpen(fullHeight - h > 140);                   // lost more than 140px: keyboard is open
    };
    fix();
    const onOrient = () => setTimeout(() => { fullHeight = 0; fix(); }, 250);
    const onFocusIn = (e: FocusEvent) => {
      if ((e.target as HTMLElement)?.tagName !== "INPUT") return;
      setTimeout(() => {
        fix();
        const btn = (e.target as HTMLElement).parentElement?.querySelector("button");
        btn?.scrollIntoView({ block: "nearest" });
      }, 350);
    };
    const onFocusOut = () => setTimeout(() => { window.scrollTo(0, 0); fix(); }, 120);
    window.visualViewport?.addEventListener("resize", fix);
    window.visualViewport?.addEventListener("scroll", fix);
    window.addEventListener("orientationchange", onOrient);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.visualViewport?.removeEventListener("resize", fix);
      window.visualViewport?.removeEventListener("scroll", fix);
      window.removeEventListener("orientationchange", onOrient);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  /* ---------- background track ----------
     One continuous track at a fixed volume. Played through Web Audio so it can
     coexist with the voice on iPhone (which only allows one plain player and
     ignores volume set from code). */
  const musStart = useCallback(() => {
    const mus = musRef.current;
    if (!mus) return;
    soundOn.current = true;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC && !audioCtx.current) {
        audioCtx.current = new AC();
        musGain.current = audioCtx.current.createGain();
        musGain.current.gain.value = MUS_VOL;
        audioCtx.current.createMediaElementSource(mus).connect(musGain.current);
        musGain.current.connect(audioCtx.current.destination);
      }
      if (audioCtx.current?.state === "suspended") audioCtx.current.resume();
    } catch { /* noop */ }
    mus.volume = MUS_VOL;
    mus.play().catch(() => { });
  }, []);

  // if the phone pauses the track on a video switch, bring it back
  useEffect(() => {
    const id = setInterval(() => {
      const mus = musRef.current;
      if (soundOn.current && mus && mus.paused && !mus.error) mus.play().catch(() => { });
      if (soundOn.current && audioCtx.current?.state === "suspended") audioCtx.current.resume();
      // muted ambient loops get paused by the browser when the tab is hidden: bring them back too
      if (document.visibilityState === "visible") {
        const b = backdropRef.current;
        if (b && b.paused) b.play().catch(() => { });
        const l = loopRef.current;
        if (gateOpen.current && l && l.paused) l.play().catch(() => { });
      }
    }, 3000);
    return () => clearInterval(id);
  }, []);

  /* ---------- speech clips (two players: one speaks while the other preloads) ---------- */
  const playClip = useCallback((key: string | undefined, done?: () => void) => {
    if (!key) { setWaiting(false); done?.(); return; }
    const i = vi.current;
    const el = vids(i), other = vids(1 - i);
    if (!el) { setWaiting(false); done?.(); return; }
    setWaiting(true);
    speech.current = el;
    let over = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const finish = () => {
      if (over) return;
      over = true;
      if (timer) clearTimeout(timer);
      setShowVid(v => (v === i ? null : v));
      setWaiting(false);
      done?.();
    };
    el.onended = finish;
    el.onerror = finish;
    el.onloadedmetadata = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(finish, (el.duration + 4) * 1000);
    };
    timer = setTimeout(finish, 40000);
    if (!String(el.src || "").includes(key + ".mp4")) prime(el, key);   // preload missed: load now
    el.muted = mutedRef.current;
    el.currentTime = 0;
    setShowVid(i);
    const p = el.play();
    if (p && p.catch) p.catch(finish);
    if (other) { other.pause(); prime(other, nextKey(key)); }           // next one starts loading
    vi.current = 1 - i;
  }, [vids]);

  // the first clip loads while the person reads the gate
  useEffect(() => { prime(vid0.current, CLIPS.entrance); }, []);

  // leaving the quiz (VSL page): stop every sound
  useEffect(() => () => {
    [vid0.current, vid1.current, loopRef.current, musRef.current].forEach(m => { try { m?.pause(); } catch { /* noop */ } });
    try { audioCtx.current?.close(); } catch { /* noop */ }
  }, []);

  /* ---------- flow ---------- */
  const openGate = () => {
    setGate(false);
    gateOpen.current = true;
    loopRef.current?.play().catch(() => { });
    musStart();
    playClip(CLIPS.entrance);
  };

  const toggleSound = () => {
    const m = !mutedRef.current;
    mutedRef.current = m;
    setMuted(m);
    [vid0.current, vid1.current].forEach(v => { if (v) v.muted = m; });
    soundOn.current = !m;
    if (musGain.current) musGain.current.gain.value = m ? 0 : MUS_VOL;
    if (musRef.current) musRef.current.muted = m;
  };

  const startJourney = () => {
    const v = nameInput.trim();
    if (!v) return;
    setUserName(v);
    (document.activeElement as HTMLElement | null)?.blur();
    setScreen("affirmation");
    playClip(CLIPS.affirm);
  };

  const showQuestion = useCallback((idx: number) => {
    setCurrent(idx);
    setNumInput("");
    setScreen("question");
    playClip(CLIPS["q" + idx]);
  }, [playClip]);

  const startAffirmation = () => showQuestion(0);

  const gotoOffer = useCallback(() => {
    try { sessionStorage.setItem("michael_quiz", JSON.stringify({ fromQuiz: true, name: userName, balance, unlocked })); } catch { /* noop */ }
    setPage(VSL_PAGE);
  }, [userName, balance, unlocked, setPage]);

  const startLoading = useCallback(() => {
    setScreen("loading");
    setLoadPct(0);
    setLoadStatus(LOADING_STAGES[0][1]);
    playClip(CLIPS.loading);
  }, [playClip]);

  // loading bar runs for the duration of the v8 clip (12s fallback)
  useEffect(() => {
    if (screen !== "loading") return;
    let elapsed = 0;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;
    const timer = setInterval(() => {
      elapsed += 160;
      const d = speech.current?.duration;
      const total = d && isFinite(d) ? d * 1000 : 12000;
      const pct = Math.min(100, elapsed / total * 100);
      for (let i = LOADING_STAGES.length - 1; i >= 0; i--) {
        if (pct >= LOADING_STAGES[i][0]) { setLoadStatus(LOADING_STAGES[i][1]); break; }
      }
      setLoadPct(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setLoadStatus("Your Divine Manifestation Script is ready ✦");
        doneTimer = setTimeout(gotoOffer, 1200);
      }
    }, 160);
    return () => { clearInterval(timer); if (doneTimer) clearTimeout(doneTimer); };
  }, [screen, gotoOffer]);

  const advance = useCallback(() => {
    const next = current + 1;
    if (next >= QUESTIONS.length) startLoading(); else showQuestion(next);
  }, [current, startLoading, showQuestion]);

  const afterAnswer = () => {
    const key = UNLOCK_AFTER[current];
    if (key) {
      (document.activeElement as HTMLElement | null)?.blur();
      modalDone.current = advance;
      setModal({ key, mode: "ach" });
    } else {
      advance();
    }
  };

  const answerNumber = () => {
    if (numInput === "") return;
    const v = parseFloat(numInput) || 0;
    answers.current[current] = v;
    setBalance(v * 101);
    afterAnswer();
  };

  const answerChoice = (opt: string) => {
    answers.current[current] = opt;
    afterAnswer();
  };

  const modalClick = () => {
    if (!modal) return;
    if (modal.mode === "ach") {
      const key = modal.key;
      setUnlocked(u => (u.includes(key) ? u : [...u, key]));
      if (key === "abundance") { setModal({ key, mode: "money" }); return; }
    }
    setModal(null);
    const done = modalDone.current;
    modalDone.current = null;
    done?.();
  };

  /* ---------- render helpers ---------- */
  const personalize = (t: string) => t.replaceAll("[NAME]", userName || "friend");
  const q = QUESTIONS[current];
  const energyPct = Math.round(((current + 1) / QUESTIONS.length) * 100);
  const progress = screen === "loading" ? 100 : screen === "question" ? (current / QUESTIONS.length) * 100 : 0;
  const hudOn = screen === "question";

  const appClass = [s.app, waiting ? s.waiting : "", kbOpen ? s.kbOpen : ""].join(" ");

  return (
    <>
    {desktop && (
      <div className={s.backdrop} aria-hidden="true">
        <video ref={backdropRef} src={clipSrc("loop")} muted loop autoPlay playsInline preload="auto" />
      </div>
    )}
    <div ref={appRef} className={appClass}>

      <div className={s.stage}>
        <video ref={loopRef} src={clipSrc("loop")} muted loop playsInline preload="auto" />
        <video ref={vid0} className={`${s.speech} ${showVid === 0 ? s.speechShow : ""}`} playsInline preload="auto" />
        <video ref={vid1} className={`${s.speech} ${showVid === 1 ? s.speechShow : ""}`} playsInline preload="auto" />
        <audio ref={musRef} src={BGM_SRC} loop preload="auto" />
      </div>
      <div className={s.scrimTop} />
      <div className={s.scrimBottom} />
      <div className={s.progressWrap}><div className={s.progressBar} style={{ width: progress + "%" }} /></div>

      {!gate && (
        <button type="button" className={s.soundbtn} onClick={toggleSound} aria-label="sound">
          {muted ? "🔇" : "🔊"}
        </button>
      )}

      <div className={`${s.hud} ${hudOn ? s.hudOn : ""}`}>
        <div className={s.hello}>Hello, {userName} — your journey has begun...</div>
        <div className={s.balLabel}>Account Balance</div>
        <div className={s.balValue}>{fmt(balance)}</div>
        <div className={s.energyRow}>
          <span>Your energy is aligning with the divine...</span>
          <span>{energyPct}%</span>
        </div>
        <div className={s.energyTrack}><div className={s.energyFill} style={{ width: energyPct + "%" }} /></div>
        <div className={s.strip}>
          {unlocked.map(k => <AchPicture key={k} keyName={k} className={s.thumb} />)}
        </div>
      </div>

      {waiting && !gate && screen !== "loading" && (
        <div className={s.speaking}>Archangel Michael is speaking<i /><i /><i /></div>
      )}

      <div className={s.panel}>

        {screen === "entrance" && (
          <div className={s.revealable}>
            <div className={s.lead}>
              God does not bring you here by accident.<br />
              <span className={s.big}>Type your name below and step into what was prepared for you.</span>
            </div>
            <input
              type="text"
              className={s.input}
              placeholder="Your name"
              autoComplete="off"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); startJourney(); } }}
            />
            <button type="button" className={s.cta} onMouseDown={e => e.preventDefault()} onClick={startJourney}>BEGIN</button>
          </div>
        )}

        {screen === "affirmation" && (
          <div className={s.revealable}>
            <div className={s.vow}>
              <div className={s.note}>Repeat this phrase out loud:</div>
              <div className={s.phrase}>&quot;The life of my dreams begins with my choice.&quot;</div>
              <div className={s.note}>Only click continue after repeating it out loud.</div>
            </div>
            <button type="button" className={s.cta} onClick={startAffirmation}>Continue Journey</button>
          </div>
        )}

        {screen === "question" && (
          <div key={current} className={s.enter}>
            <div className={s.tag}>{tagFor(current)}</div>
            <div className={s.question}>{personalize(q.text)}</div>
            <div className={s.revealable}>
              {q.type === "number" ? (
                <>
                  <input
                    type="number"
                    inputMode="decimal"
                    className={s.input}
                    placeholder={q.placeholder}
                    value={numInput}
                    onChange={e => setNumInput(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); answerNumber(); } }}
                  />
                  <button type="button" className={s.cta} onMouseDown={e => e.preventDefault()} onClick={answerNumber}>Continue</button>
                </>
              ) : (
                <div className={s.options}>
                  {q.options.map(opt => (
                    <button key={opt} type="button" className={s.opt} onClick={() => answerChoice(opt)}>{opt}</button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {screen === "loading" && (
          <div className={s.enter}>
            <div className={s.lt}>{userName}, your Divine Manifestation Script is being created...</div>
            <div className={s.loadStatus}>{loadStatus}</div>
            <div className={s.loadTrack}><div className={s.loadFill} style={{ width: loadPct + "%" }} /></div>
            <div className={s.loadPct}>{Math.floor(loadPct)}%</div>
          </div>
        )}

      </div>

      {gate && (
        <div className={s.gate}>
          {logoFailed ? (
            <div className={s.gateBrand}>Time To Thrive</div>
          ) : (
            <img src="/logos/michael.png" alt="Time To Thrive" className={s.gateLogo} onError={() => setLogoFailed(true)} />
          )}
          <div className={s.gateT}>A message from Archangel Michael<br />is waiting for you</div>
          <button type="button" className={s.gateBtn} onClick={openGate}>▶ TAP TO BEGIN</button>
          <div className={s.gateS}>Turn your sound on 🔊</div>
        </div>
      )}

      {modal && (
        <div className={s.overlay}>
          <div className={s.modalcard}>
            {modal.mode === "ach" ? (
              <>
                <div className={s.modaltop}>✓ &nbsp;UNLOCKED! &nbsp;✦</div>
                <AchPicture keyName={modal.key} className={s.achimg} />
                <div className={s.achname}>{ACH[modal.key].name}</div>
                {modal.key === "mult" ? (
                  <>
                    <div className={s.achsub}>{userName}, today I&apos;m adding 100x more to your account — do you believe?</div>
                    <div className={s.balbox}>New Balance: {fmt(balance)}</div>
                  </>
                ) : (
                  <div className={s.achsub}>{ACH[modal.key].sub}</div>
                )}
                <button type="button" className={s.cta} onClick={modalClick}>{ACH[modal.key].btn}</button>
              </>
            ) : (
              <>
                <div className={s.modaltop}>💰 &nbsp;Money</div>
                <div className={`${s.achname} ${s.achnameBig}`}>{userName}</div>
                <div className={s.achsub}>Your manifestation potential depends on your choice. Think big to manifest big things — you are the size of your courage.</div>
                <button type="button" className={s.cta} onClick={modalClick}>Continue Journey</button>
              </>
            )}
          </div>
        </div>
      )}

    </div>
    </>
  );

};

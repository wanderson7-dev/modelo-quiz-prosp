import Script from "next/script";

// VTurb / ConverteAI player for the Archangel Michael offer (vertical 9:16).
export const VSL_MICHAEL_ID = "6abea1d060218bc6eafa6883";
const ACCOUNT_ID = "e47d2695-e7da-47cf-a7a5-1f9da5313774";

export default function VSLMichael() {
  return (
    <>
      <Script
        src={`https://scripts.converteai.net/${ACCOUNT_ID}/players/${VSL_MICHAEL_ID}/v4/player.js`}
        strategy="afterInteractive"
      />
      <vturb-smartplayer
        id={`vid-${VSL_MICHAEL_ID}`}
        style={{
          display: "block",
          margin: "0 auto",
          width: "100%",
          maxWidth: "400px",
          "--player-border-radius": "12px",
        }}
      >
        {/* keeps the 9:16 space reserved while the player script loads */}
        <div
          className="vturb-player-placeholder"
          style={{ position: "relative", width: "100%", padding: "178.2178% 0 0", zIndex: 0, backgroundColor: "black" }}
        />
      </vturb-smartplayer>
    </>
  );
}

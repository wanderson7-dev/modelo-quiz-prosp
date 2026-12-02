# quiz-prosp — Archangel Michael quiz funnel

Next.js 16 funnel: full-screen video quiz (Archangel Michael) → offer page with VTurb VSL.
Traffic is filtered by a cloaker (`middleware.ts` + `utils/get-user-layer.ts`): bots, blocked
countries and visitors without the campaign parameter get the safe page ("The Sacred Prayer").

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/?xtest=<local test param>` (the value is `localTestParam` in `middleware.ts`)
to bypass the cloaker and see the funnel. Without parameters you get the safe page.

## Structure

| Path | What |
|---|---|
| `components/pages/black/michael/quiz.tsx` | Gate, name, vow, 20 questions, achievements, loading |
| `components/pages/black/michael/video.tsx` | Offer page: headline, VSL, winners, portals, warning, seeds, footer |
| `libs/michael-quiz-data.ts` | Quiz questions, achievements, video→step map |
| `libs/michael-offer-data.ts` | Seeds (checkout links), winners, offer texts |
| `components/white-page.tsx` | Safe page shown to filtered traffic |
| `context/layer-provider.tsx` | Funnel page state, balances, checkout links |
| `public/videos/michael/` | `loop.mp4` + `v1`…`v8` speech clips |
| `public/offer/` | Seed card images (optional: winners, background) |
| `public/achievements/` | Optional achievement images (emoji fallback) |

## Variant & params

Single variant `michael`. Campaign params → cookie are mapped in `middleware.ts`.
UTMify pixel id per variant lives in `components/header-script.tsx`.

## Pending

- Seed checkout links (`SEEDS[].link` in `libs/michael-offer-data.ts`) — empty until the new checkout is ready.
- Optional media: `public/songs/bgm.mp3` (quiz background track), achievement images, winner photos.
- Footer routes `/terms`, `/privacy`, `/refund`, `/support` do not exist yet.

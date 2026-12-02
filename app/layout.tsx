import HeaderScript from "@/components/header-script";
import AccessDenied from "@/components/access-denied";
import { getUserLayer } from "@/utils/get-user-layer";
import { LayerProvider } from "@/context/layer-provider";
import { Red_Hat_Display } from "next/font/google";
import { headers, cookies } from "next/headers";
import "@/app/globals.css";


const redHatDisplay = Red_Hat_Display({
  variable: "--font-red-hat-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

import MicrosoftClarity from "@/components/microsoft-clarity";
import Tracker from "@/components/tracker";
import { PX_ENDPOINT } from "@/utils/px-endpoint";
import { after } from "next/server";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // ENVIRONMENT VERIFY
  const isProduction = process.env.NODE_ENV === 'production';

  // GET DOMAIN ID
  const cks = await cookies();
  const hdrs = await headers();
  const host = hdrs.get('x-host') || '';
  const catParam = cks.get('xcat_valid');
  const rawContent = catParam?.value || 'michael';
  const content = ['michael'].includes(rawContent) ? rawContent : 'michael';
  const params = hdrs.get('x-params') || '';

  // DASHBOARD BYPASS (analytics panel skips the cloaker gate; data is protected by DASHBOARD_KEY on the stats API)
  let pathname = '';
  try { pathname = new URL(hdrs.get('x-url') || '').pathname; } catch { }
  if (pathname.startsWith('/dashboard')) {
    return (
      <html lang="es">
        <body className={`${redHatDisplay.variable} antialiased`} suppressHydrationWarning>
          {children}
        </body>
      </html>
    );
  }

  // GET USER LAYER
  const userLayer = await getUserLayer({ cks, hdrs });

  // TRACK BLOCKED / FILTERED TRAFFIC (server-side → central collector at PX_ENDPOINT).
  // This traffic never runs the client tracker (bots/whitepage/gray), so we emit here.
  // layer 1 = whitepage (bot/país/sem params) · layer 2 = cinza (desktop/idioma/navegador/IP)
  if ((userLayer.layer === 1 || userLayer.layer === 2) && PX_ENDPOINT.startsWith('http')) {
    let campaign = '';
    try {
      const sp = new URLSearchParams(params);
      campaign = sp.get('utm_campaign') || sp.get('utm_source') || sp.get('utm_medium') || '';
    } catch { }
    const payload = JSON.stringify({ e: 'denied', r: userLayer.reason, lyr: userLayer.layer, cmp: campaign });
    after(() =>
      fetch(PX_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: payload,
      }).catch(() => { })
    );
  }

  // LAYER 1 (whitepage): serve the safe page directly as React — no iframe, no funnel
  // scripts/styles — so crawlers (facebookexternalhit/Googlebot) get the full content.
  if (userLayer.layer === 1) {
    return (
      <html lang="en">
        <head>
          <title>The Sacred Prayer – Daily Prayer App for Christians</title>
          <meta name="description" content="The Sacred Prayer is a daily spiritual companion: Scripture-anchored prayers, biblical teachings and daily reflections, delivered through a secure online app. One-time payment, 60-day money-back guarantee." />
          <meta name="theme-color" content="#0A0F1E" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
        </head>
        <body className={`${redHatDisplay.variable} antialiased`} style={{ margin: 0, background: "#0A0F1E" }} suppressHydrationWarning>
          <AccessDenied />
          {isProduction && <MicrosoftClarity layer={userLayer.layer} reason={userLayer.reason} />}
        </body>
      </html>
    );
  }

  // BODY CLASS
  const bodyClassName = `flex flex-col min-w-[350px] min-h-svh max-h-svh items-center select-none ${redHatDisplay.variable} antialiased`;

  return (
    <html lang="es">
      <head>
        <title>Time To Thrive</title>
        <meta name="description" content="A message from Archangel Michael is waiting for you. Type your name and step into what was prepared for you." />
        <meta name="theme-color" content="#050402" />
        <link rel="preconnect" href="https://scripts.converteai.net" />
        <link rel="preconnect" href="https://cdn.converteai.net" />
        <link rel="dns-prefetch" href="https://scripts.converteai.net" />
        <link rel="dns-prefetch" href="https://cdn.converteai.net" />
        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-subids
          async
          defer
        ></script>
        {isProduction && <HeaderScript content={content} />}
        {isProduction && <MicrosoftClarity layer={userLayer.layer} reason={userLayer.reason} />}
      </head>
      <body className={bodyClassName} suppressHydrationWarning>
        <LayerProvider
          host={host}
          layer={userLayer.layer}
          params={params}
          content={content}
        >
          <Tracker />
          {children}
        </LayerProvider>
      </body>
    </html>
  );

};
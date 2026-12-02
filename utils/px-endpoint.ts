// Central analytics collector endpoint.
// Points to the sevem-real-profit dashboard project. Configure via env:
//   NEXT_PUBLIC_PX_ENDPOINT=https://SEU-DOMINIO-SEVEM.com/api/px
// Falls back to same-origin "/api/px" if unset (no data leaves this app).
export const PX_ENDPOINT =
  process.env.NEXT_PUBLIC_PX_ENDPOINT || "/api/px";

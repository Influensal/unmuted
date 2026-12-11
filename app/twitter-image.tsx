import { renderOgCard } from "@/lib/og-card";

export const alt =
  "Unmuted Studio. Be known by Demo Day. A content team for YC founders.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard(size);
}

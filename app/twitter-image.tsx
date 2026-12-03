import { renderOgCard } from "@/lib/og-card";

export const alt =
  "Unmuted. You raised. Now get known. Content for B2B founders who just raised.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard(size);
}

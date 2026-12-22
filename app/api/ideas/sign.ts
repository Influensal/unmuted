/* Proof that a set of ideas came from our own /api/ideas. Without it, anyone could use
   the "email me these" form to send their own text to a stranger from our address. */
import { createHmac, timingSafeEqual } from "node:crypto";

const key = () => process.env.PILOT_WRITER_TOKEN || (process.env.NODE_ENV !== "production" ? "dev" : null);

export function signIdeas(ideas: unknown): string | null {
  const k = key();
  return k && createHmac("sha256", k).update(`ideas:${JSON.stringify(ideas)}`).digest("hex");
}

export function ideasAreOurs(ideas: unknown, sig: unknown): boolean {
  const want = signIdeas(ideas);
  if (!want || typeof sig !== "string" || sig.length !== want.length) return false;
  return timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}

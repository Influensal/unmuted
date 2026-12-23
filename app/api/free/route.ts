/* POST /api/free: someone asks for a free file. Saves their name and email, then sends the
   file back to the same page. No email is sent, here or anywhere else. */
import { SLUG } from "../_pilot/shared";
import { openFile } from "./store";

const txt = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "");
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  // Only this website's own form may use this.
  const origin = req.headers.get("origin");
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== req.headers.get("host"))) return fail("Please use the form on the page.", 403);
  let b: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 2000) return fail("Something went wrong. Please try again.", 400);
    b = JSON.parse(raw) as Record<string, unknown>;
    if (!b || typeof b !== "object") throw new Error();
  } catch {
    return fail("Something went wrong. Please try again.", 400);
  }
  const slug = txt(b.slug, 80), name = txt(b.name, 80), email = txt(b.email, 200);
  // A hidden box people never see. Bots fill it in.
  if (txt(b.website, 50)) return fail("Something went wrong. Please try again.", 400);
  if (!SLUG.test(slug)) return fail("That file isn't here any more.", 404);
  if (!name) return fail("Add your name.", 400);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email)) return fail("That email doesn't look right.", 400);

  const r = await openFile(slug, name, email);
  if (!r.ok || !r.data) return fail("That didn't work. Please try again in a minute.", 502);
  if (!r.data.ok || !r.data.file) return r.data.error === "details" ? fail("Check your name and email.", 400) : fail("That file isn't here any more.", 404);
  return Response.json({ ok: true, file: r.data.file }, { headers: { "Cache-Control": "no-store" } });
}

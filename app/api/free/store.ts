/* Talks to the agent's database for the free files. Two functions only:
   loop_page       the opening screen of an approved file (public, never the file itself)
   loop_open_file  saves the name and email, then returns the file (needs PILOT_WRITER_TOKEN)
   Outside production it never touches the live database: it uses LOOP_TEST_DB on this
   computer, or nothing. */
import { PLAN_DB, PLAN_KEY, SLUG } from "../_pilot/shared";

export type Open = { h1: string; em: string; sub: string; button: string };
export type FreeFile = {
  fields: { key: string; lead: string; placeholder: string }[];
  steps: { title: string; how: string; text: string; new_chat: boolean }[];
  after: string;
  skill: { path: string; say: string; text: string } | null;
  misses: string;
};

function where(): { url: string; token: string | undefined } | null {
  if (process.env.NODE_ENV === "production") return { url: PLAN_DB, token: process.env.PILOT_WRITER_TOKEN };
  const url = process.env.LOOP_TEST_DB ?? "";
  return /^http:\/\/127\.0\.0\.1:\d+$/.test(url) ? { url, token: process.env.LOOP_TEST_TOKEN } : null;
}

async function call<T>(fn: string, args: Record<string, unknown>): Promise<{ ok: true; data: T | null } | { ok: false }> {
  const w = where();
  if (!w) return { ok: false };
  try {
    const r = await fetch(`${w.url}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: PLAN_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
    });
    if (!r.ok) {
      console.error(`${fn} failed: ${r.status}`);
      return { ok: false };
    }
    return { ok: true, data: (await r.json()) as T | null };
  } catch {
    return { ok: false };
  }
}

/** null: there is no such page. "down": the database didn't answer. */
export async function openPage(slug: string): Promise<Open | null | "down"> {
  if (!SLUG.test(slug)) return null;
  const r = await call<{ open: Open | null }>("loop_page", { p_slug: slug });
  if (!r.ok) return "down";
  return r.data?.open?.h1 ? r.data.open : null;
}

export async function openFile(slug: string, name: string, email: string) {
  const token = where()?.token;
  if (!token) return { ok: false as const };
  return call<{ ok: boolean; error?: string; file?: FreeFile }>("loop_open_file", { p_token: token, p_slug: slug, p_name: name, p_email: email });
}

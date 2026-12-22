/* POST /api/ideas/email: "email me these, plus a script for the first one".

   Saves the request with save_idea_lead (docs/ideas-email.md) and the agent sends the one
   email. Development never touches the live database: it only pretends. The form is hidden
   on the live site until IDEAS_EMAIL=1 is set, once the agent can send. */
import { pilotRpc, pingAgent } from "../../_pilot/shared";
import { ideasAreOurs } from "../sign";

const txt = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return fail("Something went wrong. Please try again.", 400);
  }
  const email = txt(b.email, 200);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(email)) return fail("That email doesn't look right.", 400);
  if (!ideasAreOurs(b.ideas, b.sig)) return fail("Please get your ideas again, then try once more.", 400);

  if (process.env.NODE_ENV !== "production") return Response.json({ ok: true, sample: true });
  if (process.env.IDEAS_EMAIL !== "1") return fail("This isn't available right now.", 503);

  const saved = await pilotRpc("save_idea_lead", {
    p_email: email,
    p_building: txt(b.building, 600),
    p_reach: txt(b.reach, 300),
    p_ideas: b.ideas,
  });
  if (saved === null) return fail("That didn't work. Please try again in a minute.", 502);
  await pingAgent();
  return Response.json({ ok: true });
}

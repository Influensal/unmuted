/* Older success link. Checkouts opened before the pilot page existed send founders here
   after paying; it forwards them to their pilot page at /welcome/<checkout id>. */
import { SESSION_ID, SITE } from "../../_pilot/shared";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("session_id") || "";
  if (SESSION_ID.test(id)) return Response.redirect(`${SITE}/welcome/${id}`, 303);
  return Response.redirect(`${SITE}/pilot`, 303);
}

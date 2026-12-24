/* What visitors can see. In development everything shows, finished or not.

   LEGAL_DRAFT: Terms and Privacy still have blanks (business name, address, law, how long
   data is kept). While true, live visitors get "not found" and nothing links to them.
   Set it to false once Abhinav has filled in LEGAL in components/LegalPage.tsx and
   approved the wording.

   The ideas page needs ANTHROPIC_API_KEY, and links to Privacy, so it waits for both.
   The key is read when the site is built: redeploy after adding it on Vercel. */
const DEV = process.env.NODE_ENV !== "production";

export const LEGAL_DRAFT = true;
export const SHOW_LEGAL = DEV || !LEGAL_DRAFT;
export const SHOW_IDEAS = DEV || (!LEGAL_DRAFT && !!process.env.ANTHROPIC_API_KEY);

const HIDDEN = new Set([...(SHOW_LEGAL ? [] : ["/terms", "/privacy"]), ...(SHOW_IDEAS ? [] : ["/ideas"])]);
export const isShown = (path: string) => !HIDDEN.has(path);

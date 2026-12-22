"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { LINKS } from "@/lib/offer";
import Chevron from "./Chevron";

type Idea = { angle: string; first_line: string; why: string };

const field = "mt-3 block w-full rounded-[16px] px-4 py-3.5 text-[1rem] leading-relaxed outline-none focus-visible:outline-2 focus-visible:outline-offset-2";
const fieldStyle = { background: "var(--ghost)", color: "var(--fg)", boxShadow: "inset 0 0 0 1px var(--ghost-line)", outlineColor: "var(--accent)" };

/* shown after the ideas, never before them: one email, with a script for the first idea */
function EmailMe({ ideas, sig, about }: { ideas: Idea[]; sig: string; about: Record<string, string> }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "sample">("idle");
  const [error, setError] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("busy");
    setError("");
    try {
      const r = await fetch("/api/ideas/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, ideas, sig, building: about.building, reach: about.reach }),
      });
      const j = (await r.json()) as { ok: boolean; error?: string; sample?: boolean };
      if (!j.ok) throw new Error(j.error);
      track("ideas_email");
      setState(j.sample ? "sample" : "done");
    } catch (err) {
      setError((err instanceof Error && err.message) || "That didn't work. Please try again.");
      setState("idle");
    }
  }

  return (
    <div className="mt-8 rounded-[24px] p-7 sm:p-9" style={{ background: "var(--accent-soft)", boxShadow: "inset 0 0 0 1px var(--accent-line)" }}>
      {state === "done" || state === "sample" ? (
        <p role="status" className="leading-relaxed">
          <span className="font-medium">On its way.</span> Your ideas and the script will be in your inbox soon.
          {state === "sample" && <span className="mt-2 block text-[0.88rem]" style={{ color: "var(--accent)" }}>Dev only: nothing was saved or sent.</span>}
        </p>
      ) : (
        <form onSubmit={send}>
          <label htmlFor="ideas-email" className="up-display block text-[1.4rem]" style={{ lineHeight: 1.2 }}>
            Want a script for the first one?
          </label>
          <p className="mt-3 leading-relaxed" style={{ color: "var(--mute)" }}>
            We&rsquo;ll email you all three ideas and a 30-second script you can film on your phone. One email, no list.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input id="ideas-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" className="block w-full flex-1 rounded-full px-5 py-3.5 text-[1rem] outline-none focus-visible:outline-2 focus-visible:outline-offset-2" style={fieldStyle} />
            <button type="submit" disabled={state === "busy"} className="up-btn up-btn-light justify-center px-6 py-3.5 disabled:opacity-70">{state === "busy" ? "Sending…" : "Email me these"}</button>
          </div>
          <p role="alert" className="mt-4 text-[0.92rem] empty:hidden" style={{ color: "var(--accent)" }}>{error}</p>
          <p className="mt-4 text-[0.85rem]" style={{ color: "var(--mute)" }}>We keep your email and answers so we can send this.</p>
        </form>
      )}
    </div>
  );
}

export default function IdeasTool({ canEmail }: { canEmail: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [sample, setSample] = useState(false);
  const [copied, setCopied] = useState(-1);
  const [sig, setSig] = useState("");
  const [about, setAbout] = useState<Record<string, string>>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const typed = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(typed),
      });
      const j = (await r.json()) as { ok: boolean; error?: string; ideas?: Idea[]; sample?: boolean; sig?: string | null };
      if (!j.ok || !j.ideas) throw new Error(j.error);
      track("ideas_shown");
      setSig(j.sig ?? "");
      setAbout(typed);
      setIdeas(j.ideas);
      setSample(!!j.sample);
      setCopied(-1);
    } catch (err) {
      setError((err instanceof Error && err.message) || "That didn't work. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copy(i: number) {
    try {
      await navigator.clipboard.writeText(ideas[i].first_line);
      setCopied(i);
    } catch {
      setError("Your browser blocked copying. Select the text instead.");
    }
  }

  return (
    <div className="mx-auto max-w-[760px]">
      <form onSubmit={submit} className="up-card rounded-[28px] p-7 sm:p-10">
        <label className="block font-medium">
          What are you building, and for who?
          <textarea name="building" required minLength={15} maxLength={600} rows={3} className={field} style={fieldStyle} placeholder="One or two lines, the way you'd say it out loud" />
        </label>
        <label className="mt-7 block font-medium">
          Who do you want to notice you?
          <input name="reach" maxLength={300} className={field} style={fieldStyle} placeholder="Heads of finance, seed investors, engineers" />
        </label>
        <label className="mt-7 block font-medium">
          Paste something you wrote <span className="font-normal" style={{ color: "var(--mute)" }}>(optional)</span>
          <textarea name="writing" maxLength={3000} rows={4} className={field} style={fieldStyle} placeholder="Your LinkedIn About or an old post, so the ideas sound like you" />
        </label>
        <button type="submit" disabled={busy} className="up-btn up-btn-light mt-8 w-full justify-center px-6 py-4 disabled:opacity-70 sm:w-auto">
          {busy ? "Writing your ideas…" : <>Get three ideas <Chevron /></>}
        </button>
        <p role="alert" className="mt-4 text-[0.92rem] empty:hidden" style={{ color: "var(--accent)" }}>{error}</p>
        <p className="mt-4 text-[0.85rem]" style={{ color: "var(--mute)" }}>
          Written by AI from what you type. We don&rsquo;t save it unless you ask us to email you. <Link href="/privacy" className="up-link underline underline-offset-4">Privacy</Link>
        </p>
      </form>

      <div aria-live="polite">
        {ideas.length > 0 && (
          <>
            {sample && (
              <p className="mt-10 rounded-[16px] px-5 py-4 text-[0.92rem]" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                Dev sample: these three are fixed. Real ideas need the Claude API key.
              </p>
            )}
            <ol className="mt-8 grid gap-5">
              {ideas.map((x, i) => (
                <li key={i} className="up-card rounded-[24px] p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-[0.95rem]" style={{ color: "var(--mute)" }}>{x.angle}</h2>
                    <button type="button" onClick={() => copy(i)} className="up-btn up-btn-ghost shrink-0 px-4 py-2 text-[0.85rem]">{copied === i ? "Copied" : "Copy"}</button>
                  </div>
                  <p className="up-display mt-4 text-[1.4rem] sm:text-[1.6rem]" style={{ lineHeight: 1.2 }}>{x.first_line}</p>
                  <p className="mt-4 leading-relaxed" style={{ color: "var(--mute)" }}>{x.why}</p>
                </li>
              ))}
            </ol>
            {canEmail && sig && <EmailMe key={sig} ideas={ideas} sig={sig} about={about} />}
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[26rem] leading-relaxed">Want these written, filmed and posted for you?</p>
              <Link href={LINKS.pilot} className="up-btn up-btn-light px-6 py-3.5">See the pilot <Chevron /></Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

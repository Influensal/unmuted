"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { LINKS } from "@/lib/offer";
import Chevron from "./Chevron";

type Idea = { angle: string; first_line: string; why: string };

const field = "mt-3 block w-full rounded-[16px] px-4 py-3.5 text-[1rem] leading-relaxed outline-none focus-visible:outline-2 focus-visible:outline-offset-2";
const fieldStyle = { background: "var(--ghost)", color: "var(--fg)", boxShadow: "inset 0 0 0 1px var(--ghost-line)", outlineColor: "var(--accent)" };

export default function IdeasTool() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [sample, setSample] = useState(false);
  const [copied, setCopied] = useState(-1);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(f)),
      });
      const j = (await r.json()) as { ok: boolean; error?: string; ideas?: Idea[]; sample?: boolean };
      if (!j.ok || !j.ideas) throw new Error(j.error);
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
          Written by AI from what you type. We don&rsquo;t save it. <Link href="/privacy" className="up-link underline underline-offset-4">Privacy</Link>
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

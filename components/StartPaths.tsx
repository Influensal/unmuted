"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import StartForm from "./StartForm";
import { PILOT, TODO, CTA, usd } from "@/lib/offer";

type Path = "pilot" | "call";

const ON_THE_CALL = [
  "We look at what you're posting today, if anything.",
  "We map your first month: topics, formats, channels.",
  "You decide. No follow-up emails if it's a no.",
];

const NOTES: Record<Path, string> = {
  pilot: `Wants to start the ${PILOT.weeks}-week pilot (${usd(PILOT.price)}).`,
  call: "",
};

function Card({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`flex w-full flex-col rounded-3xl p-8 text-left transition-shadow duration-300 sm:p-9 ${active ? "ring-1 ring-signal/40" : ""}`}
      style={{
        background: active
          ? "linear-gradient(180deg, rgba(232,93,17,0.12), rgba(232,93,17,0) 45%), var(--surface-grad-2)"
          : "var(--surface-grad)",
        boxShadow: active ? "var(--card-shadow-hover), var(--glow-signal)" : "var(--card-shadow)",
      }}
    >
      {children}
    </div>
  );
}

function Paths() {
  const params = useSearchParams();
  const fromUrl = params.get("path");
  // arriving from a "start the pilot" or "book a call" button counts as a
  // choice already made, so the calendar opens straight away; a plain visit
  // to /start shows the two cards and loads nothing until one is picked
  const [path, setPath] = useState<Path | null>(
    fromUrl === "pilot" || fromUrl === "call" ? fromUrl : null,
  );

  const pick = (p: Path) => {
    setPath(p);
    requestAnimationFrame(() =>
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        <Card active={path === "pilot"}>
          <p className="mono-label text-signal">the way in</p>
          <h2 className="font-display mt-3 text-2xl text-paper">Start the {PILOT.weeks}-week pilot</h2>
          <p className="mt-4 flex items-baseline gap-2.5">
            <span className="font-mono text-3xl font-medium text-paper">{usd(PILOT.price)}</span>
            <span className="text-sm text-mist">once</span>
          </p>
          <p className="mt-4 text-fog">
            {PILOT.recordingHours} recording hours and about two weeks of content,
            made and posted. {PILOT.shipsFirst}
          </p>
          <p className="mt-3 text-fog">{PILOT.refund}</p>
          <div className="flex-1" />
          {TODO.pilotCheckoutUrl ? (
            <a
              href={TODO.pilotCheckoutUrl}
              className="btn-signal mt-8 rounded-full px-6 py-3.5 text-center font-semibold"
            >
              {CTA.pilot}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => pick("pilot")}
              className="btn-signal mt-8 rounded-full px-6 py-3.5 text-center font-semibold"
            >
              Pick your {PILOT.startDay} start
            </button>
          )}
          <p className="mono-label mt-4 text-center text-steel">
            pilots start {PILOT.startDay.toLowerCase()}s
          </p>
        </Card>

        <Card active={path === "call"}>
          <p className="mono-label text-mist">talk first</p>
          <h2 className="font-display mt-3 text-2xl text-paper">{CTA.call}</h2>
          <ol className="mt-5 space-y-3">
            {ON_THE_CALL.map((step, i) => (
              <li key={step} className="flex items-baseline gap-3.5 text-fog">
                <span className="font-mono text-sm text-signal">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="flex-1" />
          <button
            type="button"
            onClick={() => pick("call")}
            className="btn-ghost mt-8 rounded-full px-6 py-3.5 text-center font-semibold text-paper"
          >
            Pick a time
          </button>
        </Card>
      </div>

      <div id="booking" className="mx-auto mt-12 max-w-6xl scroll-mt-28">
        {path && (
          <>
            <p className="mono-label mb-5 text-center text-mist">
              {path === "pilot"
                ? `pick a time to confirm your ${PILOT.startDay} start`
                : "pick a time for your 20-min call"}
            </p>
            {/* keyed on the path so switching cards re-mounts with the right note */}
            <StartForm key={path} note={NOTES[path] || undefined} />
          </>
        )}
      </div>
    </>
  );
}

export default function StartPaths() {
  // useSearchParams needs a Suspense boundary on a statically rendered page
  return (
    <Suspense fallback={null}>
      <Paths />
    </Suspense>
  );
}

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
      className={`flex w-full flex-col rounded-[28px] p-8 text-left sm:p-10${active ? "" : " up-card"}`}
      style={
        active
          ? {
              background: "radial-gradient(120% 80% at 50% 0%, var(--accent-soft), transparent 60%), linear-gradient(180deg, var(--plan-a), var(--plan-b))",
              boxShadow: "inset 0 0 0 1px var(--accent-line)",
            }
          : undefined
      }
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
          <p className="text-[0.85rem]" style={{ color: "var(--accent)" }}>The way in</p>
          <h2 className="up-display mt-3 text-[1.8rem]">Start the {PILOT.weeks}-week pilot</h2>
          <p className="mt-4 flex items-baseline gap-2.5">
            <span className="up-display text-[3rem]" style={{ lineHeight: 1 }}>{usd(PILOT.price)}</span>
            <span className="text-sm" style={{ color: "var(--mute)" }}>once</span>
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
              className="up-btn up-btn-light mt-8 justify-center px-6 py-3.5"
            >
              {CTA.pilot}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => pick("pilot")}
              className="up-btn up-btn-light mt-8 justify-center px-6 py-3.5"
            >
              Pick your {PILOT.startDay} start
            </button>
          )}
          <p className="mt-4 text-center text-[0.8rem]" style={{ color: "var(--mute)" }}>
            pilots start {PILOT.startDay.toLowerCase()}s
          </p>
        </Card>

        <Card active={path === "call"}>
          <p className="text-[0.85rem]" style={{ color: "var(--mute)" }}>Talk first</p>
          <h2 className="up-display mt-3 text-[1.8rem]">{CTA.call}</h2>
          <ol className="mt-5 space-y-3">
            {ON_THE_CALL.map((step, i) => (
              <li key={step} className="flex items-baseline gap-3.5 text-fog">
                <span className="up-serif text-[1.1rem]" style={{ color: "var(--accent)" }}>{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="flex-1" />
          <button
            type="button"
            onClick={() => pick("call")}
            className="up-btn up-btn-ghost mt-8 justify-center px-6 py-3.5"
          >
            Pick a time
          </button>
        </Card>
      </div>

      <div id="booking" className="mx-auto mt-12 max-w-6xl scroll-mt-28">
        {path && (
          <>
            <p className="mb-5 text-center text-[0.9rem]" style={{ color: "var(--mute)" }}>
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

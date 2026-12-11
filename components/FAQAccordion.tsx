"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export type QAItem = { q: string; a: string };

function Item({
  qa,
  open,
  onToggle,
  index,
}: {
  qa: QAItem;
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div
      className="card-surface rounded-2xl px-6 text-left transition-shadow duration-300 sm:px-8"
      style={open ? { boxShadow: "var(--card-shadow-hover)" } : undefined}
    >
      <h3>
        <button
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-a-${index}`}
          className="group relative flex w-full items-center justify-start py-6 pr-10 text-left"
        >
          <span className="flex items-baseline justify-start gap-3">
            <span className="mono-label text-steel">
              {index + 1 < 10 ? `0${index + 1}` : index + 1}
            </span>
            <span className="font-display text-lg text-paper transition-colors group-hover:text-signal sm:text-xl">
              {qa.q}
            </span>
          </span>
          <span
            className={`absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-signal transition-transform duration-300 ${open ? "rotate-45" : ""}`}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded-full bg-current" />
            <span className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded-full bg-current" />
          </span>
        </button>
      </h3>
      {/* pure CSS collapse: grid-rows trick — reliable everywhere */}
      <div
        id={`faq-a-${index}`}
        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          opacity: open ? 1 : 0,
        }}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <p className="measure pb-7 text-fog">{qa.a}</p>
        </div>
      </div>
    </div>
  );
}

/* one open item at a time within this list — each rendered instance
   (e.g. one per category on the /faq page) manages its own state, so
   opening a question in one category doesn't close one in another.
   `start` continues the numbering from earlier lists on the same page, so
   the /faq page counts 01…N once instead of restarting in every group (it
   also keeps every answer's element id unique on the page). */
export default function FAQAccordion({
  items,
  defaultOpen = null,
  reveal = true,
  start = 0,
}: {
  items: QAItem[];
  defaultOpen?: number | null;
  reveal?: boolean;
  start?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="space-y-4">
      {items.map((qa, i) =>
        reveal ? (
          <Reveal key={qa.q} delay={Math.min(i * 0.04, 0.3)}>
            <Item
              qa={qa}
              index={start + i}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          </Reveal>
        ) : (
          <Item
            key={qa.q}
            qa={qa}
            index={start + i}
            open={open === i}
            onToggle={() => setOpen(open === i ? null : i)}
          />
        ),
      )}
    </div>
  );
}

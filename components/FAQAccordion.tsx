"use client";

import { useState } from "react";
import Link from "next/link";

/* `link` points to a longer answer (a guide or a comparison) */
export type QAItem = { q: string; a: string; link?: { href: string; label: string } };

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
    <div className="text-left" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-a-${index}`}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="flex items-baseline gap-4">
            <span className="up-serif w-7 shrink-0 text-[1.05rem]" style={{ color: "var(--mute)" }}>
              {index + 1 < 10 ? `0${index + 1}` : index + 1}
            </span>
            <span className="text-[1.1rem] font-medium">{qa.q}</span>
          </span>
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[1.1rem] transition duration-300 group-hover:bg-[color:var(--ghost-line)] ${open ? "rotate-45" : ""}`}
            style={{ background: "var(--ghost)" }}
            aria-hidden="true"
          >
            +
          </span>
        </button>
      </h3>
      {/* pure CSS collapse: grid-rows trick, reliable everywhere */}
      <div
        id={`faq-a-${index}`}
        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <p className="max-w-[40rem] pb-7 pl-11 leading-relaxed" style={{ color: "var(--mute)" }}>
            {qa.a}
            {qa.link && (
              <>
                {" "}
                <Link href={qa.link.href} tabIndex={open ? undefined : -1} className="up-link underline underline-offset-4">{qa.link.label}</Link>
              </>
            )}
          </p>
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
  start = 0,
}: {
  items: QAItem[];
  defaultOpen?: number | null;
  start?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      {items.map((qa, i) => (
        <Item
          key={qa.q}
          qa={qa}
          index={start + i}
          open={open === i}
          onToggle={() => setOpen(open === i ? null : i)}
        />
      ))}
    </div>
  );
}

/* One founder message, set as a quote. Every message on the site uses this,
   so they all share one size, one type style and one alignment, instead of
   screenshots of different apps at different shapes. The words are the
   founder's own, copied from the original message. */
export type Quote = { text: string; from: string; detail?: string };

export default function QuoteCard({ q, large = false }: { q: Quote; large?: boolean }) {
  return (
    <figure
      className="flex h-full flex-col justify-between rounded-3xl p-7 text-left sm:p-8"
      style={{ background: "var(--surface-grad)", boxShadow: "var(--card-shadow)" }}
    >
      <blockquote>
        <span aria-hidden="true" className="font-display block text-4xl leading-none text-signal">
          &ldquo;
        </span>
        <p className={`font-display mt-3 text-paper ${large ? "text-2xl sm:text-[1.7rem]" : "text-xl sm:text-[1.35rem]"}`} style={{ lineHeight: 1.3 }}>
          {q.text}
        </p>
      </blockquote>
      <figcaption className="mt-7 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium text-[#0B0C0D]"
          style={{ background: "linear-gradient(180deg, #F06A1D, #D95208)" }}
        >
          {q.from.charAt(0)}
        </span>
        <span className="leading-tight">
          <span className="block font-semibold text-paper">{q.from}</span>
          {q.detail && <span className="mt-0.5 block text-[0.9rem] text-mist">{q.detail}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

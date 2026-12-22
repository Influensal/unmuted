import Link from "next/link";
import { PLAN, usd } from "@/lib/offer";
import { Eyebrow, H2, em } from "../premium";

/* the four things a founder weighs us against, answered straight.
   The longer versions live on /compare/<slug>. */
const ROWS: { q: string; a: string; href?: string }[] = [
  {
    q: "do it myself?",
    a: "Do, if you'll really post every week. Most founders start strong and stop when work gets busy. We need about 70 minutes of your week.",
    href: "/compare/diy",
  },
  {
    q: "use ChatGPT?",
    a: "It can write a post. It can't film you, ask the follow-up question that gets the good story, or reply to comments while you're on a sales call.",
  },
  {
    q: "get a ghostwriter?",
    a: "Get one if you won't go on camera. It usually costs less. You'll have written posts, but rarely video.",
    href: "/compare/ghostwriter",
  },
  {
    q: "hire someone?",
    a: `Hire once content is a full-time job. Before that, ${usd(PLAN.monthlyPrice)} a month gets you scripts, directing, editing, posting and replies, with nobody to manage.`,
    href: "/compare/in-house-hire",
  },
];

export default function WhyNot({ n }: { n?: string }) {
  return (
    <section id="why-not" className="scroll-mt-24 px-5 py-24 sm:py-36" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div data-reveal>
          <Eyebrow n={n}>The alternatives</Eyebrow>
          <H2 className="mt-5">Why not {em("just...")}</H2>
        </div>
        <dl data-reveal style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
          {ROWS.map((r) => (
            <div key={r.q} className="grid gap-2 py-7 sm:grid-cols-[11rem_1fr] sm:gap-8" style={{ boxShadow: "inset 0 -1px 0 var(--line)" }}>
              <dt className="text-[1.1rem] font-medium">{r.q}</dt>
              <dd className="leading-relaxed" style={{ color: "var(--mute)" }}>
                {r.a}
                {r.href && (
                  <>
                    {" "}
                    <Link href={r.href} className="up-link whitespace-nowrap underline underline-offset-4" aria-label={`Compare: why not ${r.q}`}>Compare</Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

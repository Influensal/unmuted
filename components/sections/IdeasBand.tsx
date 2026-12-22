import Link from "next/link";
import { Chevron, Eyebrow, H2, em } from "../premium";

/* the free way in, for founders who aren't ready to pay */
export default function IdeasBand({ n }: { n: string }) {
  return (
    <section className="px-5 py-24 sm:py-32" style={{ boxShadow: "inset 0 1px 0 var(--line)" }}>
      <div data-reveal className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[640px]">
          <Eyebrow n={n}>Free</Eyebrow>
          <H2 className="mt-5">Not ready yet? {em("Take three post ideas.")}</H2>
          <p className="mt-6 max-w-[32rem] leading-relaxed" style={{ color: "var(--mute)" }}>
            Tell us what you&rsquo;re building. You get three posts you could write this week, with the first line done.
          </p>
        </div>
        <Link href="/ideas" className="up-btn up-btn-ghost self-start px-6 py-3.5 lg:self-auto">Get three ideas <Chevron /></Link>
      </div>
    </section>
  );
}

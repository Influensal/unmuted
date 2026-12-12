import VideoTestimonials from "../VideoTestimonials";
import { SHOTS } from "@/data/proof";
import { Eyebrow, H2, Shot, em } from "../premium";

/* real messages, shown as-is. Two more (Nour's and the "easiest agency"
   text) sit beside the Yousef video near the top, so they aren't repeated.
   `videos` adds the clip testimonials, for /work. */
export default function Testimonials({ videos = false }: { videos?: boolean }) {
  return (
    <section className="px-5 pb-24 sm:pb-36">
      <div className="mx-auto max-w-[1200px]">
        <div data-reveal className="max-w-[760px]">
          <Eyebrow n="06">In their words</Eyebrow>
          <H2 className="mt-5">What founders text us {em("after the first batch.")}</H2>
        </div>

        {videos && (
          <div className="mt-16">
            <VideoTestimonials />
            <p className="mt-6 text-[0.88rem]" style={{ color: "var(--mute)" }}>
              These founders mention Weffex Studios. That was Unmuted Studio&rsquo;s name before the rebrand.
            </p>
          </div>
        )}

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:gap-6">
          {SHOTS.slice(2).map((s, i) => (
            <div key={s.src} data-reveal style={{ ["--d" as string]: `${(i % 2) * 120}ms` }} className="flex">
              <div className="flex w-full flex-col">
                <Shot s={s} lazy minH="min-h-[260px]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

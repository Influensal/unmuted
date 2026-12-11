import Reveal from "../Reveal";
import ReelGrid from "../ReelGrid";
import { REELS } from "@/data/reels";

export default function Work() {
  return (
    <section id="work" className="grain relative scroll-mt-24 bg-ink py-24 text-center sm:py-36">
      <div className="relative z-[2] mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">the work</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-4 max-w-3xl text-paper">
            Real videos from <span className="glow-word">founders we work with.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="measure mx-auto mt-6 text-lg text-fog">
            Filmed in one recorded hour. Cut, captioned and posted by us.
          </p>
        </Reveal>

        <div className="mt-14">
          <ReelGrid reels={REELS} />
        </div>
      </div>
    </section>
  );
}

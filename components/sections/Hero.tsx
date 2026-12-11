import Link from "next/link";
import { CTA, LINKS, FOUNDER_TIME } from "@/lib/offer";
import { REELS } from "@/data/reels";

/* real backers and client companies, in fixed white chips (real brand marks
   need a guaranteed-contrast background in either theme). The name is the
   alt text, so screen readers and crawlers still get it. */
const LOGOS = [
  { name: "Y Combinator", src: "/logo-yc.svg" },
  { name: "a16z", src: "/logo-a16z.svg" },
  { name: "Founders, Inc.", src: "/logo-founders-inc.png" },
  { name: "Vendo", src: "/logo-vendo.svg" },
  { name: "TimeAlign", src: "/logo-timealign.png" },
  { name: "Meadow", src: "/logo-meadow.png" },
];

/* the three reels in the fan: the YC one in the middle, in front */
const byId = (id: string) => REELS.find((r) => r.id === id)!;
const FAN = [
  { reel: byId("meadow-update"), side: "left" as const },
  { reel: byId("yc-pov"), side: "center" as const },
  { reel: byId("vintage-desk"), side: "right" as const },
];

/* two real founder texts, floating beside the fan (desktop only) */
const TEXTS = [
  {
    src: "/Testimonial 2.png",
    alt: "Message from Nour (Vendo S26): Final video looks great, thanks Abhinav!",
    className: "left-0 top-[20%] w-[250px]",
    tilt: "-4deg",
    delay: "0s",
  },
  {
    src: "/Testimonial 9.png",
    alt: "Text message: Thank you Abhinav that looks SO GOOD! Unmuted is probably the easiest agency I've worked with so far!",
    className: "right-0 top-[46%] w-[240px]",
    tilt: "3deg",
    delay: "-3.5s",
  },
];

function Phone({ reel, side }: (typeof FAN)[number]) {
  const center = side === "center";
  const pos =
    side === "left"
      ? "left-1/2 top-[13%] z-[1] -translate-x-[118%] -rotate-[7deg] w-[138px] sm:w-[210px] lg:w-[236px]"
      : side === "right"
        ? "left-1/2 top-[13%] z-[1] translate-x-[18%] rotate-[7deg] w-[138px] sm:w-[210px] lg:w-[236px]"
        : "left-1/2 top-0 z-[2] -translate-x-1/2 w-[166px] sm:w-[250px] lg:w-[272px]";
  return (
    <Link
      href="/#work"
      aria-label={`Watch: ${reel.label}`}
      className={`group absolute block transition-transform duration-500 ease-[cubic-bezier(0.21,0.6,0.35,1)] hover:-translate-y-2 ${pos}`}
    >
      <span
        className="block rounded-[2.1rem] p-[7px]"
        style={{
          background: "linear-gradient(180deg, #2A2C30, #141518)",
          boxShadow: center
            ? "inset 0 1px 0 rgba(255,255,255,0.14), 0 40px 90px rgba(0,0,0,0.6), 0 0 80px rgba(232,93,17,0.28)"
            : "inset 0 1px 0 rgba(255,255,255,0.1), 0 30px 70px rgba(0,0,0,0.55)",
        }}
      >
        <span className="relative block aspect-[9/16] overflow-hidden rounded-[1.7rem] bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element -- local reel thumbnails, fixed 9:16 */}
          <img
            src={reel.thumb}
            alt=""
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${center ? "" : "opacity-80"}`}
            fetchPriority={center ? "high" : "auto"}
          />
          {/* what it was for, set like a caption on the reel */}
          <span
            className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 pt-12 sm:p-4 sm:pt-16"
            style={{ background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.78))" }}
          >
            <span className="text-left text-[0.72rem] font-semibold leading-tight text-white sm:text-[0.85rem]">
              {reel.purpose}
            </span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#0B0C0D] sm:h-8 sm:w-8"
            >
              <svg viewBox="0 0 16 16" className="ml-0.5 h-3 w-3" fill="currentColor">
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}

/* Headline, one line on how, one button, proof, then the work itself: real
   reels and real founder texts, fading into the next section. Text and logos
   are in the first HTML with no fade-ins and nothing JS-gated. */
export default function Hero() {
  return (
    <section className="ember-glow grain relative overflow-hidden px-5 pt-28 sm:pt-32">
      <div className="relative z-[2] mx-auto max-w-[1160px] text-center">
        <p
          className="animate-pulse-glow inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[0.8rem] font-medium text-paper sm:px-6 sm:py-3 sm:text-[0.92rem]"
          style={{ background: "var(--surface-grad-2)" }}
        >
          <span className="animate-pulse-dot h-2.5 w-2.5 shrink-0 rounded-full bg-signal" />
          For YC founders, in the batch or just raised
        </p>

        <h1
          className="font-display mt-7 text-balance text-paper"
          style={{ fontSize: "clamp(2.9rem, 7.4vw, 5.8rem)", lineHeight: 1.0 }}
        >
          Be known by <span className="glow-word">Demo Day.</span>
        </h1>

        <p className="measure mx-auto mt-5 text-balance text-lg leading-relaxed text-fog sm:text-xl">
          One recorded hour a week. We write, edit, post and reply on LinkedIn
          and X, in your voice. You approve in {FOUNDER_TIME.approvalMinutes}{" "}
          minutes.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7">
          <Link href={LINKS.pilot} className="btn-signal rounded-full px-8 py-4 text-base font-semibold">
            {CTA.pilot}
          </Link>
          <Link href={LINKS.call} className="link-orange text-[0.95rem] text-fog transition-colors hover:text-paper">
            or book a 20-min call
          </Link>
        </div>

        {/* proof, right under the button */}
        <div className="mt-10">
          <p className="mono-label mx-auto max-w-[17rem] text-balance text-steel sm:max-w-none">trusted by founders from YC S26 and F26</p>
          <ul className="mx-auto mt-5 flex max-w-[22rem] flex-wrap items-center justify-center gap-2.5 sm:max-w-none sm:gap-3.5">
            {LOGOS.map((logo) => (
              <li
                key={logo.name}
                className="flex h-11 w-[6.5rem] items-center justify-center rounded-xl bg-white p-2.5 shadow-sm sm:h-12 sm:w-28"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- brand logos, arbitrary source sizes; tiny files, so no lazy-load */}
                <img src={logo.src} alt={logo.name} title={logo.name} className="max-h-7 max-w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>

        {/* the work: three real reels fanned out, two real founder texts
            beside them, cropped by a fade into the next section */}
        <div
          className="relative mx-auto mt-12 h-[330px] max-w-[1160px] sm:mt-14 sm:h-[450px] lg:h-[500px]"
          style={{
            WebkitMaskImage: "linear-gradient(180deg, #000 62%, transparent)",
            maskImage: "linear-gradient(180deg, #000 62%, transparent)",
          }}
        >
          {/* warm light behind the centre reel */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[8%] h-[70%] w-[60%] -translate-x-1/2 rounded-full"
            style={{ background: "radial-gradient(closest-side, rgba(232,93,17,0.32), transparent)", filter: "blur(30px)" }}
          />

          {FAN.map((p) => (
            <Phone key={p.reel.id} {...p} />
          ))}

          {TEXTS.map((t) => (
            <div
              key={t.src}
              className={`animate-drift absolute z-[3] hidden lg:block ${t.className}`}
              style={{ ["--tilt" as string]: t.tilt, animationDelay: t.delay }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- real screenshot assets */}
              <img
                src={t.src}
                alt={t.alt}
                className="block w-full rounded-2xl"
                style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.6)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

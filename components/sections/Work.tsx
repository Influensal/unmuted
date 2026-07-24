import Reveal from "../Reveal";

/* real edited reels — thumbnail + play button, straight out to Instagram.
   no inline player: Instagram doesn't allow that without their full embed
   chrome, and the ask here is just "video, play button, links out". */
const REELS = [
  {
    id: "meadow-update",
    thumb: "/reel-1.jpg",
    url: "https://www.instagram.com/reel/Da3O-cqhQZl/",
    label: "Meadow product update reel",
  },
  {
    id: "yc-pov",
    thumb: "/reel-2.jpg",
    url: "https://www.instagram.com/reel/Da6VKk5hXMQ/",
    label: "“pov: you just got into YC” reel",
  },
  {
    id: "vintage-desk",
    thumb: "/reel-3.jpg",
    url: "https://www.instagram.com/reel/DaxkQqlzKPm/",
    label: "Founder desk-setup reel",
  },
  {
    id: "editing-timeline",
    thumb: "/reel-4.jpg",
    url: "https://www.instagram.com/reel/DUvgu4AEzJ5/",
    label: "Behind-the-scenes editing reel",
  },
];

export default function Work() {
  return (
    <section id="work" className="grain relative scroll-mt-24 bg-ink py-20 text-center sm:py-36">
      <div className="relative z-[2] mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <p className="mono-label text-signal">§03 / the work</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-display text-section mx-auto mt-4 max-w-3xl text-paper">
            This is what your feed starts{" "}
            <span className="glow-word">looking like.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="measure mx-auto mt-6 text-lg text-fog">
            Real founder video, filmed in one hour, cut and captioned into
            scroll-stopping short-form. Here&rsquo;s the output. Judge it
            yourself.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {REELS.map((reel, i) => (
            <Reveal key={reel.id} delay={i * 0.07} className={i % 2 === 1 ? "lg:translate-y-10" : ""}>
              <a
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[9/16] w-full overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2"
                style={{
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.05), 0 24px 60px rgba(0,0,0,0.5)",
                }}
                aria-label={`${reel.label} (opens on Instagram in a new tab)`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- real Instagram thumbnails, arbitrary source sizes */}
                <img
                  src={reel.thumb}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(120% 95% at 50% 100%, rgba(5,5,6,0.55) 0%, transparent 55%)",
                  }}
                />
                <span
                  className="absolute left-1/2 top-1/2 z-[2] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(232,93,17,0.7)]"
                  style={{ background: "rgba(11,12,13,0.55)" }}
                >
                  <span className="absolute inset-0 rounded-full bg-signal opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <svg
                    viewBox="0 0 24 24"
                    className="relative ml-0.5 h-5 w-5 fill-[#F4F4F2] transition-colors group-hover:fill-[#0B0C0D]"
                    aria-hidden="true"
                  >
                    <path d="M7 4.5 19 12 7 19.5z" />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

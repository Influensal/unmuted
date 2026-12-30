import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* the 1200×630 link-preview card, shared by opengraph-image.tsx and
   twitter-image.tsx (each of those must declare its own alt/size/contentType
   exports, so the drawing itself lives here).

   Headline + wordmark + one real client video frame (a clean crop of a real
   testimonial video — no watermark, no baked-in text). To swap the frame,
   replace the file named below. */
const FRAME = "public/testimonial-jordan-dominguez.jpg";

export async function renderOgCard(size: { width: number; height: number }) {
  const [font, frame] = await Promise.all([
    readFile(join(process.cwd(), "assets/Inter-SemiBold.ttf")),
    readFile(join(process.cwd(), FRAME), "base64"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#101113",
          fontFamily: "Inter",
        }}
      >
        {/* the same warm ember bleed the site uses behind its sections */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            background:
              "radial-gradient(70% 95% at 50% 125%, rgba(232,93,17,0.3), rgba(232,93,17,0) 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 700,
            padding: "64px 0 60px 76px",
          }}
        >
          <div style={{ display: "flex", fontSize: 38, color: "#f4f4f2" }}>
            <span>unmuted</span>
            <span style={{ color: "#e85d11" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 66,
              lineHeight: 1.04,
              letterSpacing: -2.8,
              color: "#f4f4f2",
            }}
          >
            <div style={{ display: "flex" }}>You convinced YC</div>
            <div style={{ display: "flex" }}>in 10 minutes.</div>
            <div style={{ display: "flex" }}>
              <span style={{ color: "#e85d11" }}>Now everyone else.</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#b9bcc1" }}>
            A content team for YC founders
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 500,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders this with Satori, not the browser */}
          <img
            src={`data:image/jpeg;base64,${frame}`}
            width={400}
            height={300}
            alt=""
            style={{
              borderRadius: 28,
              objectFit: "cover",
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.6), 0 0 90px rgba(232,93,17,0.28)",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Inter", data: font, weight: 600, style: "normal" }],
    },
  );
}

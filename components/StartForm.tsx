"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL } from "@/lib/offer";

const CAL_NAMESPACE = "unmuted";
/* the Cal username/event slug lives in lib/offer.ts (CAL.call). The account
   name, logo and event length are set in Cal itself. */
const CAL_LINK = CAL.call;



/* what the booking looks like while Cal's iframe is still loading — shaped
   like Cal's own layout (details | calendar | slots) so the page doesn't
   jump when the real thing arrives */
function BookingSkeleton() {
  return (
    <div
      className="absolute inset-0 z-[1] grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.6fr_0.8fr]"
      aria-hidden="true"
    >
      <div className="space-y-4">
        <div className="h-9 w-9 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
        <div className="h-3 w-24 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
        <div className="h-6 w-36 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
        <div className="h-3 w-20 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
        <div className="h-3 w-28 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
      </div>
      <div className="hidden space-y-3 sm:block">
        <div className="h-4 w-32 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }, (_, i) => (
            <div
              key={i}
              className="aspect-square animate-pulse rounded-lg bg-[color:var(--ghost-line)] motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
      <div className="hidden space-y-2.5 lg:block">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="h-9 animate-pulse rounded-lg bg-[color:var(--ghost-line)] motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}

/* the Cal booking embed. It mounts only when a founder picks a path on
   /start (components/StartPaths.tsx), so the page itself opens fast.
   `note` lands in the booking's "additional notes" (e.g. that this booking
   is a pilot start), so the call starts on the right footing. */
export default function StartForm({ note }: { note?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [ready, setReady] = useState(false);
  const booked = useRef(false);

  useEffect(() => {
    // matches the pattern in ThemeToggle.tsx — data-theme is only known
    // client-side, after the pre-hydration script in layout.tsx has run
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark",
    );
  }, []);

  useEffect(() => {
    // never leave the skeleton up forever if Cal is slow or blocked
    const giveUp = setTimeout(() => setReady(true), 12000);
    return () => clearTimeout(giveUp);
  }, []);

  useEffect(() => {
    (async () => {
      // forwardQueryParams lives on the base embed object, not the
      // namespaced one — matches Cal's own generated snippet, so UTM/ref
      // params on unmuted's own marketing links reach the booking page
      const base = await getCalApi();
      base.config = { ...base.config, forwardQueryParams: true };

      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("on", { action: "linkReady", callback: () => setReady(true) });
      // Cal may send one or both of these for a single booking: count it once
      const onBooked = () => {
        if (booked.current) return;
        booked.current = true;
        track("call_booked");
      };
      cal("on", { action: "bookingSuccessfulV2", callback: onBooked });
      cal("on", { action: "bookingSuccessful", callback: onBooked });
      cal("ui", {
        theme,
        styles: { branding: { brandColor: "#c98a4b" } },
        layout: "month_view",
      });
    })();
  }, [theme]);

  return (
    <div className="card-surface relative h-[560px] w-full overflow-hidden rounded-3xl lg:aspect-video lg:h-auto">
      {!ready && <BookingSkeleton />}
      <Cal
        namespace={CAL_NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{
          layout: "month_view",
          theme,
          useSlotsViewOnSmallScreen: "true",
          ...(note ? { notes: note } : {}),
        }}
      />
    </div>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Cal, { getCalApi } from "@calcom/embed-react";

const CAL_NAMESPACE = "unmuted";
/* the Cal username/event slug. The account name and logo people see on the
   booking page, and the event length (20 min), are set in Cal itself, not
   here. If the Cal username is ever renamed, update this to match. */
const CAL_LINK = "influensal/unmuted";

/* /start?plan=… comes from the pricing buttons, so the call starts with the
   plan already chosen. Only these keys are accepted; anything else in the URL
   is ignored rather than echoed into the booking. */
const PLAN_LABELS: Record<string, string> = {
  signal: "Signal",
  engine: "Engine",
  broadcast: "Broadcast",
};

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
              className="aspect-square animate-pulse rounded-lg bg-white/[0.07] motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
      <div className="hidden space-y-2.5 lg:block">
        {Array.from({ length: 6 }, (_, i) => (
          <div
            key={i}
            className="h-9 animate-pulse rounded-lg bg-white/[0.07] motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}

function CalEmbed() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [ready, setReady] = useState(false);
  const params = useSearchParams();
  const plan = PLAN_LABELS[params.get("plan") ?? ""];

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
      cal("ui", {
        theme,
        styles: { branding: { brandColor: "#e85d11" } },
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
          // lands in the booking's "additional notes", so the call starts on the plan
          ...(plan ? { notes: `Interested in: ${plan}` } : {}),
        }}
      />
    </div>
  );
}

export default function StartForm() {
  // useSearchParams needs a Suspense boundary on a statically rendered page
  return (
    <Suspense fallback={<div className="card-surface relative h-[560px] w-full overflow-hidden rounded-3xl lg:aspect-video lg:h-auto"><BookingSkeleton /></div>}>
      <CalEmbed />
    </Suspense>
  );
}

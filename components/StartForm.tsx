"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const CAL_NAMESPACE = "unmuted";
const CAL_LINK = "influensal/unmuted";

export default function StartForm() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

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
    (async () => {
      // forwardQueryParams lives on the base embed object, not the
      // namespaced one — matches Cal's own generated snippet, so UTM/ref
      // params on unmuted's own marketing links reach the booking page
      const base = await getCalApi();
      base.config = { ...base.config, forwardQueryParams: true };

      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("ui", {
        theme,
        styles: { branding: { brandColor: "#e85d11" } },
        layout: "month_view",
      });
    })();
  }, [theme]);

  return (
    <div className="card-surface h-[560px] w-full overflow-hidden rounded-3xl lg:aspect-video lg:h-auto">
      <Cal
        namespace={CAL_NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{
          layout: "month_view",
          theme,
          useSlotsViewOnSmallScreen: "true",
        }}
      />
    </div>
  );
}

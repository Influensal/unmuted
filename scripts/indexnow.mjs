/* IndexNow ping, run automatically after `npm run build` (postbuild).

   Tells Bing (which most ChatGPT search results come from) and the other
   IndexNow engines about every URL in the sitemap, the day a deploy goes
   live. It only runs on Vercel production builds: previews and local builds
   do nothing. It never fails the build.

   The key is public by design: IndexNow verifies it by fetching
   /<key>.txt from the site. */
import fs from "node:fs";
import path from "node:path";

const KEY = "9def477940f5d9c5eb529ce5d26ee103";
const HOST = "www.unmutedstudio.com";

if (process.env.VERCEL_ENV !== "production") {
  console.log("[indexnow] not a production deploy, skipping");
  process.exit(0);
}

try {
  const sitemap = path.join(process.cwd(), ".next/server/app/sitemap.xml.body");
  const xml = fs.readFileSync(sitemap, "utf8");
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (!urlList.length) throw new Error("no URLs found in the sitemap");

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(10000),
  });
  console.log(`[indexnow] sent ${urlList.length} URLs, response ${res.status}`);
} catch (err) {
  console.log(`[indexnow] skipped: ${err instanceof Error ? err.message : err}`);
}

/* Unmuted plan page tracker. Loaded by /for/<slug> plan pages only.
   Records: open, leave (seconds on page + how far they scrolled),
   book_click, copy, download. Sends to /api/v on this same site.
   Opening a plan with ?me=1 (the agent dashboard does this) marks this
   browser as the owner's, so your own visits are flagged and ignored. */
(function () {
  try {
    var m = location.pathname.match(/^\/for\/([a-z0-9-]+)/);
    if (!m) return;
    var slug = m[1];
    var ls = window.localStorage;

    var params = new URLSearchParams(location.search);
    if (params.get("me") === "1") {
      ls.setItem("unmuted_owner", "1");
      params.delete("me");
      var q = params.toString();
      history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
    }
    var owner = ls.getItem("unmuted_owner") === "1";

    var visitor = ls.getItem("unmuted_v");
    if (!visitor) {
      visitor = Math.random().toString(36).slice(2, 12);
      ls.setItem("unmuted_v", visitor);
    }

    function send(event, extra, beacon) {
      var data = { slug: slug, event: event, visitor: visitor, owner: owner };
      for (var k in extra || {}) data[k] = extra[k];
      var body = JSON.stringify(data);
      if (beacon && navigator.sendBeacon) {
        navigator.sendBeacon("/api/v", body);
      } else {
        fetch("/api/v", { method: "POST", body: body, keepalive: true }).catch(function () {});
      }
    }

    // time actually spent looking at the page (not counted while the tab is hidden)
    var active = 0, since = document.visibilityState === "visible" ? Date.now() : 0;
    var maxScroll = 0, left = false;
    function tick() {
      if (since) { active += Date.now() - since; since = 0; }
    }
    function scrolled() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.round((window.scrollY / h) * 100) : 100;
      if (pct > maxScroll) maxScroll = Math.min(pct, 100);
    }
    function leave() {
      tick();
      if (left) return;
      left = true;
      send("leave", { seconds: Math.round(active / 1000), scroll: maxScroll }, true);
    }

    send("open", { detail: document.referrer ? new URL(document.referrer).hostname : null });
    window.addEventListener("scroll", scrolled, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        leave();
      } else {
        // came back to the tab: start a new leave record later
        left = false; active = 0; since = Date.now();
      }
    });
    window.addEventListener("pagehide", leave);

    document.addEventListener("click", function (e) {
      var el = e.target && e.target.closest ? e.target.closest("a,button") : null;
      if (!el) return;
      var href = el.getAttribute("href") || "";
      var text = (el.textContent || "").trim().slice(0, 60);
      if (/#book|\/start|cal\.com|pilot-checkout/.test(href) || /book a|start my pilot/i.test(text)) {
        send("book_click", { detail: text });
      } else if (el.classList.contains("copy-btn")) {
        send("copy", { detail: el.getAttribute("data-copy") || text });
      } else if (el.hasAttribute("download") || /\.(zip|png)(\?|$)/.test(href)) {
        send("download", { detail: href.split("/").pop() });
      }
    }, true);
  } catch (err) {
    // tracking must never break the page
  }
})();

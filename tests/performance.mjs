import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";
import { chromium } from "playwright-core";

process.env.RESEND_API_KEY = "";
const app = next({ dev: false });
await app.prepare();
const server = createServer(app.getRequestHandler()).listen(0, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
try {
  for (const mobile of [true, true, true, false]) {
    const page = await browser.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Performance.enable");
    if (mobile) {
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 100,
        downloadThroughput: 200000,
        uploadThroughput: 93750,
      });
    }
    await page.addInitScript(() => {
      const m = (window.sample = { cls: 0, blocking: 0 });
      for (const type of [
        "largest-contentful-paint",
        "layout-shift",
        "longtask",
        "event",
      ]) {
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) {
            if (type === "largest-contentful-paint") {
              m.lcp = e.startTime;
              m.element = e.element?.currentSrc?.split("/").pop() ?? e.element?.tagName;
            }
            if (type === "layout-shift" && !e.hadRecentInput) m.cls += e.value;
            if (type === "longtask") m.blocking += Math.max(0, e.duration - 50);
            if (type === "event" && e.interactionId)
              m.interaction = Math.max(m.interaction || 0, e.duration);
          }
        }).observe({ type, buffered: true, durationThreshold: 16 });
      }
    });
    await page.goto(base, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const load = await page.evaluate(() => {
      const r = performance.getEntriesByType("resource");
      const js = r.filter(
        (e) => e.name.includes(".js") && e.initiatorType !== "fetch",
      );
      return {
        ...window.sample,
        fcp: performance.getEntriesByName("first-contentful-paint")[0]
          ?.startTime,
        js: js.reduce((s, e) => s + e.encodedBodySize, 0),
        jsRaw: js.reduce((s, e) => s + e.decodedBodySize, 0),
        bytes: r.reduce(
          (s, e) => s + e.encodedBodySize,
          performance.getEntriesByType("navigation")[0].encodedBodySize,
        ),
        requests: r.length + 1,
      };
    });
    await page.getByLabel("Toggle color theme").first().click();
    await page.waitForTimeout(450);
    const metrics = async () =>
      Object.fromEntries(
        (await cdp.send("Performance.getMetrics")).metrics.map((x) => [
          x.name,
          x.value,
        ]),
      );
    const start = await metrics();
    const frames = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const begin = performance.now();
          let prev = begin,
            gaps = 0,
            n = 0;
          function step(t) {
            if (t - prev > 33.5) gaps++;
            prev = t;
            n++;
            window.scrollTo({
              top: Math.min(4800, (t - begin) * 2),
              behavior: "instant",
            });
            if (t - begin < 2400) requestAnimationFrame(step);
            else resolve({ gaps, n, interaction: window.sample.interaction });
          }
          requestAnimationFrame(step);
        }),
    );
    const end = await metrics();
    console.log(
      JSON.stringify({
        mobile,
        ...load,
        ...frames,
        scrollCPU: Math.round((end.TaskDuration - start.TaskDuration) * 1000),
        layouts: end.LayoutCount - start.LayoutCount,
      }),
    );
    await page.context().close();
  }
} finally {
  await browser.close();
  server.closeAllConnections();
  server.close();
  await app.close();
}

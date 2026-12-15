import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";
import { chromium } from "playwright-core";
import axe from "axe-core";

// Exercise only the local production server. Never deliver email during this test.
process.env.RESEND_API_KEY = "";
const app = next({ dev: false });
await app.prepare();
process.env.RESEND_API_KEY = "";
const server = createServer(app.getRequestHandler()).listen(0, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;
const widths = [
  320, 360, 375, 390, 414, 480, 640, 768, 820, 1024, 1280, 1440, 1536, 1920,
];
const issues = new Set();
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL || "msedge",
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (error) => issues.add(error.message));
  page.on("console", (msg) => {
    if (
      msg.type() === "error" &&
      !msg.text().includes("Failed to load resource")
    )
      issues.add(msg.text());
  });
  await page.addInitScript(() => {
    window.vitals = { shift: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries())
        if (!entry.hadRecentInput) window.vitals.shift += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((list) => {
      window.vitals.lcp = list.getEntries().at(-1).startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
  });
  await page.goto(base, { waitUntil: "networkidle" });
  assert.equal(await page.getAttribute("html", "data-theme"), "light");
  await page.waitForTimeout(550);
  console.log(
    "Local unthrottled mobile sample",
    await page.evaluate(() => ({
      ...window.vitals,
      fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
    })),
  );
  assert.equal(
    await page.title(),
    "Vijay Chauhan | Full Stack Developer Portfolio",
  );
  const structured = JSON.parse(
    await page.locator('script[type="application/ld+json"]').textContent(),
  );
  assert.equal(structured.mainEntity.name, "Vijay Chauhan");
  const links = await page
    .locator('.project a[href^="/projects/"]')
    .evaluateAll((nodes) => nodes.map((n) => n.pathname));
  assert.equal(new Set(links).size, 9);
  const sites = await page
    .locator('.project a[target="_blank"][aria-label^="View Live"]')
    .evaluateAll((nodes) => nodes.map((n) => n.href));
  assert.deepEqual(
    sites.sort(),
    [
      "https://simplifyte.com/",
      "https://www.silvercastalloys.com/",
      "https://www.aafiyagreenrecycling.com/",
      "https://vantoriq.in/",
      "https://redux-toolkit-practice-app-media-se.vercel.app/",
      "https://medicare-react-plum.vercel.app/",
      "https://smart-bhavnagar-bus-management.vercel.app/",
    ].sort(),
  );
  const pdf = "/resume/Vijay_Chauhan_Resume.pdf";
  if (existsSync("public" + pdf)) {
    const original = await page.request.get(base + pdf);
    assert.equal(original.headers()["content-type"], "application/pdf");
    for (const width of [320, 440, 1280]) {
      await page.setViewportSize({ width, height: 820 });
      assert.equal(
        await page.locator("#resume :is(button,a):visible").count(),
        1,
      );
      await page.getByRole("button", { name: "View Resume" }).click();
      const preview = page.getByRole("dialog", { name: "Resume preview" });
      if (width < 700) {
        await preview.locator(".cv-reader").waitFor();
        assert(
          await preview
            .locator(".cv-pages")
            .evaluate(
              (el) =>
                el.scrollWidth <= el.clientWidth &&
                el.scrollHeight > el.clientHeight,
            ),
        );
        await preview.getByText("PDF View").click();
      }
      assert.equal(
        await preview.locator("a[download]").getAttribute("href"),
        pdf,
      );
      assert.equal(
        await preview.locator('a[target="_blank"]').getAttribute("href"),
        pdf,
      );
      await preview
        .locator("img")
        .first()
        .evaluate((img) => img.decode());
      assert(await preview.evaluate((el) => el.scrollWidth <= el.clientWidth));
      await preview.getByLabel("Zoom in").click();
      assert(
        await preview
          .locator(".cv-pages")
          .evaluate((el) => el.scrollWidth > el.clientWidth),
      );
      await preview.getByLabel("Zoom out").click();
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        preview.locator("a[download]").click(),
      ]);
      assert.equal(download.suggestedFilename(), pdf.split("/").pop());
      assert.deepEqual(
        await (
          await import("node:fs/promises")
        ).readFile(await download.path()),
        await original.body(),
      );
      const [popup] = await Promise.all([
        page.waitForEvent("popup"),
        preview.locator('a[target="_blank"]').click(),
      ]);
      assert.equal(popup.url(), base + pdf);
      await popup.close();
      await preview.getByLabel("Close preview").click();
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(base, { waitUntil: "networkidle" });
  } else {
    assert.equal(await page.locator("a[download]").count(), 0);
    assert.equal(
      await page.locator("header .small").getAttribute("href"),
      "#resume",
    );
  }
  assert.equal(
    await page.locator("#contact a[href^='tel:']").getAttribute("href"),
    "tel:+919313971523",
  );
  assert(
    await page
      .locator('#contact a[href="mailto:chauhanvijayak07@gmail.com"]')
      .count(),
  );
  for (const width of [320, 440, 1280]) {
    await page.setViewportSize({ width, height: 820 });
    for (const title of ["Experience Letter", "Relieving Letter"]) {
      const file = "/letters/" + title.replace(" ", "-") + ".pdf";
      await page.getByRole("button", { name: "View " + title }).click();
      const dialog = page.getByRole("dialog", { name: title + " preview" });
      await dialog.locator("img").evaluate((image) => image.decode());
      assert(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth));
      await dialog.getByLabel("Zoom in").click();
      assert(
        await dialog
          .locator(".cv-pages")
          .evaluate((el) => el.scrollWidth > el.clientWidth),
      );
      assert.equal(
        await dialog.getByText("Open PDF").getAttribute("href"),
        file,
      );
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        dialog.getByText("Download").click(),
      ]);
      assert(
        readFileSync(await download.path()).equals(
          readFileSync("public" + file),
        ),
      );
      await page.keyboard.press("Escape");
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base, { waitUntil: "networkidle" });
  const canonical = await page
    .locator("link[rel=canonical]")
    .getAttribute("href", { timeout: 500 })
    .catch(() => null);
  const sitemap = await (await page.request.get(base + "/sitemap.xml")).text();
  const robots = await (await page.request.get(base + "/robots.txt")).text();
  if (canonical) {
    assert(robots.includes(canonical + "sitemap.xml"));
    assert.equal((sitemap.match(/<loc>/g) || []).length, 10);
    assert.equal(
      await page.locator('meta[property="og:image"]').getAttribute("content"),
      canonical + "share.png?v=5",
    );
  }
  const image = await (await page.request.get(base + "/share.png")).body();
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert((await page.request.get(base + "/icon.svg")).ok());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("Tab");
  assert(
    await page.locator(".skip").evaluate((el) => el === document.activeElement),
  );
  await page.keyboard.press("Enter");
  await page.getByLabel("Open navigation").click();
  await page.locator("header dialog").getByText("Projects").click();
  await page.waitForURL(base + "/#projects");
  await page.waitForSelector(
    'header nav[aria-label="Primary"] a[href="#projects"][aria-current="location"]',
    { state: "attached" },
  );
  assert(!(await page.locator("header dialog").isVisible()));
  for (const [i, count] of [
    [1, 5],
    [2, 1],
    [3, 3],
    [4, 4],
    [0, 9],
  ]) {
    await page.locator(".filter").nth(i).click();
    assert.equal(await page.locator(".project").count(), count);
  }
  // A desktop pinch changes visualViewport without changing the layout viewport.
  await page.setViewportSize({ width: 1490, height: 830 });
  const session = await page.context().newCDPSession(page);
  for (const pageScaleFactor of [1.25, 1.5, 1]) {
    await session.send("Emulation.setPageScaleFactor", { pageScaleFactor });
    await page.waitForFunction((scale) => {
      const view = window.visualViewport;
      if (Math.abs(view.scale - scale) > 0.01) return false;
      const inside = (element) => {
        const rect = element.getBoundingClientRect();
        const left = rect.left - view.offsetLeft;
        const right = view.offsetLeft + view.width - rect.right;
        return (
          left >= 0 &&
          right >= 0 &&
          (!element.matches(".wrap") || Math.abs(left - right) < 1)
        );
      };
      return [
        ...document.querySelectorAll(".wrap, .hero img, .card, header .small"),
      ].every(inside);
    }, pageScaleFactor);
  }
  await session.detach();
  const phone = await browser.newPage({
    viewport: { width: 440, height: 956 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "reduce",
  });
  await phone.goto(base + "/#about", { waitUntil: "networkidle" });
  await phone.locator(".art").scrollIntoViewIfNeeded();
  assert.equal(
    await phone
      .locator(".art")
      .evaluate((el) => el.getAnimations({ subtree: true }).length),
    0,
  );
  await phone.emulateMedia({ reducedMotion: "no-preference" });
  const orbit = phone.locator(".art picture img");
  await phone.waitForFunction(() =>
    document
      .querySelector(".art picture img")
      .currentSrc.endsWith("/tech-orbit.svg?v=2"),
  );
  await orbit.evaluate((image) => image.decode());
  await phone.waitForTimeout(1050);
  const firstFrame = await orbit.screenshot();
  await phone.waitForTimeout(450);
  assert(
    !firstFrame.equals(await orbit.screenshot()),
    "Mobile orbit must move",
  );
  await phone.locator("#skills").scrollIntoViewIfNeeded();
  await phone.waitForFunction(() =>
    document.querySelector(".art picture img").currentSrc.endsWith("/vc.svg?v=2"),
  );
  await phone.emulateMedia({ reducedMotion: "reduce" });
  await phone.locator("#about").scrollIntoViewIfNeeded();
  const portrait = phone.locator("#home .portrait");
  await portrait.evaluate((image) => image.decode());
  assert.equal(await portrait.getAttribute("alt"), "Vijay Chauhan");
  const shortcuts = phone.locator(".shortcut-rail a");
  assert.equal(await shortcuts.count(), existsSync("public" + pdf) ? 4 : 3);
  const dock = phone.locator(".shortcut-rail");
  const before = await dock.boundingBox();
  assert(before.width < 240 && Math.abs(before.x + before.width / 2 - 220) < 1);
  assert(before.y + before.height <= 946);
  const initialScroll = await phone.evaluate(() => scrollY);
  await phone.locator("#skills").scrollIntoViewIfNeeded();
  assert.notEqual(await phone.evaluate(() => scrollY), initialScroll);
  assert.deepEqual(await dock.boundingBox(), before);
  assert(
    await shortcuts.evaluateAll((links) =>
      links.every((link) => {
        const box = link.getBoundingClientRect();
        return (
          box.width >= 44 &&
          box.height >= 44 &&
          box.left >= 0 &&
          box.right <= innerWidth &&
          box.bottom <= innerHeight
        );
      }),
    ),
  );
  await phone.locator('.shortcut-rail [title="Contact"]').tap();
  await phone.waitForURL(base + "/#contact");
  await phone.goto(base + "/#about");
  const touch = await phone.context().newCDPSession(phone);
  // Reproduce a diagonal finger swipe at the reported 405px visual viewport.
  await touch.send("Emulation.setPageScaleFactor", {
    pageScaleFactor: 440 / 405.46,
  });
  await phone.waitForFunction(() => window.visualViewport.width < 406);
  const startX = await phone.evaluate(() => visualViewport.offsetLeft);
  for (let i = 0; i <= 12; i++) {
    await touch.send("Input.dispatchTouchEvent", {
      type: i === 0 ? "touchStart" : i === 12 ? "touchEnd" : "touchMove",
      touchPoints: i === 12 ? [] : [{ x: 210 - i * 10, y: 400 - i * 6 }],
    });
  }
  assert.equal(await phone.evaluate(() => visualViewport.offsetLeft), startX);
  for (const pageScaleFactor of [1.25, 1.5, 1]) {
    await touch.send("Emulation.setPageScaleFactor", { pageScaleFactor });
    await touch.send("Input.synthesizeScrollGesture", {
      x: 220,
      y: 420,
      xDistance: -70,
      yDistance: -40,
      speed: 850,
    });
    await phone.waitForFunction(
      (scale) => {
        const view = window.visualViewport;
        if (Math.abs(view.scale - scale) > 0.01) return false;
        return [
          ...document.querySelectorAll(".wrap, #about p, .card, header .small"),
        ].every((el) => {
          const rect = el.getBoundingClientRect();
          const left = rect.left - view.offsetLeft;
          const right = view.offsetLeft + view.width - rect.right;
          return (
            left >= 0 &&
            right >= 0 &&
            (!el.matches(".wrap") || Math.abs(left - right) < 1)
          );
        });
      },
      pageScaleFactor,
      { timeout: 3000 },
    );
  }
  await phone.close();
  for (const path of ["/", ...links]) {
    await page.goto(base + path);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator("h1").count(), 1);
    if (canonical)
      assert.equal(
        await page.locator("link[rel=canonical]").getAttribute("href"),
        new URL(path, canonical).href,
      );
    await page.addScriptTag({ content: axe.source });
    for (const theme of ["dark", "light"]) {
      if (
        (await page.evaluate(
          () => document.documentElement.dataset.theme || "light",
        )) !== theme
      )
        await page.locator("header .icon").click();
      const views = widths.map((width) => ({
        width,
        height: width < 700 ? 812 : 900,
      }));
      views.push(
        { width: 640, height: 320 },
        { width: 820, height: 390 },
        { width: 1024, height: 768 },
      );
      for (const { width, height } of views) {
        await page.setViewportSize({ width, height });
        const problems = await page.evaluate(() => {
          const errors = [];
          for (const el of document.querySelectorAll(
            "html,main,.wrap,.card,.cover .relative,.stats,.btn,.badge,h1,h2,h3,p,li,.filter",
          )) {
            if (
              el.closest(".cover") &&
              el.getBoundingClientRect().right >
                el.closest(".cover").getBoundingClientRect().right + 1
            )
              errors.push("cover text");
            if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth)
              errors.push(el.className || el.localName);
          }
          const header = [...document.querySelector("header .wrap").children]
            .filter((el) => el.clientWidth)
            .map((el) => el.getBoundingClientRect());
          if (header.some((rect, i) => i && rect.left < header[i - 1].right))
            errors.push("header overlap");
          if (
            [...document.images].some(
              (img) => img.complete && !img.naturalWidth,
            )
          )
            errors.push("image");
          return errors;
        });
        if (problems.length)
          issues.add(
            path + " " + width + "x" + height + " " + problems.join(","),
          );
        if (theme === "dark" && width < 1024 && path === "/") {
          await page.getByLabel("Open navigation").click();
          assert(await page.locator("header dialog").isVisible());
          await page.keyboard.press("Escape");
          assert(
            await page
              .getByLabel("Open navigation")
              .evaluate((el) => el === document.activeElement),
          );
        }
      }
      {
        await page.setViewportSize({
          width: theme === "dark" ? 390 : 1280,
          height: 850,
        });
        const violations = await page.evaluate(async () =>
          (
            await window.axe.run({
              runOnly: {
                type: "tag",
                values: [
                  "wcag2a",
                  "wcag2aa",
                  "wcag21a",
                  "wcag21aa",
                  "wcag22aa",
                ],
              },
            })
          ).violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        );
        for (const v of violations) issues.add(theme + " " + JSON.stringify(v));
      }
    }
    console.log(path, "checked");
  }
  await page.getByText("Back to Projects", { exact: false }).first().click();
  await page.waitForURL(base + "/#projects");
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.getByText(/form is currently unavailable/).waitFor();
  const api = base + "/api/contact";
  assert.equal((await (await page.request.get(api)).json()).available, false);
  const data = {
    name: "Test Visitor",
    email: "test@example.org",
    subject: "Local check",
    message: "Testing validation only",
  };
  for (const [body, status] of [
    [{}, 422],
    [{ ...data, website: "bot" }, 422],
    [{ ...data, subject: "bad\nvalue" }, 422],
    [{ ...data, message: "a".repeat(4001) }, 422],
    [data, 503],
    [data, 429],
  ]) {
    assert.equal(
      (await page.request.post(api, { data: body })).status(),
      status,
    );
  }
  let accepted = false;
  await page.route("**/api/contact", (route) =>
    route.request().method() === "GET"
      ? route.fulfill({ json: { available: true } })
      : route.fulfill({
          status: accepted ? 200 : 502,
          json: accepted ? { accepted: true } : { error: "Delivery failed" },
        }),
  );
  await page.reload();
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await page.locator("form button").click();
  await page.locator(".invalid").first().waitFor();
  assert.equal(await page.locator(".invalid").count(), 4);
  for (const [name, value] of Object.entries(data))
    await page.locator('[name="' + name + '"]').fill(value);
  await page.locator("form button").click();
  await page.getByText("Delivery failed").waitFor();
  assert.equal(await page.locator("textarea").inputValue(), data.message);
  accepted = true;
  await page.locator("form button").click();
  const confirmation = page.getByRole("dialog", { name: "Message sent!" });
  await confirmation.getByRole("button", { name: "Done" }).click();
  await confirmation.waitFor({ state: "hidden" });
  assert.equal(await page.locator("textarea").inputValue(), "");
  assert.deepEqual([...issues], []);
  console.log("All checks passed");
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await browser?.close();
  server.closeAllConnections();
  server.close();
  await app.close();
}

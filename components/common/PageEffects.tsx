"use client";
import { useEffect } from "react";

const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Each signal follows a cubic curve through the gap above the stats panel.
function connectOrbit(art: HTMLElement, reduced: MediaQueryList) {
  const layer = document.querySelector<SVGSVGElement>(".orbit-signals");
  const panel = document.querySelector<HTMLElement>("#home .stats");
  if (!layer || !panel) return;
  const targets = panel.querySelectorAll("svg");
  const signals = Array.from(layer.querySelectorAll("g"), (group, i) => ({
    group,
    paths: group.querySelectorAll("path"),
    dots: group.querySelectorAll("circle"),
    icon: targets[i],
  }));
  let frame = 0;
  function draw() {
    frame = 0;
    if (reduced.matches) return;
    const { top, left, right } = panel!.getBoundingClientRect();
    const progress = Math.min((innerHeight - top) / (innerHeight * .48), scrollY / 240);
    if (progress <= 0 || progress >= 1) {
      layer!.style.visibility = "hidden";
      return;
    }
    const bounds = layer!.getBoundingClientRect();
    const photo = art.getBoundingClientRect();
    const boxes = signals.map(({ icon }) => icon.getBoundingClientRect());
    layer!.style.visibility = "visible";
    const twoRows = boxes[2].top > boxes[0].bottom;
    signals.forEach(({ group, paths, dots }, i) => {
      const t = clamp((progress - i * .055) / .83);
      const flight = clamp(t / .76);
      const ripple = clamp((t - .76) / .24);
      const angle = ((twoRows ? [1, 2, 0, 3][i] : i) - 1.5) * .35;
      const x = photo.left - bounds.left + photo.width * (.5 + .424 * Math.sin(angle));
      const y = photo.top - bounds.top + photo.height * (.5 + .424 * Math.cos(angle));
      const endX = boxes[i].left - bounds.left + boxes[i].width / 2;
      const endY = boxes[i].top - bounds.top + boxes[i].height / 2;
      const lane = top - bounds.top - 20;
      // Route around the first row of numbers on compact screens.
      const around = twoRows && i >= 2;
      const edge = (i === 2 ? left : right) - bounds.left;
      const ax = around ? edge : x;
      const ay = around ? y : lane;
      const bx = around ? edge + (i === 2 ? -45 : 45) : endX;
      const by = around ? endY : lane;
      const curve = `M${x},${y} C${ax},${ay} ${bx},${by} ${endX},${endY}`;
      paths[0].setAttribute("d", curve);
      const u = 1 - flight;
      const dx = u ** 3 * x + 3 * u * flight * (u * ax + flight * bx) + flight ** 3 * endX;
      const dy = u ** 3 * y + 3 * u * flight * (u * ay + flight * by) + flight ** 3 * endY;
      group.style.opacity = String(clamp(t * 8) * (1 - ripple));
      dots[0].setAttribute("transform", `translate(${dx} ${dy})`);
      dots[1].setAttribute("transform", `translate(${dx} ${dy})`);
      dots[2].setAttribute("transform", `translate(${endX} ${endY})`);
      dots[2].setAttribute("r", String(ripple * 34));
      // Trim the trail to the exact moving point, even on wide screens.
      const cx = u * u * x + 2 * u * flight * ax + flight * flight * bx;
      const cy = u * u * y + 2 * u * flight * ay + flight * flight * by;
      paths[1].setAttribute("d", `M${x},${y} C${u*x + flight*ax},${u*y + flight*ay} ${cx},${cy} ${dx},${dy}`);
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    window.removeEventListener("scroll", schedule);
    if (entry.isIntersecting) {
      window.addEventListener("scroll", schedule, { passive: true });
      schedule();
    } else layer.style.visibility = "hidden";
  });
  observer.observe(panel);
  window.addEventListener("resize", schedule);
  reduced.addEventListener("change", schedule);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    reduced.removeEventListener("change", schedule);
  };
}

// All content is visible even before hydration or without JavaScript.
export default function PageEffects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const art = document.querySelector<HTMLElement>(".art");
    const disconnectOrbit = art && connectOrbit(art, reduced);
    const source = art?.querySelector("source");
    const orbit = art?.querySelector("picture");
    const precise = matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    function centerOrbit() {
      cancelAnimationFrame(frame);
      frame = 0;
      orbit?.style.removeProperty("transform");
    }
    function followPointer(event: PointerEvent) {
      if (
        !art ||
        !orbit ||
        reduced.matches ||
        !precise.matches ||
        event.pointerType !== "mouse"
      )
        return;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = art.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        orbit.style.transform = `translate3d(${x * 14}px, ${y * 14}px, 0)`;
      });
    }
    let onScreen = false;
    function sync() {
      const play = onScreen && !document.hidden && !reduced.matches;
      if (!play) centerOrbit();
      if (document.hidden || reduced.matches) finishCounts();
      // An external SVG's internal animation cannot be paused by parent CSS.
      if (source) source.media = play ? "all" : "not all";
    }
    const timers = new Map<HTMLElement, number>();
    function finishCounts() {
      timers.forEach((timer, el) => {
        clearTimeout(timer);
        el.textContent = el.dataset.count!;
      });
      timers.clear();
    }
    function count(el: HTMLElement) {
      const value = el.dataset.count!;
      const target = parseInt(value, 10);
      if (!target) return;
      let n = 0;
      function tick() {
        if (n >= target || reduced.matches || document.hidden) {
          el.textContent = value;
          timers.delete(el);
          return;
        }
        el.textContent = String(n++) + (value.endsWith("+") ? "+" : "");
        timers.set(el, window.setTimeout(tick, 500 / target));
      }
      tick();
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (el === art) {
          onScreen = entry.isIntersecting;
          sync();
        } else if (entry.isIntersecting) {
          observer.unobserve(el);
          if (reduced.matches || document.hidden) continue;
          if (el.hasAttribute("data-count")) count(el);
          else el.classList.add("reveal");
        }
      }
    });
    document
      .querySelectorAll("[data-reveal],[data-count],.art")
      .forEach((el) => observer.observe(el));
    document.addEventListener("visibilitychange", sync);
    art?.addEventListener("pointermove", followPointer);
    art?.addEventListener("pointerleave", centerOrbit);
    reduced.addEventListener("change", sync);
    return () => {
      disconnectOrbit?.();
      observer.disconnect();
      art?.removeEventListener("pointermove", followPointer);
      art?.removeEventListener("pointerleave", centerOrbit);
      centerOrbit();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      finishCounts();
    };
  }, []);
  return null;
}

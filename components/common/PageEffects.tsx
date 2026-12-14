"use client";
import { useEffect } from "react";

// All content is visible even before hydration or without JavaScript.
export default function PageEffects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const light = matchMedia(
      "(pointer: coarse), (max-width: 767px), (update: slow)",
    );
    const art = document.querySelector<HTMLElement>(".art");
    const source = art?.querySelector("source");
    let onScreen = false;
    function sync() {
      const play = onScreen && !document.hidden && !reduced.matches;
      if (document.hidden || reduced.matches) finishCounts();
      art?.classList.toggle("floating", play && light.matches);
      // An external SVG's internal animation cannot be paused by parent CSS.
      if (source) source.media = play && !light.matches ? "all" : "not all";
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
    light.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      light.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      finishCounts();
    };
  }, []);
  return null;
}

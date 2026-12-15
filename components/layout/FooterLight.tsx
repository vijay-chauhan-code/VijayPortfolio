"use client";

import { useEffect, useRef } from "react";

export default function FooterLight({ name }: { name: string }) {
  const mark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const word = mark.current;
    const footer = word?.closest("footer");
    if (!word || !footer) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let x = 0;
    let y = 0;

    const move = (point: PointerEvent | Touch) => {
      if (reduced.matches) return;
      x = point.clientX;
      y = point.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = footer.getBoundingClientRect();
        const label = word.getBoundingClientRect();
        footer.style.setProperty("--light-x", (x - box.left) + "px");
        footer.style.setProperty("--light-y", (y - box.top) + "px");
        word.style.setProperty("--beam", (x - label.left) + "px");
        footer.classList.add("lit");
      });
    };
    function pointer(event: PointerEvent) {
      if (event.pointerType !== "touch") move(event);
    }
    function touch(event: TouchEvent) {
      if (event.touches.length === 1) move(event.touches[0]);
      else hide();
    }
    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      footer?.classList.remove("lit");
    }
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    footer.addEventListener("pointermove", pointer, options);
    footer.addEventListener("pointerleave", event => {
      if (event.pointerType !== "touch") hide();
    }, options);
    footer.addEventListener("touchstart", touch, options);
    footer.addEventListener("touchmove", touch, options);
    footer.addEventListener("touchend", hide, options);
    footer.addEventListener("touchcancel", hide, options);
    reduced.addEventListener("change", hide, options);
    window.addEventListener("blur", hide, options);
    return () => {
      listeners.abort();
      hide();
    };
  }, []);

  return (
    <div ref={mark} className="footer-mark" data-name={name} aria-hidden="true">
      {name}
    </div>
  );
}

import { useEffect, useState } from "react";

export function useActive() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main>section"),
    ).reverse();
    if (!sections.length) return;
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      // Pixel margins keep the activation line relative to viewport height.
      const height = document.documentElement.clientHeight;
      const line = Math.round(height * 0.32);
      observer = new IntersectionObserver(
        () => {
          const current = sections.find(
            (section) => section.getBoundingClientRect().top <= line + 1,
          );
          setActive(current?.id ?? "home");
        },
        {
          rootMargin: `-${line}px 0px -${Math.max(0, height - line - 1)}px 0px`,
        },
      );
      sections.forEach((section) => observer.observe(section));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);
  return active;
}

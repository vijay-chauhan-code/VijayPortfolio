import { useEffect, useState } from "react";
export function useActive() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main>section"));
    function update() {
      const current = sections
        .filter(
          (s) => s.getBoundingClientRect().top <= window.innerHeight * 0.32,
        )
        .pop();
      setActive(
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
          ? "contact"
          : current?.id || "home",
      );
    }
    const observer = new IntersectionObserver(update, {
      rootMargin: "-30% 0px -68%",
    });
    sections.forEach((s) => observer.observe(s));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);
  return active;
}

"use client";
import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import Image from "next/image";
import portrait from "@/public/images/profile.jpg";
import { useEffect, useRef, useState } from "react";
import Socials from "@/components/common/Socials";
import { nav, person } from "@/data/profile";
import { useActive } from "@/hooks/useActive";

function toggle() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
}
export default function Header({
  pdf,
  detail = false,
}: {
  pdf: string | null;
  detail?: boolean;
}) {
  const root = detail ? "/" : "";
  const section = useActive();
  const active = detail ? "projects" : section;
  const dialog = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const start = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement;
    const reset = () => {
      root.style.removeProperty("--visible-width");
      root.style.removeProperty("--visible-left");
      root.style.removeProperty("--visible-bottom");
    };
    // Pinch zoom shrinks the visible area without changing CSS breakpoints.
    // Reflow only where the current layout can still fit. Keep native
    // panning available at higher magnification.
    const phone = matchMedia("(width < 640px)");
    let adjusted = false;
    const align = () => {
      if (viewport.scale <= 1 && !adjusted) return;
      adjusted = viewport.scale > 1;
      const fits = phone.matches
        ? viewport.width >= 280
        : viewport.width >= 960;
      const bottom = Math.max(
        0,
        window.innerHeight - viewport.height - viewport.offsetTop,
      );
      root.toggleAttribute("data-allow-pan", phone.matches && !fits);
      if (viewport.scale <= 1 || !fits) {
        reset();
        return;
      }
      root.style.setProperty("--visible-width", viewport.width + "px");
      root.style.setProperty("--visible-left", viewport.offsetLeft + "px");
      root.style.setProperty("--visible-bottom", bottom + "px");
    };
    align();
    phone.addEventListener("change", align);
    viewport.addEventListener("resize", align);
    viewport.addEventListener("scroll", align, { passive: true });
    return () => {
      phone.removeEventListener("change", align);
      viewport.removeEventListener("resize", align);
      viewport.removeEventListener("scroll", align);
      root.removeAttribute("data-allow-pan");
      reset();
    };
  }, []);
  useEffect(() => {
    const desktop = matchMedia("(min-width:1024px)");
    const close = () => {
      if (desktop.matches) dialog.current?.close();
    };
    desktop.addEventListener("change", close);
    const observer = new IntersectionObserver(([entry]) =>
      setScrolled(!entry.isIntersecting),
    );
    if (start.current) observer.observe(start.current);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", close);
    };
  }, []);
  const links = nav.map((label, index) => (
    <a
      key={label}
      href={root + "#" + label.toLowerCase()}
      aria-current={active === label.toLowerCase() ? "location" : undefined}
      onClick={() => dialog.current?.close()}
    >
      <span
        className="nav-window"
        style={{ animationDelay: index * 35 + "ms" }}
      >
        <span>{label}</span>
      </span>
    </a>
  ));
  return (
    <>
      <span
        aria-hidden
        ref={start}
        className="absolute top-0 h-4 w-px pointer-events-none"
      />
      <header className={scrolled ? "solid" : ""}>
        <div className="wrap flex items-center justify-between">
          <a
            className="brand-link"
            href={root + "#home"}
            aria-label="Vijay Chauhan home"
          >
            <Image
              src={portrait}
              alt=""
              width={44}
              height={44}
              loading="eager"
              className="rounded-full"
            />
            <span>{person.name}</span>
          </a>
          <nav aria-label="Primary" className="hidden lg:flex">
            {links}
          </nav>
          <div className="flex gap-2 items-center">
            <button
              aria-label="Toggle color theme"
              className="icon"
              onClick={toggle}
            >
              <Sun className="sun" />
              <Moon className="moon" />
            </button>
            <a
              className="btn small"
              href={pdf ?? root + "#resume"}
              target={pdf ? "_blank" : undefined}
              rel="noopener noreferrer"
              title="View Resume"
            >
              <FileText size={16} />
              Resume
            </a>
            <button
              aria-haspopup="dialog"
              aria-label="Open navigation"
              className="p-3 lg:hidden"
              onClick={() => dialog.current?.showModal()}
            >
              <Menu />
            </button>
          </div>
        </div>
        <dialog ref={dialog} aria-label="Navigation">
          <button
            className="ml-auto block p-3"
            aria-label="Close navigation"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <nav aria-label="Mobile">{links}</nav>
        </dialog>
        <div className="progress" aria-hidden="true" />
      </header>
      <aside className="shortcut-rail" aria-label="Quick links">
        <Socials quick pdf={pdf} detail={detail} />
      </aside>
    </>
  );
}

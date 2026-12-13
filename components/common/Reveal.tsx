"use client";
import { useReducedMotion, animate, useInView } from "motion/react";
import { useRef, useEffect } from "react";
export function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  return (
    <div
      ref={ref}
      className={visible ? "h-full reveal" : "h-full"}
      style={{ animationDelay: delay + "s" }}
    >
      {children}
    </div>
  );
}
export function Count({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !visible || reduced !== false || value === "MCA") return;
    const control = animate(0, parseInt(value), {
      duration: 0.55,
      onUpdate: (n) => {
        el.textContent = Math.round(n) + (value.endsWith("+") ? "+" : "");
      },
    });
    return () => {
      control.stop();
      el.textContent = value;
    };
  }, [value, visible, reduced]);
  return (
    <strong>
      <span className="sr-only">{value}</span>
      <span aria-hidden ref={ref}>
        {value}
      </span>
    </strong>
  );
}

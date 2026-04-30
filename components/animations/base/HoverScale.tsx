"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type HoverScaleProps = {
  children: React.ReactNode;
  className?: string;
  scale?: number;
  duration?: number;
};

export default function HoverScale({
  children,
  className,
  scale = 1.05,
  duration = 0.3,
}: HoverScaleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const enter = () =>
      gsap.to(el, { scale, duration, ease: "power2.out", overwrite: "auto" });
    const leave = () =>
      gsap.to(el, {
        scale: 1,
        duration,
        ease: "power2.out",
        overwrite: "auto",
      });

    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);

    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  });

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}

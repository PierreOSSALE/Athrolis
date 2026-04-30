"use client";

import { useMemo, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type SlideRevealProps = {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  distance?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  start?: string;
  className?: string;
};

export default function SlideReveal({
  children,
  direction = "left",
  distance = 80,
  duration = 1.0,
  delay = 0,
  once = true,
  start = "top 88%",
  className,
}: SlideRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useGSAP(
    () => {
      if (!ref.current || prefersReduced) return;

      const x =
        direction === "left" ? -distance : direction === "right" ? distance : 0;
      const y =
        direction === "up" ? distance : direction === "down" ? -distance : 0;

      gsap.fromTo(
        ref.current,
        { x, y, autoAlpha: 0 },
        {
          x: 0,
          y: 0,
          autoAlpha: 1,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            once,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} style={{ visibility: "hidden" }} className={className}>
      {children}
    </div>
  );
}

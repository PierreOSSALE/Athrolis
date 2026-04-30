"use client";

import { useMemo, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

type StaggerRevealProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
  start?: string;
};

export default function StaggerReveal({
  children,
  className,
  stagger = 0.12,
  duration = 0.7,
  delay = 0,
  start = "top 88%",
}: StaggerRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useGSAP(
    () => {
      if (!ref.current || prefersReduced) return;

      // Les enfants doivent avoir la classe .stagger-item
      const items = ref.current.querySelectorAll(".stagger-item");
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration,
          delay,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            once: true,
          },
        },
      );
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

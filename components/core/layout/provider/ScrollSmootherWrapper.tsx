"use client";

import React, { useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother, ScrollTrigger } from "@/lib/gsap";

type ScrollSmootherProps = {
  children: React.ReactNode;
  wrapperId?: string;
  contentId?: string;
  smooth?: number;
  smoothTouch?: number;
  effects?: boolean;
  normalizeScroll?: boolean;
  speed?: number;
  paused?: boolean;
};

export default function ScrollSmootherWrapper({
  children,
  wrapperId = "smooth-wrapper",
  contentId = "smooth-content",
  smooth = 1.2,
  smoothTouch = 0, // désactivé sur mobile — évite les bugs iOS
  effects = true,
  normalizeScroll = false, // true peut casser le scroll natif mobile
  speed = 1,
  paused = false,
}: ScrollSmootherProps) {
  const [enabled, setEnabled] = React.useState(false);

  useEffect(() => {
    const evaluate = () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      setEnabled(!prefersReduced && window.innerWidth >= 1024);
    };
    evaluate();
    window.addEventListener("resize", evaluate, { passive: true });
    return () => window.removeEventListener("resize", evaluate);
  }, []);

  useGSAP(() => {
    if (!enabled) return;

    const smoother = ScrollSmoother.create({
      wrapper: `#${wrapperId}`,
      content: `#${contentId}`,
      smooth,
      smoothTouch,
      effects,
      normalizeScroll,
      speed,
    });

    smoother.paused(paused);

    // 🔑 CRITIQUE : rafraîchit tous les ScrollTrigger après création du smoother
    ScrollTrigger.refresh();

    return () => {
      smoother.kill();
      ScrollTrigger.refresh();
    };
  }, [
    enabled,
    wrapperId,
    contentId,
    smooth,
    smoothTouch,
    effects,
    normalizeScroll,
    speed,
    paused,
  ]);

  return (
    <div id={wrapperId} className={enabled ? "smooth-wrapper-enabled" : ""}>
      <div id={contentId}>{children}</div>
    </div>
  );
}


"use client";

import { useEffect, useMemo, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother } from "@/lib/gsap";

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
  smooth = 1,
  smoothTouch = 0.1,
  effects = true,
  normalizeScroll = true,
  speed = 1,
  paused = false,
}: ScrollSmootherProps) {
  const [enabled, setEnabled] = useState(false);

  const ids = useMemo(
    () => ({ wrapper: `#${wrapperId}`, content: `#${contentId}` }),
    [wrapperId, contentId],
  );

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
      wrapper: ids.wrapper,
      content: ids.content,
      smooth,
      smoothTouch,
      effects,
      normalizeScroll,
      speed,
    });

    smoother.paused(paused);

    return () => smoother.kill();
  }, [enabled, ids, smooth, smoothTouch, effects, normalizeScroll, speed, paused]);

  return (
    <div id={enabled ? wrapperId : undefined}>
      <div id={enabled ? contentId : undefined}>{children}</div>
    </div>
  );
}

// components/core/layout/provider/AnchorSmoothScroll.tsx
"use client";

import { useEffect } from "react";
import { ScrollSmoother } from "@/lib/gsap";

export default function AnchorSmoothScroll() {
  useEffect(() => {
    const scrollToTarget = (target: Element | number) => {
      const smoother = ScrollSmoother.get();

      if (smoother) {
        smoother.scrollTo(target, true, "top top");
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
        return;
      }

      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      const currentPath = window.location.pathname;

      if (href.startsWith("#") || href.startsWith("/#")) {
        const id = href.replace("/#", "").replace("#", "");
        if (!id) return;

        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          scrollToTarget(el);
          window.history.pushState({}, "", `#${id}`);
        }
        return;
      }

      if (href === "/" && currentPath === "/") {
        e.preventDefault();
        scrollToTarget(0);
        window.history.replaceState({}, "", "/");
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}

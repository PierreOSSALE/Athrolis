"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { ScrollSmoother } from "@/lib/gsap";

export default function HomeOnlyLoader({ onFinish }: { onFinish: () => void }) {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const pathRef = useRef<SVGPathElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // ✅ useLayoutEffect = synchrone avant le premier paint → zéro flash
  // Le warning SSR est inoffensif ici (composant client uniquement)
  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  // 🔒 Verrouillage du scroll pendant toute la durée du loader
  useEffect(() => {
    if (!mounted) return;

    // Verrouille via ScrollSmoother si disponible
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.paused(true);
      // Reset immédiat à 0 pour être sûr
      smoother.scrollTo(0, false);
    }

    // Fallback : verrouillage CSS sur html
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = "";
      // Le unlock du smoother se fait dans handleFinish
    };
  }, [mounted]);

  // Animation ligne SVG
  useEffect(() => {
    if (!mounted) return;
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
      opacity: 1,
    });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2,
      ease: "power2.out",
      delay: 0.1,
    });
  }, [mounted]);

  // Préchargement image hero
  useEffect(() => {
    const img = new Image();
    img.src = "/images/bg-hero.jpg";
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(true);
  }, []);

  // Progression simulée
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) clearInterval(interval);
        return Math.min(next, 100);
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleFinish = useCallback(() => {
    const el = containerRef.current;

    // 🔓 Déverrouille le scroll avant la transition
    document.documentElement.style.overflow = "";
    const smoother = ScrollSmoother.get();
    if (smoother) {
      // S'assure qu'on est bien à 0 avant de réactiver
      smoother.scrollTo(0, false);
      smoother.paused(false);
    } else {
      // Pas de ScrollSmoother (mobile / reduced motion) → reset natif
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    if (!el) {
      onFinish();
      return;
    }

    gsap.to(el, {
      autoAlpha: 0,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: onFinish,
    });
  }, [onFinish]);

  useEffect(() => {
    if (progress >= 100 && imageLoaded) {
      const t = setTimeout(handleFinish, 200);
      return () => clearTimeout(t);
    }
  }, [progress, imageLoaded, handleFinish]);

  if (!mounted) return null;

  const lettersShown = "Athrolis".substring(
    0,
    Math.floor((progress / 100) * 8),
  );

  return createPortal(
    <div
      ref={containerRef}
      // z-[9999] en valeur arbitraire Tailwind v4
      className="fixed inset-0 z-9999 grid place-items-center bg-deep-forest text-white"
    >
      <div className="text-center space-y-6">
        <div className="relative inline-block min-w-[8ch]">
          <h1 className="text-4xl font-bold tracking-wider font-heading relative z-10">
            {lettersShown || "\u00A0"}
          </h1>
          <svg
            className="absolute -bottom-2 left-0 w-full h-3 z-0"
            viewBox="0 0 100 12"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              ref={pathRef}
              d="M0,12 C30,2 70,2 100,12"
              stroke="var(--color-mint)"
              strokeWidth="1.5"
              fill="none"
              opacity={0}
            />
          </svg>
        </div>

        <div className="w-64 h-[3px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-mint rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}

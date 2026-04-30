// app/(marketing)/Hero.tsx
"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import CallToActionButton from "@/components/core/ui/CallToActionButton";

type HeroProps = {
  ready: boolean;
};

export default function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // ⏸ Pas encore prêt → on reste invisible, on n'anime rien
      if (!ready) return;

      const overlay =
        sectionRef.current.querySelector<HTMLElement>(".hero-overlay");
      const titleLine1 =
        sectionRef.current.querySelector<HTMLElement>(".hero-title-1");
      const titleLine2 =
        sectionRef.current.querySelector<HTMLElement>(".hero-title-2");
      const body = sectionRef.current.querySelector<HTMLElement>(".hero-body");
      const cta = sectionRef.current.querySelector<HTMLElement>(".hero-cta");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // overlay noir → semi-transparent (révèle l'image de fond)
      tl.fromTo(overlay, { opacity: 1 }, { opacity: 0.6, duration: 1.4 }, 0);

      // "Athrolis" monte
      tl.fromTo(
        titleLine1,
        { y: 60, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9 },
        0.2,
      );

      // "Move beyond limits" avec léger skew
      tl.fromTo(
        titleLine2,
        { y: 60, autoAlpha: 0, skewX: -4 },
        { y: 0, autoAlpha: 1, skewX: 0, duration: 1.0 },
        0.4,
      );

      // Paragraphe
      tl.fromTo(
        body,
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8 },
        0.75,
      );

      // CTA
      tl.fromTo(
        cta,
        { y: 20, autoAlpha: 0, scale: 0.96 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.7 },
        0.95,
      );
    },
    // ✅ ready en dépendance : quand il passe à true, useGSAP re-run et lance la timeline
    { scope: sectionRef, dependencies: [ready] },
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full min-h-svh flex items-center justify-center px-6"
    >
      {/* Background mobile */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center md:hidden"
        style={{ backgroundImage: 'url("/images/bg-hero-mobile.jpg")' }}
      />
      {/* Background desktop */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center hidden md:block"
        style={{ backgroundImage: 'url("/images/bg-hero.jpg")' }}
      />

      {/* Overlay : commence à opacity:1 (noir complet) — GSAP l'anime à 0.6 */}
      <div
        className="hero-overlay absolute inset-0 z-10 bg-black"
        style={{ opacity: 1 }}
      />

      {/* Content : visibility:hidden jusqu'à ce que GSAP utilise autoAlpha */}
      <div className="relative z-30 text-center max-w-3xl text-white space-y-6 mt-32">
        <h1 className="text-3xl sm:text-6xl font-extrabold leading-tight tracking-tight font-heading uppercase italic">
          <span className="hero-title-1 block" style={{ visibility: "hidden" }}>
            Athrolis
          </span>
          <span
            className="hero-title-2 block font-outline text-transparent"
            style={{ visibility: "hidden" }}
          >
            Move beyond limits
          </span>
        </h1>

        <p
          className="hero-body text-base sm:text-lg text-white/80"
          style={{ visibility: "hidden" }}
        >
          Transform your body and mindset with <strong>Athrolis</strong>.
          Discover premium coaching and training programs tailored to push you
          beyond your limits — because you&apos;re built for more.
        </p>

        <div className="hero-cta" style={{ visibility: "hidden" }}>
          <CallToActionButton href="/book" label="Book a free consultation" />
        </div>
      </div>
    </section>
  );
}

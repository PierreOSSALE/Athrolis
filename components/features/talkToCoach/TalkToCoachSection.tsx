// components/features/talkToCoach/TalkToCoachSection.tsx
"use client";

import ScrollReveal from "@/components/animations/base/ScrollReveal";
import TextReveal from "@/components/animations/base/TextReveal";
import CallToActionButton from "@/components/core/ui/CallToActionButton";

export default function TalkToCoachSection() {
  return (
    <section className="bg-mint text-dark-olive py-16 px-6 sm:px-12">
      <div className="max-w-3xl mx-auto text-center space-y-2">
        <TextReveal
          text="TALK TO YOUR COACH"
          as="h2"
          className="text-6xl font-heading font-extrabold tracking-tight leading-tight"
        />

        <ScrollReveal delay={0.15}>
          <p className="text-base sm:text-lg text-deep-forest/90">
            Let's figure out what works best for your body and life.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.25} className="pt-2">
          <CallToActionButton
            href="/book"
            label="Book a free consultation"
            color="dark-olive"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

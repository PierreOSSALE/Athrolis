// components/features/services/ServicesGridSection.tsx
"use client";

import HoverScale from "@/components/animations/base/HoverScale";
import TextReveal from "@/components/animations/base/TextReveal";
import ServicesCard from "./ServicesCard";
import SlideReveal from "@/components/animations/base/SlideReveal";

export default function ServicesGridSection() {
  return (
    <section id="services" className="bg-deep-forest py-16 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <TextReveal
          text="SERVICES ADAPTED TO FIT YOU"
          as="h2"
          className="text-center text-white text-2xl sm:text-5xl font-heading font-semibold italic mb-12 max-w-800 mx-auto p-4"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <SlideReveal direction="right" duration={0.9} delay={0}>
            <HoverScale className="grid-item" scale={1.03} duration={0.25}>
              <ServicesCard
                title="Personal training"
                image="/images/services/personal-training.jpg"
                href="/services/personal-training"
              />
            </HoverScale>
          </SlideReveal>
          <SlideReveal direction="up" duration={0.9} delay={0.15}>
            {" "}
            <HoverScale className="grid-item" scale={1.03} duration={0.25}>
              <ServicesCard
                title="Run coaching"
                image="/images/services/run-coaching.jpg"
                href="/services/run-coaching"
              />
            </HoverScale>
          </SlideReveal>
          <SlideReveal direction="left" duration={0.9} delay={0.3}>
            <HoverScale className="grid-item" scale={1.03} duration={0.25}>
              <ServicesCard
                title="Health coaching"
                image="/images/services/health-coaching.jpg"
                href="/services/health-coaching"
              />
            </HoverScale>
          </SlideReveal>
        </div>
      </div>
    </section>
  );
}

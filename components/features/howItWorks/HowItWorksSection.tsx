// components/features/howItWorks/HowItWorksSection.tsx
"use client";

import Card3D from "@/components/animations/advanced/Card3D";
import ScrollReveal from "@/components/animations/base/ScrollReveal";
import TextReveal from "@/components/animations/base/TextReveal";
import CallToActionButton from "@/components/core/ui/CallToActionButton";
import StepCard from "./StepCard";
import SlideReveal from "@/components/animations/base/SlideReveal";

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative bg-linear-to-b from-[#333932] via-[#363b35] to-[#242923] py-16 px-6 sm:px-10"
    >
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "url('/images/noise.png')",
          opacity: 0.08,
          backgroundRepeat: "repeat",
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4 mb-10">
          <ScrollReveal
            direction="down"
            className="absolute top-15 left-0 bg-deep-forest text-white text-xl sm:text-2xl font-medium px-12 py-6 max-w-3xl"
          >
            <p>
              Health and wellness feel <br /> simple with the right strategy
            </p>
          </ScrollReveal>

          <TextReveal
            text="YOUR PLAN"
            as="h2"
            className="md:absolute mt-40 md:mt-0 md:top-15 md:right-28 p-6 text-3xl sm:text-6xl font-extrabold leading-tight tracking-tight font-heading uppercase italic bold font-outline text-transparent text-center md:text-right max-w-3xl"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 md:mt-40">
          <SlideReveal direction="right" duration={0.9} delay={0}>
            {" "}
            <Card3D className="grid-item rounded-xl! border-0 bg-transparent p-0 shadow-none">
              <StepCard
                step={1}
                title="START WITH YOU"
                description="Book a free consultation and tell me about your health goals, availability, and lifestyle."
              />
            </Card3D>
          </SlideReveal>
          <SlideReveal direction="down" duration={0.9} delay={0.15}>
            <Card3D className="grid-item rounded-xl border-0 bg-transparent p-0 shadow-none">
              <StepCard
                step={2}
                title="BUILD YOUR PLAN"
                description="We'll map out a clear, doable routine based on your preferences, needs, and how you want to feel day to day."
              />
            </Card3D>{" "}
          </SlideReveal>

          <SlideReveal direction="left" duration={0.9} delay={0.3}>
            <Card3D className="grid-item rounded-xl border-0 bg-transparent p-0 shadow-none">
              <StepCard
                step={3}
                title="PUT INTO ACTION"
                description="You'll start small, stay supported, and make progress in a way that feels natural, flexible, and realistic for your life."
              />
            </Card3D>{" "}
          </SlideReveal>
        </div>

        <ScrollReveal className="text-center" delay={0.2}>
          <CallToActionButton
            href="/book"
            label="Book a free consultation"
            color="mint"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}

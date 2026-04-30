// components/features/plan/RightPlanSection.tsx
"use client";

import SlideReveal from "@/components/animations/base/SlideReveal";
import ScrollReveal from "@/components/animations/base/ScrollReveal";
import TextReveal from "@/components/animations/base/TextReveal";
import DynamicButton from "@/components/core/ui/DynamicButton";
import Image from "next/image";
import AccordionList from "./AccordionList";

export default function RightPlanSection() {
  return (
    <section className="relative bg-black text-white py-16 bg-cover bg-center min-h-svh z-10">
      <Image
        src="/images/RightPlan.png"
        alt="Background"
        fill
        quality={100}
        className="-z-1 object-cover"
      />
      <div className="absolute top-0 left-0 -z-1 bg-black/80 w-full h-full" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.75),transparent)] -z-2" />

      <div className="flex flex-col gap-8 max-w-7xl px-4 sm:px-6 lg:px-12 mx-auto">
        <TextReveal
          text="Because the right plan makes all the difference"
          as="h2"
          className="text-2xl text-center md:text-start md:text-5xl font-heading font-bold uppercase leading-tight"
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <SlideReveal direction="left" duration={1.1} className="space-y-6 m-auto">
            <p className="text-white/80 max-w-md">
              We'll work together to establish a routine that supports your
              long-term physical and mental well-being, rooted in consistency
              and self-awareness rather than discipline alone.
            </p>

            <DynamicButton href="/how-it-works" label="How it works" />
          </SlideReveal>

          <ScrollReveal direction="up" delay={0.15} className="w-full">
            <AccordionList />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

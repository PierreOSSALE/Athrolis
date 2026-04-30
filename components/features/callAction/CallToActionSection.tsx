// components/feature/callAction/CallToActionSection.tsx
"use client";

import ScrollReveal from "@/components/animations/base/ScrollReveal";
import CallToActionButton from "@/components/core/ui/CallToActionButton";

export default function CallToActionSection() {
  return (
    <section className="bg-mint text-deep-forest py-8 px-6 sm:px-12">
      <ScrollReveal className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <h2 className="text-xl sm:text-2xl font-heading font-semibold text-center sm:text-left">
          NEED HELP GETTING STARTED?
        </h2>

        <div className="pt-1 sm:pt-0">
          <CallToActionButton
            href="/book"
            label="Book a free consultation"
            color="deep-forest"
          />
        </div>
      </ScrollReveal>
    </section>
  );
}

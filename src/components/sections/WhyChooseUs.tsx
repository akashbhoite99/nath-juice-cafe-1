/* 5. Why Choose Nath Juice & Cafe? — points come from src/data/features.ts */

import type { ComponentType } from "react";
import Section from "@/components/ui/Section";
import { GlassIcon, HeartIcon, LeafIcon, SmileIcon, SparkleIcon, WalletIcon } from "@/components/ui/Icons";
import { features, type FeatureIcon } from "@/data/features";
import { sections } from "@/content/sections";
import { t } from "@/content/i18n";

const icons: Record<FeatureIcon, ComponentType<{ className?: string }>> = {
  leaf: LeafIcon,
  heart: HeartIcon,
  sparkle: SparkleIcon,
  wallet: WalletIcon,
  glass: GlassIcon,
  smile: SmileIcon,
};

export default function WhyChooseUs() {
  return (
    <Section id="why-us" heading={sections.whyUs} tone="white">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => {
          const Icon = icons[f.icon];
          return (
            <li key={f.icon} className="reveal">
              <div className="group h-full rounded-card bg-cream p-7 ring-1 ring-saffron/10 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <span className="inline-grid size-14 place-items-center rounded-2xl bg-brand-gradient text-maroon shadow-soft transition group-hover:rotate-6 motion-reduce:transition-none">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-heading">{t(f.title)}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/75">{t(f.text)}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { pricing } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard } from "@/components/ui/TiltCard";

export function Pricing() {
  return (
    <section id="pricing" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading label="Pricing" title="Plans & Pricing" subtitle="Starting from $100 — tailored to your project scope" />

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {pricing.map((plan, i) => (
            <TiltCard key={plan.name}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative glass rounded-3xl p-8 h-full flex flex-col gradient-border glow-hover ${
                  plan.recommended ? "ring-2 ring-primary/50 scale-105" : ""
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs px-4 py-1 rounded-full font-medium">
                    Recommended
                  </span>
                )}
                <h3 className="font-display text-xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  {plan.price !== null ? (
                    <>
                      <span className="text-4xl font-bold text-gradient">${plan.price}</span>
                      <span className="text-slate-500 text-sm ml-2">{plan.period}</span>
                    </>
                  ) : (
                    <span className="text-2xl font-bold text-gradient">Custom Quote</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check size={16} className="text-accent shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <MagneticButton href="#contact" className={`w-full ${plan.recommended ? "bg-primary text-white" : "glass text-white border border-white/10"} !flex`}>
                  Get Started
                </MagneticButton>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Trophy } from "lucide-react";
import { experience, achievements } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = { work: Briefcase, education: GraduationCap };

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading label="Experience" title="My Journey" subtitle="Professional work, education & achievements" />

        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          {experience.map((item, i) => {
            const Icon = icons[item.type];
            return (
              <motion.div
                key={`${item.company}-${item.title}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16 md:pl-20 pb-12 last:pb-0"
              >
                <div className="absolute left-4 md:left-6 w-5 h-5 rounded-full bg-primary flex items-center justify-center ring-4 ring-background">
                  <Icon size={10} className="text-white" />
                </div>
                <div className="glass rounded-2xl p-6 gradient-border glow-hover">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <span className="text-xs text-accent glass px-3 py-1 rounded-full">{item.period}</span>
                  </div>
                  <p className="text-primary text-sm font-medium mb-2">{item.company}</p>
                  <p className="text-slate-400 text-sm">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {achievements.map((a, i) => (
            <div key={a} className="glass rounded-2xl p-5 flex items-start gap-3 glow-hover">
              <Trophy size={18} className="text-accent shrink-0 mt-0.5" />
              <p className="text-sm text-slate-300">{a}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

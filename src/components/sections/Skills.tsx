"use client";

import { motion } from "framer-motion";
import { skills, techMarquee } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categories = [
  { key: "frontend", label: "Frontend", color: "#3B82F6" },
  { key: "backend", label: "Backend", color: "#8B5CF6" },
  { key: "database", label: "Database", color: "#06B6D4" },
  { key: "cloud", label: "Cloud", color: "#3B82F6" },
  { key: "ai", label: "AI", color: "#8B5CF6" },
] as const;

export function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <SectionHeading label="Skills" title="Tech Stack" subtitle="Technologies I work with daily" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {categories.map((cat, ci) => {
            const items = skills[cat.key];
            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1 }}
                className="glass rounded-2xl p-6 gradient-border glow-hover"
              >
                <h3 className="font-display font-bold text-lg mb-5" style={{ color: cat.color }}>
                  {cat.label}
                </h3>
                <div className="space-y-4">
                  {items.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-slate-300">{skill.name}</span>
                        <span className="text-slate-500">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full rounded-full"
                          style={{ background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="relative overflow-hidden py-6 glass rounded-2xl">
          <div className="flex marquee-track whitespace-nowrap">
            {[...techMarquee, ...techMarquee].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="mx-6 text-lg font-display font-semibold text-slate-500 hover:text-gradient transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

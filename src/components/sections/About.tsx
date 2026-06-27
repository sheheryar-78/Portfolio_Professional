"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { about, siteConfig, experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function About() {
  const workExp = experience.filter((e) => e.type === "work");

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading label="About Me" title="Who I Am" subtitle="Python developer specializing in AI automations & full stack development" />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-2xl group-hover:opacity-100 opacity-50 transition-opacity" />
            <div className="relative rounded-3xl overflow-hidden gradient-border aspect-[4/5] max-w-md mx-auto">
              <Image
                src={siteConfig.profileImage}
                alt={siteConfig.name}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-300 leading-relaxed mb-4">{about.intro}</p>
            <p className="text-slate-400 leading-relaxed mb-4">{about.journey}</p>
            <p className="text-slate-400 leading-relaxed mb-8">{about.education}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {siteConfig.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-5 text-center glow-hover"
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-sm text-slate-400 mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <MagneticButton href={`mailto:${siteConfig.email}`} className="bg-primary text-white">
              <Download size={16} /> Download CV
            </MagneticButton>
          </motion.div>
        </div>

        <div className="mt-20 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-px" />
          <div className="space-y-12">
            {workExp.map((item, i) => (
              <motion.div
                key={item.company + item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 md:-translate-x-1.5 ring-4 ring-background z-10" />
                <div className="md:w-1/2 pl-12 md:pl-0">
                  <div className="glass rounded-2xl p-6 glow-hover gradient-border">
                    <span className="text-xs text-accent font-medium">{item.period}</span>
                    <h3 className="font-display text-xl font-bold mt-1">{item.title}</h3>
                    <p className="text-primary text-sm mb-2">{item.company}</p>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

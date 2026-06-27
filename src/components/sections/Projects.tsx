"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import { Github, ExternalLink, X } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

const filters = ["all", "ai", "web"];

export function Projects() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <SectionHeading label="Portfolio" title="Featured Projects" subtitle="Nexcall AI call agent & custom development work" />

        <div className="flex justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              data-cursor
              className={`px-5 py-2 rounded-full text-sm capitalize transition-all ${
                active === f
                  ? "bg-primary text-white glow-primary"
                  : "glass text-slate-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <Swiper
          modules={[EffectCoverflow, Pagination, Navigation]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          coverflowEffect={{ rotate: 20, stretch: 0, depth: 120, modifier: 1, slideShadows: false }}
          pagination={{ clickable: true }}
          navigation
          className="!pb-14"
        >
          {filtered.map((project) => (
            <SwiperSlide key={project.id} className="!w-[320px] md:!w-[420px]">
              <motion.div
                whileHover={{ y: -8 }}
                className="glass rounded-3xl overflow-hidden gradient-border glow-hover cursor-pointer"
                onClick={() => setSelected(project)}
                data-cursor
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 flex items-center justify-center">
                  <div className="w-48 h-28 rounded-lg border-2 border-white/10 bg-background/80 shadow-2xl flex items-center justify-center">
                    <span className="font-display font-bold text-gradient text-lg">{project.title}</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-accent text-xs font-medium uppercase tracking-wider">{project.subtitle}</p>
                  <h3 className="font-display text-xl font-bold mt-1 mb-2">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/5 text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSelected(null)} />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative glass rounded-3xl p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto gradient-border"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <p className="text-accent text-sm font-medium">{selected.subtitle}</p>
              <h3 className="font-display text-3xl font-bold mt-1 mb-4">{selected.title}</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">{selected.longDescription}</p>
              <ul className="space-y-2 mb-6">
                {selected.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-6">
                {selected.tech.map((t) => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <MagneticButton href={selected.github} className="bg-primary text-white">
                  <Github size={16} /> GitHub
                </MagneticButton>
                {selected.live && (
                  <MagneticButton href={selected.live} className="glass text-white border border-white/10">
                    <ExternalLink size={16} /> Live Demo
                  </MagneticButton>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

import "swiper/css";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <SectionHeading label="Certifications" title="Credentials" subtitle="NAVTTC Advanced Python & NSCT certification" />

        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          className="!pb-4"
        >
          {certifications.map((cert, i) => (
            <SwiperSlide key={cert.title}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group glass rounded-3xl p-8 gradient-border glow-hover h-full hover:scale-[1.02] transition-transform duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:glow-primary transition-all">
                  <Award className="text-primary" size={32} />
                </div>
                <h3 className="font-display text-xl font-bold mb-2">{cert.title}</h3>
                <p className="text-primary text-sm mb-1">{cert.issuer}</p>
                <p className="text-slate-500 text-sm mb-4">{cert.year}</p>
                {"description" in cert && cert.description && (
                  <p className="text-slate-400 text-sm mb-4">{cert.description}</p>
                )}
                {cert.verify && (
                  <a
                    href={cert.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-accent hover:text-white transition-colors"
                    data-cursor
                  >
                    Verify <ExternalLink size={14} />
                  </a>
                )}
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

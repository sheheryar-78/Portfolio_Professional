"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown, Download, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

function TypingText({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[index];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setDisplay(current.slice(0, display.length + 1));
          if (display.length === current.length) {
            setTimeout(() => setDeleting(true), 2000);
          }
        } else {
          setDisplay(current.slice(0, display.length - 1));
          if (display.length === 0) {
            setDeleting(false);
            setIndex((i) => (i + 1) % texts.length);
          }
        }
      },
      deleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [display, deleting, index, texts]);

  return (
    <span className="text-gradient">
      {display}
      <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}>|</motion.span>
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center section-padding pt-32 overflow-hidden">
      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-slate-300 mb-6"
          >
            <Sparkles size={14} className="text-accent" />
            Available for freelance projects
          </motion.div>

          <p className="text-slate-400 text-lg mb-2">Hello, I&apos;m</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4">
            <span className="text-white">Muhammad Sheheryar</span>
            <br />
            <span className="text-gradient">Subhani</span>
          </h1>

          <div className="text-xl md:text-2xl text-slate-300 mb-6 h-10">
            <TypingText texts={siteConfig.roles} />
          </div>

          <p className="text-slate-400 max-w-lg mb-8 leading-relaxed">{siteConfig.tagline}</p>

          <div className="flex flex-wrap gap-4 mb-10">
            <MagneticButton href="#contact" className="bg-primary text-white">
              Hire Me
            </MagneticButton>
            <MagneticButton href="#projects" className="glass text-white border border-white/10">
              View Projects
            </MagneticButton>
            <MagneticButton href={`mailto:${siteConfig.email}`} className="glass text-white border border-white/10">
              <Download size={16} /> Resume
            </MagneticButton>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: siteConfig.github },
              { icon: Linkedin, href: siteConfig.linkedin },
              { icon: Mail, href: `mailto:${siteConfig.email}` },
            ].map(({ icon: Icon, href }) => (
              <motion.a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 rounded-full glass hover:glow-primary transition-all text-slate-400 hover:text-white"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent opacity-30 blur-2xl"
            />
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-3xl gradient-border overflow-hidden glow-primary">
              <Image
                src={siteConfig.profileImage}
                alt={siteConfig.name}
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            {["React", "Python", "AI"].map((tech, i) => (
              <motion.div
                key={tech}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
                className={`absolute glass px-4 py-2 rounded-full text-sm font-medium ${
                  i === 0 ? "-top-4 -left-4" : i === 1 ? "-bottom-4 -right-4" : "top-1/2 -right-8"
                }`}
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-white transition-colors"
        data-cursor
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.a>
    </section>
  );
}

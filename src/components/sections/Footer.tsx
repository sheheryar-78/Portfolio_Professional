"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUp, ExternalLink } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-border flex items-center justify-center glass">
                <span className="font-display font-bold text-gradient text-sm">MS</span>
              </div>
              <span className="font-display font-semibold">{siteConfig.name}</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Python developer specializing in AI automations, CRM systems, and premium web development.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {[
                { icon: Github, href: siteConfig.github },
                { icon: Linkedin, href: siteConfig.linkedin },
                { icon: Mail, href: `mailto:${siteConfig.email}` },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full glass hover:glow-primary transition-all text-slate-400 hover:text-white"
                  data-cursor
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-white transition-colors"
          >
            View GitHub <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: showTop ? 1 : 0, y: showTop ? 0 : 20 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-24 right-6 w-12 h-12 rounded-full glass gradient-border flex items-center justify-center glow-hover z-40"
        aria-label="Back to top"
        data-cursor
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
}

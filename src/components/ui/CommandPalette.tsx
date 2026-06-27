"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command } from "lucide-react";
import { navLinks, siteConfig } from "@/data/portfolio";

const commands = [
  ...navLinks.map((l) => ({ label: `Go to ${l.label}`, action: l.href, type: "nav" })),
  { label: "Email Me", action: `mailto:${siteConfig.email}`, type: "link" },
  { label: "WhatsApp", action: `https://wa.me/${siteConfig.whatsapp.replace("+", "")}`, type: "link" },
  { label: "GitHub", action: siteConfig.github, type: "link" },
  { label: "LinkedIn", action: siteConfig.linkedin, type: "link" },
  { label: "Toggle Theme", action: "theme", type: "theme" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  const execute = (cmd: (typeof commands)[0]) => {
    if (cmd.type === "theme") {
      document.dispatchEvent(new CustomEvent("toggle-theme"));
    } else if (cmd.type === "nav") {
      document.querySelector(cmd.action)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(cmd.action, "_blank");
    }
    setOpen(false);
    setQuery("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        data-cursor
        className="fixed bottom-6 left-6 hidden md:flex items-center gap-2 glass px-4 py-2 rounded-full text-xs text-slate-400 hover:text-white transition-colors z-40"
      >
        <Command size={14} />
        <span>Ctrl+K</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-start justify-center pt-[20vh] px-4"
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              className="relative w-full max-w-lg glass rounded-2xl overflow-hidden gradient-border shadow-2xl"
            >
              <div className="flex items-center gap-3 px-4 border-b border-white/5">
                <Search size={18} className="text-slate-500" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search commands..."
                  className="flex-1 bg-transparent py-4 text-white outline-none placeholder:text-slate-500"
                />
              </div>
              <div className="max-h-64 overflow-y-auto p-2">
                {filtered.map((cmd) => (
                  <button
                    key={cmd.label}
                    onClick={() => execute(cmd)}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    {cmd.label}
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="text-center text-slate-500 py-8 text-sm">No results found</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

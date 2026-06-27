"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Send } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const copyEmail = async () => {
    await navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(form.message);
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    window.open(`mailto:${siteConfig.email}?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading label="Contact" title="Let's Work Together" subtitle="Reach out for CRM systems, websites & AI automations" />

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: siteConfig.email, action: copyEmail },
              { icon: Phone, label: "WhatsApp", value: siteConfig.whatsapp, href: `https://wa.me/${siteConfig.whatsapp.replace("+", "")}` },
              { icon: MapPin, label: "Location", value: siteConfig.location },
            ].map(({ icon: Icon, label, value, action, href }) => (
              <div key={label} className="glass rounded-2xl p-5 flex items-center gap-4 glow-hover gradient-border">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-200 hover:text-white transition-colors" data-cursor>
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-200">{value}</p>
                  )}
                </div>
                {action && (
                  <button onClick={action} data-cursor className="p-2 rounded-lg hover:bg-white/10 transition-colors" aria-label="Copy email">
                    {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} className="text-slate-400" />}
                  </button>
                )}
              </div>
            ))}

            <div className="glass rounded-2xl overflow-hidden gradient-border h-48">
              <iframe
                title="Location map"
                src="https://maps.google.com/maps?q=Lahore,Pakistan&z=12&output=embed"
                className="w-full h-full border-0 grayscale opacity-70 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8 gradient-border space-y-6"
          >
            {[
              { id: "name", label: "Your Name", type: "text" },
              { id: "email", label: "Your Email", type: "email" },
            ].map(({ id, label, type }) => (
              <div key={id} className="relative">
                <input
                  id={id}
                  type={type}
                  required
                  value={form[id as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [id]: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-primary transition-colors peer"
                  placeholder=" "
                />
                <label
                  htmlFor={id}
                  className="absolute left-4 top-4 text-slate-500 text-sm transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  {label}
                </label>
              </div>
            ))}
            <div className="relative">
              <textarea
                id="message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white focus:outline-none focus:border-primary transition-colors resize-none peer"
                placeholder=" "
              />
              <label
                htmlFor="message"
                className="absolute left-4 top-4 text-slate-500 text-sm transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Your Message
              </label>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              data-cursor
              className="w-full shine-btn bg-gradient-to-r from-primary via-secondary to-accent text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 glow-hover"
            >
              {sent ? (
                <>
                  <Check size={18} /> Message Sent!
                </>
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

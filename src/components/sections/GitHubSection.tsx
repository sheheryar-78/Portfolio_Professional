"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

export function GitHubSection() {
  const [repos, setRepos] = useState<Repo[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/sheheryar-78/repos?sort=updated&per_page=6")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setRepos(data.slice(0, 6));
      })
      .catch(() => {});
  }, []);

  return (
    <section id="github" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading label="GitHub" title="Latest Repositories" subtitle="Open source work & project code" />

        <motion.a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="block glass rounded-2xl p-6 mb-8 gradient-border glow-hover text-center"
          data-cursor
        >
          <Github className="inline-block mb-2 text-primary" size={32} />
          <p className="font-display font-bold text-lg">github.com/sheheryar-78</p>
          <p className="text-slate-400 text-sm mt-1">View full profile & contribution graph</p>
        </motion.a>

        {repos.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, i) => (
              <motion.a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-6 gradient-border glow-hover block hover:bg-white/[0.06] transition-all"
                data-cursor
              >
                <h3 className="font-display font-bold text-primary mb-2">{repo.name}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{repo.description || "No description"}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="flex items-center gap-1"><Star size={12} /> {repo.stargazers_count}</span>
                  <span className="flex items-center gap-1"><GitFork size={12} /> {repo.forks_count}</span>
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

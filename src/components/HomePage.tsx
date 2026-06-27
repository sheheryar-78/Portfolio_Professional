"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Loader } from "@/components/sections/Loader";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { CustomCursor, MouseLight, ScrollProgress } from "@/components/ui/CustomCursor";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const Background3D = dynamic(() => import("@/components/ui/Background3D").then((m) => m.Background3D), {
  ssr: false,
});

export function HomePage() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      {loaded && (
        <>
          <ScrollProgress />
          <CustomCursor />
          <MouseLight />
          <Background3D />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Services />
            <Projects />
            <Experience />
            <Certifications />
            <GitHubSection />
            <Pricing />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          <CommandPalette />
          <WhatsAppButton />
        </>
      )}
    </>
  );
}

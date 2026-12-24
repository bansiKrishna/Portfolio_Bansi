"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { BansiAIChat } from "@/components/BansiAIChat";

export function PortfolioShell() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="relative min-h-screen">
      <Navbar onOpenAI={() => setChatOpen(true)} />
      <main>
        <Hero onOpenAI={() => setChatOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BansiAIChat open={chatOpen} onOpenChange={setChatOpen} />
    </div>
  );
}

import React from 'react';
import { EditModeProvider } from '@/components/portfolio/EditModeContext';
import SeoMeta from '@/components/portfolio/SeoMeta';
import Navbar from '@/components/portfolio/Navbar';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Experience from '@/components/portfolio/Experience';
import Projects from '@/components/portfolio/Projects';
import Skills from '@/components/portfolio/Skills';
import Certifications from '@/components/portfolio/Certifications';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';

export default function Home() {
  return (
    <EditModeProvider>
      <SeoMeta />
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
        </main>
        <Contact />
        <Footer />
      </div>
    </EditModeProvider>
  );
}
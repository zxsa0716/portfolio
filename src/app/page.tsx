"use client";

import Navbar from "@/components/ui/Navbar";
import Intro from "@/components/site/Intro";
import Education from "@/components/site/Education";
import Publications from "@/components/site/Publications";
import Experience from "@/components/site/Experience";
import Projects from "@/components/site/Projects";
import Honors from "@/components/site/Honors";
import Skills from "@/components/site/Skills";
import Service from "@/components/site/Service";
import Footer from "@/components/site/Footer";

// The page is laid out as a CV: front matter, then the standard sections in
// the order an academic reader looks for them.
export default function Home() {
  return (
    <>
      {/* Keyboard users land on the masthead first; this lets them pass it. */}
      <a href="#about" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Intro />
        <Education />
        <Publications />
        <Experience />
        <Projects />
        <Honors />
        <Skills />
        <Service />
      </main>
      <Footer />
    </>
  );
}

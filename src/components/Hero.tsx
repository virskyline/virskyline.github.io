import React from "react";
import HeroArtwork from "./HeroArtwork";
import { ArrowDownRight, ArrowRight, Mail, Github, Linkedin, Sparkles } from "lucide-react";

const Hero = () => (
  <section id="hero" className="hero-flow relative isolate flex min-h-[92svh] items-center overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-32">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_34%,rgba(168,85,247,.18),transparent_34%),radial-gradient(ellipse_at_18%_12%,rgba(34,211,238,.10),transparent_32%)]"/>
      <div className="absolute right-[5%] top-[12%] h-64 w-64 rounded-full bg-fuchsia-600/15 blur-[100px] sm:h-96 sm:w-96"/>
      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-b from-transparent via-[#03102b]/25 to-[#020817]/70"/>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"/>
    </div>
    <div className="container relative z-10 mx-auto px-5 sm:px-8 lg:px-10">
      <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-5">
        <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-300/25 bg-fuchsia-500/10 px-4 py-2 text-sm text-fuchsia-100 shadow-[inset_0_1px_0_rgba(255,255,255,.12)] backdrop-blur-xl"><Sparkles size={15} className="text-cyan-300"/><span>Engineering ideas into real products</span></div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.28em] text-cyan-300">Tech Lead · Full-Stack Developer</p>
          <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-.055em] text-[#f4f9ff] sm:text-6xl lg:text-7xl xl:text-[5.2rem]">Building digital<span className="mt-2 block bg-gradient-to-r from-fuchsia-300 via-violet-300 to-cyan-300 bg-clip-text pb-2 text-transparent">experiences that work.</span></h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#c2d3ef] sm:text-lg lg:mx-0">I’m Niraj Patel — a Tech Lead and full-stack developer building web applications, e-commerce platforms and digital experiences. I work across frontend, backend, integrations and deployment, turning product requirements into reliable software with the team at <span className="font-semibold text-[#edf7ff]">HYPE Marketing Agency</span>.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#contact" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-fuchsia-200/30 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-blue-600 px-7 font-semibold text-white shadow-[0_12px_36px_rgba(147,51,234,.25),inset_0_1px_0_rgba(255,255,255,.35)] transition hover:-translate-y-0.5">Let’s work together <ArrowRight size={18} className="transition-transform group-hover:translate-x-1"/></a>
            <a href="#projects" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-cyan-200/25 bg-white/[.04] px-7 font-medium text-[#eaf6ff] backdrop-blur-xl transition hover:border-cyan-300/60 hover:bg-cyan-400/10">Explore my work <ArrowDownRight size={18}/></a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start"><span className="mr-1 text-xs uppercase tracking-[.18em] text-[#9db4d6]">Connect</span>
            <a href="mailto:work.virskyline@gmail.com" aria-label="Email Niraj" className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200/20 bg-[#0b1835]/60 text-cyan-100 transition hover:-translate-y-1 hover:border-cyan-300/60"><Mail size={17}/></a>
            <a href="https://github.com/virskyline" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200/20 bg-[#0b1835]/60 text-cyan-100 transition hover:-translate-y-1 hover:border-cyan-300/60"><Github size={17}/></a>
            <a href="https://www.linkedin.com/in/virskyline" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-200/20 bg-[#0b1835]/60 text-cyan-100 transition hover:-translate-y-1 hover:border-cyan-300/60"><Linkedin size={17}/></a>
          </div>
        </div>
        <div className="relative mx-auto flex w-full max-w-[620px] items-center justify-center lg:-mr-8">
          <HeroArtwork />
        </div>
      </div>
      <a href="#about" className="mx-auto mt-12 flex w-fit items-center gap-3 text-xs uppercase tracking-[.24em] text-[#9db4d6] transition hover:text-white lg:mx-0"><span className="h-px w-10 bg-gradient-to-r from-fuchsia-500 to-cyan-300"/>Scroll to discover <ArrowDownRight size={15}/></a>
    </div>
  </section>
);

export default Hero;

import React from "react";
import { Code2, Cloud, Server, Smartphone, ShieldCheck, Layers3 } from "lucide-react";

const tech = [
  { label: "React", icon: Layers3 },
  { label: "APIs", icon: Code2 },
  { label: "Cloud", icon: Cloud },
  { label: "Linux", icon: Server },
  { label: "Mobile", icon: Smartphone },
  { label: "Security", icon: ShieldCheck },
];

export default function HeroArtwork() {
  return (
    <div className="hero-art relative mx-auto aspect-square w-full max-w-[650px]" aria-label="Neon developer illustration with floating code, browser, cloud and server panels">
      <div className="hero-art-glow" aria-hidden="true" />
      <img
        src="/hero-developer-neon.svg"
        alt="Stylized developer portrait surrounded by a digital Earth, code interface, browser, cloud, server and technology symbols"
        className="hero-art-image relative z-10 h-full w-full object-contain"
        fetchPriority="high"
      />
      <div className="hero-float hero-code absolute left-0 top-[27%] z-20 hidden rounded-2xl border border-fuchsia-300/40 bg-[#090d25]/75 p-3 text-fuchsia-100 shadow-[0_0_35px_rgba(168,85,247,.2)] backdrop-blur-xl sm:block">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[.2em]"><Code2 size={13}/> clean code</div>
        <div className="mt-2 font-mono text-[10px] leading-5 text-violet-200/80">const build = () =&gt; {"{"}<br/>&nbsp; shipIdeas();<br/>{"}"}</div>
      </div>
      <div className="hero-float hero-cloud absolute right-0 top-[58%] z-20 hidden items-center gap-2 rounded-xl border border-cyan-300/40 bg-[#07152d]/80 px-3 py-2 text-xs text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,.15)] backdrop-blur-xl sm:flex">
        <Cloud size={16}/> Cloud deployed
      </div>
      <div className="absolute bottom-[4%] left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-cyan-200/20 bg-[#07152d]/65 px-4 py-2 text-cyan-100/80 shadow-xl backdrop-blur-xl">
        {tech.map(({label, icon: Icon}) => <span key={label} title={label} className="transition hover:-translate-y-1 hover:text-fuchsia-200"><Icon size={15}/></span>)}
      </div>
    </div>
  );
}

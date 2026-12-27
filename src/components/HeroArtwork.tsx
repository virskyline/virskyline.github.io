import React from "react";
import { CloudUpload, Code2, Layers3, Monitor, Smartphone, ShieldCheck, Server, Globe2 } from "lucide-react";
import "./HeroArtwork.css";

const tech = [
  { Icon: Monitor, label: "Web" },
  { Icon: Smartphone, label: "Mobile" },
  { Icon: Layers3, label: "Architecture" },
  { Icon: CloudUpload, label: "Cloud" },
  { Icon: ShieldCheck, label: "Security" },
];

export default function HeroArtwork() {
  return (
    <div className="developer-orbit relative isolate w-full" aria-label="Developer portrait surrounded by floating technology panels">
      <div className="orbit-glow" aria-hidden="true"/>
      <div className="orbit-ring" aria-hidden="true"/>
      <div className="orbit-earth" aria-hidden="true"><Globe2 className="h-10 w-10 text-[#55dfff]/60"/></div>
      <div className="portrait-frame">
        <img src="/hero-developer.svg" alt="Pixel-art developer portrait with neon purple and cyan lighting" className="developer-portrait" />
      </div>
      <div className="float-panel code-panel" aria-hidden="true">
        <div className="panel-heading"><Code2 size={22}/><span>CODE / BUILD</span></div>
        <div className="code-lines"><i/><i/><i/><i/><i/></div>
      </div>
      <div className="float-panel browser-panel" aria-hidden="true">
        <div className="browser-dots"><i/><i/><i/></div>
        <div className="browser-content"><div className="browser-image"/><div className="browser-copy"><i/><i/><i/></div></div>
        <div className="browser-footer"><i/><i/><i/></div>
      </div>
      <div className="float-panel phone-panel" aria-hidden="true"><Smartphone size={27}/><span>APP</span></div>
      <div className="float-panel cloud-panel" aria-hidden="true"><CloudUpload size={29}/><span>DEPLOY</span></div>
      <div className="float-panel server-panel" aria-hidden="true"><Server size={28}/><span>VPS / CLOUD</span></div>
      <div className="tech-dock" aria-label="Web, mobile, architecture, cloud and security">
        {tech.map(({Icon,label}) => <span key={label} title={label}><Icon size={19}/></span>)}
      </div>
      <span className="orbit-star star-one" aria-hidden="true">＋</span>
      <span className="orbit-star star-two" aria-hidden="true">＋</span>
    </div>
  );
}

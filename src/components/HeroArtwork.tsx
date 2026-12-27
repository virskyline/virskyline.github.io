import React from "react";
import {
  ArrowUpRight,
  Braces,
  CloudUpload,
  Code2,
  Database,
  Layers3,
  Monitor,
  Server,
  ShieldCheck,
  ShipWheel,
  Smartphone,
} from "lucide-react";
import "./HeroArtwork.css";

const dockItems = [
  { Icon: Monitor, label: "Web" },
  { Icon: Smartphone, label: "Mobile" },
  { Icon: Layers3, label: "Architecture" },
  { Icon: ShipWheel, label: "Kubernetes" },
  { Icon: CloudUpload, label: "Cloud" },
  { Icon: Server, label: "Servers" },
  { Icon: ShieldCheck, label: "Security" },
];

export default function HeroArtwork() {
  return (
    <div
      className="developer-orbit"
      role="img"
      aria-label="Futuristic developer portrait with a digital Earth and floating web, cloud, Kubernetes, mobile and server interfaces"
    >
      <div className="earth-aura" aria-hidden="true" />
      <img className="earth-layer" src="/hero-earth.webp" alt="" aria-hidden="true" />
      <div className="orbit-track orbit-track-one" aria-hidden="true" />
      <div className="orbit-track orbit-track-two" aria-hidden="true" />
      <div className="orbit-particle particle-one" aria-hidden="true" />
      <div className="orbit-particle particle-two" aria-hidden="true" />
      <div className="orbit-particle particle-three" aria-hidden="true" />

      <div className="portrait-frame" aria-hidden="true">
        <img
          src="/hero-avatar.webp"
          alt=""
          className="developer-portrait"
          draggable="false"
        />
      </div>

      <div className="float-panel code-panel" aria-hidden="true">
        <div className="panel-topline">
          <div className="panel-title"><Code2 size={17} /><span>CODE / BUILD</span></div>
          <span className="panel-live"><i /> LIVE</span>
        </div>
        <div className="code-body">
          <span className="line-number">01</span><code><b>const</b> app = {"{"}</code>
          <span className="line-number">02</span><code><em>stack</em>: [<i>React</i>, <i>Laravel</i>],</code>
          <span className="line-number">03</span><code><em>api</em>: <i>REST</i>, <em>status</em>: <i>ready</i></code>
          <span className="line-number">04</span><code>{"}"}</code>
        </div>
        <div className="panel-bottomline"><span /><span /><span /></div>
      </div>

      <div className="float-panel browser-panel" aria-hidden="true">
        <div className="browser-topbar"><span /><span /><span /><div className="browser-url" /></div>
        <div className="browser-screen">
          <div className="browser-preview"><div className="preview-mountain" /></div>
          <div className="browser-copy"><i /><i /><i /></div>
        </div>
        <div className="browser-actions"><span /><span /><span className="ai-chip">AI</span></div>
      </div>

      <div className="device-object phone-object" aria-hidden="true">
        <div className="phone-speaker" />
        <div className="phone-screen"><Braces size={25} /><span /><span /><span /></div>
        <div className="phone-home" />
      </div>

      <div className="cloud-object" aria-hidden="true">
        <div className="cloud-disc"><CloudUpload size={35} strokeWidth={1.8} /></div>
        <span>CLOUD DEPLOY</span>
      </div>

      <div className="server-object" aria-hidden="true">
        <div className="server-stack">
          {[0, 1, 2].map((item) => (
            <div className="server-unit" key={item}>
              <span /><span /><span />
              <i />
            </div>
          ))}
        </div>
        <small>VPS / INFRA</small>
      </div>

      <div className="kubernetes-object" aria-hidden="true">
        <div className="kubernetes-hex"><ShipWheel size={34} strokeWidth={1.7} /></div>
        <span>K8s</span>
      </div>

      <div className="database-object" aria-hidden="true">
        <Database size={23} />
      </div>

      <div className="tech-dock" aria-hidden="true">
        {dockItems.map(({ Icon, label }) => (
          <span className="dock-item" key={label} title={label}>
            <Icon size={19} strokeWidth={1.7} />
          </span>
        ))}
      </div>
      <span className="orbit-caption" aria-hidden="true">DESIGN <i /> BUILD <i /> DEPLOY</span>
      <span className="orbit-plus plus-one" aria-hidden="true">＋</span>
      <span className="orbit-plus plus-two" aria-hidden="true">＋</span>
      <span className="orbit-cursor" aria-hidden="true"><ArrowUpRight size={17} /></span>
    </div>
  );
}

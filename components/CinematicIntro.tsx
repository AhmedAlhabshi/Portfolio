"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { profile } from "@/data/profile";
import "./CinematicIntro.css";

export const BOOT_DURATION = 3600;

function ParticleName() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const sample = document.createElement("canvas");
    const ink = sample.getContext("2d", { willReadFrequently: true });
    if (!ctx || !ink) return;
    let frame = 0;
    let w = 0, h = 0;
    let points: { x: number; y: number; sx: number; sy: number; r: number; phase: number }[] = [];
    const resize = () => {
      w = Math.max(1, canvas.clientWidth);
      h = Math.max(1, canvas.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sample.width = Math.round(w);
      sample.height = Math.round(h);
      const small = w < 450;
      const size = Math.min(w * (small ? .145 : .086), h * .21, 78);
      ink.font = "700 " + size + "px Segoe UI, Arial, sans-serif";
      ink.textAlign = "center";
      ink.textBaseline = "middle";
      ink.fillStyle = "white";
      if (small) {
        ink.fillText("Ahmed", w / 2, h * .43);
        ink.fillText("Alhebshi", w / 2, h * .43 + size);
      } else ink.fillText(profile.name, w / 2, h * .48);
      const pixels = ink.getImageData(0, 0, sample.width, sample.height).data;
      const step = w > 700 ? 3 : 2;
      points = [];
      for (let y = 0; y < sample.height; y += step) {
        for (let x = 0; x < sample.width; x += step) {
          if (pixels[(y * sample.width + x) * 4 + 3] < 115) continue;
          const a = Math.random() * Math.PI * 2;
          const r = (.18 + Math.random() * .65) * Math.max(w, h);
          points.push({ x, y, sx: w / 2 + Math.cos(a) * r, sy: h / 2 + Math.sin(a) * r, r: .55 + Math.random() * .9, phase: Math.random() });
        }
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const start = performance.now();
    const draw = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      for (const p of points) {
        const f = Math.max(0, Math.min(1, (t - 140 - p.phase * 480) / 1050));
        const ease = 1 - (1 - f) ** 3;
        const burst = Math.max(0, Math.min(1, (t - 2400) / 850)) ** 2;
        const x = p.sx + (p.x - p.sx) * ease + (p.x - w / 2) * burst * 1.6;
        const y = p.sy + (p.y - p.sy) * ease + (p.y - h / 2) * burst * 2;
        ctx.globalAlpha = (.3 + .7 * f) * (1 - burst) * Math.min(1, t / 400);
        ctx.fillStyle = p.phase > .76 ? "#8ab6ff" : "#eef5ff";
        ctx.fillRect(x, y, p.r, p.r);
      }
      ctx.globalAlpha = 1;
      if (t < BOOT_DURATION) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return <canvas ref={ref} className="cin-particles" aria-hidden="true"/>;
}

export function LivingWallpaper() {
  return <div className="cin-wallpaper" aria-hidden="true"><i/><i/><i/><span/></div>;
}

export function trackLight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  e.currentTarget.style.setProperty("--mx", (x * 100) + "%");
  e.currentTarget.style.setProperty("--my", (y * 100) + "%");
  e.currentTarget.style.setProperty("--rx", ((.5 - y) * 12) + "deg");
  e.currentTarget.style.setProperty("--ry", ((x - .5) * 16) + "deg");
}

export function resetLight(e: PointerEvent<HTMLElement>) {
  for (const key of ["--mx", "--my", "--rx", "--ry"]) e.currentTarget.style.removeProperty(key);
}

export default function CinematicIntro({ booting, boot }: { booting: boolean; boot: (skip?: boolean) => void }) {
  return <div className={"cin-intro" + (booting ? " cin-booting" : "")} onPointerMove={trackLight} onPointerLeave={resetLight}>
    <LivingWallpaper/>
    <header className="cin-top">
      <span className="os-wordmark"><span className="os-logo">A<span>.</span></span> AHMED<span>OS</span></span>
      <button className="os-skip" onClick={() => boot(true)}>Skip intro <span aria-hidden="true">↗</span></button>
    </header>
    <div className="cin-stage">
      <div className="cin-floor" aria-hidden="true"/>
      <div className="cin-camera">
        <div className="cin-device">
          <div className="cin-shell">
            <div className="cin-screen">
              <span className="cin-sensor" aria-hidden="true"/>
              <div className="cin-screen-reflection" aria-hidden="true"/>
              {booting ? <div className="cin-boot-screen" role="status" aria-label={"Welcome to " + profile.name + "'s portfolio"}>
                <LivingWallpaper/>
                <ParticleName/>
                <div className="cin-welcome">WELCOME TO MY WORLD</div>
                <div className="cin-boot-line"><i/></div>
              </div> : <div className="cin-off-screen">
                <span className="cin-standby-mark" aria-hidden="true">A<span>.</span></span>
                <button className="cin-power" onClick={() => boot()} aria-label="Power on Ahmed OS"><span className="cin-power-icon" aria-hidden="true"/></button>
                <span className="cin-power-label">Power on</span>
              </div>}
            </div>
          </div>
          <div className="cin-keyboard" aria-hidden="true"><div className="cin-keys">{Array.from({length: 64}, (_, i) => <i key={i}/>)}</div><div className="cin-trackpad"/></div>
          <div className="cin-edge" aria-hidden="true"><i/></div>
        </div>
      </div>
    </div>
    <footer className="cin-bottom"><div><h1>{profile.name}</h1><p>{profile.title}</p></div><a href={profile.cvUrl} target="_blank" rel="noreferrer">Resume ↗</a></footer>
  </div>;
}

// PALCO 3D das variações BR (teto: src/sofy-vsl/motion/palco.tsx). O app REAL ganha volume e a parte de que ela fala SALTA da tela em holograma.
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { C, DM, ANTON, mola, R, Cena } from "./pecas";
const K = 2.5, LIL = "#A48BFF";
const rnd = (i: number, n: number) => { const x = Math.sin((i + 1) * 12.9898 * n) * 43758.5453; return x - Math.floor(x); };
// fundo: feixe, chão em grade correndo e poeira. f contínuo (vem do anúncio), nunca reinicia na troca de batida
export const Fundo: React.FC<{ f: number; topo?: number; forca?: number; vel?: number }> = ({ f, topo = 1180, forca = 1, vel = 1 }) => (
  <AbsoluteFill style={{ background: "radial-gradient(120% 70% at 50% 42%, #2B1C6B 0%, #120C2E 48%, #06040F 100%)", overflow: "hidden" }}>
    <div style={{ position: "absolute", left: -500, top: topo, width: 2080, height: 1000, perspective: 620, perspectiveOrigin: "50% 0%" }}><div style={{ position: "absolute", inset: 0, transformOrigin: "50% 0", transform: "rotateX(64deg)", backgroundImage: `linear-gradient(${LIL}77 3px, transparent 3px), linear-gradient(90deg, ${LIL}77 3px, transparent 3px)`, backgroundSize: "130px 130px", backgroundPosition: `0 ${(f * 5 * vel) % 130}px`, WebkitMaskImage: "linear-gradient(180deg,transparent,#000 25%,#000 70%,transparent)" }} /></div>
    <div style={{ position: "absolute", left: -260, top: 60, width: 1600, height: 1400, background: `conic-gradient(from 180deg at 50% 100%, transparent 0deg, transparent 142deg, ${LIL}44 164deg, #ffffff55 180deg, ${LIL}44 196deg, transparent 218deg)`, filter: "blur(22px)", opacity: (0.75 + 0.15 * Math.sin(f / 9)) * forca }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{Array.from({ length: 46 }, (_, i) => { const y = (rnd(i, 2) * 1920 - f * vel * (1.2 + rnd(i, 4) * 3) + 19200) % 1920; return <circle key={i} cx={rnd(i, 1) * 1080} cy={y} r={1.5 + rnd(i, 3) * 4} fill="#fff" opacity={0.2 + 0.6 * Math.abs(Math.sin((f + i * 9) / 15))} />; })}</svg>
  </AbsoluteFill>
);
export const Cena3D: React.FC<{ p?: number; o?: string; children: React.ReactNode }> = ({ p = 1700, o = "50% 38%", children }) => <div style={{ position: "absolute", inset: 0, perspective: p, perspectiveOrigin: o }}><div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d" }}>{children}</div></div>;
// celular com ESPESSURA de verdade (camadas em Z), reflexo correndo no vidro. centro em x,y
export const Cel3D: React.FC<{ x: number; y: number; w: number; t?: string; f: number; brilho?: number; o?: number; children: React.ReactNode }> = ({ x, y, w, t = "", f, brilho = 1, o = 1, children }) => {
  const e = w / 1080, h = 2110 * e, b = w * 0.028, ra = w * 0.135, W = w + 2 * b, H = h + 2 * b, g = interpolate((f % 110) / 110, [0, 1], [-70, 180]);
  return (
    <div style={{ position: "absolute", left: x - W / 2, top: y - H / 2, width: W, height: H, transformStyle: "preserve-3d", transform: t, opacity: o }}>
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", inset: 0, borderRadius: ra, background: i === 8 ? "#15151b" : `linear-gradient(120deg,#d8d6e6,#77738c ${30 + i * 4}%,#c9c5dc)`, transform: `translateZ(${-w * 0.075 + i * w * 0.0092}px)`, boxShadow: i === 0 ? `0 90px 140px rgba(0,0,0,.75), 0 0 150px ${LIL}88` : undefined }} />)}
      <div style={{ position: "absolute", left: b, top: b, width: w, height: h, borderRadius: ra - b, overflow: "hidden", background: "#fff", transform: "translateZ(1px)" }}>
        <div style={{ position: "absolute", width: 1080, height: 2110, transform: `scale(${e})`, transformOrigin: "0 0", }}>{children}</div>{brilho < 1 && <div style={{ position: "absolute", inset: 0, background: `rgba(34,16,110,${(1 - brilho) * 1.15})` }} />}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(112deg, transparent ${g - 18}%, rgba(255,255,255,.34) ${g}%, transparent ${g + 18}%)` }} />
      </div>
    </div>
  );
};
// recorte VIVO do app (a mesma tela, só a região), do tamanho que se lê no celular da pessoa
export const Holo: React.FC<{ r: R; y: number; f: number; s: number; w?: number; hmax?: number; t?: string; children: React.ReactNode }> = ({ r, y, f, s, w = 1000, hmax = 900, t = "", children }) => {
  const k = Math.min(w / (r.w * K), hmax / (r.h * K)), W = r.w * K * k, H = r.h * K * k, scan = ((f * 2.2) % 130) - 15;
  return (
    <div style={{ position: "absolute", left: 540 - W / 2, top: y - H / 2, width: W, height: H, transformStyle: "preserve-3d", transform: `${t} scale(${0.35 + 0.65 * s})`, opacity: Math.min(1, s * 2.5) }}>
      <div style={{ position: "absolute", inset: -34, borderRadius: 80, background: `${LIL}55`, filter: "blur(34px)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 46, overflow: "hidden", background: "#fff", boxShadow: `0 0 0 5px #fff, 0 0 0 10px ${C.roxo}, 0 50px 110px rgba(0,0,0,.65)` }}>
        <div style={{ position: "absolute", width: 1080, height: 2110, transformOrigin: "0 0", transform: `scale(${k}) translate(${-r.x * K}px,${-r.y * K}px)` }}>{children}</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: `${scan}%`, height: 90, background: `linear-gradient(180deg,transparent,${LIL}40,transparent)` }} />
      </div>
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b], i) => <div key={i} style={{ position: "absolute", [a ? "right" : "left"]: -24, [b ? "bottom" : "top"]: -24, width: 62, height: 62, [a ? "borderRight" : "borderLeft"]: `7px solid ${C.amarelo}`, [b ? "borderBottom" : "borderTop"]: `7px solid ${C.amarelo}`, borderRadius: 10 }} />)}
    </div>
  );
};
export const Feixe: React.FC<{ de: number; ate: number; f: number; w?: number }> = ({ de, ate, f, w = 940 }) => <div style={{ position: "absolute", left: 540 - w / 2, top: ate, width: w, height: de - ate, clipPath: "polygon(0 0,100% 0,62% 100%,38% 100%)", background: `linear-gradient(180deg, ${LIL}22, ${LIL}bb)`, opacity: 0.75 + 0.2 * Math.sin(f / 3), filter: "blur(6px)" }} />;
export type Pele = "cheio" | "celular" | "camera";
// as 3 linguagens de câmera. n = batida, gf = frame geral do corpo (a câmera nunca para)
export const Moldura: React.FC<{ pele: Pele; foco?: R; n: number; gf: number; ini?: boolean; children: React.ReactNode }> = ({ pele, foco, n, gf, ini, children }) => {
  const f = useCurrentFrame(), r = foco ?? { x: 16, y: 60, w: 400, h: 400 }, s = mola(f - 1, 13, 190, 0.6), lado = n % 2 ? 1 : -1, orb = Math.sin(gf / 34), z = mola(f, 16, 120, 0.8);
  if (pele === "celular") // ÓRBITA: celular em pé girando, a parte falada voa pra frente
    return <AbsoluteFill><Fundo f={gf} /><Cena3D><Cel3D f={gf} x={540} y={790 + (ini ? (1 - z) * 500 : 0)} w={620} brilho={0.62} t={`rotateY(${interpolate(z, [0, 1], [-lado * 30, lado * 24]) + orb * 6}deg) rotateX(${8 + orb * 3}deg)`}>{children}</Cel3D></Cena3D><Cena3D>{/* cena própria: o canto do celular furava a tela */}<Holo r={r} y={800 + Math.sin(gf / 17) * 10} f={gf} s={s} t={`translateZ(280px) rotateY(${-lado * 7 * (1 - z) + orb * -5}deg)`} w={800} hmax={760}>{children}</Holo></Cena3D></AbsoluteFill>;
  if (pele === "camera") // PROJETOR: celular deitado projeta a parte falada no ar
    return <AbsoluteFill><Fundo f={gf} topo={1100} /><Cena3D o="50% 20%"><Cel3D f={gf} x={540} y={1290} w={560} brilho={0.9} t={`rotateX(66deg) rotateZ(${orb * 7 + lado * 3 * z}deg)`}>{children}</Cel3D></Cena3D><Feixe de={1330} ate={900} f={gf} /><Cena3D><Holo r={r} y={690 + Math.sin(gf / 15) * 12} f={gf} s={s} t={`rotateX(${(1 - z) * 50 - 3}deg) rotateY(${orb * 7}deg)`} w={960} hmax={860}>{children}</Holo></Cena3D></AbsoluteFill>;
  // INTEGRAL: o app inteiro enche a tela; a parte falada se descola do vidro no próprio lugar
  const e = 1920 / 2110, W = r.w * K * e, cy = (r.y + r.h / 2) * K * e;
  return <AbsoluteFill><Fundo f={gf} /><Cena3D><Cel3D f={gf} x={540} y={960} w={940} brilho={interpolate(s, [0, 1], [1, 0.5])} t={`rotateY(${orb * 4}deg) rotateX(${(1 - z) * 7 * lado + 2}deg) scale(.985)`}>{children}</Cel3D><Holo r={r} y={Math.max(480, Math.min(960, cy))} f={gf} s={s} t={`translateZ(${70 * s}px) rotateY(${orb * 4}deg)`} w={Math.max(940, W)} hmax={860}>{children}</Holo></Cena3D></AbsoluteFill>;
};
// VELOCÍMETRO: arco de luz com ponteiro. v de 0,5 a 1,5
export const Veloc: React.FC<{ v: number; txt: string; y: number; w?: number; cor: string; tranco: number; f: number; children?: React.ReactNode }> = ({ v, txt, y, w = 900, cor, tranco, f, children }) => {
  const p = (v - 0.5) / 1, a = -90 + 180 * p + (v > 1.3 ? Math.sin(f * 1.7) * 2.5 : 0), Rr = 400, L = Math.PI * Rr;
  return (
    <div style={{ position: "absolute", left: 540 - w / 2, top: y, width: w, height: w * 0.56, transform: `scale(${1 + 0.05 * (1 - tranco)})` }}>
      {children && <div style={{ position: "absolute", left: w * 0.155, top: w * 0.155, width: w * 0.69, height: w * 0.345, borderRadius: `${w * 0.345}px ${w * 0.345}px 0 0`, overflow: "hidden", boxShadow: `0 0 60px ${cor}` }}>{children}<div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 55%,rgba(11,7,24,.75))" }} /></div>}
      <svg viewBox="0 0 1000 560" width="100%" height="100%" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d="M100 500 A400 400 0 0 1 900 500" fill="none" stroke="#ffffff26" strokeWidth={54} strokeLinecap="round" />
        <path d="M100 500 A400 400 0 0 1 900 500" fill="none" stroke={cor} strokeWidth={54} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - Math.max(0.02, p))} style={{ filter: `drop-shadow(0 0 26px ${cor})` }} />
        {Array.from({ length: 21 }, (_, i) => { const an = Math.PI * (1 - i / 20), c = Math.cos(an), s = Math.sin(an), g = i % 5 === 0; return <line key={i} x1={500 + c * 345} y1={500 - s * 345} x2={500 + c * (g ? 300 : 322)} y2={500 - s * (g ? 300 : 322)} stroke="#fff" strokeWidth={g ? 9 : 4} opacity={g ? 1 : 0.5} strokeLinecap="round" />; })}
        <g transform={`rotate(${a} 500 500)`}><path d="M488 500 L500 175 L512 500 Z" fill="#fff" stroke="#0B0718" strokeWidth={5} style={{ filter: "drop-shadow(0 0 14px #fff)" }} /></g><circle cx={500} cy={500} r={30} fill="#fff" />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.475, textAlign: "center", fontFamily: ANTON, fontSize: w * 0.2, lineHeight: 1, color: cor, WebkitTextStroke: "20px #0B0718", paintOrder: "stroke fill", transform: `scale(${0.75 + 0.25 * tranco})` } as React.CSSProperties}>{txt}</div>
    </div>
  );
};
// HIPERVELOCIDADE: a cena fica no centro e anéis de luz saem de trás dela pra câmera; d acelera com a fala
export const Tunel: React.FC<{ d: number; c: string; vel: number; k: number; so?: "aneis"; cy?: number }> = ({ d, c, vel, k, so, cy = 1285 }) => <><Cena3D p={900} o={`50% ${(cy / 1920) * 100}%`}>{Array.from({ length: 12 }, (_, i) => { const z = ((i / 12 + d) % 1 + 1) % 1; return <div key={i} style={{ position: "absolute", left: 90, top: cy - 255, width: 900, height: 510, borderRadius: 60, border: `${vel > 1 ? 16 : 9}px solid ${vel > 1 ? (i % 2 ? C.amarelo : "#FF5A3C") : LIL}`, boxSizing: "border-box", transform: `translateZ(${-3000 + z * 3650}px) rotateZ(${(1 - z) * 24 * (vel > 1 ? 1 : 0.4)}deg)`, opacity: Math.min(1, z * 2.4), boxShadow: `0 0 60px ${vel > 1 ? C.amarelo : LIL}, inset 0 0 60px ${LIL}88` }} />; })}</Cena3D>{!so && <div style={{ position: "absolute", left: 140, top: 1065, width: 800, height: 450, borderRadius: 40, overflow: "hidden", border: `9px solid ${vel > 1 ? C.amarelo : "#fff"}`, boxSizing: "border-box", transform: `scale(${0.94 + 0.06 * k + (vel > 1 ? 0.05 : 0)})`, boxShadow: "0 40px 90px rgba(0,0,0,.7)" }}><Cena c={c} vel={vel} /></div>}</>;
export { DM };

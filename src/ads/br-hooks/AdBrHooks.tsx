// 24/12/2026 · VARIAÇÃO DE CAMPEÃO (BR): gancho novo + rosto novo + edição nova, CORPO igual (Truque simples, Cuidado, Velocidade) + 3 shorts com cena nova.
// Rosto só no gancho e sai em movimento. Sem trilha, sem SFX: o único som além da voz é a cena de Friends.
// Studio: npx remotion studio src/ads/br-hooks/index.tsx --public-dir=public-brh --port 3195
import React from "react";
import { AbsoluteFill, Audio, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { App, Anel, Dedo, REG, velR, Cena, Legenda, C, DM, FPS, f$, mola, Wd } from "./pecas";
import { Moldura, Pele } from "./palco";
import { H as H10, PRE } from "./ganchos";
import { GanchoBilhao } from "./ganchos-bi";
import g24 from "./dados/g2-4.json"; import gb from "./dados/g2b-corpo.json";
const H: typeof H10 = { ...H10, "g2-4": GanchoBilhao };
import { G2, VE, V1, Batida, CorpoApp, CorpoCu, CU_DES, PeleCu } from "./corpos";
import { Cta } from "./pecas";
import g21 from "./dados/g2-1.json"; import g22 from "./dados/g2-2.json"; import g23 from "./dados/g2-3.json"; import cu1 from "./dados/cu-1.json"; import cu2 from "./dados/cu-2.json"; import cu3 from "./dados/cu-3.json";
import ve1 from "./dados/ve-1.json"; import ve2 from "./dados/ve-2.json"; import ve3 from "./dados/ve-3.json"; import ve4 from "./dados/ve-4.json"; import gc from "./dados/g2-corpo.json"; import vc from "./dados/ve-corpo2.json";
import cc from "../friends/f2-cuidado-tight.json";

type D = { dur: number; words: Wd[] };
// ---------- anúncios
type Cfg = { d: D; voz: string; he: number; pre?: number; ins?: { vel: number; s: number }; corpo: "g2" | "g2b" | "ve" | "v1" | "cu"; pele: Pele | PeleCu; leg: number };
export const ADS: Record<string, Cfg> = {
  "g2-1": { d: g21, voz: "g2-1-t", he: 4.63, ins: { vel: 1, s: 1.45 }, corpo: "g2", pele: "celular", leg: 1165 },
  "g2-2": { d: g22, voz: "g2-2-t", he: 3.93, corpo: "g2", pele: "cheio", leg: 1050 },
  "g2-3": { d: g23, voz: "g2-3-t", he: 2.86, ins: { vel: 1, s: 1.45 }, corpo: "g2", pele: "camera", leg: 1035 },
  "g2-4": { d: g24, voz: "g2-4-t", he: 18.03, corpo: "g2b", pele: "celular", leg: 1480 },
  "cu-1": { d: cu1, voz: "cu-1-t", he: 3.57, corpo: "cu", pele: "papel", leg: 1490 },
  "cu-2": { d: cu2, voz: "cu-2-t", he: 3.21, corpo: "cu", pele: "sala", leg: 1110 },
  "cu-3": { d: cu3, voz: "cu-3-t", he: 4.05, ins: { vel: 1, s: 2.2 }, corpo: "cu", pele: "cheia", leg: 1190 },
  "ve-1": { d: ve1, voz: "ve-1-t", he: 5.3, ins: { vel: 1.5, s: 2.0 }, corpo: "v1", pele: "celular", leg: 1155 },
  "ve-2": { d: ve2, voz: "ve-2-t", he: 3.29, ins: { vel: 1.5, s: 2.0 }, corpo: "ve", pele: "camera", leg: 1050 },
  "ve-3": { d: ve3, voz: "ve-3-t", he: 4.94, ins: { vel: 1.5, s: 2.0 }, corpo: "ve", pele: "cheio", leg: 1155 },
  "ve-4": { d: ve4, voz: "ve-4-t", he: 2.72, ins: { vel: 1.5, s: 2.0 }, corpo: "ve", pele: "celular", leg: 1010 },
};
// g2b = corpo do g2 abrindo direto em "Ele divide" (a emenda cai na oclusão do "coloca", 3,96 s; dali em diante é o corpo original)
const G2B: Batida[] = [{ ...G2[1], de: 1.09, el: (t, p) => G2[1].el(t + 0.15, p) }, ...G2.slice(2)];
const CP = {
  g2b: { d: gb as D, voz: "voz/g2b-corpo-t.wav", bs: 1.09, bs_: G2B as Batida[] | null },
  g2: { d: gc as D, voz: "voz/g2-corpo-t.wav", bs: 0, bs_: G2 }, ve: { d: vc as D, voz: "voz/ve-corpo2-t.wav", bs: 0, bs_: VE }, v1: { d: ve1 as D, voz: "voz/ve-1-t.wav", bs: 5.3, bs_: V1 },
  cu: { d: { dur: 34.27, words: cc.words.map((w) => ({ w: w.word, a: w.start, b: w.end })) } as D, voz: "voz/cu-corpo.mp3", bs: 2.367, bs_: null as Batida[] | null },
};
const partes = (id: string) => { const a = ADS[id], c = CP[a.corpo], p = PRE[id] ?? 0, h = f$(a.he), i = a.ins ? f$(a.ins.s) : 0; return { a, c, p, h, i, B: p + h + i, fim: p + h + i + f$(c.d.dur - c.bs) + 10 }; };
export const duracaoBR = (id: string) => partes(id).fim;
const Corpo: React.FC<{ id: string }> = ({ id }) => {
  const { a, c } = partes(id), des = c.bs_ ? c.bs_.map((b) => b.de) : CU_DES;
  return <>{des.map((d, i) => { const x = f$(d - c.bs), y = i < des.length - 1 ? f$(des[i + 1] - c.bs) : f$(c.d.dur - c.bs) + 40; return <Sequence key={i} from={x} durationInFrames={y - x} premountFor={20}><Bat id={id} i={i} de={d} /></Sequence>; })}</>;
};
const Bat: React.FC<{ id: string; i: number; de: number }> = ({ id, i, de }) => {
  const { a, c } = partes(id), t = de + useCurrentFrame() / FPS, ws = c.d.words.filter((w) => w.a >= c.bs - 0.02);
  const b = c.bs_?.[i], top = 1480;
  return <AbsoluteFill>{c.bs_ ? <CorpoApp bs={c.bs_} pele={a.pele as Pele} t={t} i={i} gf={f$(de - c.bs) + useCurrentFrame()} ini={i === 0 && id !== "g2-4"} /> : <CorpoCu pele={a.pele as PeleCu} t={t} i={i} />}{b?.cta && <Cta t={t} em={b.cta} />}<Legenda ws={ws} t={t} top={top} contorno={a.pele === "cheia" || a.pele === "sala"} /></AbsoluteFill>;
};
const Gancho: React.FC<{ id: string }> = ({ id }) => { const { a, p, h } = partes(id), f = useCurrentFrame(), t = (f - p) / FPS, Comp = H[id]; const ws = a.d.words.filter((w) => w.a < a.he - 0.02); return <AbsoluteFill>{<Comp t={t} he={a.he} f={f} />}{f < p + h && t >= 0 && <Legenda ws={ws} t={t} top={a.leg} contorno={!(id === "g2-2" && t < 0.32)} />}</AbsoluteFill>; };
const SAIDA = 10; // o rosto sai andando por cima do que vem
export const AdBR: React.FC<{ id: string; soSom?: boolean }> = ({ id, soSom }) => {
  const { a, c, p, h, i, B } = partes(id), v = a.ins?.vel ?? 1;
  return (
    <AbsoluteFill style={{ background: "#07070A" }}>
      {!soSom && <><Sequence from={B} premountFor={30}><Corpo id={id} /></Sequence>
      {a.ins && <Sequence from={p + h} durationInFrames={i} premountFor={30}>{a.corpo === "cu" ? <AbsoluteFill style={{ background: "#000" }}><Cena c="c2" de={0.2} /></AbsoluteFill> : <Moldura pele={a.pele as Pele} foco={REG.player} n={1} gf={useCurrentFrame()}><App img={v > 1 ? "vel4" : "vel2"} vel={v}>{v > 1 && <><Anel r={velR(4)} /><Dedo r={velR(4)} /></>}</App></Moldura>}</Sequence>}
      <Sequence durationInFrames={p + h + (id === "g2-4" ? 0 : SAIDA)}><Gancho id={id} /></Sequence></>}
      <Sequence from={p} durationInFrames={h}><Audio src={staticFile(`voz/${a.voz}.wav`)} /></Sequence>
      {id === "cu-2" && [0, 7, 14].map((x) => <Sequence key={x} from={x} durationInFrames={7}><Audio src={staticFile("clips/c2.wav")} startFrom={7} /></Sequence>)}
      {id === "cu-1" && <Sequence durationInFrames={p}><Audio src={staticFile("clips/c2.wav")} startFrom={6} /></Sequence>}
      {id === "cu-3" && <Sequence durationInFrames={h}><Audio src={staticFile("clips/c2.wav")} volume={0.14} /></Sequence>}
      {a.ins && <Sequence from={p + h} durationInFrames={i}><Audio src={staticFile(a.corpo === "cu" ? "clips/c2.wav" : "cena1.wav")} startFrom={a.corpo === "cu" ? 6 : 0} playbackRate={v} /></Sequence>}
      <Sequence from={B}><Audio src={staticFile(c.voz)} startFrom={f$(c.bs)} /></Sequence>
    </AbsoluteFill>
  );
};
// ---------- shorts sem locução: cena nova da fábrica + "Clique em Saiba mais" no fim (o de canal sai sem)
export const SHORTS: Record<string, number> = { fr4598: 77.73, fr9620: 70.1, fr4504: 73.4 };
export const Short: React.FC<{ id: string }> = ({ id }) => { const f = useCurrentFrame(), em = f$(SHORTS[id] - 2.7), s = mola(f - em, 11, 200), o = Math.sin((f - em) / 5); return <AbsoluteFill style={{ background: "#05050C" }}><OffthreadVideo src={staticFile(`shorts/${id}.mp4`)} style={{ width: 1080, height: 1920 }} />{f >= em && <div style={{ position: "absolute", left: 0, right: 0, top: 1120, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: DM, fontWeight: 800 }}><div style={{ background: "#fff", color: C.esc, fontSize: 62, padding: "26px 40px", borderRadius: 34, transform: `scale(${0.6 + 0.4 * s})` }}>Clique em <span style={{ background: "#FFD24A", borderRadius: 18, padding: "4px 22px 8px" }}>Saiba mais</span></div><div style={{ fontSize: 120, color: "#FFD24A", lineHeight: 1.1, transform: `translateY(${o * 10}px)` }}>↓</div></div>}</AbsoluteFill>; };

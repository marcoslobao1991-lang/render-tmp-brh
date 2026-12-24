// 24/12/2026 · as 10 variações do BR nos 6 idiomas (só um idioma por página: index-<lg>.tsx). A animação é a do BR; o "relógio" encaixa cada golpe na palavra do idioma.
// Studio: npx remotion studio src/ads/mundo-hooks/index-es.tsx --public-dir=public-mhk --port 3196
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { App, Anel, Dedo, REG, velR, Cena, Legenda, FPS, f$, Wd, LG, Cta } from "./pecas";
import { Moldura, Pele } from "./palco";
import { H, PRE } from "./ganchos";
import { G2, VE, V1, Batida, CorpoApp, CorpoCu, CU_DES, PeleCu } from "./corpos";
import { relogio, inverso } from "./lg";
import { ANC, HE } from "./textos.mjs"; import { ANCC, FIMBR } from "./corpos-textos.mjs";
import OLHOS from "./dados/olhos.json";
import es from "./dados/_es.json"; import it from "./dados/_it.json"; import fr from "./dados/_fr.json"; import tr from "./dados/_tr.json"; import ar from "./dados/_ar.json"; import ja from "./dados/_ja.json";
type D = { dur: number; bs: number; g: number[]; words: Wd[] };
const P = ({ es, it, fr, tr, ar, ja } as unknown as Record<string, { g: Record<string, D>; c: Record<string, D> }>)[LG];
type Corp = "g2" | "ve" | "v1" | "cu";
type Cfg = { ins?: { vel: number; s: number }; corpo: Corp; pele: Pele | PeleCu; leg: number };
export const ADS: Record<string, Cfg> = {
  "g2-1": { ins: { vel: 1, s: 1.45 }, corpo: "g2", pele: "celular", leg: 1165 }, "g2-2": { corpo: "g2", pele: "cheio", leg: 1050 }, "g2-3": { ins: { vel: 1, s: 1.45 }, corpo: "g2", pele: "camera", leg: 1035 },
  "cu-1": { corpo: "cu", pele: "papel", leg: 1490 }, "cu-2": { corpo: "cu", pele: "sala", leg: 1110 }, "cu-3": { ins: { vel: 1, s: 2.2 }, corpo: "cu", pele: "cheia", leg: 1190 },
  "ve-1": { ins: { vel: 1.5, s: 2.0 }, corpo: "v1", pele: "celular", leg: 1155 }, "ve-2": { ins: { vel: 1.5, s: 2.0 }, corpo: "ve", pele: "camera", leg: 1050 }, "ve-3": { ins: { vel: 1.5, s: 2.0 }, corpo: "ve", pele: "cheio", leg: 1155 }, "ve-4": { ins: { vel: 1.5, s: 2.0 }, corpo: "ve", pele: "celular", leg: 1010 },
};
const BS_: Record<Corp, Batida[] | null> = { g2: G2, ve: VE, v1: V1, cu: null };
const anc = ANC as Record<string, number[]>, heb = HE as Record<string, number>, ancc = ANCC as Record<string, number[]>, fbr = FIMBR as Record<string, number>;
const partes = (id: string) => {
  const a = ADS[id], d = P.g[id], c = P.c[a.corpo], p = PRE[id] ?? 0, h = f$(d.dur), i = a.ins ? f$(a.ins.s) : 0, gx = [0, ...d.g, d.dur], gy = [0, ...anc[id], heb[id]], cx = [...c.g, c.dur], cy = [...ancc[a.corpo], fbr[a.corpo]];
  return { a, d, c, p, h, i, B: p + h + i, fim: p + h + i + f$(c.dur - c.bs) + 10, W: relogio(gx, gy), Wc: relogio(cx, cy), Ic: inverso(cx, cy) };
};
export const duracao = (id: string) => partes(id).fim;
const Corpo: React.FC<{ id: string }> = ({ id }) => { const { a, c, Ic } = partes(id), des = BS_[a.corpo]?.map((b) => b.de) ?? CU_DES, em = des.map((d) => f$(Ic(d) - c.bs)); return <>{des.map((d, i) => { const x = Math.max(0, em[i]), y = i < des.length - 1 ? em[i + 1] : f$(c.dur - c.bs) + 40; return <Sequence key={i} from={x} durationInFrames={Math.max(1, y - x)} premountFor={20}><Bat id={id} i={i} x={x} /></Sequence>; })}</>; };
const Bat: React.FC<{ id: string; i: number; x: number }> = ({ id, i, x }) => {
  const { a, c, Wc } = partes(id), gf = x + useCurrentFrame(), real = c.bs + gf / FPS, bs = BS_[a.corpo], b = bs?.[i], t = Math.max(Wc(real), (bs ? bs[i].de : CU_DES[i]) - (gf < x ? 1 : 0)), ws = c.words.filter((w) => w.a >= c.bs - 0.02);
  return <AbsoluteFill>{bs ? <CorpoApp bs={bs} pele={a.pele as Pele} t={t} i={i} gf={gf} /> : <CorpoCu pele={a.pele as PeleCu} t={t} i={i} />}{b?.cta && <Cta t={t} em={b.cta} />}<Legenda ws={ws} t={real} top={1480} contorno={a.pele === "cheia" || a.pele === "sala"} /></AbsoluteFill>;
};
const Gancho: React.FC<{ id: string }> = ({ id }) => { const { a, d, p, h, W } = partes(id), f = useCurrentFrame(), t = (f - p) / FPS, Comp = H[id], olho = (OLHOS as Record<string, number[][]>)[LG]; return <AbsoluteFill><Comp t={t < 0 ? t : W(t)} he={heb[id]} heR={d.dur} olho={olho} f={f} />{f < p + h && t >= 0 && <Legenda ws={d.words} t={t} top={a.leg} contorno={!(id === "g2-2" && W(t) < 0.32)} />}</AbsoluteFill>; };
const SAIDA = 10;
export const AdMundo: React.FC<{ id: string }> = ({ id }) => {
  const { a, c, p, h, i, B } = partes(id), v = a.ins?.vel ?? 1;
  return (
    <AbsoluteFill style={{ background: "#07070A" }}>
      <Sequence from={B} premountFor={30}><Corpo id={id} /></Sequence>
      {a.ins && <Sequence from={p + h} durationInFrames={i} premountFor={30}>{a.corpo === "cu" ? <AbsoluteFill style={{ background: "#000" }}><Cena c="c2" de={0.2} /></AbsoluteFill> : <Moldura pele={a.pele as Pele} foco={REG.player} n={1} gf={useCurrentFrame()}><App img={v > 1 ? "vel4" : "vel2"} vel={v}>{v > 1 && <><Anel r={velR(4)} /><Dedo r={velR(4)} /></>}</App></Moldura>}</Sequence>}
      <Sequence durationInFrames={p + h + SAIDA}><Gancho id={id} /></Sequence>
      <Sequence from={p} durationInFrames={h}><Audio src={staticFile(`voz/${LG}-${id}-t.wav`)} /></Sequence>
      {id === "cu-2" && [0, 7, 14].map((x) => <Sequence key={x} from={x} durationInFrames={7}><Audio src={staticFile("clips/c2.wav")} startFrom={7} /></Sequence>)}
      {id === "cu-1" && <Sequence durationInFrames={p}><Audio src={staticFile("clips/c2.wav")} startFrom={6} /></Sequence>}
      {id === "cu-3" && <Sequence durationInFrames={h}><Audio src={staticFile("clips/c2.wav")} volume={0.14} /></Sequence>}
      {a.ins && <Sequence from={p + h} durationInFrames={i}><Audio src={staticFile(a.corpo === "cu" ? "clips/c2.wav" : "cena1.wav")} startFrom={a.corpo === "cu" ? 6 : 0} playbackRate={v} /></Sequence>}
      <Sequence from={B}><Audio src={staticFile(`voz/${LG}-c-${a.corpo}.wav`)} startFrom={f$(c.bs)} /></Sequence>
    </AbsoluteFill>
  );
};

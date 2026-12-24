// 24/12/2026 · peças das variações BR: app REAL em português (public-brh/app/pt, 276 cenas) com a cena de Friends tocando no player.
import React from "react";
import ONDA from "./dados/onda-cena1.json"; // volume medido da cena de verdade
import { AbsoluteFill, Audio, continueRender, delayRender, Img, Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame, spring, interpolate, Easing } from "remotion";
import { loadFont as loadDM } from "@remotion/google-fonts/DMSans";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadAr } from "@remotion/google-fonts/Alexandria";
import { LG, AR, JA, TOT, TX, rr, vtx } from "./lg";
export { LG, AR, JA, TOT, TX, rr, vtx };
const { fontFamily: DM0 } = loadDM("normal", { weights: ["500", "800"], subsets: ["latin", "latin-ext"] });
const { fontFamily: ANTON0 } = loadAnton("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });
const ARF = AR ? loadAr("normal", { weights: ["500", "800"], subsets: ["arabic"] }).fontFamily : "";
if (JA && typeof document !== "undefined") { const h = delayRender("fonte japonesa"); new FontFace("NotoJP", `url(${staticFile("fontes/NotoSansJP.ttf")})`, { weight: "100 900" }).load().then((f) => { document.fonts.add(f); continueRender(h); }); }
export const DM = AR ? `${DM0}, ${ARF}` : JA ? `${DM0}, NotoJP` : DM0;
export const ANTON = ANTON0;
export const FPS = 30;
export const f$ = (s: number) => Math.round(s * FPS);
export const C = { roxo: "#7B5CFF", esc: "#14111F", verde: "#22C55E", amarelo: "#FFD60A", verm: "#F04452", tinta: "#141427", cinza: "#6B6F80" };
export const mola = (f: number, d = 11, s = 260, m = 0.5) => spring({ frame: f, fps: FPS, config: { damping: d, stiffness: s, mass: m } });
export const lin = (t: number, a: number, b: number, x = 0, y = 1) => interpolate(t, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
export type Wd = { w: string; a: number; b: number };
export const DUR: Record<string, number> = { cena1: 2.97, c2: 4.42, c3: 6.34, c4: 2.96, c5: 1.5, c6: 4.54, c7: 2.33, "friends-1": 2.25, "friends-2": 1.58, "friends-3": 2.0, "mont-friends-s01e05-202": 1.79, "mont-friends-s01e05-49": 2.2, "mont-friends-s01e19-193": 2.33, "mont-friends-s01e19-47": 1.92 };
const arq = (c: string) => staticFile(c === "cena1" ? "cena1.mp4" : `clips/${c}.mp4`);
// vídeo de Friends em laço, sempre se mexendo
export const Cena: React.FC<{ c: string; vel?: number; de?: number; style?: React.CSSProperties }> = ({ c, vel = 1, de = 0, style }) => (
  <Loop durationInFrames={Math.max(1, Math.floor(((DUR[c] - de) / vel) * FPS) - 1)}><OffthreadVideo muted src={arq(c)} startFrom={f$(de)} playbackRate={vel} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style }} /></Loop>
);

// ---------------- app: print 1080x2110 (432x844 a 2,5x)
const K = 2.5;
export type R = { x: number; y: number; w: number; h: number };
const REG0 = {
  player: { x: 16, y: 216.9, w: 400, h: 225 } as R, playerLoop: { x: 16, y: 208.9, w: 400, h: 225 } as R, vel: { x: 12, y: 565, w: 408, h: 57 } as R, loop: { x: 118, y: 511, w: 94, h: 58 } as R,
  leg: { x: 220, y: 503, w: 196, h: 58 } as R, cena: { x: 150, y: 148, w: 132, h: 44 } as R, abas: { x: 16, y: 70, w: 400, h: 48 } as R, notas: { x: 16, y: 692, w: 400, h: 136 } as R, tudo: { x: 16, y: 217, w: 400, h: 400 } as R,
};
const nt = (x: number, k: number): R => rr0(JA ? { x, y: k ? 755 : 674, w: 196, h: 73 } : { x, y: k ? 764 : 692, w: 196, h: 64 });
const rr0 = (r: R): R => (AR ? rr(r) : r);
export const REG = { ...Object.fromEntries(Object.entries(REG0).map(([k, r]) => [k, rr0(r)])), ...(JA ? { player: { x: 16, y: 204.9, w: 400, h: 225 }, playerLoop: { x: 16, y: 198.9, w: 400, h: 225 }, vel: { x: 12, y: 557, w: 408, h: 57 }, loop: { x: 118, y: 508, w: 94, h: 61 }, cena: { x: 150, y: 138, w: 132, h: 44 }, notas: { x: 16, y: 674, w: 400, h: 154 } } : {}), nota: [nt(16, 0), nt(220, 0), nt(16, 1), nt(220, 1)] } as unknown as typeof REG0 & { nota: R[] };
export const velR = (i: number): R => rr0({ x: 16 + i * 81.2, y: JA ? 561 : 569, w: 75, h: 49 });
const bx = (r: R, p = 0): React.CSSProperties => ({ position: "absolute", left: (r.x - p) * K, top: (r.y - p) * K, width: (r.w + 2 * p) * K, height: (r.h + 2 * p) * K });
export const Anel: React.FC<{ r: R; k?: string | number }> = ({ r }) => { const sp = mola(useCurrentFrame() + 3, 12, 230); return <div style={{ ...bx(r, 3), borderRadius: 30, border: `9px solid ${C.amarelo}`, boxShadow: `0 0 0 3000px rgba(10,6,30,.08), 0 0 34px ${C.amarelo}`, transform: `scale(${interpolate(sp, [0, 1], [1.1, 1])})` }} />; };
export const Dedo: React.FC<{ r: R }> = ({ r }) => { const sp = mola(useCurrentFrame(), 14, 300); return <div style={{ position: "absolute", left: (r.x + r.w / 2) * K - 45, top: (r.y + r.h * 0.62) * K - 45, width: 90, height: 90, borderRadius: 99, background: "rgba(20,17,31,.34)", border: "5px solid rgba(255,255,255,.95)", transform: `scale(${1.5 - 0.5 * sp})`, opacity: sp }} />; };
export const Selo: React.FC<{ children: React.ReactNode; esq?: boolean; roxo?: boolean }> = ({ children, esq, roxo }) => <div style={{ position: "absolute", [esq ? "left" : "right"]: 25, top: 25, background: roxo ? C.roxo : "rgba(20,17,31,.86)", color: "#fff", fontFamily: DM, fontWeight: 800, fontSize: 32, letterSpacing: roxo ? 2 : 0, padding: "10px 24px", borderRadius: 99 }}>{children}</div>;
export const App: React.FC<{ img: string; c?: string; vel?: number; loop?: number; de?: number; n?: number; escuro?: boolean; parado?: boolean; sobre?: React.ReactNode; children?: React.ReactNode }> = ({ img, c = "cena1", vel = 1, loop, de = 0, n, escuro, parado, sobre, children }) => {
  const r = loop ? REG.playerLoop : REG.player;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 2110, background: "#fff", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, filter: escuro ? "brightness(.3) saturate(.8)" : undefined }}>
        <Img src={staticFile(`app/${LG}/${img}.png`)} style={{ width: 1080, height: 2110 }} />
        {n && <div style={{ ...bx(rr({ x: 130, y: 153, w: 172, h: 22 })), background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DM, fontWeight: 800, fontSize: 42, color: C.tinta }}>{AR ? <span dir="rtl">{TX.cena} {n} <span style={{ color: "#9A9DAC" }}>/ {TOT}</span></span> : <>{TX.cena} {n}<span style={{ color: "#9A9DAC", marginLeft: 12 }}>/ {TOT}</span></>}</div>}
        {!parado && <div style={{ ...bx(r), borderRadius: 45, overflow: "hidden", background: "#000" }}><Cena key={c + vel} c={c} vel={vel} de={de} /><Selo>{vtx(vel)}</Selo>{loop && <Selo esq roxo><span dir={AR ? "rtl" : "ltr"}>{TX.loop} · <bdi dir="ltr">{loop}x</bdi></span></Selo>}{sobre}</div>}
      </div>
      {children}
    </div>
  );
};
// legenda dentro do player: emboladas e borradas → claras palavra por palavra
const FALA = ["There's", "nothing", "to", "tell!", "It's", "just", "some", "guy", "I", "work", "with."];
export const FalaPlayer: React.FC<{ claro: number; fala?: string[]; baixo?: number }> = ({ claro, fala = FALA, baixo = 26 }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: baixo, textAlign: "center", fontFamily: DM, fontWeight: 800, fontSize: 50, lineHeight: 1.12, color: "#fff", textShadow: "0 3px 12px #000, 0 0 4px #000" }}>
    {fala.map((w, i) => { const p = Math.max(0, Math.min(1, claro * fala.length - i)); return <span key={i} style={{ display: "inline-block", marginRight: `${0.02 + 0.24 * p}em`, filter: `blur(${(1 - p) * 7}px)`, color: p > 0.9 ? C.amarelo : "#fff" }}>{p > 0.5 ? w : w.toLowerCase().replace(/\W/g, "")}</span>; })}
  </div>
);
export const Ondas: React.FC<{ n?: number; h?: number; cor?: string; semente?: number; vis?: number; w?: number; vivo?: boolean }> = ({ n = 21, h = 280, cor = C.roxo, semente = 0, vis = 1, w = 18, vivo = true }) => {
  const f = vivo ? useCurrentFrame() : 0;
  return <div style={{ display: "flex", gap: w * 0.75, justifyContent: "center", alignItems: "center", height: h }}>{Array.from({ length: n }, (_, i) => <div key={i} style={{ width: w, borderRadius: 9, background: cor, opacity: i / n < vis ? 1 : 0.16, height: !vivo && semente === 0 ? h * ONDA[i % ONDA.length] : h * (0.16 + 0.8 * Math.abs(Math.sin(i * 1.7 + semente + f * 0.23) * Math.cos(i * 0.5 - f * 0.11))) }} />)}</div>;
};
// tela apagada: o celular escurece e a repetição continua contando
export const Apagada: React.FC<{ n: number; q: number }> = ({ n, q }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 2110, background: "#07060C", opacity: Math.min(1, q * 1.4) * 0.985 }}>
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", fontFamily: DM, fontWeight: 800, color: "#fff", transform: `scale(${0.8 + 0.2 * q})` }}>
      <div style={{ fontSize: 54, color: "#B9A9FF" }}>{TX.off}</div><Ondas h={340} />
      <div style={{ display: "inline-block", background: C.roxo, borderRadius: 99, padding: "16px 48px", fontSize: 68 }}><span dir={AR ? "rtl" : "ltr"}>{TX.loop} · <bdi dir="ltr">{n}x</bdi></span></div>
    </div>
  </div>
);
// treino de fala: mesma casca do app real (abas), gravação e as duas ondas
export const Fala: React.FC<{ grava: boolean; duas: number; nota?: number; ruim?: boolean }> = ({ grava, duas, nota, ruim }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 2110, background: "#fff", fontFamily: DM, fontWeight: 800, color: C.tinta }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 165, overflow: "hidden" }}><Img src={staticFile(`app/${LG}/base.png`)} style={{ width: 1080 }} /></div>
      <div style={{ ...bx(REG.abas), borderRadius: 32, background: "#F1EEFB", display: "flex", padding: 10, boxSizing: "border-box", fontSize: 40 }}><div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: C.cinza }}>{AR ? TX.fala : TX.ouve}</div><div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderRadius: 24, color: C.roxo, boxShadow: "0 4px 14px rgba(20,20,60,.12)" }}>{AR ? TX.ouve : TX.fala}</div></div>
      <div style={{ position: "absolute", left: 40, top: 345, width: 1000, height: 562, borderRadius: 45, overflow: "hidden", background: "#000" }}><Cena c="cena1" /></div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 950, textAlign: "center", fontSize: 70, lineHeight: 1.1 }}>{["There's", "nothing", "to", "tell!"].map((w, i) => { const mau = ruim && i === 3; return <span key={i} style={{ color: nota === undefined ? C.tinta : mau ? C.verm : C.verde, borderBottom: mau ? `10px solid ${C.verm}` : undefined, marginRight: 18 }}>{w}</span>; })}</div>
      {nota === undefined ? <>
        {([[TX.orig, "#12B5AC", 0], [TX.voce, C.roxo, 1]] as const).map(([r, cor, k]) => <div key={r} style={{ position: "absolute", left: 50, right: 50, top: 1090 + k * 190, display: "flex", alignItems: "center", gap: 20, opacity: k && !grava && duas <= 0 ? 0.25 : 1 }}><div style={{ width: 170, fontSize: 40, color: cor }}>{r}</div><Ondas n={34} w={13} h={150} cor={cor} semente={k ? 0.25 : 0} vis={k ? duas : 1} vivo={false} /></div>)}
        <div style={{ position: "absolute", left: 415, top: 1500, width: 250, height: 250, borderRadius: 999, background: C.roxo, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${grava ? 1 + 0.07 * Math.sin(f / 3) : 1})`, boxShadow: grava ? "0 0 0 34px rgba(123,92,255,.2)" : undefined }}><svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="#fff" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></svg></div>
      </> : <div style={{ position: "absolute", left: 0, right: 0, top: 1090, textAlign: "center" }}><div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 330, lineHeight: 1.05, color: C.verde }}>{nota}</div><div style={{ fontSize: 50, color: C.cinza }}>{TX.nota}</div></div>}
    </div>
  );
};
export const Evolucao: React.FC<{ t: number; sem: number[] }> = ({ t, sem }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 2110, background: "#fff", fontFamily: DM, fontWeight: 800, color: C.tinta }}>
    <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontSize: 84 }}>{TX.pron}</div>
    <div style={{ position: "absolute", top: 440, left: 70, right: 70, height: 860, display: "flex", gap: 34, alignItems: "flex-end" }}>
      {sem.map((s, i) => { const n = [58, 69, 78, 86][i], sp = mola(Math.round((t - s) * FPS), 12, 190), u = i === 3; return <div key={i} style={{ flex: 1, textAlign: "center" }}><div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 104, color: u ? C.verde : C.roxo, opacity: t >= s ? 1 : 0 }}>{n}</div><div style={{ height: n * 7.4 * sp, background: u ? C.verde : C.roxo, borderRadius: 26 }} /><div style={{ fontSize: 40, marginTop: 16, color: C.cinza }}>{JA ? `${i + 1}${TX.sem}` : LG === "tr" ? `${i + 1}. ${TX.sem}` : `${TX.sem} ${i + 1}`}</div></div>; })}
    </div>
  </div>
);
export const Grade: React.FC<{ vis: number; ok: number }> = ({ vis, ok }) => (
  <App img="base" escuro><div style={{ position: "absolute", top: 330, left: 0, width: 1080, textAlign: "center", fontFamily: DM, fontWeight: 800, color: "#fff" }}><div style={{ fontFamily: ANTON, fontWeight: 400, fontSize: 250, lineHeight: 1, color: ok >= TOT ? C.verde : "#fff" }}>{ok > 0 ? ok : vis}{ok > 0 && <span style={{ fontSize: 104, opacity: 0.75 }}> / {TOT}</span>}</div><div style={{ fontSize: 62 }}><span dir={AR ? "rtl" : "ltr"}>{TX.cenasEp}</span></div></div>
    <div style={{ position: "absolute", top: 730, left: 60, width: 960, display: "grid", gridTemplateColumns: "repeat(23,1fr)", gap: 7 }}>{Array.from({ length: TOT }, (_, i) => <div key={i} style={{ height: 42, borderRadius: 8, background: i < ok ? C.verde : "#8E78FF", opacity: i < vis ? 1 : 0 }} />)}</div></App>
);
export const Episodios: React.FC<{ t: number; eps: number[]; fim: number; livre: number }> = ({ t, eps, fim, livre }) => (
  <App img="base" escuro parado>
    <div style={{ position: "absolute", top: 380, left: 30, right: 30, display: "flex", gap: 14 }}>{eps.map((s, i) => { const on = t >= s, sp = mola(Math.round((t - s) * FPS), 10, 250); return <div key={i} style={{ flex: 1, transform: `scale(${on ? 0.8 + 0.2 * sp : 0.9})`, opacity: on ? 1 : 0.4, background: t >= fim || i === 0 ? C.verde : on ? C.roxo : "#2A1D6E", color: "#fff", borderRadius: 26, padding: "20px 0 22px", fontFamily: DM, fontWeight: 800, fontSize: 86, textAlign: "center", lineHeight: 1 }}>{i + 1}{TX.o}<div style={{ fontSize: 38, marginTop: 8 }}>{TX.ep}</div></div>; })}</div>
    <div style={{ position: "absolute", top: 660, left: 30, width: 1020, height: 574, borderRadius: 42, overflow: "hidden", border: `9px solid ${t >= livre ? C.verde : "#fff"}`, boxSizing: "border-box" }}><Cena c={t >= livre ? "mont-friends-s01e19-193" : "mont-friends-s01e05-49"} /></div>
  </App>
);
export const Home: React.FC<{ escuro?: boolean }> = ({ escuro }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 2110, background: "#fff" }}><Img src={staticFile(`app/${LG}/home.png`)} style={{ width: 1080, height: 2110, filter: escuro ? "brightness(.4)" : undefined }} /></div>;
export const Cta: React.FC<{ t: number; em: number }> = ({ t, em }) => { const k = Math.round((t - em) * FPS); if (k < 0) return null; const sp = mola(k, 10, 220, 0.6), o = Math.sin((k / FPS) * 7); return (
  <div style={{ position: "absolute", top: 800, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", zIndex: 20 }}><div style={{ transform: `scale(${(0.5 + 0.5 * sp) * (1 + 0.03 * o)})`, background: C.roxo, color: "#fff", fontFamily: DM, fontWeight: 800, fontSize: TX.cta.length > 16 ? 78 : 92, padding: "34px 62px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 0 0 8px #fff, 0 24px 60px rgba(0,0,0,.5)" }}>{TX.cta}</div><div style={{ fontFamily: DM, fontWeight: 800, fontSize: 170, lineHeight: 1.1, color: "#fff", textShadow: "0 6px 24px #000", transform: `translateY(${12 * o}px)` }}>↓</div></div>); };

// ---------------- MOLDURAS: é aqui que a EDIÇÃO muda. A mesma batida entra em 3 linguagens
export type Pele = "cheio" | "celular" | "camera";
export const Moldura: React.FC<{ pele: Pele; foco?: R; sobe?: number; n: number; fundo?: string; ini?: boolean; children: React.ReactNode }> = ({ pele, foco, sobe = 100, n, fundo = "friends-1", ini, children }) => {
  const f = useCurrentFrame(), s = mola(f, 15, 170, 0.6);
  if (pele === "celular") {
    const w = 640, e = w / 1080, lado = n % 2 ? 1 : -1;
    return (
      <AbsoluteFill style={{ background: "#0B0A12", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: -80, filter: "blur(34px) brightness(.62) saturate(1.3)" }}><Cena c={fundo} /></div>
        <div style={{ position: "absolute", left: (1080 - w - 36) / 2, top: 168, transform: `translateY(${ini ? (1 - s) * 1500 : 0}px) rotate(${interpolate(s, [0, 1], [-lado * 2.2, lado * 2.2])}deg) scale(${interpolate(s, [0, 1], [0.96, 1])})`, width: w + 36, height: 2110 * e + 36, borderRadius: 92, background: "linear-gradient(160deg,#3a3a44,#0d0d10)", boxShadow: "0 0 0 3px rgba(255,255,255,.2), 0 60px 120px rgba(0,0,0,.6)" }}>
          <div style={{ position: "absolute", left: 18, top: 18, width: w, height: 2110 * e, borderRadius: 74, overflow: "hidden", background: "#fff" }}><div style={{ width: 1080, height: 2110, position: "absolute", transform: `scale(${e})`, transformOrigin: "0 0" }}>{children}</div></div>
        </div>
      </AbsoluteFill>
    );
  }
  if (pele === "camera") { // câmera viaja pelo app até o que ela está falando
    const r = foco ?? { x: 0, y: 60, w: 432, h: 600 }, z = Math.min(1.75, Math.max(1, 1000 / (r.w * K))), alvo = 760;
    const tx = Math.max(1080 - 1080 * z, Math.min(0, 540 - (r.x + r.w / 2) * K * z)), ty = Math.min(0, alvo - (r.y + r.h / 2) * K * z);
    const m = mola(f, 17, 95, 0.8);
    return <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", width: 1080, height: 2110, transformOrigin: "0 0", transform: `translate(${tx * m}px,${ty * m}px) scale(${1 + (z - 1) * m})` }}>{children}</div></AbsoluteFill>;
  }
  return <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: -sobe, width: 1080, height: 2110 }}>{children}</div></AbsoluteFill>;
};

// ---------------- legenda palavra a palavra (amarela na falada)
export const limpa = (x: string) => { const y = x.replace(/[.,!?;:"“”«»¿¡،؟、。？！]/g, "").trim(); if (/^friends/i.test(y)) return "Friends" + y.slice(7); if (/friends$/i.test(y)) return y; if (/^(IA|l'IA|VF|AI)$/.test(y) || JA || AR) return y; return y.toLocaleLowerCase(LG).replace(/ingilizce/g, "İngilizce"); };
const LARG = JA ? 1 : AR ? 0.68 : 0.55, junta = JA ? "" : " ";
export const Legenda: React.FC<{ ws: Wd[]; t: number; top: number; contorno?: boolean }> = ({ ws, t, top, contorno }) => {
  const mx = JA ? (contorno ? 11 : 14) : contorno ? 18 : 22;
  const bl = React.useMemo(() => { const o: Wd[][] = []; for (const w of ws) { const u = o[o.length - 1]; const n = u ? u.map((x) => limpa(x.w)).join(junta).length + limpa(w.w).length : 0; if (!u || u.length >= 4 || n > mx || w.a - u[u.length - 1].b > 0.3 || /[.?!,:،؟、。？！]$/.test(u[u.length - 1].w)) o.push([w]); else u.push(w); } return o; }, [ws, mx]);
  const at = bl.find((b, i) => t >= b[0].a - 0.03 && t < Math.min(b[b.length - 1].b + 0.25, (bl[i + 1]?.[0].a ?? 1e9) - 0.03));
  if (!at) return null;
  const s = mola(Math.round((t - at[0].a + 0.03) * FPS), 12, 280, 0.45), txt = at.map((w) => limpa(w.w)).join(junta), tam = Math.min(contorno ? 84 : 68, Math.floor((contorno ? 1010 : 960) / (txt.length * LARG)));
  return (
    <div style={{ position: "absolute", left: 20, right: 20, top, display: "flex", justifyContent: "center", zIndex: 60 }}>
      <div dir={AR ? "rtl" : "ltr"} style={{ transform: `scale(${1.08 - 0.08 * s})`, ...(contorno ? { WebkitTextStroke: "12px #000", paintOrder: "stroke fill", fontSize: tam, textShadow: "0 8px 22px rgba(0,0,0,.6)" } : { background: "rgba(0,0,0,.86)", borderRadius: 16, padding: "12px 28px", fontSize: tam }), fontFamily: DM, fontWeight: 800, lineHeight: 1.18, textAlign: "center", color: "#fff", whiteSpace: "nowrap" } as React.CSSProperties}>
        {at.map((w, i) => <span key={i} style={{ color: t >= w.a - 0.03 && t < (at[i + 1]?.a ?? 1e9) - 0.03 ? C.amarelo : "#fff" }}>{(i ? junta : "") + limpa(w.w)}</span>)}
      </div>
    </div>
  );
};
export { Audio, Sequence, AbsoluteFill };

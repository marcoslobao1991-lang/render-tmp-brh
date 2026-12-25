// 25/12/2026 · GANCHO "1 bilhão de pessoas" (treinar x aprender) → corpo do app-g2. 7 mundos, um por ideia; rosto só em "e você acredita mesmo... né, cara?".
// Tempos = segundos da voz g2-4-t.wav. Cada golpe cai na palavra. Globo = pontos de terra de verdade (Natural Earth, dados/terra.json).
import React from "react";
import { AbsoluteFill } from "remotion";
import TERRA from "./dados/terra.json";
import { App, Home, C, DM, ANTON, f$, mola, lin } from "./pecas";
import { Fundo, Cena3D, Cel3D } from "./palco";
import { HP, dq, soco, pisca, Mundo, Raios, Onda, Flash } from "./ganchos";
const RAD = Math.PI / 180, BR: [number, number] = [-11, -51], AZUL = "#7FD0FF";
const proj = (la: number, lo: number, cen: number, tilt: number) => { const a = la * RAD, b = (lo - cen) * RAD, x = Math.cos(a) * Math.sin(b), y0 = Math.sin(a), z0 = Math.cos(a) * Math.cos(b), s = tilt * RAD; return { x, y: y0 * Math.cos(s) - z0 * Math.sin(s), z: y0 * Math.sin(s) + z0 * Math.cos(s) }; };
// aceso 0..1 = quanto do mundo já está aceso; onda = raio (0..2) da virada de cor saindo do centro
const Globo: React.FC<{ f: number; cx?: number; cy: number; r: number; cen: number; tilt?: number; aceso: number; cor?: string; cor2?: string; onda?: number; voce?: number; pulsa?: number }> = ({ f, cx = 540, cy, r, cen, tilt = -6, aceso, cor = AZUL, cor2 = C.amarelo, onda = 0, voce = 0, pulsa = 0 }) => {
  const v = proj(BR[0], BR[1], cen, tilt);
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <defs><radialGradient id="mar" cx="42%" cy="36%"><stop offset="0%" stopColor="#27468F" /><stop offset="70%" stopColor="#0E1C46" /><stop offset="100%" stopColor="#060C22" /></radialGradient></defs>
    <circle cx={cx} cy={cy} r={r * 1.13} fill={onda > 0.5 ? cor2 : cor} opacity={0.1} /><circle cx={cx} cy={cy} r={r * 1.05} fill={onda > 0.5 ? cor2 : cor} opacity={0.16} /><circle cx={cx} cy={cy} r={r} fill="url(#mar)" />
    {(TERRA as [number, number][]).map(([la, lo], i) => { const p = proj(la, lo, cen, tilt); if (p.z < 0.03) return null; const on = ((i * 37) % 100) / 100 < aceso, d = Math.hypot(p.x, p.y), q = pulsa * Math.max(0, Math.sin(f / 4 + i * 2.4)); return <circle key={i} cx={cx + p.x * r} cy={cy - p.y * r} r={r * (on ? 0.0135 : 0.009) * (0.5 + 0.6 * p.z) * (1 + 0.7 * q)} fill={on ? (d < onda ? cor2 : i % 5 ? cor : "#fff") : "#4A5C93"} opacity={0.35 + 0.65 * p.z} />; })}
    {voce > 0 && v.z > 0 && <g transform={`translate(${cx + v.x * r},${cy - v.y * r}) scale(${voce})`}><circle r={46 + 12 * Math.sin(f / 2.5)} fill="none" stroke={C.verm} strokeWidth={9} /><circle r={24} fill={C.verm} stroke="#fff" strokeWidth={7} /></g>}
  </svg>;
};
const NOITE = "radial-gradient(110% 60% at 50% 46%,#16245C 0%,#090F2B 60%,#03050F 100%)";
const Balao: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; dir?: boolean }> = ({ x, y, s, children, dir }) => s <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${dir ? 4 : -4}deg)`, background: "#fff", color: C.esc, fontFamily: DM, fontWeight: 800, fontSize: 64, padding: "14px 34px 20px", borderRadius: 40, [dir ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: 6, boxShadow: "0 18px 40px rgba(0,0,0,.5)" }}>{children}</div>;
const Pal: React.FC<{ txt: string; y: number; tam: number; cor: string; t?: string; children?: React.ReactNode }> = ({ txt, y, tam, cor, t, children }) => <div style={{ position: "absolute", left: -200, right: -200, top: y, display: "flex", justifyContent: "center", transform: t }}><div style={{ position: "relative", fontFamily: ANTON, fontSize: tam, lineHeight: 1.12, color: cor, whiteSpace: "nowrap", WebkitTextStroke: "26px #050818", paintOrder: "stroke fill", textShadow: "0 24px 60px rgba(0,0,0,.6)" } as React.CSSProperties}>{txt}{children}</div></div>;

// 1 · o mundo girando acende país por país; o contador dispara até 1 bilhão; um ponto vermelho em cima do Brasil = você; a câmera mergulha nele
const Bilhao: React.FC<HP> = ({ t, f }) => {
  const g = lin(t, -0.15, 1.75), cen = -51 + 105 * (1 - g), n = Math.round((0.31 + 0.69 * lin(t, 0, 0.74)) * 1e9), k = mola(dq(t, 0.68), 9, 230), v = proj(BR[0], BR[1], cen, -6), R = 455, cy = 905, z = t > 1.98 ? Math.exp((t - 1.98) * 11) : 1, ox = 540 + v.x * R, oy = cy - v.y * R, sai = lin(t, 1.98, 2.16);
  const fala = [["Hello!", 215, 640, 1.56], ["Yes!", 880, 590, 1.68], ["Sure!", 890, 1190, 1.8], ["Of course!", 250, 1240, 1.92]] as const;
  return <AbsoluteFill style={{ background: NOITE, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `translate(${(540 - ox) * sai}px,${(880 - oy) * sai + soco(t, 0.7, 20)}px) scale(${(1.12 - 0.12 * lin(t, 0, 0.5)) * z})` }}><Globo f={f} cy={cy} r={R} cen={cen} aceso={0.3 + 0.75 * lin(t, 0, 0.9)} pulsa={0.6} voce={mola(dq(t, 1.5), 9, 260)} /></div>
    {fala.map(([w, x, y, em], i) => <Balao key={w} x={x} y={y} s={t < em ? 0 : mola(dq(t, em) + 2, 10, 280) * (1 - sai)} dir={i % 2 === 1}>{w}</Balao>)}
    <div style={{ position: "absolute", inset: 0, transform: `translateY(${-560 * sai}px) scale(${t < 0.68 ? 1 : 1.16 - 0.16 * k})`, transformOrigin: "50% 17%" }}><Pal txt={n >= 1e9 ? "+1.000.000.000" : n.toLocaleString("pt-BR")} y={215} tam={172} cor={n >= 1e9 ? C.amarelo : "#fff"} /></div>
  </AbsoluteFill>;
};
// 2 · ela sai de dentro do ponto. O mundo aceso gira atrás dela; em "dá um tempo" o mundo TRAVA e só ela fica
const Ela: React.FC<HP> = ({ t, f }) => {
  const e = mola(dq(t, 2.32) + 3, 15, 190), vc = t >= 3.42, dt = t >= 4.48, giro = -51 + (Math.min(t, 4.48) - 2.32) * 70;
  return <Mundo id="g2-4" t={t} he={5.62} pre={f$(2.32)} sai="cima" y={-70} z={(dt ? 1.34 : vc ? 1.16 : 1.03) * (0.72 + 0.28 * e) + 0.012 * (t - 2.32)} cam={[soco(t, 3.42, 12) + soco(t, 4.48, 26), soco(t, 3.42, 24) + soco(t, 4.48, 48)]} real={`brightness(${dt ? 0.3 : 0.5}) saturate(${dt ? 0.3 : 1.1})`} brilho={dt ? `contrast(1.05) drop-shadow(0 0 34px ${C.amarelo})` : `drop-shadow(0 0 26px ${AZUL})`}
    meio={<>{dt && <Raios f={f} y={640} cor={C.amarelo} o={0.85} />}<div style={{ position: "absolute", inset: 0, transform: `translateY(${soco(t, 4.48, 70)}px)`, filter: dt ? "grayscale(.7) brightness(.75)" : undefined }}><Globo f={dt ? 0 : f} cy={600} r={500} cen={giro} aceso={1.1} pulsa={dt ? 0 : 0.7} /></div><Onda t={t} em={4.48} y={700} cor={C.amarelo} /></>} frente={<Flash o={pisca(t, 2.32) + pisca(t, 4.48, 0.1)} />} />;
};
// 3 · lousa: cada palavra derruba mais um livro na pilha; em "travar" a pilha treme, tudo fica vermelho e a fala dela engasga
const LIV: [number, string][] = [[5.5, "#3F74CC"], [5.8, "#E0803A"], [6.0, "#3FA37A"], [6.24, "#B5486F"], [6.62, "#6A59C9"], [7.0, "#C9A227"], [7.4, "#3F74CC"], [7.63, "#D0523F"]];
const Livros: React.FC<HP> = ({ t, f }) => {
  const tr = t >= 7.88, inc = Math.sin(f / 7) * Math.min(2.6, (t - 5.6) * 1.1), treme = tr ? Math.sin(f * 2.4) * 7 * Math.exp(-(t - 7.88) * 2.2) : 0, b = mola(dq(t, 7.88), 9, 260);
  return <AbsoluteFill style={{ background: "radial-gradient(110% 70% at 50% 40%,#2E7A5E 0%,#17493A 55%,#0A241C 100%)", overflow: "hidden", transform: `translate(${treme}px,${soco(t, 7.88, 40)}px)` }}>
    <div style={{ position: "absolute", inset: 0, opacity: 0.12, backgroundImage: "repeating-linear-gradient(0deg,#fff 0 3px,transparent 3px 96px)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1404, bottom: 0, background: "linear-gradient(180deg,#B97A45,#6E401C)", boxShadow: "inset 0 12px 0 rgba(255,220,170,.5)" }} />
    <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 1404px", transform: `rotate(${tr ? 3.2 + Math.sin(f * 1.9) * 0.5 : inc}deg)` }}>{LIV.map(([em, cor], i) => { if (t < em - 0.12) return null; const q = lin(t, em - 0.12, em + 0.04), x = [0, 26, -30, 18, -16, 34, -24, 10][i], w = [820, 780, 800, 740, 790, 730, 770, 720][i]; return <div key={i} style={{ position: "absolute", left: 540 - w / 2 + x, top: 1404 - 112 * (i + 1) - 900 * (1 - q), width: w, height: 108, background: `linear-gradient(180deg,${cor},${cor} 70%,rgba(0,0,0,.35)),${cor}`, borderRadius: "14px 8px 8px 14px", transform: `scaleY(${1 + soco(t, em + 0.03, 0.25)}) rotate(${(1 - q) * 14}deg)`, transformOrigin: "50% 100%", boxShadow: "0 16px 26px rgba(0,0,0,.4)", display: "flex", alignItems: "center", fontFamily: DM, fontWeight: 800, color: "#fff", fontSize: 62, boxSizing: "border-box", paddingLeft: 60 }}><div style={{ position: "absolute", left: 26, top: 0, bottom: 0, width: 10, background: "rgba(255,255,255,.4)" }} />Inglês {i + 1}<div style={{ position: "absolute", right: 0, top: 12, bottom: 12, width: 46, background: "repeating-linear-gradient(180deg,#fff 0 5px,#c9cddb 5px 9px)" }} /></div>; })}</div>
    {tr && <><div style={{ position: "absolute", inset: 0, background: "rgba(190,10,30,.34)" }} /><div style={{ position: "absolute", left: 540, top: 385, transform: `translate(-50%,-50%) translateX(${Math.sin(f * 2.7) * 5}px) scale(${b}) rotate(-3deg)`, background: "#fff", color: C.verm, fontFamily: ANTON, fontSize: 176, lineHeight: 1.1, padding: "14px 60px 26px", borderRadius: 60, borderBottomLeftRadius: 8, whiteSpace: "nowrap", boxShadow: "0 30px 70px rgba(0,0,0,.55)" }}>I... I... ééé</div></>}<Flash o={pisca(t, 7.88)} />
  </AbsoluteFill>;
};
// 4 e 5 · de volta ao mundo aceso, de perto; APRENDENDO cai e leva o risco; TREINARAM arrebenta por cima e o mundo inteiro vira amarelo
const Treinaram: React.FC<HP> = ({ t, f }) => {
  const zo = 1.9 - 0.9 * lin(t, 8.6, 10.1), a = mola(dq(t, 10.13), 11, 240), risco = lin(t, 10.68, 10.86), tr = t >= 11.46, k = mola(dq(t, 11.46), 9, 230, 0.6), q = Math.max(0, t - 11.42), cen = 25 - (t - 8.6) * 24;
  return <AbsoluteFill style={{ background: tr ? "radial-gradient(110% 60% at 50% 46%,#5A3E05 0%,#1E1503 60%,#080500 100%)" : NOITE, overflow: "hidden", transform: `translateY(${soco(t, 10.15, 24) + soco(t, 10.7, 20) + soco(t, 11.46, 56)}px)` }}>
    {tr && <Raios f={f * 2} y={905} cor={C.amarelo} o={0.8} />}
    <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 780px", transform: `scale(${zo + soco(t, 11.46, 0.08)})` }}><Globo f={f} cy={905} r={455} cen={cen} tilt={8} aceso={1.1} pulsa={1} onda={tr ? q * 3.2 : 0} /></div>
    {t >= 10.1 && (t < 11.46 || q < 0.7) && <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 47%", transform: tr ? `translateY(${2600 * q * q + 260 * q}px) rotate(${-34 * q}deg)` : `scale(${2.2 - 1.2 * a})` }}><Pal txt="APRENDENDO" y={775} tam={222} cor="#fff"><div style={{ position: "absolute", left: -30, top: "50%", height: 30, width: `calc(${risco * 100}% + ${risco * 60}px)`, background: C.verm, borderRadius: 20, transform: "rotate(-4deg)", boxShadow: "0 0 0 9px #050818" }} /></Pal></div>}
    <Onda t={t} em={11.46} y={905} cor={C.amarelo} />{tr && <div style={{ position: "absolute", inset: 0, transformOrigin: "50% 47%", transform: `scale(${2.4 - 1.4 * k + 0.03 * q}) rotate(${-3 * k}deg)` }}><Pal txt="TREINARAM" y={778} tam={228} cor={C.amarelo} /></div>}<Flash o={pisca(t, 11.46)} />
  </AbsoluteFill>;
};
// 6 · a prova: a torre de AULA sobe até o teto; a de TREINO mal sai do chão, e a câmera vai lá mostrar
const Torre: React.FC<{ x: number; h: number; cor: [string, string, string] }> = ({ x, h, cor }) => { const w = 290, d = 84, y = 1300; return <><div style={{ position: "absolute", left: x - 30, top: y - 14, width: w + d + 60, height: 56, borderRadius: "50%", background: "rgba(40,25,110,.3)", filter: "blur(14px)" }} /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d={`M${x + w} ${y} v${-h} l${d} ${-d * 0.6} v${h} Z`} fill={cor[1]} /><path d={`M${x} ${y - h} h${w} l${d} ${-d * 0.6} h${-w} Z`} fill={cor[2]} /><rect x={x} y={y - h} width={w} height={h} fill={cor[0]} />{Array.from({ length: Math.floor(h / 92) }, (_, i) => <line key={i} x1={x} x2={x + w} y1={y - (i + 1) * 92} y2={y - (i + 1) * 92} stroke="rgba(255,255,255,.35)" strokeWidth={5} />)}</svg></>; };
const Torres: React.FC<HP> = ({ t }) => {
  const a = 900 * lin(t, 12.8, 13.75), p = mola(dq(t, 14.9), 17, 120, 0.8), h = 18 + 52 * mola(dq(t, 15.3), 7, 260), z = 1 + 0.05 * lin(t, 13.7, 15) + 0.6 * p + 0.03 * Math.max(0, t - 14.9), rot = (x: number, s: string, cor: string, o = 1) => <div style={{ position: "absolute", left: x - 100, width: 490, top: 1322, textAlign: "center", fontFamily: ANTON, fontSize: 112, lineHeight: 1.1, color: cor, opacity: o }}>{s}</div>;
  return <AbsoluteFill style={{ background: "radial-gradient(110% 60% at 50% 34%,#FFFFFF 0%,#EDE8FF 55%,#C6BAFF 100%)", overflow: "hidden", transform: `translateY(${soco(t, 13.75, 26) + soco(t, 15.56, 30)}px)` }}>
    <div style={{ position: "absolute", inset: 0, transformOrigin: "800px 1330px", transform: `translate(${-250 * p}px,${-330 * p}px) scale(${z})` }}>
      <div style={{ position: "absolute", left: -1000, right: -1000, top: 1300, height: 1400, background: "linear-gradient(180deg,#B7A8FF,#8F7BF2)" }} />
      <Torre x={115} h={Math.max(6, a)} cor={["#5C6BC0", "#3E4A94", "#8E9AE0"]} />{rot(115, "AULA", "#1B1440")}
      <Torre x={610} h={t < 15.3 ? 18 : h} cor={[C.verm, "#B32635", "#FF8791"]} />{rot(610, "TREINO", t >= 14.9 ? "#C41230" : "#1B1440")}
      {t >= 15.3 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}><g transform={`translate(797,${1130 + Math.sin(t * 9) * 12}) scale(${1.5 * mola(dq(t, 15.56), 9, 240)})`}><path d="M-24 -130 h48 v80 h44 L0 40 L-68 -50 h44 Z" fill={C.verm} stroke="#fff" strokeWidth={10} strokeLinejoin="round" /></g></svg>}
    </div></AbsoluteFill>;
};
// 7 · o celular vem do fundo do espaço girando e para na posição em que o corpo começa
const Chega: React.FC<HP> = ({ t, f }) => { const s = mola(dq(t, 16.2) + 2, 17, 62, 0.9), ab = t >= 17.02; return <AbsoluteFill><Fundo f={f} vel={5 - 4 * s} /><Raios f={f * 2} y={790} o={0.5} /><Onda t={t} em={17.02} y={790} cor={C.amarelo} /><Cena3D><Cel3D f={f} x={540} y={790 + (1 - s) * 260} w={620} t={`translateZ(${-2600 * (1 - s) + 240 * Math.sin(Math.min(1, s) * Math.PI) + soco(t, 17.02, 120)}px) rotateY(${30 + 400 * (1 - s)}deg) rotateX(${8 + 30 * (1 - s)}deg)`}>{ab ? <App img="base" c="cena1" /> : <Home />}</Cel3D></Cena3D></AbsoluteFill>; };

const CENAS: [number, number, React.FC<HP>][] = [[-1, 2.32, Bilhao], [5.4, 8.6, Livros], [8.6, 12.76, Treinaram], [12.76, 16.2, Torres], [16.2, 18.03, Chega], [2.32, 6.0, Ela]]; // Ela por último: sai andando por cima da lousa
export const GanchoBilhao: React.FC<HP> = (p) => <>{CENAS.map(([a, b, X], i) => (p.t >= a - 0.001 && p.t < b - 0.001 ? <X key={i} {...p} /> : null))}</>;

// Corpos (texto do campeão intacto). Cada batida = o que ela está falando; a pele/moldura muda por anúncio.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from "remotion";
import { App, Apagada, Anel, Dedo, REG, velR, Fala, Evolucao, Grade, Episodios, Home, Cta, FalaPlayer, Cena, Ondas, R, C, DM, ANTON, FPS, mola, lin, LG, AR, JA, TOT, TX, rr } from "./pecas";
import { Moldura, Pele } from "./palco";

export type Batida = { de: number; foco?: R; sobe?: number; leg?: number; cta?: number; el: (t: number, pele: Pele) => React.ReactNode };
const n7 = (x: number) => Math.max(1, Math.min(7, Math.floor(x)));
const CLIPES = ["cena1", "c4", "friends-2", "c7", "mont-friends-s01e05-49", "c2", "mont-friends-s01e19-47", "c6"];

// ---------- TRUQUE SIMPLES (app-g2)
export const G2: Batida[] = [
  { de: 0, foco: rr({ x: 8, y: 92, w: 416, h: 420 }), sobe: 40, el: () => <Home /> },
  { de: 1.23, foco: rr({ x: 10, y: 130, w: 412, h: 330 }), el: (t) => { const i = Math.floor((t - 1.23) / 0.55); return <App img="base" c={CLIPES[i % CLIPES.length]} n={(AR ? [1, 38, 74, 112, 150, 201, 238, 276] : [1, 33, 66, 100, 134, 180, 213, 247])[Math.min(7, i)]}><Anel r={rr({ x: 126, y: 146, w: 180, h: 46 })} /></App>; } },
  { de: 3.98, foco: rr({ x: 16, y: 205, w: 400, h: 370 }), el: (t) => <App img={`loop${n7(1 + (t - 3.98) / 0.42)}`} vel={1.5} loop={n7(1 + (t - 3.98) / 0.42)}><Anel r={REG.loop} /><Dedo r={REG.loop} /></App> },
  { de: 6.98, foco: REG.player, el: (t) => <App img="base" sobre={<FalaPlayer claro={lin(t, 7.0, 7.95)} />} /> },
  { de: 8.3, foco: rr({ x: 16, y: 180, w: 400, h: 400 }), el: (t) => <><App img="loop7" vel={1.5} loop={7} /><Apagada n={8 + Math.floor((t - 8.3) / 0.45)} q={mola(Math.round((t - 9.5) * FPS), 18, 240)} /></> },
  { de: 12.24, foco: rr({ x: 14, y: 62, w: 404, h: 390 }), el: () => <App img="base"><Anel r={rr({ x: 216, y: 72, w: 198, h: 44 })} /><Dedo r={rr({ x: 216, y: 72, w: 198, h: 44 })} /></App> },
  { de: 14.23, foco: rr({ x: 16, y: 130, w: 400, h: 560 }), el: (t) => <Fala grava={t > 15.05 && t < 16.2} duas={lin(t, 15.2, 16.6)} /> },
  { de: 18.46, foco: rr({ x: 16, y: 368, w: 400, h: 312 }), el: (t) => <Fala grava={false} duas={1} nota={Math.round(lin(t, 19.6, 21.2, 0, 86))} ruim={t >= 22.24} /> },
  { de: 23.44, foco: rr({ x: 16, y: 100, w: 400, h: 520 }), el: (t) => <Evolucao t={t} sem={[23.9, 25.9, 27.54, 27.93]} /> },
  { de: 29.14, foco: rr({ x: 14, y: 62, w: 404, h: 390 }), el: (t) => <App img="base" c="c4">{t >= 32.76 ? <Anel key="s" r={rr({ x: 216, y: 72, w: 198, h: 44 })} /> : t >= 31.9 ? <Anel key="l" r={rr({ x: 18, y: 72, w: 198, h: 44 })} /> : null}</App> },
  { de: 33.66, foco: rr({ x: 8, y: 92, w: 416, h: 420 }), sobe: 40, cta: 35.06, el: (t) => <Home escuro={t >= 35.06} /> },
];
// ---------- VELOCIDADE (demo-pc)
const S5 = 18.08, FE = 24.52;
export const VE: Batida[] = [
  { de: 0, foco: rr({ x: 16, y: 205, w: 400, h: 370 }), el: (t) => <><App img={`loop${n7(1 + t / 0.36)}`} vel={1.5} loop={n7(1 + t / 0.36)}><Anel r={REG.loop} /><Dedo r={REG.loop} /></App><Apagada n={n7(1 + t / 0.36)} q={mola(Math.round((t - 0.93) * FPS), 18, 240)} /></> },
  { de: 2.44, foco: rr({ x: 16, y: 205, w: 400, h: 370 }), el: (t) => <App img={`loop${n7(3 + (t - 2.44) / 0.5)}`} vel={1.5} loop={n7(3 + (t - 2.44) / 0.5)}><Anel r={REG.loop} /></App> },
  { de: 5.06, foco: REG.notas, sobe: 480, leg: 830, el: (t) => { const at = [[8.31, 0], [7.56, 2], [6.92, 3], [6.47, 1]].find(([s]) => t >= s); return <App img="apos" vel={1.5}><Anel key={at ? at[1] : "t"} r={at ? REG.nota[at[1]] : REG.notas} />{at && <Dedo key={"d" + at[1]} r={REG.nota[at[1]]} />}</App>; } },
  { de: 9.36, foco: REG.notas, sobe: 480, leg: 830, el: (t) => { const q = mola(Math.round((t - 9.88) * FPS), 9, 240); return <App img="apos" c="friends-3"><Anel r={REG.nota[3]} />{t >= 9.88 && <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}><div style={{ background: C.verde, color: "#fff", fontFamily: DM, fontWeight: 800, fontSize: 74, padding: "18px 44px", borderRadius: 34, transform: `scale(${0.5 + 0.5 * q}) rotate(-3deg)`, boxShadow: "0 20px 50px rgba(0,0,0,.4)" }}><span dir={AR ? "rtl" : "ltr"}>↻ {TX.volta}</span></div></div>}</App>; } },
  { de: 11.54, foco: rr({ x: 8, y: 92, w: 416, h: 420 }), sobe: 40, el: () => <Home /> },
  { de: 12.6, foco: rr({ x: 10, y: 130, w: 412, h: 330 }), el: (t) => { const i = Math.floor((t - 12.6) / 0.6); return <App img="base" c={CLIPES[i % CLIPES.length]} n={[1, 2, 3, 4, 5][Math.min(4, i)]}><Anel r={rr({ x: 126, y: 146, w: 180, h: 46 })} /></App>; } },
  { de: 15.3, foco: rr({ x: 8, y: 120, w: 416, h: 396 }), el: (t) => <Grade vis={Math.round(lin(t, 15.3, 16.6, 1, TOT))} ok={0} /> },
  { de: S5, foco: rr({ x: 8, y: 120, w: 416, h: 396 }), el: (t) => <Grade vis={TOT} ok={Math.max(1, Math.round(interpolate(t, [S5 + 0.4, 21.3], [0, TOT], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))} /> },
  { de: 22.94, foco: rr({ x: 6, y: 130, w: 420, h: 380 }), el: (t) => <Episodios t={t} eps={[23.46, FE, 25.58, 26.54, 27.36]} fim={28.48} livre={30.24} /> },
  { de: 32.72, foco: rr({ x: 8, y: 92, w: 416, h: 420 }), sobe: 40, cta: 35.22, el: (t) => <Home escuro={t >= 35.22} /> },
];
// ---------- VELOCIDADE 1
export const V1: Batida[] = [
  { de: 5.3, foco: rr({ x: 16, y: 205, w: 400, h: 370 }), el: (t) => <App img={`loop${n7(1 + (t - 5.3) / 0.36)}`} vel={1.5} loop={n7(1 + (t - 5.3) / 0.36)}><Anel r={REG.loop} /><Dedo r={REG.loop} /></App> },
  { de: 7.8, foco: rr({ x: 12, y: 215, w: 408, h: 410 }), el: (t) => t < 9.7 ? <App img="vel4" vel={1.5}><Anel r={REG.vel} /></App> : <App img="vel2" vel={1}><Anel r={velR(2)} /><Dedo r={velR(2)} /></App> },
  { de: 10.88, foco: REG.player, el: (t) => <App img="vel2" vel={1} sobre={<FalaPlayer claro={lin(t, 10.95, 11.85)} />} /> },
  { de: 12.18, foco: rr({ x: 12, y: 215, w: 408, h: 410 }), el: (t) => { const i = t < 13.02 ? 0 : t < 13.3 ? 1 : t < 13.56 ? 2 : t < 13.8 ? 3 : t < 14.14 ? 4 : 0; return <App img={`vel${i}`} vel={[0.5, 0.75, 1, 1.25, 1.5][i]} de={0.3}><Anel key={"a" + i} r={velR(i)} /><Dedo key={i} r={velR(i)} /></App>; } },
  { de: 16.6, foco: rr({ x: 16, y: 180, w: 400, h: 400 }), el: (t) => <><App img="loop7" vel={1} loop={7} /><Apagada n={8 + Math.floor((t - 16.6) / 0.45)} q={mola(Math.round((t - 16.9) * FPS), 18, 240)} /></> },
  { de: 19.05, foco: rr({ x: 8, y: 120, w: 416, h: 396 }), el: (t) => <Grade vis={TOT} ok={Math.max(1, Math.round(interpolate(t, [19.09, 22.9], [0, TOT], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))} /> },
  { de: 23.36, foco: rr({ x: 8, y: 92, w: 416, h: 420 }), sobe: 40, cta: 25.56, el: (t) => <Home escuro={t >= 25.56} /> },
];
export const CorpoApp: React.FC<{ bs: Batida[]; pele: Pele; t: number; i: number; gf: number }> = ({ bs, pele, t, i, gf }) => { const b = bs[i]; return <Moldura pele={pele} foco={b.foco} n={i} gf={gf} ini={i === 0}>{b.el(t, pele)}</Moldura>; };

// ---------- CUIDADO (método, sem app): a cena de Friends manda na tela e o que ela fala acontece EM CIMA da cena
export type PeleCu = "cheia" | "papel" | "sala";
type BC = { de: number; c: string; el?: (t: number, v: boolean) => React.ReactNode; fora?: (t: number) => React.ReactNode; preto?: number };
const Leg: React.FC<{ txt: string; k?: number; cor?: string; some?: number }> = ({ txt, k = 1, cor = "#fff", some = 0 }) => <div dir={AR ? "rtl" : "ltr"} style={{ position: "absolute", left: 24, right: 24, bottom: 28, textAlign: "center", fontFamily: DM, fontWeight: 800, fontSize: 54 * k, color: cor, textShadow: "0 3px 10px #000, 0 0 5px #000", transform: `translateY(${some * 160}px) rotate(${some * 7}deg)`, opacity: some >= 1 ? 0 : 1 }}>{txt}</div>;
const Pil: React.FC<{ children: React.ReactNode; bg?: string; cor?: string; f?: number; size?: number; rot?: number }> = ({ children, bg = "#fff", cor = C.esc, f = 99, size = 78, rot = -2 }) => { const s = mola(f, 10, 240); return <div style={{ display: "inline-block", background: bg, color: cor, fontFamily: DM, fontWeight: 800, fontSize: size, lineHeight: 1.08, padding: "18px 40px 22px", borderRadius: 30, transform: `scale(${0.6 + 0.4 * s}) rotate(${rot}deg)`, boxShadow: "0 22px 50px rgba(0,0,0,.35)" }}>{children}</div>; };
const no = (t: number, a: number) => Math.round((t - a) * FPS);
const Menu: React.FC<{ t: number }> = ({ t }) => { const x = lin(t, 6.6, 6.95); return <div dir={AR ? "rtl" : "ltr"} style={{ width: 760, background: "#17161D", borderRadius: 34, padding: 26, fontFamily: DM, fontWeight: 800, fontSize: 62, color: "#fff", boxShadow: "0 24px 60px rgba(0,0,0,.4)" }}><div style={{ fontSize: 38, color: "#9A9DAC", margin: "0 0 12px 24px" }}>{TX.audio}</div>{[TX.dub, TX.ing].map((l, i) => <div key={l} style={{ position: "relative", padding: "14px 24px", borderRadius: 20, background: (x > 0.9 ? 1 : 0) === i ? "rgba(255,255,255,.14)" : "transparent", color: i === 0 && x > 0.9 ? "#6E707C" : "#fff" }}>{l}{i === 0 && <div style={{ position: "absolute", left: 16, top: "52%", height: 9, width: `${x * 94}%`, background: C.verm, borderRadius: 9 }} />}{i === 1 && x > 0.9 && <span style={{ color: C.verde, float: AR ? "left" : "right" }}>✓</span>}</div>)}</div>; };
const CU: BC[] = [
  { de: 2.367, c: "cena1", el: (t, v) => <Leg txt={v ? TX.vai : TX.nada} some={lin(t, 4.45, 4.9)} /> },
  { de: 5.4, c: "c2", fora: (t) => <Menu t={t} /> },
  { de: 7.5, c: "c4", fora: (t) => { const x = lin(t, 7.95, 8.3); return <Pil f={no(t, 7.56)} bg="#17161D" cor="#fff"><span style={{ position: "relative" }}>{TX.prox}<div style={{ position: "absolute", left: -16, top: "50%", height: 13, width: `calc(${x * 100}% + ${x * 32}px)`, background: C.verm, borderRadius: 9 }} /></span></Pil>; } },
  { de: 9.62, c: "cena1", el: (t, v) => <>{t < 11.6 && <Leg txt={v ? TX.vai : TX.nada} some={lin(t, 10.95, 11.4)} />}{t >= 13.05 && <FalaPlayer claro={lin(t, 13.1, 13.95)} fala={v ? ["You're", "going", "out", "with", "the", "guy!"] : undefined} />}</>, fora: (t) => t < 11.7 ? <div style={{ width: 900, height: 120, display: "flex", gap: 8 }}>{Array.from({ length: 12 }, (_, i) => { const so = lin(t, 9.95, 10.4), on = i === 5; return <div key={i} style={{ flex: on ? 1 + so * 2 : 1, borderRadius: 14, background: on ? C.amarelo : "#8B8D99", opacity: on ? 1 : 1 - so * 0.72, transform: on ? `scaleY(${1 + so * 0.25})` : undefined }} />; })}</div> : <Pil f={no(t, 11.7)} bg={C.amarelo}><span dir={AR ? "rtl" : "ltr"}>↻ <bdi dir="ltr">{1 + Math.floor((t - 11.7) / 0.3)}x</bdi> {TX.mesma}</span></Pil> },
  { de: 14.2, c: "c2", el: (t) => <div style={{ position: "absolute", left: 40, right: 40, bottom: 26, textAlign: "center", direction: AR ? "rtl" : "ltr", fontFamily: DM, fontWeight: 800, fontSize: 60, textShadow: "0 3px 10px #000" }}>{TX.errado.split(" ").map((w, i) => <span key={i} style={{ color: C.esc, background: no(t, 14.7) / 4 >= i ? C.amarelo : "transparent", ...(no(t, 14.7) / 4 >= i ? { textShadow: "none" } : { color: "#fff" }), padding: "0 8px" }}>{w} </span>)}</div>,
    fora: (t) => t < 16.45 ? <Pil f={no(t, 15.29)}>{TX.lendo}</Pil> : <div style={{ display: "flex", gap: 34, fontFamily: DM, fontWeight: 800 }}>{([[TX.olho[0], TX.olho[1], 17.1, C.amarelo], [TX.ouvido[0], TX.ouvido[1], 17.6, "#C9CBD6"]] as const).map(([a, b, s, cor]) => <div key={a} style={{ width: 400, textAlign: "center", background: cor, color: C.esc, borderRadius: 34, padding: "20px 0 26px", opacity: t >= s ? 1 : 0, transform: `scale(${0.6 + 0.4 * mola(no(t, s), 10, 240)})`, boxShadow: "0 22px 50px rgba(0,0,0,.3)" }}><div style={{ fontSize: a.length > 7 ? 80 : 90, lineHeight: 1.12 }}>{a}</div><div style={{ fontSize: 50 }}>{b}</div></div>)}</div> },
  { de: 19.0, c: "mont-friends-s01e19-193", fora: (t) => t < 22.95 ? <div style={{ textAlign: "center" }}><Pil f={no(t, 19.0)} size={130}><span style={{ fontVariantNumeric: "tabular-nums" }}>{Math.round(420612 * lin(t, 19.1, 20.2)).toLocaleString("en-US").replace(",", TX.num[3])}</span><div style={{ fontSize: 52, color: C.cinza }}>{TX.viram}</div></Pil></div> : <Pil f={no(t, 23.1)} size={62} rot={1}><div dir={AR ? "rtl" : "ltr"} style={{ width: 800 }}><div style={{ fontSize: 38, color: C.cinza }}>{TX.coment}</div><span style={{ whiteSpace: "pre-line" }}>{TX.ouro}</span></div></Pil> },
  { de: 27.7, c: "c6", fora: (t) => <Pil f={no(t, 27.75)} bg={C.verm} cor="#fff" size={TX.video.length > 18 ? 72 : 92}><span dir={AR ? "rtl" : "ltr"}>{AR ? "◀" : "▶"} {TX.video} ↓</span></Pil> },
  { de: 28.7, c: "friends-1", fora: (t) => <div style={{ display: "flex", gap: 30, fontFamily: DM, fontWeight: 800, color: C.esc }}>{([[30.55, TX.escrita, C.verde, "✓"], [32.0, TX.falada, C.verm, "?"]] as const).map(([s, r, cor, m], i) => <div key={r} style={{ width: 430, background: "#fff", borderRadius: 34, textAlign: "center", padding: "22px 0 24px", opacity: t >= s ? 1 : 0, transform: `scale(${0.6 + 0.4 * mola(no(t, s), 10, 240)})`, boxShadow: "0 22px 50px rgba(0,0,0,.3)" }}><div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 88 }}>{i ? <Ondas n={13} w={14} h={120} cor={C.roxo} /> : "nothing"}</div><div style={{ fontSize: 56, color: cor }}>{r} {m}</div></div>)}</div> },
  { de: 32.85, c: "cena1", fora: (t) => <Cta t={t} em={32.92} /> },
];
export const CU_DES = CU.map((b) => b.de);
export const CorpoCu: React.FC<{ pele: PeleCu; t: number; i: number }> = ({ pele, t, i }) => {
  const f = useCurrentFrame(), b0 = CU[i], b = pele === "cheia" ? { ...b0, c: b0.c === "cena1" ? "c2" : b0.c === "c2" ? "friends-1" : b0.c === "friends-1" ? "mont-friends-s01e19-47" : b0.c } : b0, s = mola(f, 15, 190, 0.6), fim = i === CU.length - 1;
  const tranco = interpolate(s, [0, 1], [1.05, 1]) + f * 0.0004;
  const fora = b.fora?.(t);
  if (pele === "cheia") // a cena ocupa tudo, em pé; tudo acontece por cima
    return <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}><div style={{ position: "absolute", inset: 0, transform: `scale(${tranco})` }}><Cena c={b.c} style={{ objectPosition: "46% 50%" }} /></div><div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(0,0,0,.35),transparent 30%,transparent 50%,rgba(0,0,0,.65))" }} />
      <div style={{ position: "absolute", left: 20, right: 20, top: 650, height: 440 }}>{b.el?.(t, true)}</div>{fim ? fora : <div style={{ position: "absolute", left: 0, right: 0, top: 1125, display: "flex", justifyContent: "center" }}>{fora}</div>}</AbsoluteFill>;
  const gz = f + (b0.de - 2.367) * FPS, orb = Math.sin(gz / 30), lado = i % 2 ? 1 : -1, bril = ((gz * 1.3) % 170) - 40;
  const lustro = <div style={{ position: "absolute", inset: 0, background: `linear-gradient(112deg,transparent ${bril - 16}%,rgba(255,255,255,.28) ${bril}%,transparent ${bril + 16}%)` }} />;
  const giro = `rotateY(${orb * 5 + (1 - s) * 38 * lado}deg) rotateX(${3 + (1 - s) * -14}deg) translateZ(${(1 - s) * -260}px) scale(${tranco})`;
  if (pele === "papel") // estúdio claro: a cena é uma placa com espessura girando no ar
    return <AbsoluteFill style={{ background: "radial-gradient(110% 60% at 50% 30%,#FFFFFF 0%,#EDE8FF 55%,#CFC4FF 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -500, top: 1180, width: 2080, height: 900, perspective: 620, perspectiveOrigin: "50% 0%" }}><div style={{ position: "absolute", inset: 0, transformOrigin: "50% 0", transform: "rotateX(64deg)", backgroundImage: "linear-gradient(#7B5CFF55 3px,transparent 3px),linear-gradient(90deg,#7B5CFF55 3px,transparent 3px)", backgroundSize: "130px 130px", backgroundPosition: `0 ${(gz * 5) % 130}px`, WebkitMaskImage: "linear-gradient(180deg,transparent,#000 30%,transparent)" }} /></div>
      <div style={{ position: "absolute", left: 30, top: 230, width: 1020, height: 630, perspective: 1500 }}><div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: giro }}>{[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ position: "absolute", inset: 0, borderRadius: 44, background: k === 5 ? "#fff" : "#9C86FF", transform: `translateZ(${-36 + k * 6}px)`, boxShadow: k === 0 ? "0 70px 110px rgba(60,30,160,.45)" : undefined }} />)}<div style={{ position: "absolute", inset: 12, borderRadius: 34, overflow: "hidden", background: "#000", transform: "translateZ(2px)" }}><Cena c={b.c} />{lustro}{b.el?.(t, false)}</div></div></div>
      {fim ? fora : <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center" }}>{fora}</div>}</AbsoluteFill>;
  // sala: TV grande no escuro, a luz da cena bate na parede
  return <AbsoluteFill style={{ background: "#08070B", overflow: "hidden" }}><div style={{ position: "absolute", left: -200, right: -200, top: -100, height: 1500, filter: "blur(90px) brightness(.55) saturate(1.5)" }}><Cena c={b.c} /></div><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 560, background: "linear-gradient(180deg,transparent,#08070B 60%)" }} />
    <div style={{ position: "absolute", left: 14, top: 250, width: 1052, height: 606, borderRadius: 16, background: "#050507", padding: 14, boxSizing: "border-box", boxShadow: "0 0 0 2px #2b2a33, 0 50px 120px rgba(0,0,0,.8)", transform: `perspective(1600px) ${giro}` }}><div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", borderRadius: 6 }}><Cena c={b.c} />{lustro}{b.el?.(t, false)}</div></div>
    <div style={{ position: "absolute", left: 60, top: 868, width: 960, height: 420, transform: "scaleY(-1)", opacity: 0.22, filter: "blur(10px)", WebkitMaskImage: "linear-gradient(0deg,#000,transparent 70%)" }}><Cena c={b.c} /></div>
    {fim ? fora : <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center" }}>{fora}</div>}</AbsoluteFill>;
};
export { Home, Img, staticFile, ANTON };

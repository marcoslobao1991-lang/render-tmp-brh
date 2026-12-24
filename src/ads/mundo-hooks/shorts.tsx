// os 3 shorts (gravados na fábrica por idioma) com o toque final: chamada pro botão nos últimos 2,7 s
import React from "react";
import { AbsoluteFill, Composition, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { DM, C, mola, LG, AR, TX, FPS } from "./pecas";
export const SH: Record<string, [string, number]> = { "1": ["fr4598", 77.73], "2": ["fr9620", 70.1], "3": ["fr4504", 73.33] };
const Short: React.FC<{ n: string }> = ({ n }) => {
  const [id, d] = SH[n], f = useCurrentFrame(), em = Math.round((d - 2.7) * FPS), s = mola(f - em, 11, 200), o = Math.sin((f - em) / 5), q = TX.clique as string[];
  return <AbsoluteFill style={{ background: "#05050C" }}><OffthreadVideo src={staticFile(`shorts/${LG}-${id}.mp4`)} style={{ width: 1080, height: 1920 }} />
    {f >= em && <div style={{ position: "absolute", left: 0, right: 0, top: 1120, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: DM, fontWeight: 800 }}>
      <div dir={AR ? "rtl" : "ltr"} style={{ background: "#fff", color: "#14101F", fontSize: 60, padding: "26px 40px", borderRadius: 34, whiteSpace: "nowrap", transform: `scale(${0.6 + 0.4 * s})` }}>{q[0]}<span style={{ background: C.amarelo, borderRadius: 18, padding: "4px 22px 8px" }}>{q[1]}</span></div>
      <div style={{ fontSize: 120, color: C.amarelo, lineHeight: 1.1, transform: `translateY(${o * 10}px)` }}>↓</div></div>}</AbsoluteFill>;
};
export const Shorts = () => <>{Object.keys(SH).map((n) => <Composition key={n} id={`${LG}-short-${n}`} component={Short} durationInFrames={Math.floor(SH[n][1] * FPS)} fps={30} width={1080} height={1920} defaultProps={{ n }} />)}</>;

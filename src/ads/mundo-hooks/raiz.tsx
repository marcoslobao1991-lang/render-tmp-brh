import React from "react";
import { Composition } from "remotion";
import { ADS, AdMundo, duracao } from "./AdMundo";
import { LG } from "./lg";
import { Shorts } from "./shorts";
const N: Record<string, string> = { g2: "truque", cu: "cuidado", ve: "velocidade" };
export const Raiz = () => <>{Object.keys(ADS).map((id) => <Composition key={id} id={`${LG}-${N[id.slice(0, 2)]}-${id.slice(3)}`} component={AdMundo} durationInFrames={duracao(id)} fps={30} width={1080} height={1920} defaultProps={{ id }} />)}<Shorts /></>;

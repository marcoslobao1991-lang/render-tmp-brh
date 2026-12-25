import React from "react";
import { Composition, Folder, registerRoot } from "remotion";
import { ADS, AdBR, duracaoBR, SHORTS, Short } from "./AdBrHooks";
const G: [string, string, string][] = [["Truque-simples", "g2", "truque"], ["Cuidado", "cu", "cuidado"], ["Velocidade", "ve", "velocidade"]];
const Root: React.FC = () => <>
  {G.map(([p, k, n]) => <Folder key={p} name={p}>{Object.keys(ADS).filter((x) => x.startsWith(k) && x !== "g2-4").map((id) => <Composition key={id} id={`${n}-${id.slice(3)}`} component={AdBR} durationInFrames={duracaoBR(id)} fps={30} width={1080} height={1920} defaultProps={{ id }} />)}</Folder>)}
  <Folder name="Bilhao"><Composition id="bilhao-1" component={AdBR} durationInFrames={duracaoBR("g2-4")} fps={30} width={1080} height={1920} defaultProps={{ id: "g2-4" }} /></Folder>
  <Folder name="Shorts-cenas-novas">{Object.keys(SHORTS).map((id, i) => <Composition key={id} id={`short-${i + 1}`} component={Short} durationInFrames={Math.floor(SHORTS[id] * 30)} fps={30} width={1080} height={1920} defaultProps={{ id }} />)}</Folder>
</>;
registerRoot(Root);

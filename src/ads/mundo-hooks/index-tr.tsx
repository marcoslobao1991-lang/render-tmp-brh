import { LX } from "./lang-tr"; // tem que vir primeiro: define o idioma
import { registerRoot } from "remotion";
import { Raiz } from "./raiz";
if (LX) registerRoot(Raiz);

import { LX } from "./lang-it"; // tem que vir primeiro: define o idioma
import { registerRoot } from "remotion";
import { Raiz } from "./raiz";
if (LX) registerRoot(Raiz);

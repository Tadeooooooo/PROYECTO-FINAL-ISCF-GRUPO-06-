import { loadFont } from "@remotion/fonts";
import { Easing, interpolate, staticFile } from "remotion";

// Títulos: Plus Jakarta Sans · Apoyo: Nunito Sans · Pantallas recreadas de la app: Quicksand (como la app real).
// Archivos locales (paquetes @fontsource, licencia OFL) para que el render no dependa de internet.
const cargar = (familia: string, archivo: string, pesos: string[]) => {
  for (const peso of pesos) loadFont({ family: familia, url: staticFile(`fonts/${archivo}-latin-${peso}-normal.woff2`), weight: peso });
  return familia;
};
export const JAKARTA = cargar("Plus Jakarta Sans", "plus-jakarta-sans", ["500", "700", "800"]);
export const NUNITO = cargar("Nunito Sans", "nunito-sans", ["400", "600", "700"]);
export const QUICKSAND = cargar("Quicksand", "quicksand", ["400", "500", "600", "700"]);

export const C = {
  azul: "#1724A7",
  verde: "#4EC148",
  noche: "#171F54",
  noche2: "#1A2466",
  blanco: "#FFFFFF",
  apoyo: "rgba(255,255,255,0.85)",
  // App
  appFondo: "#F3F3F3",
  appAzul: "#2128A6", // textos y bordes azules de la app
  appTexto: "#2B2B33",
  appGris: "#7A7A86",
  appBoton: "#7DBF52", // verde de los botones de la app
  appBotonOff: "#9E9E9E",
  appCuota: "#2128A6",
};

export const FPS = 30;
export const ANCHO = 1920;
export const ALTO = 1080;

// Lienzo lógico de las pantallas recreadas de la app (se escala dentro del navegador).
export const APP = { ancho: 1440, alto: 810 };
// Navegador a la derecha (≈60% del ancho) y columna de texto a la izquierda (≈35%).
export const NAV = { x: 712, y: 190, ancho: 1128, barra: 44 };
export const NAV_ALTO = (NAV.ancho * APP.alto) / APP.ancho; // alto de la pantalla del navegador
export const COL = { x: 96, ancho: 560 };

export const suave = Easing.bezier(0.22, 1, 0.36, 1);
export const cruce = Easing.bezier(0.65, 0, 0.35, 1);
export const sale = Easing.bezier(0.55, 0, 1, 0.45);
export const RESORTE = { damping: 20, mass: 0.8, stiffness: 150 };

export const tramo = (f: number, desde: number, hasta: number, curva = suave) =>
  interpolate(f, [desde, hasta], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curva });

// Texto que se escribe letra por letra.
export const tipear = (texto: string, f: number, desde: number, porLetra = 3) =>
  texto.slice(0, Math.max(0, Math.min(texto.length, Math.floor((f - desde) / porLetra) + 1)));

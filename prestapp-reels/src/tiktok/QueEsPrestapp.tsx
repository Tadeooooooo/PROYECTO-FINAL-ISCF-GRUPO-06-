import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Easing, Img, Sequence, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Celular } from "../componentes/Celular";
import { PantallaInicio } from "../tutoriales/comun/app";
import { PantallaEscaneo } from "../tutoriales/qr/VideoQR";
import { PantallaListaServicios } from "../tutoriales/servicios/VideoServicios";
import { datosServicios } from "../tutoriales/servicios/datos";
import { PantallaAlias } from "../tutoriales/transferencias/VideoTransferencias";
import { datosTransferencias } from "../tutoriales/transferencias/datos";
import { AREA_SEGURA, AUDIO, COLORES, CUADROS_LOOP, DURACION, EJE_X, ESCENAS, FPS, GRANO_OPACIDAD, GRILLA, TEXTOS } from "../config/tiktokQueEs";
import { PantallaCuotas } from "./PantallaCuotas";

// TikTok "¿Qué es Prestapp?": 1080x1920, 30 fps, 24 s. Textos, tiempos y colores en src/config/tiktokQueEs.ts.
// Diseño en una sola grilla: todo centrado en EJE_X (centro del área segura) y con las mismas alturas en cada escena.

export const POPPINS = "Poppins";
export const INTER = "Inter";
for (const peso of ["700", "800"]) loadFont({ family: POPPINS, url: staticFile(`fonts/poppins-latin-${peso}-normal.woff2`), weight: peso });
loadFont({ family: POPPINS, url: staticFile("fonts/poppins-latin-ext-800-normal.woff2"), weight: "800" });
for (const peso of ["400", "500"]) loadFont({ family: INTER, url: staticFile(`fonts/inter-latin-${peso}-normal.woff2`), weight: peso });

const C = COLORES;
const ANCHO_TEXTO = AREA_SEGURA.x1 - AREA_SEGURA.x0; // 880
// Resortes: SUAVE sin rebote; VIVO con un rebote chico (entradas con más energía, sin exagerar).
const SUAVE = { damping: 200, mass: 0.8, stiffness: 140 };
const VIVO = { damping: 13, mass: 0.6, stiffness: 170 };
const resorte = (f: number, desde = 0, config = SUAVE) => spring({ frame: f - desde, fps: FPS, config });
const tramo = (f: number, a: number, b: number, easing = Easing.bezier(0.33, 1, 0.68, 1)) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
const entraFuerte = Easing.bezier(0.55, 0, 0.75, 0.2);

// ---------------------------------------------------------------- titulares: palabra por palabra
// Cada palabra se arma con sus partes (verde o no), así la puntuación queda pegada ("Prestapp?").
type Parte = { texto: string; verde: boolean };
type Palabra = Parte[];
const partir = (texto: string): Palabra[][] => {
  const lineas: Palabra[][] = [];
  let verde = false;
  for (const linea of texto.split("\n")) {
    const palabras: Palabra[] = [];
    for (const w of linea.split(" ").filter(Boolean)) {
      const partes: Parte[] = [];
      w.split("*").forEach((t, i) => {
        if (i > 0) verde = !verde;
        if (t) partes.push({ texto: t, verde });
      });
      if (partes.length) palabras.push(partes);
    }
    if (palabras.length) lineas.push(palabras);
  }
  return lineas;
};

// Cada palabra sube desde una máscara, con 2 cuadros de diferencia; la idea en verde se subraya al final
// con UNA línea continua (el espacio entre palabras verdes también se subraya).
const ESPACIO = "0.24em";
const Titular: React.FC<{ texto: string; top: number; tam?: number; f: number; desde?: number; fijo?: boolean }> = ({ texto, top, tam = 92, f, desde = 0, fijo }) => {
  let k = 0;
  const lineas = partir(texto);
  const total = lineas.flat().length;
  const subrayado = fijo ? 1 : tramo(f, desde + total * 2 + 6, desde + total * 2 + 18);
  return (
    <div style={{ position: "absolute", left: AREA_SEGURA.x0, width: ANCHO_TEXTO, top, textAlign: "center", fontFamily: POPPINS, fontWeight: 800, fontSize: tam, lineHeight: 1.06, letterSpacing: "-0.025em", color: C.blanco }}>
      {lineas.map((linea, i) => (
        <div key={i} style={{ whiteSpace: "nowrap" }}>
          {linea.map((partes, j) => {
            const v = fijo ? 1 : resorte(f, desde + k++ * 2, SUAVE);
            const sigue = linea[j + 1];
            // Si esta palabra termina en verde y la siguiente empieza en verde, el espacio va adentro del subrayado.
            const espacioVerde = !!sigue && partes[partes.length - 1].verde && sigue[0].verde;
            return (
              <span key={j} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.14em", marginBottom: "-0.14em", marginRight: sigue && !espacioVerde ? ESPACIO : 0 }}>
                <span style={{ display: "inline-block", translate: `0px ${(1 - v) * 110}%` }}>
                  {partes.map((p, n) => (
                    <span
                      key={n}
                      style={
                        p.verde
                          ? {
                              color: C.verde,
                              paddingRight: espacioVerde && n === partes.length - 1 ? ESPACIO : 0,
                              backgroundImage: `linear-gradient(${C.verde}, ${C.verde})`,
                              backgroundRepeat: "no-repeat",
                              backgroundPosition: "0 96%",
                              backgroundSize: `${subrayado * 100}% 0.075em`,
                            }
                          : undefined
                      }
                    >
                      {p.texto}
                    </span>
                  ))}
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Etiqueta: React.FC<{ texto: string; f: number }> = ({ texto, f }) => {
  const v = resorte(f, 0, VIVO);
  return (
    <div style={{ position: "absolute", left: AREA_SEGURA.x0, width: ANCHO_TEXTO, top: GRILLA.etiqueta, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "9px 24px", borderRadius: 999, backgroundColor: C.verde, fontFamily: POPPINS, fontWeight: 700, fontSize: 26, letterSpacing: "0.14em", color: C.tinta, opacity: Math.min(1, v * 1.4), scale: String(0.6 + 0.4 * v) }}>{texto}</div>
    </div>
  );
};

const Apoyo: React.FC<{ children: React.ReactNode; top: number; tam?: number; v: number; opacidad?: number }> = ({ children, top, tam = 38, v, opacidad = 0.88 }) => (
  <div style={{ position: "absolute", left: AREA_SEGURA.x0, width: ANCHO_TEXTO, top, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, fontFamily: INTER, fontWeight: 500, fontSize: tam, lineHeight: 1.3, color: `rgba(255,255,255,${opacidad})`, opacity: v, translate: `0px ${(1 - v) * 18}px` }}>
    {children}
  </div>
);

// Salida de los textos de cada escena: suben y se desvanecen en los últimos cuadros (el próximo título entra desde abajo).
const Salida: React.FC<{ f: number; dur: number; children: React.ReactNode }> = ({ f, dur, children }) => {
  const s = tramo(f, dur - 7, dur, entraFuerte);
  return <AbsoluteFill style={{ opacity: 1 - s, translate: `0px ${-40 * s}px` }}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------- fondo + grano
const FondoMarca: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.azulNoche} 0%, ${C.azulPrestapp} 100%)` }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at -60px 1990px, rgba(80,185,72,0.42) 0px, rgba(80,185,72,0) 560px)" }} />
  </AbsoluteFill>
);

const Grano: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: GRANO_OPACIDAD, pointerEvents: "none" }}>
      <svg width={1080} height={1920}>
        <filter id="grano">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 60} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={1080} height={1920} filter="url(#grano)" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- íconos de línea (trazo 2 px)
const Linea: React.FC<{ d: string[]; tam: number; color?: string; dibujo?: number }> = ({ d, tam, color = C.blanco, dibujo = 1 }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
    {d.map((p) => (
      <path key={p} d={p} pathLength={1} strokeDasharray={dibujo < 1 ? 1 : undefined} strokeDashoffset={dibujo < 1 ? 1 - dibujo : undefined} />
    ))}
  </svg>
);
const IC: Record<string, string[]> = {
  Luz: ["M13 2.5L5 13.5h6l-1 8 8-11h-6z"],
  Agua: ["M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z"],
  Celular: ["M7.5 2.5h9v19h-9z", "M11 18h2"],
  Gas: ["M12 21.5c3.6 0 6-2.5 6-5.9 0-4.6-4.3-6.6-4.8-11.1-2.7 1.7-4.4 4.6-4.1 7.6-1-.5-1.7-1.5-2-2.6-1.2 1.6-2.1 3.6-2.1 5.9 0 3.6 2.6 6.1 7 6.1z"],
  "Cuotas con DNI": ["M3.5 5.5h17v13h-17z", "M9 12.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", "M6 16c.5-1.5 1.6-2.3 3-2.3s2.5.8 3 2.3", "M14.5 10h3.5M14.5 13.5h3.5"],
  "Pago con QR": ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h2.5v2.5H14z", "M18 18h2v2h-2z", "M18 14h2", "M14 19v1"],
  Transferencias: ["M21 3L3 10.4l6.8 2.8L12.6 20z", "M21 3l-11.2 10.2"],
  Servicios: ["M6 3.5h8l4 4v13H6z", "M14 3.5v4h4", "M9 12h6M9 15.5h6"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  flechaAbajo: ["M12 4v15", "M6 13l6 6 6-6"],
  flechaArriba: ["M12 20V5", "M6 11l6-6 6 6"],
};

// ---------------------------------------------------------------- celular (uno solo para las escenas 1 a 6)
const TEL = { ancho: 540 };
// El celular se desvanece al llegar al borde inferior del área segura.
const MASCARA = `linear-gradient(to bottom, #000 0px, #000 ${AREA_SEGURA.y1 - 90}px, transparent ${AREA_SEGURA.y1}px)`;

// Pantalla que muestra el celular en cada momento (cuadros del video). Cada cambio entra deslizando desde la derecha.
type Pantalla = { desde: number; render: (f: number) => React.ReactNode };
const E = ESCENAS;
const Inicio: React.FC = () => <PantallaInicio saludo="¡Hola!" tna="" fecha="30/09/2026" montosOcultos />;
const PANTALLAS: Pantalla[] = [
  { desde: 0, render: () => <Inicio /> },
  {
    desde: E.cuotas.desde,
    render: (f) => <PantallaCuotas resalte={tramo(f, E.cuotas.desde + 34, E.cuotas.desde + 44) * (1 - tramo(f, E.cuotas.desde + 70, E.cuotas.desde + 80))} nombre={TEXTOS.cuotas.nombreCliente} disponible={TEXTOS.cuotas.disponible} />,
  },
  { desde: E.qr.desde, render: (f) => <PantallaEscaneo f={60 + (f - E.qr.desde) * 2} /> },
  { desde: E.qr.desde + TEXTOS.qr.cambioPantalla, render: (f) => <PantallaAlias datos={datosTransferencias} f={30 + (f - E.qr.desde - TEXTOS.qr.cambioPantalla) * 2} /> },
  { desde: E.servicios.desde, render: (f) => <PantallaListaServicios datos={datosServicios} resaltar={tramo(f, E.servicios.desde + 50, E.servicios.desde + 58)} /> },
  { desde: E.rendimientos.desde, render: () => <Inicio /> },
];
const DESLIZA = 11;

// Toques sobre la pantalla (coordenadas del lienzo de la app, 736x1600).
const TOQUES = [
  { en: E.cuotas.desde + 52, x: 596, y: 393 },
  { en: E.servicios.desde + 54, x: 368, y: 545 },
];
const Toque: React.FC<{ f: number; t: (typeof TOQUES)[number] }> = ({ f, t }) => {
  if (f < t.en - 8 || f > t.en + 22) return null;
  const aparece = tramo(f, t.en - 8, t.en - 2);
  const onda = tramo(f, t.en, t.en + 20);
  const presion = interpolate(f - t.en, [-2, 0, 6], [1, 0.82, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <div style={{ position: "absolute", left: t.x - 70, top: t.y - 70, width: 140, height: 140, borderRadius: "50%", border: `6px solid ${C.verde}`, scale: String(0.3 + onda), opacity: f >= t.en ? 1 - onda : 0 }} />
      <div style={{ position: "absolute", left: t.x - 34, top: t.y - 34, width: 68, height: 68, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.7)", border: "3px solid rgba(18,24,69,0.5)", opacity: aparece * (1 - tramo(f, t.en + 6, t.en + 14)), scale: String(presion) }} />
    </>
  );
};

const PantallaDelMomento: React.FC<{ f: number }> = ({ f }) => {
  let i = 0;
  PANTALLAS.forEach((p, k) => {
    if (f >= p.desde) i = k;
  });
  const t = i > 0 ? tramo(f, PANTALLAS[i].desde, PANTALLAS[i].desde + DESLIZA, Easing.bezier(0.22, 1, 0.36, 1)) : 1;
  return (
    <>
      {t < 1 && (
        <div style={{ position: "absolute", inset: 0, translate: `${-220 * t}px 0px` }}>
          {PANTALLAS[i - 1].render(f)}
          <div style={{ position: "absolute", inset: 0, backgroundColor: `rgba(0,0,0,${0.35 * t})` }} />
        </div>
      )}
      <div style={{ position: "absolute", inset: 0, translate: `${(1 - t) * 736}px 0px`, boxShadow: t < 1 ? "-20px 0 40px rgba(0,0,0,0.25)" : undefined }}>{PANTALLAS[i].render(f)}</div>
      {TOQUES.map((x) => (
        <Toque key={x.en} f={f} t={x} />
      ))}
    </>
  );
};

// Pose del celular: sube al empezar, flota suave, hace un pequeño "golpe" en cada cambio de pantalla,
// zoom lento en la escena 2 y sale hacia abajo antes del resumen.
const pose = (f: number) => {
  const sube = resorte(f, 0, SUAVE);
  const flota = 7 * Math.sin(f / 17);
  const sale = tramo(f, E.resumen.desde - 2, E.resumen.desde + 14, entraFuerte);
  const golpe = PANTALLAS.slice(1).reduce((acc, p) => acc * (1 - 0.025 * Math.sin(Math.PI * tramo(f, p.desde, p.desde + 12))), 1);
  const zoom = 1 + 0.045 * tramo(f, E.queEs.desde, E.cuotas.desde, Easing.linear) - 0.045 * tramo(f, E.cuotas.desde, E.cuotas.desde + 12);
  return { y: (1 - sube) * 760 + flota * sube + sale * 1300, escala: golpe * zoom };
};

const CelularPrestapp: React.FC = () => {
  const actual = useCurrentFrame();
  const inicioLoop = DURACION - CUADROS_LOOP;
  const enLoop = actual >= inicioLoop;
  // En el loop vuelve exactamente a la pose y la pantalla del cuadro 0.
  const f = enLoop ? 0 : actual;
  const p = pose(f);
  const opacidad = enLoop ? tramo(actual, inicioLoop, DURACION - 1, Easing.linear) : 1;
  if (!enLoop && actual > E.resumen.desde + 16) return null;
  return (
    <AbsoluteFill style={{ maskImage: MASCARA, WebkitMaskImage: MASCARA, opacity: opacidad }}>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${p.y}px`, scale: String(p.escala), transformOrigin: `${EJE_X}px ${GRILLA.celular + 420}px` }}>
        <Celular ancho={TEL.ancho} style={{ left: EJE_X - TEL.ancho / 2, top: GRILLA.celular }}>
          <PantallaDelMomento f={f} />
        </Celular>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- escenas (solo textos y acentos; el celular es común)
// Escena 1 · Gancho: el título está entero desde el cuadro 0 (corte directo, sin intro).
const Gancho: React.FC<{ fijo?: number }> = ({ fijo }) => {
  const actual = useCurrentFrame();
  const f = fijo ?? actual;
  const asienta = interpolate(f, [0, 12], [1.06, 1], { extrapolateRight: "clamp", easing: Easing.bezier(0.22, 1, 0.36, 1) });
  const bajada = fijo !== undefined ? 0 : resorte(f, 10);
  const flecha = 8 * Math.abs(Math.sin(f / 6));
  return (
    <Salida f={f} dur={E.gancho.dur}>
      <div style={{ position: "absolute", inset: 0, scale: String(asienta), transformOrigin: `${EJE_X}px 380px` }}>
        <Titular texto={TEXTOS.gancho.titulo} top={232} tam={136} f={f} fijo />
      </div>
      <Apoyo top={566} v={bajada}>
        {TEXTOS.gancho.bajada}
        <span style={{ translate: `0px ${flecha}px` }}>
          <Linea d={IC.flechaAbajo} tam={40} color={C.verde} />
        </span>
      </Apoyo>
    </Salida>
  );
};

const QueEs: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Salida f={f} dur={E.queEs.dur}>
      <Etiqueta texto={TEXTOS.queEs.etiqueta} f={f} />
      <Titular texto={TEXTOS.queEs.titulo} top={GRILLA.titulo} f={f} desde={3} />
    </Salida>
  );
};

const Cuotas: React.FC = () => {
  const f = useCurrentFrame();
  const cuotin = resorte(f, 16, VIVO);
  return (
    <Salida f={f} dur={E.cuotas.dur}>
      <Etiqueta texto={TEXTOS.cuotas.etiqueta} f={f} />
      <Titular texto={TEXTOS.cuotas.titulo} top={GRILLA.titulo} f={f} desde={3} />
      <Apoyo top={480} v={resorte(f, 16)}>
        {TEXTOS.cuotas.bajada}
      </Apoyo>
      <Apoyo top={586} tam={24} v={tramo(f, 14, 24)} opacidad={0.6}>
        {TEXTOS.leyendaDatos}
      </Apoyo>
      {/* Cuotín entra por la izquierda, por delante del borde del celular */}
      <Img
        src={staticFile("marca/cuotin.webp")}
        style={{
          position: "absolute",
          left: 20,
          top: 1010,
          width: 340,
          height: (340 * 1920) / 2200,
          filter: "drop-shadow(0 0 24px rgba(255,255,255,0.32)) drop-shadow(0 16px 28px rgba(0,0,0,0.35))",
          opacity: Math.min(1, cuotin * 1.6),
          translate: `${(1 - cuotin) * -420}px 0px`,
          rotate: `${(1 - cuotin) * -14 + 3 * Math.sin(Math.max(0, f - 30) / 9)}deg`,
          transformOrigin: "50% 90%",
        }}
      />
    </Salida>
  );
};

const QR: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Salida f={f} dur={E.qr.dur}>
      <Etiqueta texto={TEXTOS.qr.etiqueta} f={f} />
      <Titular texto={TEXTOS.qr.titulo} top={GRILLA.titulo} f={f} desde={3} />
    </Salida>
  );
};

// Íconos de servicios en burbujas a los costados del celular (simétricos respecto del eje).
const BURBUJAS = [
  { x: EJE_X - 345, y: 860 },
  { x: EJE_X + 345, y: 960 },
  { x: EJE_X - 345, y: 1120 },
  { x: EJE_X + 345, y: 1220 },
];
const Servicios: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Salida f={f} dur={E.servicios.dur}>
      <Etiqueta texto={TEXTOS.servicios.etiqueta} f={f} />
      <Titular texto={TEXTOS.servicios.titulo} top={GRILLA.titulo} f={f} desde={3} />
      {TEXTOS.servicios.iconos.map((nombre, i) => {
        const v = resorte(f, 14 + i * 6, VIVO);
        const b = BURBUJAS[i];
        const flota = 6 * Math.sin((f + i * 9) / 14);
        return (
          <div key={nombre} style={{ position: "absolute", left: b.x - 62, top: b.y - 62 + flota, width: 124, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: Math.min(1, v * 1.5), scale: String(v) }}>
            <div style={{ width: 104, height: 104, borderRadius: "50%", backgroundColor: C.azulNoche, border: `3px solid ${C.verde}`, boxShadow: "0 12px 26px rgba(6,10,40,0.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Linea d={IC[nombre]} tam={50} />
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 26, color: C.blanco }}>{nombre}</div>
          </div>
        );
      })}
    </Salida>
  );
};

// Tarjeta "Tu saldo" sobre el celular con una línea verde que sube (sin montos ni porcentajes).
const Rendimientos: React.FC = () => {
  const f = useCurrentFrame();
  const tarjeta = resorte(f, 12, VIVO);
  const linea = tramo(f, 22, 72, Easing.bezier(0.45, 0, 0.25, 1));
  const ancho = 600;
  const curva = "M30 210 C 110 205, 150 175, 220 160 S 330 140, 390 105 S 500 50, 570 30";
  return (
    <Salida f={f} dur={E.rendimientos.dur}>
      <Etiqueta texto={TEXTOS.rendimientos.etiqueta} f={f} />
      <Titular texto={TEXTOS.rendimientos.titulo} top={GRILLA.titulo} tam={84} f={f} desde={3} />
      <Apoyo top={548} tam={25} v={resorte(f, 10)} opacidad={0.8}>
        <span style={{ maxWidth: 760, textAlign: "center", fontWeight: 400 }}>{TEXTOS.rendimientos.legal}</span>
      </Apoyo>
      <div style={{ position: "absolute", left: EJE_X - ancho / 2, top: 1070, width: ancho, height: 290, borderRadius: 30, backgroundColor: C.blanco, boxShadow: "0 24px 50px rgba(6,10,40,0.45)", opacity: Math.min(1, tarjeta * 1.4), translate: `0px ${(1 - tarjeta) * 120}px`, scale: String(0.9 + 0.1 * tarjeta) }}>
        <div style={{ position: "absolute", left: 30, top: 22, fontFamily: POPPINS, fontWeight: 700, fontSize: 32, color: C.tinta }}>{TEXTOS.rendimientos.tarjeta}</div>
        <div style={{ position: "absolute", right: 26, top: 22, width: 46, height: 46, borderRadius: "50%", backgroundColor: C.verde, display: "flex", alignItems: "center", justifyContent: "center", scale: String(tramo(f, 66, 74)) }}>
          <Linea d={IC.flechaArriba} tam={28} color={C.tinta} />
        </div>
        <svg width={ancho} height={290} style={{ position: "absolute", left: 0, top: 30 }}>
          <defs>
            <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={C.verde} stopOpacity={0.35} />
              <stop offset="1" stopColor={C.verde} stopOpacity={0} />
            </linearGradient>
            <clipPath id="avance">
              <rect x={0} y={0} width={30 + 540 * linea} height={260} />
            </clipPath>
          </defs>
          <path d={`${curva} L 570 250 L 30 250 Z`} fill="url(#area)" clipPath="url(#avance)" />
          <path d={curva} fill="none" stroke={C.verde} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - linea} />
        </svg>
      </div>
    </Salida>
  );
};

// Escena 7 · Resumen: los cuatro chips entran alternando desde los costados, con un tilde que se dibuja.
const CHIPS_DESDE = 10;
const CHIPS_PASO = 7;
const Resumen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Salida f={f} dur={E.resumen.dur}>
      <Titular texto={TEXTOS.resumen.titulo} top={GRILLA.titulo - 20} tam={116} f={f} desde={2} />
      {TEXTOS.resumen.chips.map((t, i) => {
        const v = resorte(f, CHIPS_DESDE + i * CHIPS_PASO, VIVO);
        const lado = i % 2 === 0 ? -1 : 1;
        const tilde = tramo(f, CHIPS_DESDE + i * CHIPS_PASO + 8, CHIPS_DESDE + i * CHIPS_PASO + 18);
        return (
          <div
            key={t}
            style={{
              position: "absolute",
              left: EJE_X - 340,
              width: 680,
              top: 650 + i * 128,
              height: 102,
              borderRadius: 999,
              backgroundColor: C.blanco,
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "0 30px",
              boxSizing: "border-box",
              boxShadow: "0 16px 34px rgba(6,10,40,0.4)",
              opacity: Math.min(1, v * 1.5),
              translate: `${(1 - v) * 700 * lado}px 0px`,
            }}
          >
            <div style={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: C.azulSuave, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Linea d={IC[t]} tam={36} color={C.tinta} />
            </div>
            <div style={{ flex: 1, fontFamily: POPPINS, fontWeight: 700, fontSize: 44, color: C.tinta }}>{t}</div>
            <div style={{ width: 56, height: 56, borderRadius: "50%", backgroundColor: C.verde, display: "flex", alignItems: "center", justifyContent: "center", scale: String(0.4 + 0.6 * Math.min(1, tilde * 2)) }}>
              <Linea d={IC.check} tam={34} color={C.tinta} dibujo={tilde} />
            </div>
          </div>
        );
      })}
    </Salida>
  );
};

// Escena 8 · Cierre: logo en pastilla + "Descargá Prestapp". Los últimos cuadros vuelven a la escena 1 (loop).
const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const logo = resorte(f, 2, VIVO);
  const loop = tramo(f, E.cierre.dur - CUADROS_LOOP, E.cierre.dur - 1, Easing.linear);
  const ancho = 520;
  const flecha = -10 * Math.abs(Math.sin(f / 6));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - loop }}>
        <div style={{ position: "absolute", left: AREA_SEGURA.x0, width: ANCHO_TEXTO, top: 470, display: "flex", justifyContent: "center", opacity: Math.min(1, logo * 1.5), scale: String(0.55 + 0.45 * logo) }}>
          <div style={{ padding: "40px 58px", borderRadius: 999, backgroundColor: C.blanco, boxShadow: "0 22px 50px rgba(6,10,40,0.45)" }}>
            <Img src={staticFile("brand/logo-horizontal-grande.png")} style={{ width: ancho, height: (ancho * 456) / 1400, display: "block" }} />
          </div>
        </div>
        <Titular texto={TEXTOS.cierre.titulo} top={790} tam={116} f={f} desde={10} />
        <Apoyo top={1050} tam={44} v={resorte(f, 22)}>
          <span style={{ translate: `0px ${flecha}px` }}>
            <Linea d={IC.flechaArriba} tam={44} color={C.verde} />
          </span>
          {TEXTOS.cierre.bajada}
        </Apoyo>
      </AbsoluteFill>
      {loop > 0 && (
        <AbsoluteFill style={{ opacity: loop }}>
          <Gancho fijo={0} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- audio (opcional)
const existe = (nombre: string) => getStaticFiles().some((a) => a.name === nombre);
const Sonido: React.FC = () => (
  <>
    {existe(AUDIO.musica) && (
      <Audio src={staticFile(AUDIO.musica)} volume={(f) => AUDIO.volumenMusica * Math.min(1, (DURACION - f) / AUDIO.fundidoFinal)} />
    )}
    {existe(AUDIO.pop) &&
      TEXTOS.resumen.chips.map((t, i) => (
        <Sequence key={t} from={E.resumen.desde + CHIPS_DESDE + i * CHIPS_PASO} durationInFrames={20} layout="none">
          <Audio src={staticFile(AUDIO.pop)} volume={AUDIO.volumenPop} />
        </Sequence>
      ))}
  </>
);

// ---------------------------------------------------------------- composición
const ORDEN: [keyof typeof ESCENAS, React.FC][] = [
  ["gancho", Gancho],
  ["queEs", QueEs],
  ["cuotas", Cuotas],
  ["qr", QR],
  ["servicios", Servicios],
  ["rendimientos", Rendimientos],
  ["resumen", Resumen],
  ["cierre", Cierre],
];

export const TikTokQueEsPrestapp: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.azulNoche }}>
    <FondoMarca />
    <CelularPrestapp />
    {ORDEN.map(([id, Escena]) => (
      <Sequence key={id} name={id} from={ESCENAS[id].desde} durationInFrames={ESCENAS[id].dur}>
        <Escena />
      </Sequence>
    ))}
    <Grano />
    <Sonido />
  </AbsoluteFill>
);

export const DURACION_TIKTOK = DURACION;

// Portada: fondo de marca, celular con la app y "¿Qué es Prestapp?" centrado en el área segura.
const PortadaCelular: React.FC = () => {
  const p = pose(60);
  return (
    <AbsoluteFill style={{ maskImage: MASCARA, WebkitMaskImage: MASCARA }}>
      <Celular ancho={TEL.ancho} style={{ left: EJE_X - TEL.ancho / 2, top: GRILLA.celular + p.y }}>
        <Inicio />
      </Celular>
    </AbsoluteFill>
  );
};
export const PortadaTikTokQueEs: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.azulNoche }}>
    <FondoMarca />
    <PortadaCelular />
    <Titular texto={TEXTOS.gancho.titulo} top={232} tam={136} f={60} fijo />
    <Grano />
  </AbsoluteFill>
);

// Un cuadro por escena para revisar (out/stills/).
export const STILLS_TIKTOK = ORDEN.map(([id], i) => ({ nombre: `tiktok-${String(i + 1).padStart(2, "0")}-${id}`, frame: ESCENAS[id].desde + Math.round(ESCENAS[id].dur * 0.7) }));

import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Img, Sequence, getStaticFiles, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Celular } from "../componentes/Celular";
import { PantallaInicio } from "../tutoriales/comun/app";
import { PantallaEscaneo } from "../tutoriales/qr/VideoQR";
import { PantallaListaServicios } from "../tutoriales/servicios/VideoServicios";
import { datosServicios } from "../tutoriales/servicios/datos";
import { PantallaAlias } from "../tutoriales/transferencias/VideoTransferencias";
import { datosTransferencias } from "../tutoriales/transferencias/datos";
import { AREA_SEGURA, AUDIO, CENTRO_X, COLORES, CUADROS_LOOP, DURACION, ESCENAS, FPS, GRANO_OPACIDAD, SUBTITULOS, TEXTOS } from "../config/tiktokQueEs";
import { PantallaCuotas } from "./PantallaCuotas";

// TikTok "¿Qué es Prestapp?": 1080x1920, 30 fps, 24 s. Textos, tiempos y colores en src/config/tiktokQueEs.ts.

// Poppins (titulares y números) e Inter (apoyo y legales): archivos locales (OFL), así el render no depende de internet.
export const POPPINS = "Poppins";
export const INTER = "Inter";
for (const peso of ["700", "800"]) loadFont({ family: POPPINS, url: staticFile(`fonts/poppins-latin-${peso}-normal.woff2`), weight: peso });
loadFont({ family: POPPINS, url: staticFile("fonts/poppins-latin-ext-800-normal.woff2"), weight: "800" });
for (const peso of ["400", "500"]) loadFont({ family: INTER, url: staticFile(`fonts/inter-latin-${peso}-normal.woff2`), weight: peso });

const C = COLORES;
// Entradas con spring sin rebote.
const SUAVE = { damping: 200, mass: 0.9, stiffness: 120 };
const entrada = (f: number, desde = 0) => spring({ frame: f - desde, fps: FPS, config: SUAVE });
const tramo = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ---------------------------------------------------------------- texto con *verde*
// El verde puede abarcar un salto de línea ("*billetera\nvirtual*").
const ConVerde: React.FC<{ texto: string; verde?: string }> = ({ texto, verde = C.verde }) => (
  <>
    {texto.split(/(\*[^*]+\*)/).map((t, i) => (t.startsWith("*") ? <span key={i} style={{ color: verde }}>{t.slice(1, -1)}</span> : <span key={i}>{t}</span>))}
  </>
);

const ANCHO_TEXTO = AREA_SEGURA.x1 - AREA_SEGURA.x0; // 880

const Titular: React.FC<{ texto: string; top: number; tam?: number; f: number; desde?: number }> = ({ texto, top, tam = 100, f, desde = 0 }) => {
  const v = entrada(f, desde);
  return (
    <div
      style={{
        position: "absolute",
        left: AREA_SEGURA.x0,
        width: ANCHO_TEXTO,
        top,
        textAlign: "center",
        whiteSpace: "pre-line",
        fontFamily: POPPINS,
        fontWeight: 800,
        fontSize: tam,
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
        color: C.blanco,
        opacity: v,
        translate: `0px ${(1 - v) * 40}px`,
      }}
    >
      <ConVerde texto={texto} />
    </div>
  );
};

const Apoyo: React.FC<{ texto: string; top: number; tam?: number; v: number; opacidad?: number }> = ({ texto, top, tam = 40, v, opacidad = 0.9 }) => (
  <div style={{ position: "absolute", left: AREA_SEGURA.x0, width: ANCHO_TEXTO, top, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: tam, lineHeight: 1.3, color: `rgba(255,255,255,${opacidad})`, opacity: v, translate: `0px ${(1 - v) * 16}px` }}>
    {texto}
  </div>
);

// ---------------------------------------------------------------- fondo + grano
const FondoMarca: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.azulNoche} 0%, ${C.azulPrestapp} 100%)` }}>
    {/* brillo verde difuso abajo a la izquierda (debajo de la zona de textos) */}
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

// ---------------------------------------------------------------- celular
const TEL = { ancho: 500, top: 640 };
// El celular se desvanece antes de la zona de subtítulos (y = 1150).
const MASCARA = "linear-gradient(to bottom, #000 0px, #000 1060px, transparent 1150px)";
const Telefono: React.FC<{ children: React.ReactNode; cx?: number; transform?: string; style?: React.CSSProperties }> = ({ children, cx = CENTRO_X, transform, style }) => (
  <AbsoluteFill style={{ maskImage: MASCARA, WebkitMaskImage: MASCARA }}>
    <div style={{ position: "absolute", inset: 0, transform, transformOrigin: `${cx}px ${TEL.top + 300}px`, ...style }}>
      <Celular ancho={TEL.ancho} style={{ left: cx - TEL.ancho / 2, top: TEL.top }}>
        {children}
      </Celular>
    </div>
  </AbsoluteFill>
);

const Inicio: React.FC = () => <PantallaInicio saludo="¡Hola!" tna="" fecha="30/09/2026" montosOcultos />;

// ---------------------------------------------------------------- íconos de línea (trazo 2 px)
const Linea: React.FC<{ d: string[]; tam: number; color?: string }> = ({ d, tam, color = C.blanco }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
    {d.map((p) => (
      <path key={p} d={p} />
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
};

// ---------------------------------------------------------------- escenas
// Escena 1 · Gancho: corte directo, sin logo. El título está desde el cuadro 0; el celular sube con spring.
const Gancho: React.FC<{ fijo?: number }> = ({ fijo }) => {
  const actual = useCurrentFrame();
  const f = fijo ?? actual;
  const sube = entrada(f, 0);
  const tit = interpolate(f, [0, 10], [0.96, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, scale: String(tit), transformOrigin: `${CENTRO_X}px 380px` }}>
        <Titular texto={TEXTOS.gancho.titulo} top={250} tam={120} f={60} />
      </div>
      <Telefono style={{ translate: `0px ${(1 - sube) * 520}px` }}>
        <Inicio />
      </Telefono>
    </AbsoluteFill>
  );
};

// Escena 2 · Qué es: celular con el inicio de la billetera, zoom lento con un leve balanceo (Ken Burns).
const QueEs: React.FC = () => {
  const f = useCurrentFrame();
  const chip = entrada(f, 4);
  const zoom = 1 + 0.06 * tramo(f, 0, ESCENAS.queEs.dur);
  const balanceo = 0.5 * Math.sin(f / 22);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: AREA_SEGURA.x0, width: ANCHO_TEXTO, top: 190, display: "flex", justifyContent: "center", opacity: chip, translate: `0px ${(1 - chip) * 20}px` }}>
        <div style={{ padding: "10px 26px", borderRadius: 999, backgroundColor: C.verde, fontFamily: POPPINS, fontWeight: 700, fontSize: 30, letterSpacing: "0.14em", color: C.tinta }}>{TEXTOS.queEs.chip}</div>
      </div>
      <Titular texto={TEXTOS.queEs.titulo} top={268} tam={96} f={f} desde={8} />
      <Telefono transform={`scale(${zoom}) rotate(${balanceo}deg)`}>
        <Inicio />
      </Telefono>
    </AbsoluteFill>
  );
};

// Escena 3 · Cuotas con DNI: app del cliente con la compra pendiente + Cuotín que entra por un costado.
const Cuotas: React.FC = () => {
  const f = useCurrentFrame();
  const cuotin = entrada(f, 14);
  const bajada = entrada(f, 12);
  const marca = tramo(f, 40, 52);
  return (
    <AbsoluteFill>
      <Titular texto={TEXTOS.cuotas.titulo} top={200} f={f} />
      <Apoyo texto={TEXTOS.cuotas.bajada} top={425} v={bajada} />
      <Telefono cx={590}>
        <PantallaCuotas resalte={marca} nombre={TEXTOS.cuotas.nombreCliente} disponible={TEXTOS.cuotas.disponible} />
      </Telefono>
      <Img
        src={staticFile("marca/cuotin.webp")}
        style={{
          position: "absolute",
          left: 30,
          top: 760,
          width: 380,
          height: (380 * 1920) / 2200,
          filter: "drop-shadow(0 0 26px rgba(255,255,255,0.35)) drop-shadow(0 18px 30px rgba(0,0,0,0.35))",
          opacity: Math.min(1, cuotin * 1.5),
          translate: `${(1 - cuotin) * -460}px 0px`,
        }}
      />
      {/* leyenda de datos ficticios, arriba del celular (no tapa la pantalla) */}
      <div style={{ position: "absolute", left: 590 - 200, width: 400, top: 588, textAlign: "center", fontFamily: INTER, fontWeight: 500, fontSize: 24, color: "rgba(255,255,255,0.6)", opacity: tramo(f, 10, 20) }}>
        {TEXTOS.leyendaDatos}
      </div>
    </AbsoluteFill>
  );
};

// Escena 4 · QR y transferencias: pantalla de pagar con QR y corte a la de transferir.
const QR: React.FC = () => {
  const f = useCurrentFrame();
  const corte = TEXTOS.qr.cambioPantalla;
  return (
    <AbsoluteFill>
      <Titular texto={TEXTOS.qr.titulo} top={200} tam={96} f={f} />
      <Telefono>{f < corte ? <PantallaEscaneo f={60 + f} /> : <PantallaAlias datos={datosTransferencias} f={30 + (f - corte) * 2} />}</Telefono>
    </AbsoluteFill>
  );
};

// Escena 5 · Servicios: pantalla de pagar servicios + íconos de luz, agua, celular y gas, uno por uno.
const Servicios: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titular texto={TEXTOS.servicios.titulo} top={200} tam={96} f={f} />
      <Telefono cx={590}>
        <PantallaListaServicios datos={datosServicios} resaltar={0} />
      </Telefono>
      {TEXTOS.servicios.iconos.map((nombre, i) => {
        const v = entrada(f, 10 + i * 8);
        return (
          <div key={nombre} style={{ position: "absolute", left: 70, top: 670 + i * 112, width: 200, display: "flex", alignItems: "center", gap: 14, opacity: v, translate: `${(1 - v) * -40}px 0px` }}>
            <div style={{ width: 76, height: 76, borderRadius: "50%", border: `2px solid ${C.verde}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Linea d={IC[nombre]} tam={40} />
            </div>
            <div style={{ fontFamily: INTER, fontWeight: 500, fontSize: 28, color: C.blanco }}>{nombre}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Escena 6 · Rendimientos: inicio con el saldo (sin montos ni porcentajes) + una línea verde suave que sube.
const Rendimientos: React.FC = () => {
  const f = useCurrentFrame();
  const linea = tramo(f, 12, 70);
  const legal = entrada(f, 10);
  return (
    <AbsoluteFill>
      <Titular texto={TEXTOS.rendimientos.titulo} top={180} tam={96} f={f} />
      <div style={{ position: "absolute", left: AREA_SEGURA.x0 + 40, width: ANCHO_TEXTO - 80, top: 500, textAlign: "center", fontFamily: INTER, fontWeight: 400, fontSize: 26, lineHeight: 1.35, color: "rgba(255,255,255,0.8)", opacity: legal }}>
        {TEXTOS.rendimientos.legal}
      </div>
      <Telefono cx={470}>
        <Inicio />
      </Telefono>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path
          d="M560 1080 C 640 1060, 660 980, 730 960 S 820 900, 860 840 S 910 780, 930 730"
          fill="none"
          stroke={C.verde}
          strokeWidth={8}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - linea}
          style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.3))" }}
        />
        <circle cx={930} cy={730} r={13} fill={C.verde} opacity={tramo(f, 66, 72)} />
      </svg>
    </AbsoluteFill>
  );
};

// Escena 7 · Resumen: cuatro chips que aparecen rápido, uno debajo del otro.
const CHIPS_DESDE = 12;
const CHIPS_PASO = 7;
const Resumen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Titular texto={TEXTOS.resumen.titulo} top={250} tam={112} f={f} />
      {TEXTOS.resumen.chips.map((t, i) => {
        const v = entrada(f, CHIPS_DESDE + i * CHIPS_PASO);
        return (
          <div key={t} style={{ position: "absolute", left: CENTRO_X - 330, width: 660, top: 600 + i * 118, height: 96, borderRadius: 999, backgroundColor: C.blanco, display: "flex", alignItems: "center", gap: 22, padding: "0 36px", boxSizing: "border-box", boxShadow: "0 14px 30px rgba(10,14,50,0.35)", opacity: v, translate: `0px ${(1 - v) * 30}px` }}>
            <div style={{ width: 60, height: 60, borderRadius: "50%", backgroundColor: C.verde, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Linea d={IC[t]} tam={34} color={C.tinta} />
            </div>
            <div style={{ fontFamily: POPPINS, fontWeight: 700, fontSize: 42, color: C.tinta }}>{t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Escena 8 · Cierre: logo en pastilla blanca + "Descargá Prestapp". Los últimos cuadros vuelven a la escena 1 (loop).
const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const logo = entrada(f, 2);
  const bajada = entrada(f, 16);
  const loop = tramo(f, ESCENAS.cierre.dur - CUADROS_LOOP, ESCENAS.cierre.dur - 1);
  const ancho = 520;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: 1 - loop }}>
        <div style={{ position: "absolute", left: CENTRO_X - (ancho + 120) / 2, top: 470, width: ancho + 120, display: "flex", justifyContent: "center", opacity: logo, scale: String(0.94 + 0.06 * logo) }}>
          <div style={{ padding: "40px 60px", borderRadius: 999, backgroundColor: C.blanco, boxShadow: "0 18px 46px rgba(6,10,40,0.4)" }}>
            <Img src={staticFile("brand/logo-horizontal-grande.png")} style={{ width: ancho, height: (ancho * 456) / 1400, display: "block" }} />
          </div>
        </div>
        <Titular texto={TEXTOS.cierre.titulo} top={760} tam={112} f={f} desde={8} />
        <Apoyo texto={TEXTOS.cierre.bajada} top={1012} tam={44} v={bajada} />
      </AbsoluteFill>
      {loop > 0 && (
        <AbsoluteFill style={{ opacity: loop }}>
          <Gancho fijo={0} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- subtítulos (tipo TikTok)
const Subtitulos: React.FC = () => {
  const f = useCurrentFrame();
  const s = SUBTITULOS.find((x) => f >= x.desde && f < x.hasta);
  if (!s) return null;
  const v = tramo(f, s.desde, s.desde + 5);
  return (
    <div
      style={{
        position: "absolute",
        left: AREA_SEGURA.x0,
        width: ANCHO_TEXTO,
        top: 1150,
        height: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: POPPINS,
        fontWeight: 700,
        fontSize: 62,
        lineHeight: 1.15,
        color: C.blanco,
        textShadow: "0 4px 18px rgba(6,10,40,0.55), 0 2px 4px rgba(6,10,40,0.4)",
        opacity: v,
        scale: String(0.94 + 0.06 * v),
      }}
    >
      <div>
        <ConVerde texto={s.texto} />
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- audio (opcional)
const existe = (nombre: string) => getStaticFiles().some((a) => a.name === nombre);
const hablando = (f: number) => SUBTITULOS.some((s) => f >= s.desde && f < s.hasta);
const Sonido: React.FC = () => (
  <>
    {existe(AUDIO.voz) && <Audio src={staticFile(AUDIO.voz)} />}
    {existe(AUDIO.musica) && (
      <Audio src={staticFile(AUDIO.musica)} volume={(f) => (existe(AUDIO.voz) && hablando(f) ? AUDIO.volumenMusicaConVoz : AUDIO.volumenMusica)} />
    )}
    {existe(AUDIO.pop) &&
      TEXTOS.resumen.chips.map((t, i) => (
        <Sequence key={t} from={ESCENAS.resumen.desde + CHIPS_DESDE + i * CHIPS_PASO} durationInFrames={20} layout="none">
          <Audio src={staticFile(AUDIO.pop)} volume={AUDIO.volumenPop} />
        </Sequence>
      ))}
  </>
);

// ---------------------------------------------------------------- composición
const CRUCE = 6; // cada escena entra con un fundido corto sobre la anterior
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

const Fundido: React.FC<{ children: React.ReactNode; primera: boolean }> = ({ children, primera }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: primera ? 1 : tramo(f, 0, CRUCE) }}>{children}</AbsoluteFill>;
};

export const TikTokQueEsPrestapp: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.azulNoche }}>
    <FondoMarca />
    {ORDEN.map(([id, Escena], i) => {
      const e = ESCENAS[id];
      const ultima = i === ORDEN.length - 1;
      return (
        <Sequence key={id} name={id} from={e.desde} durationInFrames={ultima ? e.dur : e.dur + CRUCE}>
          <Fundido primera={i === 0}>
            <Escena />
          </Fundido>
        </Sequence>
      );
    })}
    <Subtitulos />
    <Grano />
    <Sonido />
  </AbsoluteFill>
);

export const DURACION_TIKTOK = DURACION;

// Portada: fondo de marca, celular con la app y "¿Qué es Prestapp?" centrado en el área segura.
export const PortadaTikTokQueEs: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.azulNoche }}>
    <FondoMarca />
    <Gancho fijo={60} />
    <Grano />
  </AbsoluteFill>
);

// Un cuadro por escena para revisar (out/stills/).
export const STILLS_TIKTOK = ORDEN.map(([id], i) => ({ nombre: `tiktok-${String(i + 1).padStart(2, "0")}-${id}`, frame: ESCENAS[id].desde + Math.round(ESCENAS[id].dur * 0.65) }));

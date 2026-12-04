import React from "react";
import { APP, C, QUICKSAND, tramo } from "../estilo";
import { COMERCIO } from "../config/datos";
import { AvatarRelleno, Icono, type NombreIcono } from "./Iconos";

// Medidas del lienzo de la app (1440x810).
export const SIDEBAR = 46;
export const TOPBAR = 48;
export const CX = SIDEBAR + (APP.ancho - SIDEBAR) / 2; // centro del área de contenido
export const ANCHO_TARJETA = 676;
export const X_TARJETA = CX - ANCHO_TARJETA / 2;

const ICONOS_LATERAL: NombreIcono[] = ["inicio", "etiqueta", "simulador", "alerta", "escudo", "ayuda", "carpeta", "contacto"];
export const yIconoLateral = (i: number) => 68 + i * 38;

export const AppSidebar: React.FC<{ activo?: number; tooltip?: { texto: string; v: number } }> = ({ activo, tooltip }) => (
  <>
    <div style={{ position: "absolute", left: 0, top: 0, width: SIDEBAR, height: APP.alto, backgroundColor: C.appFondo, borderRight: "1px solid #E2E2E2" }}>
      <div style={{ position: "absolute", left: 13, top: 12 }}>
        <Icono nombre="chevronDer" tam={20} color={C.appAzul} grosor={2.4} />
      </div>
      <div style={{ position: "absolute", left: 0, top: 44, width: SIDEBAR, height: 1, backgroundColor: "#E2E2E2" }} />
      {ICONOS_LATERAL.map((n, i) => (
        <div key={n} style={{ position: "absolute", left: 0, top: yIconoLateral(i) - 18, width: SIDEBAR, height: 36, backgroundColor: activo === i ? "#DADADA" : undefined, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono nombre={n} tam={20} color="#1E1E24" grosor={1.9} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, top: yIconoLateral(7) + 22, width: SIDEBAR, height: 1, backgroundColor: "#E2E2E2" }} />
    </div>
    {tooltip && activo !== undefined && (
      <div
        style={{
          position: "absolute",
          left: SIDEBAR + 10,
          top: yIconoLateral(activo) - 11,
          padding: "3px 8px",
          borderRadius: 4,
          backgroundColor: "#5F6062",
          color: "#fff",
          fontFamily: QUICKSAND,
          fontWeight: 500,
          fontSize: 11,
          opacity: tooltip.v,
          translate: `${(1 - tooltip.v) * -6}px 0px`,
        }}
      >
        {tooltip.texto}
      </div>
    )}
  </>
);

export const AppTopbar: React.FC<{ titulo: string }> = ({ titulo }) => (
  <div style={{ position: "absolute", left: SIDEBAR, top: 0, width: APP.ancho - SIDEBAR, height: TOPBAR, backgroundColor: C.appFondo, boxShadow: "0 2px 3px rgba(0,0,0,0.18)", fontFamily: QUICKSAND, zIndex: 2 }}>
    <div style={{ position: "absolute", left: 18, top: 15, fontSize: 14, color: "#3A3A44" }}>{titulo}</div>
    <div style={{ position: "absolute", right: 30, top: 8, display: "flex", alignItems: "center", gap: 12 }}>
      <AvatarRelleno tam={30} color={C.appAzul} />
      <div style={{ lineHeight: 1.25 }}>
        <div style={{ fontSize: 13, color: "#3A3A44" }}>{COMERCIO.nombre}</div>
        <div style={{ fontSize: 11, color: "#3A3A44" }}>CUIT {COMERCIO.cuit}</div>
      </div>
    </div>
  </div>
);

// Pantalla de la app: fondo gris, barra lateral, barra superior y el contenido.
export const AppShell: React.FC<{ titulo?: string; activo?: number; tooltip?: { texto: string; v: number }; children: React.ReactNode }> = ({ titulo = "Inicio", activo, tooltip, children }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: C.appFondo, fontFamily: QUICKSAND, color: C.appTexto, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: SIDEBAR, top: TOPBAR, right: 0, bottom: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -SIDEBAR, top: -TOPBAR, width: APP.ancho, height: APP.alto }}>{children}</div>
    </div>
    <AppTopbar titulo={titulo} />
    <AppSidebar activo={activo} tooltip={tooltip} />
  </div>
);

export const Card: React.FC<{ x: number; y: number; ancho: number; alto: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, ancho, alto, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: ancho, height: alto, backgroundColor: "#fff", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.16)", ...style }}>{children}</div>
);

// Campo con borde azul y etiqueta flotante (como los de la app).
export const InputField: React.FC<{
  x: number;
  y: number;
  ancho: number;
  etiqueta: string;
  valor?: string;
  enfoque?: boolean;
  ayuda?: string;
  icono?: NombreIcono;
  cursor?: boolean;
  alto?: number;
}> = ({ x, y, ancho, etiqueta, valor = "", enfoque, ayuda, icono, cursor, alto = 44 }) => {
  const flota = valor.length > 0 || enfoque;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: ancho, height: alto }}>
      <div style={{ position: "absolute", inset: 0, border: `${enfoque ? 2 : 1.2}px solid ${C.appAzul}`, borderRadius: 4, backgroundColor: "#fff" }} />
      <div
        style={{
          position: "absolute",
          left: 11,
          top: flota ? -7 : alto / 2 - 10,
          padding: flota ? "0 4px" : 0,
          backgroundColor: flota ? "#fff" : "transparent",
          fontSize: flota ? 10.5 : 15,
          lineHeight: flota ? "13px" : "20px",
          color: C.appAzul,
        }}
      >
        {etiqueta}
      </div>
      {valor && (
        <div style={{ position: "absolute", left: 14, top: alto / 2 - 10, fontSize: 15, lineHeight: "20px", color: C.appTexto, whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>
          {valor}
          {cursor && <span style={{ display: "inline-block", width: 1.5, height: 18, marginLeft: 1, backgroundColor: C.appTexto }} />}
        </div>
      )}
      {icono && (
        <div style={{ position: "absolute", right: 12, top: alto / 2 - 10 }}>
          <Icono nombre={icono} tam={20} color={C.appAzul} grosor={1.9} />
        </div>
      )}
      {ayuda && <div style={{ position: "absolute", left: 4, top: alto + 6, width: ancho, fontSize: 10.5, lineHeight: 1.45, color: "#8A8A93" }}>{ayuda}</div>}
    </div>
  );
};

// Desplegable: campo + lista que se abre con animación (abierto 0→1). seleccionado = índice resaltado.
export const Select: React.FC<{
  x: number;
  y: number;
  ancho: number;
  etiqueta: string;
  valor?: string;
  abierto?: number;
  opciones?: string[];
  resaltado?: number;
  centrado?: boolean;
}> = ({ x, y, ancho, etiqueta, valor, abierto = 0, opciones = [], resaltado, centrado }) => {
  const enfoque = abierto > 0;
  const flota = !!valor || enfoque;
  return (
    <>
      <div style={{ position: "absolute", left: x, top: y, width: ancho, height: 44 }}>
        <div style={{ position: "absolute", inset: 0, border: `${enfoque || valor ? 2 : 1.2}px solid ${C.appAzul}`, borderRadius: 4, backgroundColor: "#fff" }} />
        <div style={{ position: "absolute", left: 11, top: flota ? -7 : 12, padding: flota ? "0 4px" : 0, backgroundColor: flota ? "#fff" : "transparent", fontSize: flota ? 10.5 : 15, lineHeight: flota ? "13px" : "20px", color: C.appAzul }}>
          {etiqueta}
        </div>
        {valor && <div style={{ position: "absolute", left: centrado ? 0 : 14, width: centrado ? ancho : undefined, textAlign: centrado ? "center" : "left", top: 12, fontSize: 15, lineHeight: "20px", color: C.appTexto }}>{valor}</div>}
        <div style={{ position: "absolute", right: 10, top: 12, rotate: `${enfoque ? 180 : 0}deg` }}>
          <Icono nombre="chevronAbajo" tam={20} color="#777" grosor={2} />
        </div>
      </div>
      {abierto > 0 && (
        <div
          style={{
            position: "absolute",
            left: x,
            top: y + 50,
            width: ancho,
            backgroundColor: "#fff",
            borderRadius: 4,
            boxShadow: "0 6px 16px rgba(0,0,0,0.22)",
            padding: "4px 0",
            opacity: abierto,
            transformOrigin: "top",
            scale: `1 ${0.85 + 0.15 * abierto}`,
            zIndex: 5,
          }}
        >
          {opciones.map((o, i) => (
            <div key={o} style={{ height: 36, padding: "0 16px", display: "flex", alignItems: "center", fontSize: 15, color: C.appTexto, backgroundColor: resaltado === i ? "#A3A3A3" : undefined }}>
              {o}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

// Botón de la app: verde (activo), gris (deshabilitado) o con borde verde.
export const PrimaryButton: React.FC<{ cx: number; cy: number; texto: string; estado?: "activo" | "off" | "borde"; activo?: number; ancho?: number }> = ({
  cx,
  cy,
  texto,
  estado = "activo",
  activo,
  ancho = 204,
}) => {
  const v = activo ?? (estado === "activo" ? 1 : 0);
  const borde = estado === "borde";
  const fondo = borde ? "#fff" : mezclar(C.appBotonOff, C.appBoton, v);
  return (
    <div
      style={{
        position: "absolute",
        left: cx - ancho / 2,
        top: cy - 17,
        width: ancho,
        height: 34,
        borderRadius: 17,
        backgroundColor: fondo,
        border: borde ? `1.2px solid ${C.appBoton}` : undefined,
        boxShadow: borde ? undefined : "0 2px 4px rgba(0,0,0,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: QUICKSAND,
        fontWeight: 700,
        fontSize: 14.5,
        color: borde ? C.appBoton : mezclar("#6E6E6E", "#FFFFFF", v),
        boxSizing: "border-box",
      }}
    >
      {texto}
    </div>
  );
};

export const mezclar = (a: string, b: string, t: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * Math.min(1, Math.max(0, t)))).join(",")})`;
};

// Logo de Prestapp dentro de la app.
export { tramo };

import React from "react";
import { spring, useCurrentFrame } from "remotion";
import { APP, C, FPS, NAV, NAV_ALTO, QUICKSAND, RESORTE, tramo, cruce } from "../estilo";
import { Icono } from "./Iconos";

// ----- Mockup de navegador: ventana redondeada con sombra; adentro, el lienzo de la app escalado -----
export const BrowserFrame: React.FC<{ children: React.ReactNode; entra?: number; sale?: number; transform?: string }> = ({ children, entra = 0, sale, transform }) => {
  const f = useCurrentFrame();
  const e = spring({ frame: f - entra, fps: FPS, config: RESORTE });
  const s = sale === undefined ? 0 : tramo(f, sale, sale + 14, cruce);
  const k = NAV.ancho / APP.ancho;
  return (
    <div
      style={{
        position: "absolute",
        left: NAV.x,
        top: NAV.y,
        width: NAV.ancho,
        height: NAV.barra + NAV_ALTO,
        borderRadius: 18,
        overflow: "hidden",
        backgroundColor: "#fff",
        boxShadow: "0 40px 90px rgba(4,6,30,0.5), 0 0 0 1px rgba(255,255,255,0.10)",
        opacity: Math.min(1, e * 1.4) * (1 - s),
        translate: `${(1 - e) * 120 + s * 120}px 0px`,
      }}
    >
      <div style={{ height: NAV.barra, backgroundColor: "#E6E8F0", display: "flex", alignItems: "center", padding: "0 18px", gap: 8, borderBottom: "1px solid #D6D9E4" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#C2C7D6" }} />
        ))}
        <div style={{ marginLeft: 20, flex: 1, height: 26, borderRadius: 13, backgroundColor: "#fff", display: "flex", alignItems: "center", paddingLeft: 12 }}>
          <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="#9AA0B4" strokeWidth={2.4} strokeLinecap="round">
            <rect x={5} y={11} width={14} height={10} rx={2} />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </div>
      </div>
      <div style={{ position: "relative", width: NAV.ancho, height: NAV_ALTO, overflow: "hidden", backgroundColor: C.appFondo }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: APP.ancho, height: APP.alto, transformOrigin: "0 0", transform: `scale(${k})` }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform }}>{children}</div>
        </div>
      </div>
    </div>
  );
};

// ----- Barra de estado del teléfono (hora, señal, batería) -----
export const BarraEstado: React.FC<{ color: string }> = ({ color }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: CEL.ancho, height: 50, backgroundColor: color, color: "#fff", fontFamily: QUICKSAND }}>
    <div style={{ position: "absolute", left: 34, top: 16, fontSize: 16, fontWeight: 700 }}>09:40</div>
    <div style={{ position: "absolute", right: 30, top: 18, display: "flex", gap: 6, alignItems: "center" }}>
      <div style={{ display: "flex", gap: 2, alignItems: "flex-end" }}>
        {[5, 8, 11, 14].map((h) => (
          <div key={h} style={{ width: 3, height: h, backgroundColor: "#fff", borderRadius: 1 }} />
        ))}
      </div>
      <div style={{ width: 24, height: 12, border: "1.5px solid #fff", borderRadius: 4, padding: 1.5 }}>
        <div style={{ width: "75%", height: "100%", backgroundColor: "#fff", borderRadius: 2 }} />
      </div>
    </div>
  </div>
);

// ----- Barra de estado + barra del navegador (dice solo "Prestapp", sin dominio): 108 de alto -----
export const BarraNavegador: React.FC<{ color?: string }> = ({ color = "#6E6E73" }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: CEL.ancho, height: 108, backgroundColor: color, color: "#fff", fontFamily: QUICKSAND }}>
    <BarraEstado color={color} />
    <div style={{ position: "absolute", left: 16, top: 56, width: 40, height: 40, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icono nombre="cerrar" tam={20} color="#fff" grosor={2.4} />
    </div>
    <div style={{ position: "absolute", left: 0, width: CEL.ancho, top: 64, textAlign: "center", fontSize: 18, fontWeight: 700 }}>Prestapp</div>
    <div style={{ position: "absolute", right: 16, top: 56, width: 40, height: 40, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icono nombre="menu" tam={20} color="#fff" grosor={2.4} />
    </div>
  </div>
);

// ----- Mockup de iPhone con la app del cliente (barra del navegador que dice solo "Prestapp") -----
export const CEL = { ancho: 390, alto: 844 };
export const PhoneFrame: React.FC<{ children: React.ReactNode; x: number; y: number; alto: number; entra?: number; sale?: number; colorBarra?: string; transform?: string; soloMarco?: boolean }> = ({
  children,
  x,
  y,
  alto,
  entra = 0,
  sale,
  colorBarra = "#6E6E73",
  transform,
  soloMarco = false,
}) => {
  const f = useCurrentFrame();
  const e = spring({ frame: f - entra, fps: FPS, config: RESORTE });
  const s = sale === undefined ? 0 : tramo(f, sale, sale + 14, cruce);
  const bisel = 14;
  const k = (alto - bisel * 2) / CEL.alto;
  const anchoPant = CEL.ancho * k;
  return (
    <div
      style={{
        position: "absolute",
        left: x - anchoPant / 2 - bisel,
        top: y,
        width: anchoPant + bisel * 2,
        height: alto,
        borderRadius: 64,
        backgroundColor: "#0C0E22",
        boxShadow: "0 0 0 2px rgba(255,255,255,0.14), 0 40px 90px rgba(4,6,30,0.55)",
        opacity: Math.min(1, e * 1.4) * (1 - s),
        translate: `0px ${(1 - e) * 160 + s * 160}px`,
      }}
    >
      <div style={{ position: "absolute", left: bisel, top: bisel, width: anchoPant, height: CEL.alto * k, borderRadius: 50, overflow: "hidden", backgroundColor: "#fff" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: CEL.ancho, height: CEL.alto, transformOrigin: "0 0", transform: `scale(${k})`, fontFamily: QUICKSAND }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: "0 0", transform }}>
            {soloMarco ? (
              children
            ) : (
              <>
                <BarraNavegador color={colorBarra} />
                <div style={{ position: "absolute", left: 0, top: 108, width: CEL.ancho, height: CEL.alto - 108 }}>{children}</div>
              </>
            )}
          </div>
        </div>
        {/* isla dinámica */}
        <div style={{ position: "absolute", left: anchoPant / 2 - 52, top: 10, width: 104, height: 30, borderRadius: 15, backgroundColor: "#05060F" }} />
      </div>
    </div>
  );
};

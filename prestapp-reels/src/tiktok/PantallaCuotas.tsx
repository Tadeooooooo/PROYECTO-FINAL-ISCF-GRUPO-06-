import { loadFont } from "@remotion/fonts";
import React from "react";
import { staticFile } from "remotion";

// Inicio de la app del CLIENTE (la de comprar en cuotas): compra pendiente de validar y monto disponible.
// Recreada del reel de comercios (prestapp-ventas, pantalla CelInicio) con datos ficticios.
// Se dibuja en un lienzo de 390 de ancho y se escala al lienzo del celular de este proyecto (736x1600).
const QUICKSAND = "Quicksand";
for (const peso of ["500", "600", "700"]) loadFont({ family: QUICKSAND, url: staticFile(`fonts/quicksand-latin-${peso}-normal.woff2`), weight: peso });

const AZUL = "#2128A6";
const VERDE = "#6DBB45";
const ESCALA = 736 / 390;

const Linea: React.FC<{ d: string[]; tam: number; color: string; grosor?: number }> = ({ d, tam, color, grosor = 2.1 }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
);
const IC = {
  usuario: ["M12 12a3.6 3.6 0 1 0 0-7.2A3.6 3.6 0 0 0 12 12z", "M5 20c.9-3.3 3.7-5.2 7-5.2s6.1 1.9 7 5.2"],
  bolsa: ["M5 8h14l-1 12H6z", "M9 8V6.5a3 3 0 0 1 6 0V8"],
  usuarioCheck: ["M10 11.5a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z", "M3.5 19.5c.8-3 3.3-4.8 6.5-4.8 1.1 0 2.1.2 3 .6", "M15 17.5l2 2 4-4"],
  pesos: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 6.5v11", "M14.8 9c-.5-.9-1.5-1.4-2.8-1.4-1.7 0-2.9.9-2.9 2.1 0 2.9 5.9 1.5 5.9 4.5 0 1.2-1.2 2.1-2.9 2.1-1.3 0-2.4-.6-2.9-1.5"],
  calendario: ["M4.5 6h15v14h-15z", "M4.5 10h15", "M8.5 3.5v4M15.5 3.5v4", "M13 14h3v3h-3z"],
  inicio: ["M3 11l9-7 9 7", "M5.5 9.5V20h4.5v-6h4v6h4.5V9.5"],
  pagar: ["M3.5 6h17v12h-17z", "M3.5 10h17", "M7 14.5h4"],
  menu: ["M4 7h16M4 12h16M4 17h16"],
  cerrar: ["M6 6l12 12M18 6L6 18"],
};

const Tarjeta: React.FC<{ y: number; alto: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, alto, children, style }) => (
  <div style={{ position: "absolute", left: 14, top: y, width: 362, height: alto, backgroundColor: "#fff", borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.14)", ...style }}>{children}</div>
);

export const PantallaCuotas: React.FC<{ readonly resalte: number; readonly nombre: string; readonly disponible: string }> = ({ resalte, nombre, disponible }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 848, transformOrigin: "0 0", scale: String(ESCALA), fontFamily: QUICKSAND, backgroundColor: "#F3F3F3" }}>
    {/* barra del navegador (dice solo "Prestapp") */}
    <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 108, backgroundColor: "#6E6E73", color: "#fff" }}>
      <div style={{ position: "absolute", left: 30, top: 14, fontSize: 15, fontWeight: 700 }}>9:41</div>
      <div style={{ position: "absolute", left: 16, top: 56, width: 40, height: 40, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Linea d={IC.cerrar} tam={20} color="#fff" grosor={2.4} />
      </div>
      <div style={{ position: "absolute", left: 0, width: 390, top: 64, textAlign: "center", fontSize: 18, fontWeight: 700 }}>Prestapp</div>
      <div style={{ position: "absolute", right: 16, top: 56, width: 40, height: 40, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Linea d={IC.menu} tam={20} color="#fff" grosor={2.4} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, top: 108, width: 390, height: 740 }}>
      <div style={{ position: "absolute", left: 16, top: 14, display: "flex", alignItems: "center", gap: 10, color: AZUL, fontSize: 19 }}>
        <Linea d={IC.usuario} tam={28} color={AZUL} grosor={2.2} />
        {nombre}
      </div>
      <Tarjeta y={58} alto={84} style={{ boxShadow: resalte ? `0 0 0 ${3 * resalte}px #4EC148, 0 0 ${18 * resalte}px rgba(78,193,72,0.6)` : undefined }}>
        <div style={{ position: "absolute", left: 14, top: 25, width: 34, height: 34, borderRadius: 8, backgroundColor: "#ECEDFA", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Linea d={IC.bolsa} tam={20} color={AZUL} grosor={2.2} />
        </div>
        <div style={{ position: "absolute", left: 58, top: 12, width: 190, fontSize: 13.5, lineHeight: 1.3, color: AZUL }}>¡Tenés compras pendientes de validar!</div>
        <div style={{ position: "absolute", left: 58, top: 52, padding: "2px 10px", borderRadius: 10, backgroundColor: "#ECEDFA", fontSize: 12, color: AZUL }}>● 1 compra</div>
        <div style={{ position: "absolute", left: 262, top: 26, width: 80, height: 32, borderRadius: 6, backgroundColor: AZUL, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, boxShadow: "0 3px 6px rgba(0,0,0,0.25)" }}>
          Validar
        </div>
      </Tarjeta>
      <Tarjeta y={160} alto={168}>
        <div style={{ position: "absolute", left: 0, width: 362, top: 20, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, fontSize: 16, color: AZUL }}>
          <Linea d={IC.usuarioCheck} tam={24} color={AZUL} grosor={2} />
          Tenés disponible para utilizar:
        </div>
        <div style={{ position: "absolute", left: 0, width: 362, top: 58, textAlign: "center", fontSize: 32, color: AZUL }}>{disponible}</div>
        {["Adelanto\nPRESTAPP", "Solicitar\npréstamo"].map((t, i) => (
          <div key={t} style={{ position: "absolute", left: 30 + i * 162, top: 110, width: 140, height: 42, borderRadius: 6, backgroundColor: AZUL, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, textAlign: "center", lineHeight: 1.2, whiteSpace: "pre" }}>
            {t}
          </div>
        ))}
      </Tarjeta>
      {(
        [
          [IC.pesos, "Préstamos"],
          [IC.calendario, "Vencimientos"],
          [IC.bolsa, "Inversiones"],
        ] as [string[], string][]
      ).map(([ic, t], i) => (
        <div key={t} style={{ position: "absolute", left: 14 + i * 124, top: 346, width: 114, height: 128, borderRadius: 10, border: `1.5px solid ${AZUL}`, backgroundColor: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, color: AZUL, fontSize: 14 }}>
          <Linea d={ic} tam={50} color={AZUL} grosor={2.2} />
          {t}
        </div>
      ))}
      <div style={{ position: "absolute", left: 16, top: 496, fontSize: 22, color: AZUL }}>Destacados</div>
      <div style={{ position: "absolute", left: 0, top: 662, width: 390, height: 78, backgroundColor: "#fff", borderTop: "1px solid #ECECEC", display: "flex", justifyContent: "space-around", paddingTop: 10, boxSizing: "border-box" }}>
        {(
          [
            [IC.inicio, "Inicio"],
            [IC.pagar, "Pagar"],
            [IC.pesos, "Préstamos"],
            [IC.menu, "Menú"],
          ] as [string[], string][]
        ).map(([ic, t], i) => (
          <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: i === 0 ? VERDE : AZUL, fontSize: 14, fontWeight: 600 }}>
            <Linea d={ic} tam={26} color={i === 0 ? VERDE : AZUL} grosor={2.2} />
            {t}
          </div>
        ))}
      </div>
    </div>
  </div>
);

import React from "react";
import { Img, staticFile } from "remotion";
import { CLIENTE, VENTA } from "../config/datos";
import { pesos } from "../config/planes";
import { Icono, type NombreIcono } from "../componentes/Iconos";
import { C, QUICKSAND } from "../estilo";

// Pantallas de la app del cliente (lienzo 390 de ancho; el área de contenido empieza debajo de la barra del navegador).
const AZUL = "#2128A6";
const ALTO = 844 - 108;

const NavInferior: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: ALTO - 78, width: 390, height: 78, backgroundColor: "#fff", borderTop: "1px solid #ECECEC", display: "flex", justifyContent: "space-around", paddingTop: 10, boxSizing: "border-box" }}>
    {(
      [
        ["inicio", "Inicio"],
        ["pagar", "Pagar"],
        ["pesos", "Préstamos"],
        ["menu", "Menú"],
      ] as [NombreIcono, string][]
    ).map(([ic, t], i) => (
      <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: i === 0 ? "#6DBB45" : AZUL, fontSize: 14, fontWeight: 600 }}>
        <Icono nombre={ic} tam={26} color={i === 0 ? "#6DBB45" : AZUL} grosor={2.2} />
        {t}
      </div>
    ))}
  </div>
);

const Tarjeta: React.FC<{ y: number; alto: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, alto, children, style }) => (
  <div style={{ position: "absolute", left: 14, top: y, width: 362, height: alto, backgroundColor: "#fff", borderRadius: 10, boxShadow: "0 2px 6px rgba(0,0,0,0.14)", ...style }}>{children}</div>
);

// 1. Inicio de la app: compras pendientes de validar (sin la tarjeta de pagos pendientes; saldo ficticio).
export const VALIDAR = { x: 316, y: 100 };
export const CelInicio: React.FC<{ resalte: number }> = ({ resalte }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#F3F3F3", fontFamily: QUICKSAND }}>
    <div style={{ position: "absolute", left: 16, top: 14, display: "flex", alignItems: "center", gap: 10, color: AZUL, fontSize: 19 }}>
      <Icono nombre="usuario" tam={28} color={AZUL} grosor={2.2} />
      {CLIENTE.nombre}
    </div>
    <Tarjeta y={58} alto={84} style={{ boxShadow: resalte ? `0 0 0 ${3 * resalte}px ${C.verde}, 0 0 ${18 * resalte}px rgba(78,193,72,0.6)` : undefined }}>
      <div style={{ position: "absolute", left: 14, top: 25, width: 34, height: 34, borderRadius: 8, backgroundColor: "#ECEDFA", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono nombre="bolsa" tam={20} color={AZUL} grosor={2.2} />
      </div>
      <div style={{ position: "absolute", left: 58, top: 12, width: 190, fontSize: 13.5, lineHeight: 1.3, color: AZUL }}>¡Tenés compras pendientes de validar!</div>
      <div style={{ position: "absolute", left: 58, top: 52, padding: "2px 10px", borderRadius: 10, backgroundColor: "#ECEDFA", fontSize: 12, color: AZUL }}>● 1 compra</div>
      <div style={{ position: "absolute", left: VALIDAR.x - 14 - 40, top: VALIDAR.y - 58 - 16, width: 80, height: 32, borderRadius: 6, backgroundColor: AZUL, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, boxShadow: "0 3px 6px rgba(0,0,0,0.25)" }}>
        Validar
      </div>
    </Tarjeta>
    <Tarjeta y={160} alto={168}>
      <div style={{ position: "absolute", left: 0, width: 362, top: 20, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, fontSize: 16, color: AZUL }}>
        <Icono nombre="usuarioCheck" tam={24} color={AZUL} grosor={2} />
        Tenés disponible para utilizar:
      </div>
      <div style={{ position: "absolute", left: 0, width: 362, top: 58, textAlign: "center", fontSize: 32, color: AZUL }}>$350.000</div>
      <div style={{ position: "absolute", left: 30, top: 110, width: 140, height: 42, borderRadius: 6, backgroundColor: AZUL, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, textAlign: "center", lineHeight: 1.2 }}>
        Adelanto
        <br />
        PRESTAPP
      </div>
      <div style={{ position: "absolute", left: 192, top: 110, width: 140, height: 42, borderRadius: 6, backgroundColor: AZUL, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, textAlign: "center", lineHeight: 1.2 }}>
        Solicitar
        <br />
        préstamo
      </div>
    </Tarjeta>
    {(
      [
        ["pesos", "Préstamos"],
        ["calendario", "Vencimientos"],
        ["bolsa", "Inversiones"],
      ] as [NombreIcono, string][]
    ).map(([ic, t], i) => (
      <div key={t} style={{ position: "absolute", left: 14 + i * 124, top: 346, width: 114, height: 128, borderRadius: 10, border: `1.5px solid ${AZUL}`, backgroundColor: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, color: AZUL, fontSize: 14 }}>
        <Icono nombre={ic} tam={50} color={AZUL} grosor={2.2} />
        {t}
      </div>
    ))}
    <div style={{ position: "absolute", left: 16, top: 496, fontSize: 22, color: AZUL }}>Destacados</div>
    <NavInferior />
  </div>
);

// 2. Compras pendientes.
export const COMPRA = { x: 195, y: 140 };
export const CelCompras: React.FC<{ resalte: number }> = ({ resalte }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#fff", fontFamily: QUICKSAND }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 56, backgroundColor: AZUL, color: "#fff" }}>
      <div style={{ position: "absolute", left: 18, top: 16 }}>
        <Icono nombre="flechaIzq" tam={24} color="#fff" grosor={2.4} />
      </div>
      <div style={{ position: "absolute", left: 0, width: 390, top: 14, textAlign: "center", fontSize: 19 }}>Compras pendientes</div>
    </div>
    <div style={{ position: "absolute", left: 12, top: 74, fontSize: 14, color: AZUL }}>Tocá una compra para iniciar la validación</div>
    <div style={{ position: "absolute", left: 6, top: 98, width: 378, height: 108, borderRadius: 8, overflow: "hidden", boxShadow: resalte ? `0 0 0 ${3 * resalte}px ${C.verde}, 0 2px 6px rgba(0,0,0,0.18)` : "0 2px 6px rgba(0,0,0,0.18)" }}>
      <div style={{ height: 36, backgroundColor: "#EEEEF8", display: "flex", alignItems: "center", fontSize: 12.5, color: AZUL }}>
        <span style={{ marginLeft: 20, width: 140 }}>Convenio</span>
        <span style={{ width: 100 }}>Importe</span>
        <span>Estado</span>
      </div>
      <div style={{ height: 72, backgroundColor: "#F4F4FA", display: "flex", alignItems: "center", fontSize: 12.5, color: "#3A3A44" }}>
        <div style={{ marginLeft: 12, width: 30, height: 30, borderRadius: 6, backgroundColor: "#E2E3F3", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono nombre="tienda" tam={18} color={AZUL} grosor={2} />
        </div>
        <div style={{ marginLeft: 8, width: 108, lineHeight: 1.3 }}>
          NOMBRE DEL COMERCIO
          <div style={{ color: AZUL, fontSize: 11 }}>{VENTA.fecha}</div>
        </div>
        <div style={{ width: 96 }}>{pesos(VENTA.monto)}</div>
        <div style={{ padding: "3px 8px", borderRadius: 10, backgroundColor: "#E2E3F3", color: AZUL, fontSize: 11 }}>Pend. validar</div>
        <div style={{ marginLeft: 10 }}>
          <Icono nombre="chevronDer" tam={16} color="#777" grosor={2} />
        </div>
      </div>
    </div>
    <NavInferior />
  </div>
);

// 3. Firma electrónica: trazo genérico que se dibuja y botón verde de confirmar.
export const CONFIRMAR = { x: 290, y: 600 };
export const CelFirma: React.FC<{ trazo: number; boton: number }> = ({ trazo, boton }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#fff", fontFamily: QUICKSAND }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 390, height: 56, backgroundColor: AZUL, color: "#fff" }}>
      <div style={{ position: "absolute", left: 0, width: 390, top: 14, textAlign: "center", fontSize: 19 }}>Firma electrónica</div>
    </div>
    <Img src={staticFile("logos/prestapp_logo_horizontal.png")} style={{ position: "absolute", left: 105, top: 88, width: 180, height: (180 * 454) / 1400 }} />
    <div style={{ position: "absolute", left: 20, top: 180, width: 40, height: 40, borderRadius: 8, backgroundColor: "#EFF7EC", border: "1px solid #CFE6C6", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icono nombre="lapiz" tam={20} color="#6DBB45" grosor={2} />
    </div>
    <div style={{ position: "absolute", left: 72, top: 178, fontSize: 16, color: "#1E1E24" }}>Firma electrónica</div>
    <div style={{ position: "absolute", left: 72, top: 202, width: 300, fontSize: 12, lineHeight: 1.4, color: "#8A8A93" }}>Firmá con tu dedo o mouse tal como aparece en tu DNI</div>
    <div style={{ position: "absolute", left: 20, top: 252, width: 350, height: 300, borderRadius: 14, border: "1.5px solid #CFE6C6" }}>
      <svg width={350} height={300} viewBox="0 0 350 300" fill="none">
        <path
          d="M50 190 C 70 120, 95 110, 105 160 S 120 225, 140 160 S 175 95, 190 165 S 215 215, 232 150 C 240 120, 258 118, 262 150 C 266 178, 280 182, 300 140 M 70 215 C 140 200, 220 196, 305 205"
          stroke="#1E1E3A"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - trazo}
        />
      </svg>
    </div>
    <div style={{ position: "absolute", left: CONFIRMAR.x - 70, top: CONFIRMAR.y - 20, width: 140, height: 40, borderRadius: 20, backgroundColor: C.appBoton, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 15, fontWeight: 700, opacity: 0.45 + 0.55 * boton, boxShadow: "0 2px 5px rgba(0,0,0,0.2)" }}>
      <Icono nombre="check" tam={18} color="#fff" grosor={2.8} />
      Confirmar
    </div>
    <NavInferior />
  </div>
);

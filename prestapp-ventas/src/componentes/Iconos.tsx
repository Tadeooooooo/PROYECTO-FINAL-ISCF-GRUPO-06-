import React from "react";

// Íconos de línea propios (viewBox 24x24), parecidos a los de la app.
const TRAZOS = {
  inicio: ["M3 11l9-7 9 7", "M5.5 9.5V20h4.5v-6h4v6h4.5V9.5"],
  etiqueta: ["M3 12.5V4h8.5L21 13.5 13.5 21z", "M7.6 7.6h.01"],
  simulador: ["M19.5 9A8 8 0 0 0 5.2 6.4", "M4.5 3.5v3.8h3.8", "M4.5 15a8 8 0 0 0 14.3 2.6", "M19.5 20.5v-3.8h-3.8", "M9 12.2l2 2 4-4"],
  alerta: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 7.5v5.5", "M12 16.4h.01"],
  escudo: ["M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z", "M12 11v5", "M12 8h.01"],
  ayuda: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6", "M12 16.8h.01"],
  carpeta: ["M3 6.5h6l2 2h10V19H3z", "M14.5 11.2l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z"],
  contacto: ["M4.5 4.5h15v15h-15z", "M12 12a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z", "M7.5 17.5c.8-2 2.5-3.2 4.5-3.2s3.7 1.2 4.5 3.2"],
  chevronDer: ["M9.5 6l6 6-6 6"],
  chevronAbajo: ["M7 10l5 5 5-5"],
  chevronArriba: ["M7 14l5-5 5 5"],
  flechaIzq: ["M19 12H5.5", "M11 6l-6 6 6 6"],
  lapiz: ["M4.5 19.5h3.8L19 8.8 15.2 5 4.5 15.7z", "M13.4 6.8l3.8 3.8"],
  calendario: ["M4.5 6h15v14h-15z", "M4.5 10h15", "M8.5 3.5v4M15.5 3.5v4", "M13 14h3v3h-3z"],
  mail: ["M3.5 6h17v12h-17z", "M3.5 7l8.5 6 8.5-6"],
  telefono: ["M6.6 3.8l2.8-.3 1.5 4-2 1.3a11 11 0 0 0 6.3 6.3l1.3-2 4 1.5-.3 2.8c-.1 1-1 1.8-2 1.7C10.5 18.6 5.4 13.5 4.9 5.8c-.1-1 .7-1.9 1.7-2z"],
  refrescar: ["M19 8.5A7.5 7.5 0 0 0 5.5 7", "M5 3.5V7.5h4", "M5 15.5A7.5 7.5 0 0 0 18.5 17", "M19 20.5v-4h-4"],
  filtro: ["M4 7h16", "M7 12h10", "M10 17h4"],
  dni: ["M5 6.5h14V20H5z", "M9.5 3.5h5v3h-5z", "M12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z", "M8.5 17.2c.6-1.6 2-2.5 3.5-2.5s2.9.9 3.5 2.5"],
  tienda: ["M4 9.5V20h16V9.5", "M3 9.5L5 4h14l2 5.5c0 1.4-1.1 2.5-2.5 2.5S16 10.9 16 9.5c0 1.4-1.1 2.5-2.5 2.5S11 10.9 11 9.5c0 1.4-1.1 2.5-2.5 2.5S6 10.9 6 9.5c0 1.4-1.1 2.5-2.5 2.5", "M10 20v-5h4v5"],
  bolsa: ["M5 8h14l-1 12H6z", "M9 8V6.5a3 3 0 0 1 6 0V8"],
  pluma: ["M4 20h4L18.5 9.5l-4-4L4 16z", "M3.5 20.5h17"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  cerrar: ["M6 6l12 12M18 6L6 18"],
  menu: ["M4 7h16M4 12h16M4 17h16"],
  pagar: ["M3.5 6h17v12h-17z", "M3.5 10h17", "M7 14.5h4"],
  pesos: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 6.5v11", "M14.8 9c-.5-.9-1.5-1.4-2.8-1.4-1.7 0-2.9.9-2.9 2.1 0 2.9 5.9 1.5 5.9 4.5 0 1.2-1.2 2.1-2.9 2.1-1.3 0-2.4-.6-2.9-1.5"],
  usuario: ["M12 12a3.6 3.6 0 1 0 0-7.2A3.6 3.6 0 0 0 12 12z", "M5 20c.9-3.3 3.7-5.2 7-5.2s6.1 1.9 7 5.2"],
  usuarioCheck: ["M10 11.5a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z", "M3.5 19.5c.8-3 3.3-4.8 6.5-4.8 1.1 0 2.1.2 3 .6", "M15 17.5l2 2 4-4"],
  prohibido: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M5.6 5.6l12.8 12.8"],
  reloj: ["M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z", "M12 9v4.5l3 1.8", "M5 4.5L3 6.5M19 4.5l2 2"],
  compartir: ["M12 3.5v11", "M8 7l4-4 4 4", "M6 11H5v9h14v-9h-1"],
  recargar: ["M19 12a7 7 0 1 1-2.1-5", "M19 4.5v4h-4"],
  brujula: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M15.5 8.5l-2 5-5 2 2-5z"],
  avion: ["M21 3L3 10.4l6.8 2.8L12.6 20z", "M21 3l-11.2 10.2"],
  copiar: ["M8.5 8.5h11v12h-11z", "M5 15.5V3.5h10.5"],
  ingresar: ["M4 4.5h16v8.5H4z", "M12 13v7", "M9 17l3 3 3-3", "M12 6.8v4"],
  cobrar: ["M4 11.5h16v8.5H4z", "M12 3.5v6", "M9 6.5l3 3 3-3", "M12 14.3v3"],
  documento: ["M6 3.5h8l4 4V20.5H6z", "M14 3.5v4h4", "M12 10.5v6", "M13.8 11.8c-.3-.6-1-.9-1.8-.9-1 0-1.8.5-1.8 1.3 0 1.8 3.6.9 3.6 2.8 0 .8-.8 1.3-1.8 1.3-.8 0-1.5-.3-1.8-.9"],
  qr: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h2.5v2.5H14z", "M18 18h2v2h-2z", "M18 14h2", "M14 19v1"],
  personas: ["M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M3.5 19c.7-2.8 2.8-4.4 5.5-4.4s4.8 1.6 5.5 4.4", "M16 11a2.5 2.5 0 1 0 0-5", "M17.5 14.8c1.6.5 2.7 1.9 3 4.2"],
  ojoTachado: ["M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6z", "M12 14.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2z", "M4 4l16 16"],
  campana: ["M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z", "M10 20.5a2 2 0 0 0 4 0"],
  enlace: ["M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1", "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"],
  celular: ["M7 3h10v18H7z", "M11 17.5h2"],
  mas: ["M12 5v14M5 12h14"],
} satisfies Record<string, string[]>;

export type NombreIcono = keyof typeof TRAZOS;

export const Icono: React.FC<{ nombre: NombreIcono; tam: number; color?: string; grosor?: number; dibujo?: number; style?: React.CSSProperties }> = ({
  nombre,
  tam,
  color = "currentColor",
  grosor = 2,
  dibujo = 1,
  style,
}) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", ...style }}>
    {TRAZOS[nombre].map((d, i) => (
      <path key={i} d={d} pathLength={1} strokeDasharray={dibujo < 1 ? 1 : undefined} strokeDashoffset={dibujo < 1 ? 1 - dibujo : undefined} />
    ))}
  </svg>
);

// Ícono de usuario relleno (barra superior de la app).
export const AvatarRelleno: React.FC<{ tam: number; color: string }> = ({ tam, color }) => (
  <svg width={tam} height={tam} viewBox="0 0 24 24" style={{ display: "block" }}>
    <circle cx={12} cy={12} r={11} fill={color} />
    <circle cx={12} cy={9.3} r={3.6} fill="#fff" />
    <path d="M5.3 18.2c1.4-2.4 3.9-3.8 6.7-3.8s5.3 1.4 6.7 3.8A9.2 9.2 0 0 1 12 21.2a9.2 9.2 0 0 1-6.7-3z" fill="#fff" />
  </svg>
);

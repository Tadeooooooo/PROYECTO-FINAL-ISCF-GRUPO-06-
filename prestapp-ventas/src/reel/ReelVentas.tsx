import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame } from "remotion";
import { Leyenda, LogoPastilla } from "../componentes/Base";
import { ClickRipple, camaraEn, type Cam } from "../componentes/Interaccion";
import { BarraNavegador, CEL, PhoneFrame } from "../componentes/Marcos";
import { Icono } from "../componentes/Iconos";
import { Chip, ConVerde } from "../componentes/Textos";
import { CLIENTE, VENTA } from "../config/datos";
import { PLANES } from "../config/planes";
import { C, FPS, JAKARTA, NUNITO, RESORTE, cruce, sale, tipear, tramo } from "../estilo";
import { COMPRA, CONFIRMAR, CelCompras, CelFirma, CelInicio, VALIDAR } from "../pantallas/Celular";
import {
  Aprobado,
  Billetera,
  Buscar,
  Cobrar,
  LOGIN_DATOS,
  Lista,
  Login,
  Monto,
  Plan,
  Registrada,
  SCROLL_MONTO,
  T_CALCULAR,
  T_CONTINUAR,
  T_COBRAR,
  T_CUIT,
  T_CUOTAS,
  T_DNI,
  T_FLECHA,
  T_FORMA,
  T_INGRESAR,
  T_MONTO,
  T_PAGO,
  T_PASS,
  T_PLUS,
  T_PRESTAPP,
  T_SELECT,
  T_SIGUIENTE_MONTO,
  T_SIGUIENTE_PLAN,
  T_USUARIO,
  T_VERIFICAR,
} from "./PantallasMovil";

// Reel vertical para Instagram (1080x1920): versión corta del tutorial de ventas, con el recorrido del celular.
export const REEL = { ancho: 1080, alto: 1920 };
const TEL = { x: 540, y: 690, alto: 1000 };

// Momentos clave (cuadros a 30 fps).
// Pausas: después de cada momento (cuadro del guion) la acción se detiene unos cuadros para que se pueda leer
// la pantalla. T() convierte un cuadro del guion al cuadro real del video sumando las pausas anteriores.
const PAUSAS: [number, number][] = [
  [60, 30], // gancho
  [115, 30], // inicio de la billetera
  [172, 30], // opciones de Cobrar
  [238, 20], // ingreso
  [331, 15], // datos cargados
  [351, 20], // DNI del cliente
  [380, 15], // DNI cargado
  [455, 40], // monto aprobado
  [505, 20], // plan
  [536, 20], // desplegable abierto
  [567, 10], // plan elegido
  [604, 20], // monto y cuotas
  [650, 10], // listo para calcular
  [698, 30], // valor de cuota
  [741, 10], // forma de pago elegida
  [775, 40], // lista para validar
  [840, 25], // cliente: inicio
  [887, 20], // cliente: compras pendientes
  [971, 15], // cliente: firma
  [986, 15], // cliente: confirmó
  [1026, 15], // verificar
  [1100, 40], // venta registrada
  [1210, 30], // cierre
];
const T = (n: number) => n + PAUSAS.reduce((s, [p, d]) => (p < n ? s + d : s), 0);
const P = { p1: T(105), p2: T(235), p3: T(345), p4: T(420), p5: T(500), p6: T(600), p7: T(770), p8: T(1020), cierre: T(1150) };
export const DURACION_REEL = T(1270);

// --------------------------------------------------------------- fondo vertical
const CIRCULOS = [
  { x: 120, y: 380, r: 380, op: 0.045, fase: 0 },
  { x: 980, y: 1500, r: 520, op: 0.04, fase: 2 },
  { x: 900, y: 160, r: 260, op: 0.04, fase: 4 },
  { x: 160, y: 1780, r: 300, op: 0.035, fase: 1 },
];
const FondoVertical: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(165deg, ${C.noche} 0%, ${C.noche2} 100%)` }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${540 + 90 * Math.sin(f / 170)}px ${1150 + 80 * Math.cos(f / 200)}px, rgba(36,52,143,0.85) 0px, rgba(36,52,143,0) 900px)` }} />
      {CIRCULOS.map((c, i) => (
        <div
          key={i}
          style={{ position: "absolute", left: c.x - c.r + 30 * Math.sin(f / 120 + c.fase), top: c.y - c.r + 24 * Math.cos(f / 140 + c.fase), width: c.r * 2, height: c.r * 2, borderRadius: "50%", backgroundColor: "#fff", opacity: c.op }}
        />
      ))}
    </AbsoluteFill>
  );
};

// --------------------------------------------------------------- textos
type TextoPaso = { chip: string; titulo: string; apoyo?: string };
const TextoReel: React.FC<{ t: TextoPaso; dur: number }> = ({ t, dur }) => {
  const f = useCurrentFrame();
  const chip = tramo(f, 2, 14);
  const tit = tramo(f, 5, 22);
  const apo = tramo(f, 14, 30);
  const fuera = tramo(f, dur - 10, dur, sale);
  return (
    <div style={{ position: "absolute", left: 60, top: 300, width: 960, textAlign: "center", opacity: 1 - fuera, translate: `0px ${-24 * fuera}px` }}>
      <div style={{ opacity: chip, translate: `0px ${(1 - chip) * 14}px` }}>
        <Chip texto={t.chip} style={{ fontSize: 28 }} />
      </div>
      <div style={{ marginTop: 16, fontFamily: JAKARTA, fontWeight: 800, fontSize: 70, lineHeight: 1.08, letterSpacing: "-0.015em", color: C.blanco, whiteSpace: "pre-line", opacity: tit, translate: `0px ${(1 - tit) * 30}px` }}>
        <ConVerde texto={t.titulo} />
      </div>
      {t.apoyo && (
        <div style={{ marginTop: 18, fontFamily: NUNITO, fontWeight: 600, fontSize: 36, lineHeight: 1.3, color: C.apoyo, opacity: apo, translate: `0px ${(1 - apo) * 14}px` }}>
          <ConVerde texto={t.apoyo} />
        </div>
      )}
    </div>
  );
};

const PASOS: { desde: number; hasta: number; t: TextoPaso }[] = [
  { desde: P.p1, hasta: P.p2, t: { chip: "PASO 1", titulo: "Tocá *Cobrar* y elegí *Prestapp*" } },
  { desde: P.p2, hasta: P.p3, t: { chip: "PASO 2", titulo: "Ingresá con tu *CUIT*, usuario y contraseña" } },
  { desde: P.p3, hasta: P.p4, t: { chip: "PASO 3", titulo: "Ingresá el *DNI* de tu cliente" } },
  { desde: P.p4, hasta: P.p5, t: { chip: "PASO 4", titulo: "Mirá su *monto disponible*" } },
  { desde: P.p5, hasta: P.p6, t: { chip: "PASO 5", titulo: "Elegí el *plan*" } },
  { desde: P.p6, hasta: P.p7, t: { chip: "PASO 6", titulo: "Ingresá *monto y cuotas*", apoyo: "Calculá la cuota y elegí la forma de pago." } },
  { desde: P.p7, hasta: P.p8, t: { chip: "PASO 7", titulo: "Tu cliente la *valida*\ndesde su app", apoyo: "Desde su celular, en tres toques." } },
  { desde: P.p8, hasta: P.cierre, t: { chip: "PASO 8", titulo: "Verificá y ¡*venta registrada*!" } },
];

// Gancho: lo primero y más grande es que el video es SOLO PARA COMERCIOS (para que los clientes lo sepan de entrada).
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const bloque = spring({ frame: f - 2, fps: FPS, config: { damping: 13, mass: 0.7, stiffness: 160 } });
  const tit = tramo(f, 16, 34);
  const brillo = 0.5 + 0.5 * Math.sin(Math.max(0, f - 24) / 7);
  const fuera = tramo(f, P.p1 - 12, P.p1, sale);
  return (
    <div style={{ position: "absolute", left: 50, top: 276, width: 980, textAlign: "center", opacity: 1 - fuera, translate: `0px ${-24 * fuera}px` }}>
      <div
        style={{
          margin: "0 auto",
          width: 960,
          height: 176,
          borderRadius: 36,
          backgroundColor: C.verde,
          display: "flex",
          alignItems: "center",
          gap: 30,
          padding: "0 40px",
          boxSizing: "border-box",
          opacity: Math.min(1, bloque * 1.5),
          scale: String(0.82 + 0.18 * bloque),
          boxShadow: `0 18px 44px rgba(4,6,30,0.45), 0 0 ${30 + 30 * brillo}px rgba(78,193,72,${0.25 + 0.25 * brillo})`,
        }}
      >
        <div style={{ flex: "none", width: 112, height: 112, borderRadius: "50%", backgroundColor: C.noche, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono nombre="tienda" tam={64} color="#fff" grosor={1.9} />
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 56, lineHeight: 1.0, letterSpacing: "-0.01em", color: C.noche }}>SOLO PARA COMERCIOS</div>
          <div style={{ marginTop: 10, fontFamily: NUNITO, fontWeight: 700, fontSize: 38, lineHeight: 1.0, color: C.noche }}>adheridos a Prestapp</div>
        </div>
      </div>
      <div style={{ marginTop: 32, fontFamily: JAKARTA, fontWeight: 800, fontSize: 64, lineHeight: 1.08, letterSpacing: "-0.02em", color: C.blanco, opacity: tit, translate: `0px ${(1 - tit) * 30}px` }}>
        <ConVerde texto="Nueva funcionalidad en la billetera de *Prestapp*" />
      </div>
    </div>
  );
};

const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  const logo = spring({ frame: f - 6, fps: FPS, config: RESORTE });
  const tit = tramo(f, 16, 36);
  const sub = tramo(f, 30, 48);
  const pill = tramo(f, 42, 58);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", paddingBottom: 120 }}>
      <LogoPastilla ancho={420} style={{ opacity: Math.min(1, logo * 1.4), scale: String(0.9 + 0.1 * logo) }} />
      <div style={{ marginTop: 80, width: 940, textAlign: "center", fontFamily: JAKARTA, fontWeight: 800, fontSize: 96, lineHeight: 1.06, letterSpacing: "-0.02em", color: C.blanco, opacity: tit, translate: `0px ${(1 - tit) * 30}px` }}>
        <ConVerde texto="¡Listo para vender en *cuotas*!" />
      </div>
      <div style={{ marginTop: 34, fontFamily: NUNITO, fontWeight: 600, fontSize: 40, color: C.apoyo, opacity: sub }}>Prestapp · Tu billetera + cuotas</div>
      <div style={{ marginTop: 44, opacity: pill, translate: `0px ${(1 - pill) * 14}px` }}>
        <div style={{ display: "inline-block", padding: "10px 28px", borderRadius: 999, border: `2px solid ${C.verde}`, backgroundColor: "rgba(78,193,72,0.12)", fontFamily: NUNITO, fontWeight: 700, fontSize: 32, color: C.blanco }}>
          Disponible para comercios adheridos
        </div>
      </div>
    </AbsoluteFill>
  );
};

// --------------------------------------------------------------- toques en la pantalla
type Toque = { en: number; x: number; y: number };
const Dedo: React.FC<{ t: Toque }> = ({ t }) => {
  const f = useCurrentFrame();
  if (f < t.en - 10 || f > t.en + 26) return null;
  const aparece = tramo(f, t.en - 10, t.en - 2);
  const presion = interpolate(f - t.en, [-2, 0, 5], [1, 0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fuera = 1 - tramo(f, t.en + 6, t.en + 14);
  return (
    <>
      <ClickRipple x={t.x} y={t.y} en={t.en} escala={0.62} />
      <div
        style={{
          position: "absolute",
          left: t.x - 17,
          top: t.y - 17,
          width: 34,
          height: 34,
          borderRadius: "50%",
          backgroundColor: "rgba(255,255,255,0.55)",
          border: "2px solid rgba(23,31,84,0.55)",
          boxShadow: "0 3px 8px rgba(0,0,0,0.3)",
          opacity: aparece * fuera,
          scale: String(presion),
        }}
      />
    </>
  );
};
const Toques: React.FC<{ lista: Toque[] }> = ({ lista }) => (
  <div style={{ position: "absolute", inset: 0, zIndex: 20, pointerEvents: "none" }}>
    {lista.map((t, i) => (
      <Dedo key={i} t={t} />
    ))}
  </div>
);

// Cambia de pantalla con un fundido corto.
type Tramo = { desde: number; render: (f: number) => React.ReactNode };
const CAMBIO = 8;
const Pantallas: React.FC<{ tramos: Tramo[] }> = ({ tramos }) => {
  const f = useCurrentFrame();
  let i = 0;
  for (let k = 0; k < tramos.length; k++) if (f >= tramos[k].desde) i = k;
  const t = i > 0 ? tramo(f, tramos[i].desde, tramos[i].desde + CAMBIO, cruce) : 1;
  return (
    <>
      {i > 0 && t < 1 && <div style={{ position: "absolute", inset: 0 }}>{tramos[i - 1].render(f)}</div>}
      <div style={{ position: "absolute", inset: 0, opacity: t }}>{tramos[i].render(f)}</div>
    </>
  );
};

const parpadeo = (f: number) => Math.floor(f / 9) % 2 === 0;
const entre = (f: number, a: number, b: number) => tramo(f, a, b, cruce);

// --------------------------------------------------------------- celular del comercio
const TOQUES_COMERCIO: Toque[] = [
  { en: T(150), ...T_COBRAR },
  { en: T(203), ...T_PRESTAPP },
  { en: T(240), ...T_CUIT },
  { en: T(276), ...T_USUARIO },
  { en: T(304), ...T_PASS },
  { en: T(334), ...T_INGRESAR },
  { en: T(352), ...T_DNI },
  { en: T(386), ...T_FLECHA },
  { en: T(480), ...T_CONTINUAR },
  { en: T(515), ...T_SELECT },
  { en: T(548), ...T_PLUS },
  { en: T(578), ...T_SIGUIENTE_PLAN },
  { en: T(608), ...T_MONTO },
  { en: T(632), ...T_CUOTAS },
  { en: T(656), ...T_CALCULAR },
  { en: T(704), ...T_FORMA },
  { en: T(724), ...T_PAGO },
  { en: T(748), ...T_SIGUIENTE_MONTO },
  { en: T(1045), ...T_VERIFICAR },
];

const PANTALLAS_COMERCIO: Tramo[] = [
  { desde: T(0), render: (f) => <Billetera resalte={entre(f, T(122), T(140)) * (1 - entre(f, T(152), T(160)))} /> },
  { desde: T(160), render: (f) => <Cobrar resalte={entre(f, T(178), T(194)) * (1 - entre(f, T(205), T(213)))} /> },
  {
    desde: T(214),
    render: (f) => {
      const foco = f >= T(304) ? "pass" : f >= T(276) ? "usuario" : f >= T(240) ? "cuit" : undefined;
      return (
        <Login
          cuit={f >= T(244) ? tipear(LOGIN_DATOS.cuit, f, T(244), 2) : ""}
          usuario={f >= T(280) ? tipear(LOGIN_DATOS.usuario, f, T(280), 1.5) : ""}
          pass={f >= T(308) ? Math.min(LOGIN_DATOS.pass, Math.floor((f - T(308)) / 2) + 1) : 0}
          foco={f < T(334) ? foco : undefined}
          caret={parpadeo(f)}
          ingresar={entre(f, T(324), T(330))}
        />
      );
    },
  },
  { desde: T(342), render: (f) => <Buscar dni={f >= T(356) ? tipear(CLIENTE.dniTipeo, f, T(356), 2) : ""} foco={f >= T(352)} caret={parpadeo(f)} flecha={entre(f, T(372), T(378))} /> },
  { desde: T(396), render: (f) => <Aprobado v={tramo(f, T(400), T(420))} resalte={entre(f, T(432), T(444)) * (1 - entre(f, T(466), T(476)))} /> },
  {
    desde: T(490),
    render: (f) => {
      const abierto = entre(f, T(518), T(526)) * (1 - entre(f, T(550), T(557)));
      return <Plan abierto={abierto} resaltado={f >= T(534) ? 1 : undefined} valor={f >= T(551) ? PLANES.plus.nombre : undefined} siguiente={entre(f, T(558), T(566))} />;
    },
  },
  {
    desde: T(590),
    render: (f) => (
      <Monto
        monto={f >= T(612) ? tipear("150.000", f, T(612), 2) : ""}
        cuotas={f >= T(636) ? tipear(String(VENTA.cuotas), f, T(636), 2) : ""}
        foco={f >= T(704) ? undefined : f >= T(632) ? "cuotas" : f >= T(608) ? "monto" : undefined}
        caret={parpadeo(f)}
        calcular={entre(f, T(642), T(648))}
        resultado={entre(f, T(660), T(672))}
        scroll={SCROLL_MONTO * entre(f, T(674), T(696))}
        forma={entre(f, T(707), T(713)) * (1 - entre(f, T(726), T(732)))}
        formaValor={f >= T(727) ? VENTA.formaDePago : undefined}
        resaltadoForma={f >= T(716) ? 0 : undefined}
        siguiente={entre(f, T(732), T(740))}
      />
    ),
  },
  { desde: T(760), render: (f) => <Lista giro={(f - T(760)) * 4} resalte={entre(f, T(1028), T(1038)) * (1 - entre(f, T(1047), T(1054)))} /> },
  { desde: T(1056), render: (f) => <Registrada toast={entre(f, T(1060), T(1072))} v={tramo(f, T(1062), T(1095))} /> },
];

// Zoom suave dentro del celular en el monto disponible.
const CAMS_COMERCIO: Cam[] = [
  { en: T(0), z: 1 },
  { en: T(428), z: 1.12, foco: [195, 108 + 440] },
  { en: T(470), z: 1 },
];

// --------------------------------------------------------------- celular del cliente
const C0 = T(812); // entra el celular del cliente
const TOQUES_CLIENTE: Toque[] = [
  { en: T(868), x: VALIDAR.x, y: VALIDAR.y + 108 },
  { en: T(908), x: COMPRA.x, y: COMPRA.y + 108 },
  { en: T(978), x: CONFIRMAR.x, y: CONFIRMAR.y + 108 },
];
const ConBarra: React.FC<{ color?: string; children: React.ReactNode }> = ({ color, children }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#fff" }}>
    <BarraNavegador color={color} />
    <div style={{ position: "absolute", left: 0, top: 108, width: CEL.ancho, height: CEL.alto - 108, overflow: "hidden" }}>{children}</div>
  </div>
);
const PANTALLAS_CLIENTE: Tramo[] = [
  {
    desde: T(0),
    render: (f) => (
      <ConBarra>
        <CelInicio resalte={entre(f, T(846), T(860)) * (1 - entre(f, T(870), T(878)))} />
      </ConBarra>
    ),
  },
  {
    desde: T(878),
    render: (f) => (
      <ConBarra color={C.appAzul}>
        <CelCompras resalte={entre(f, T(888), T(900)) * (1 - entre(f, T(910), T(918)))} />
      </ConBarra>
    ),
  },
  {
    desde: T(918),
    render: (f) => (
      <ConBarra color={C.appAzul}>
        <CelFirma trazo={tramo(f, T(926), T(964), cruce)} boton={entre(f, T(964), T(970))} />
      </ConBarra>
    ),
  },
];

const Etiqueta: React.FC<{ texto: string; v: number }> = ({ texto, v }) => (
  <div style={{ position: "absolute", left: 0, width: REEL.ancho, top: TEL.y - 34, textAlign: "center", zIndex: 30, opacity: v, translate: `0px ${(1 - v) * 12}px` }}>
    <div style={{ display: "inline-block", padding: "10px 26px", borderRadius: 999, backgroundColor: C.verde, fontFamily: JAKARTA, fontWeight: 800, fontSize: 26, letterSpacing: "0.16em", color: C.noche, boxShadow: "0 8px 20px rgba(4,6,30,0.35)" }}>
      {texto}
    </div>
  </div>
);

// --------------------------------------------------------------- composición
export const ReelVentas: React.FC = () => {
  const f = useCurrentFrame();
  // El celular del comercio sale a la izquierda mientras el cliente valida, y vuelve.
  const dxComercio = -1000 * entre(f, T(805), T(830)) + 1000 * entre(f, T(1000), T(1025));
  const dxCliente = 1000 * (1 - entre(f, C0, C0 + 25)) + 1000 * entre(f, T(995), T(1020));
  const logo = spring({ frame: f - 2, fps: FPS, config: RESORTE });
  const finLogo = tramo(f, P.cierre - 4, P.cierre + 8, sale);
  const leyenda = tramo(f, T(60), T(76)) * (1 - tramo(f, P.cierre - 4, P.cierre + 6));
  return (
    <AbsoluteFill style={{ backgroundColor: C.noche }}>
      <FondoVertical />
      <LogoPastilla ancho={180} style={{ position: "absolute", left: 540 - (180 + ((180 * 454) / 1400) * 1.24) / 2, top: 150, opacity: Math.min(1, logo * 1.4) * (1 - finLogo), scale: String(0.9 + 0.1 * logo) }} />

      <Sequence durationInFrames={P.p1} layout="none">
        <Gancho />
      </Sequence>
      {PASOS.map((p) => (
        <Sequence key={p.t.chip} from={p.desde} durationInFrames={p.hasta - p.desde} layout="none">
          <TextoReel t={p.t} dur={p.hasta - p.desde} />
        </Sequence>
      ))}

      {(
        <div style={{ position: "absolute", inset: 0, translate: `${dxComercio}px 0px` }}>
          <PhoneFrame x={TEL.x} y={TEL.y} alto={TEL.alto} entra={T(40)} sale={P.cierre} soloMarco transform={camaraEn(CAMS_COMERCIO, f, CEL.ancho, CEL.alto)}>
            <Pantallas tramos={PANTALLAS_COMERCIO} />
            <Toques lista={TOQUES_COMERCIO} />
          </PhoneFrame>
        </div>
      )}

      {f >= C0 - 2 && f < T(1022) && (
        <>
          <div style={{ position: "absolute", inset: 0, translate: `${dxCliente}px 0px` }}>
            <PhoneFrame x={TEL.x} y={TEL.y} alto={TEL.alto} entra={-100} soloMarco>
              <Pantallas tramos={PANTALLAS_CLIENTE} />
              <Toques lista={TOQUES_CLIENTE} />
            </PhoneFrame>
          </div>
          <Etiqueta texto="CELULAR DE TU CLIENTE" v={entre(f, C0 + 14, C0 + 28) * (1 - entre(f, T(988), T(998)))} />
        </>
      )}

      <Leyenda x={0} y={TEL.y + TEL.alto + 24} ancho={REEL.ancho} v={leyenda} />

      <Sequence from={P.cierre} durationInFrames={DURACION_REEL - P.cierre} layout="none">
        <Cierre />
      </Sequence>
    </AbsoluteFill>
  );
};

// Cuadros para revisar (uno por momento clave).
export const ESCENAS_REEL = [
  { nombre: "r00-gancho", frame: T(90) },
  { nombre: "r01-billetera", frame: T(140) },
  { nombre: "r02-cobrar", frame: T(196) },
  { nombre: "r03-login", frame: T(318) },
  { nombre: "r04-dni", frame: T(380) },
  { nombre: "r05-aprobado", frame: T(450) },
  { nombre: "r06-plan-desplegable", frame: T(540) },
  { nombre: "r07-plan-elegido", frame: T(570) },
  { nombre: "r08-monto", frame: T(650) },
  { nombre: "r09-monto-forma", frame: T(720) },
  { nombre: "r10-lista", frame: T(795) },
  { nombre: "r11-cliente-inicio", frame: T(855) },
  { nombre: "r12-cliente-compras", frame: T(898) },
  { nombre: "r13-cliente-firma", frame: T(970) },
  { nombre: "r14-verificar", frame: T(1040) },
  { nombre: "r15-registrada", frame: T(1110) },
  { nombre: "r16-cierre", frame: T(1240) },
];

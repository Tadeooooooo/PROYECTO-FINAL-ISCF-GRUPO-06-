import React from "react";
import { Img, staticFile } from "remotion";
import { CLIENTE, COMERCIO, VENTA } from "../config/datos";
import { ORDEN_PLANES, PLANES, pesos, valorCuota } from "../config/planes";
import { PrimaryButton, mezclar } from "../componentes/AppUI";
import { Icono, type NombreIcono } from "../componentes/Iconos";
import { BarraEstado, BarraNavegador, CEL } from "../componentes/Marcos";
import { IlustracionCelularCheck, IlustracionReloj } from "../pantallas/Web";
import { C, QUICKSAND } from "../estilo";

// Pantallas del celular del comercio para el reel vertical (lienzo 390x844).
// Las pantallas nativas de la billetera dibujan su barra de estado azul; las de la app web van debajo de la
// barra del navegador (108 de alto, dice solo "Prestapp"). Todos los datos son ficticios (config/datos.ts).
const AZUL = C.appAzul;
const BILLETERA = "#2220A8";
const LILA = "#8D91E0";
const TEXTO = C.appTexto;
const GRIS = "#6E6E78";
const BARRA = 108; // alto de la barra del navegador
const CONTENIDO = CEL.alto - BARRA; // 736
const NAV_Y = CONTENIDO - 78; // barra inferior de la app web
const fuente: React.CSSProperties = { fontFamily: QUICKSAND };

// Convierte una posición del área de contenido web a coordenadas del lienzo (para los toques).
const enLienzo = (x: number, y: number) => ({ x, y: y + BARRA });

const LogoBlanco: React.FC<{ x: number; y: number; ancho: number }> = ({ x, y, ancho }) => (
  <Img src={staticFile("logos/prestapp_logo_horizontal.png")} style={{ position: "absolute", left: x, top: y, width: ancho, height: (ancho * 456) / 1400, filter: "brightness(0) invert(1)" }} />
);
const Logo: React.FC<{ cx: number; y: number; ancho: number }> = ({ cx, y, ancho }) => (
  <Img src={staticFile("logos/prestapp_logo_horizontal.png")} style={{ position: "absolute", left: cx - ancho / 2, top: y, width: ancho, height: (ancho * 456) / 1400 }} />
);
const IconoApp: React.FC<{ alto: number; style?: React.CSSProperties }> = ({ alto, style }) => (
  <Img src={staticFile("logos/prestapp_icono.png")} style={{ width: (alto * 374) / 453, height: alto, display: "block", ...style }} />
);

// Anillo verde que marca dónde se va a tocar.
const anillo = (v: number) => (v > 0 ? `0 0 0 ${3 * v}px ${C.verde}, 0 0 ${16 * v}px rgba(78,193,72,0.55)` : undefined);

// ---------------------------------------------------------------- envoltorio web
export const WebApp: React.FC<{ children: React.ReactNode; fondo?: string }> = ({ children, fondo = C.appFondo }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: fondo, ...fuente }}>
    <div style={{ position: "absolute", left: 0, top: BARRA, width: CEL.ancho, height: CONTENIDO, overflow: "hidden" }}>{children}</div>
    <BarraNavegador />
  </div>
);

const NavMovil: React.FC = () => (
  <div style={{ position: "absolute", left: 0, top: NAV_Y, width: CEL.ancho, height: 78, backgroundColor: "#fff", borderTop: "1px solid #ECECEC", display: "flex", justifyContent: "space-around", paddingTop: 12, boxSizing: "border-box" }}>
    {(
      [
        ["inicio", "Inicio"],
        ["etiqueta", "Mis ventas"],
        ["menu", "Menú"],
      ] as [NombreIcono, string][]
    ).map(([ic, t], i) => (
      <div key={t} style={{ width: 90, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, color: i === 0 ? C.appBoton : AZUL, fontSize: 13, fontWeight: 600 }}>
        <Icono nombre={ic} tam={24} color={AZUL} grosor={2.1} />
        {t}
      </div>
    ))}
  </div>
);

const Tarjeta: React.FC<{ y: number; alto: number; children?: React.ReactNode; style?: React.CSSProperties }> = ({ y, alto, children, style }) => (
  <div style={{ position: "absolute", left: 15, top: y, width: 360, height: alto, backgroundColor: "#fff", borderRadius: 10, boxShadow: "0 2px 7px rgba(0,0,0,0.12)", ...style }}>{children}</div>
);

// Campo con borde azul y etiqueta que sube al escribir (como en la app).
const Campo: React.FC<{ x: number; y: number; ancho: number; etiqueta: string; valor: string; foco?: boolean; caret?: boolean; fondo?: string; derecha?: React.ReactNode; resalte?: number }> = ({
  x,
  y,
  ancho,
  etiqueta,
  valor,
  foco,
  caret,
  fondo = "#fff",
  derecha,
  resalte = 0,
}) => {
  const arriba = foco || valor.length > 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: ancho, height: 54, borderRadius: 4, border: `${foco ? 2 : 1.3}px solid ${AZUL}`, boxSizing: "border-box", backgroundColor: fondo, boxShadow: anillo(resalte) }}>
      {arriba ? (
        <div style={{ position: "absolute", left: 10, top: -9, padding: "0 4px", backgroundColor: fondo, fontSize: 11, color: AZUL }}>{etiqueta}</div>
      ) : (
        <div style={{ position: "absolute", left: 14, top: 15, fontSize: 15, color: AZUL }}>{etiqueta}</div>
      )}
      <div style={{ position: "absolute", left: 14, top: 14, fontSize: 16, color: TEXTO, display: "flex", alignItems: "center", whiteSpace: "pre" }}>
        {valor}
        {foco && caret && <span style={{ width: 1.6, height: 19, marginLeft: 1, backgroundColor: TEXTO }} />}
      </div>
      {derecha && <div style={{ position: "absolute", right: 12, top: 15 }}>{derecha}</div>}
    </div>
  );
};

// ---------------------------------------------------------------- 1. Inicio de la billetera (nativa)
export const T_COBRAR = { x: 311, y: 309 };
const TILES: { icono: NombreIcono | "app"; texto: string }[] = [
  { icono: "documento", texto: "Pagar Servicios" },
  { icono: "avion", texto: "Transferir" },
  { icono: "copiar", texto: "CVU / Alias" },
  { icono: "ingresar", texto: "Ingresar\nFondos" },
  { icono: "app", texto: "Prestapp" },
  { icono: "cobrar", texto: "Cobrar" },
];
// Movimientos inventados y genéricos (sin nombres de personas ni de empresas).
const MOVIMIENTOS: { icono: "billete" | NombreIcono; titulo: string; fecha: string; monto: string }[] = [
  { icono: "billete", titulo: "Rendimiento de saldo", fecha: "06/12/2026", monto: "$ 120,45" },
  { icono: "billete", titulo: "Rendimiento de saldo", fecha: "05/12/2026", monto: "$ 120,10" },
  { icono: "qr", titulo: "Cobro con QR", fecha: "04/12/2026 - 14:57", monto: "$ 8.500,00" },
  { icono: "avion", titulo: "Transferencia enviada", fecha: "04/12/2026 - 14:35", monto: "- $ 12.000,00" },
  { icono: "qr", titulo: "Pago con QR", fecha: "04/12/2026 - 12:07", monto: "- $ 4.300,00" },
];
const Billete: React.FC = () => (
  <div style={{ width: 20, height: 12, borderRadius: 2.5, backgroundColor: C.verde, color: "#fff", fontSize: 8.5, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>$</div>
);

export const Billetera: React.FC<{ resalte?: number }> = ({ resalte = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#F2F2F4", ...fuente }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: CEL.ancho, height: 175, backgroundColor: BILLETERA }} />
    <BarraEstado color={BILLETERA} />
    <LogoBlanco x={24} y={72} ancho={102} />
    <div style={{ position: "absolute", left: 336, top: 72, width: 34, height: 30, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Icono nombre="campana" tam={18} color="#fff" grosor={2.2} />
    </div>
    <div style={{ position: "absolute", left: 21, top: 120, fontSize: 13, fontWeight: 600, color: "#fff" }}>¡Hola, Comercio Demo!</div>
    <div style={{ position: "absolute", right: 20, top: 113, display: "flex", alignItems: "center", gap: 8, color: "#fff" }}>
      <span style={{ fontSize: 18, fontWeight: 400 }}>$</span>
      <span style={{ fontSize: 17, fontWeight: 700, letterSpacing: "0.04em", marginTop: 4 }}>*********</span>
      <Icono nombre="ojoTachado" tam={21} color="#fff" grosor={2.2} />
    </div>
    {/* accesos */}
    <div style={{ position: "absolute", left: 13, top: 156, width: 364, height: 229, borderRadius: 7, backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
    {TILES.map((t, i) => {
      const cx = [79, 195, 311][i % 3];
      const cy = i < 3 ? 201 : 309;
      const marca = t.icono === "cobrar" ? resalte : 0;
      return (
        <React.Fragment key={t.texto}>
          <div style={{ position: "absolute", left: cx - 25, top: cy - 25, width: 50, height: 50, borderRadius: "50%", backgroundColor: C.verde, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: anillo(marca), scale: String(1 + 0.06 * marca) }}>
            {t.icono === "app" ? <IconoApp alto={30} /> : <Icono nombre={t.icono} tam={24} color="#fff" grosor={2.2} />}
          </div>
          <div style={{ position: "absolute", left: cx - 60, width: 120, top: cy + 34, textAlign: "center", fontSize: 12.5, fontWeight: 600, lineHeight: 1.0, color: BILLETERA, whiteSpace: "pre" }}>{t.texto}</div>
        </React.Fragment>
      );
    })}
    {/* últimos movimientos */}
    <div style={{ position: "absolute", left: 13, top: 409, width: 364, height: 360, borderRadius: 7, backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
      <div style={{ position: "absolute", left: 16, top: 16, fontSize: 11.5, color: GRIS }}>Últimos movimientos</div>
      <div style={{ position: "absolute", right: 14, top: 16, fontSize: 11.5, color: BILLETERA }}>Ver más</div>
      {MOVIMIENTOS.map((m, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: 50 + i * 46, width: 364, height: 40 }}>
          <div style={{ position: "absolute", left: 15, top: 3 }}>{m.icono === "billete" ? <Billete /> : <Icono nombre={m.icono} tam={16} color={BILLETERA} grosor={2.2} />}</div>
          <div style={{ position: "absolute", left: 44, top: 0, fontSize: 12.5, fontWeight: 700, color: BILLETERA }}>{m.titulo}</div>
          <div style={{ position: "absolute", left: 44, top: 18, fontSize: 9.5, color: BILLETERA }}>{m.fecha}</div>
          <div style={{ position: "absolute", right: 14, top: 0, fontSize: 12.5, fontWeight: 700, color: BILLETERA }}>{m.monto}</div>
        </div>
      ))}
    </div>
    {/* barra inferior */}
    <div style={{ position: "absolute", left: 0, top: 730, width: CEL.ancho, height: 114, backgroundColor: BILLETERA }}>
      {(
        [
          [51, "copiar"],
          [120, "personas"],
          [269, "avion"],
          [338, "menu"],
        ] as [number, NombreIcono][]
      ).map(([x, ic]) => (
        <div key={x} style={{ position: "absolute", left: x - 25, top: 17, width: 50, height: 50, borderRadius: "50%", backgroundColor: "rgba(0,0,0,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono nombre={ic} tam={22} color={LILA} grosor={2.2} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 195 - 32, top: 10, width: 64, height: 64, borderRadius: "50%", backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono nombre="qr" tam={34} color={C.verde} grosor={2.4} />
      </div>
    </div>
  </div>
);

// ---------------------------------------------------------------- 2. Cobrar (nativa)
export const T_PRESTAPP = { x: 195, y: 202 };
const OPCIONES_COBRO: { icono: NombreIcono | "app"; titulo: string; sub: string; activa: boolean }[] = [
  { icono: "app", titulo: "Prestapp", sub: "Para financiar tus ventas.", activa: true },
  { icono: "celular", titulo: "QR pantalla", sub: "Mostralo en tu celular.", activa: false },
  { icono: "qr", titulo: "QR impreso", sub: "Para compartir o imprimir.", activa: false },
  { icono: "enlace", titulo: "Link", sub: "Para compartir por mensaje.", activa: true },
  { icono: "avion", titulo: "Transferencia", sub: "Cobrá mediante CVU o Alias.", activa: true },
];
export const Cobrar: React.FC<{ resalte?: number }> = ({ resalte = 0 }) => (
  <div style={{ position: "absolute", inset: 0, backgroundColor: "#F2F2F4", ...fuente }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: CEL.ancho, height: 146, backgroundColor: BILLETERA }} />
    <BarraEstado color={BILLETERA} />
    <div style={{ position: "absolute", left: 10, top: 78, rotate: "180deg" }}>
      <Icono nombre="chevronDer" tam={18} color="#fff" grosor={2.6} />
    </div>
    <LogoBlanco x={33} y={78} ancho={62} />
    <div style={{ position: "absolute", right: 21, top: 79, fontSize: 12.5, fontWeight: 600, color: "#fff" }}>Cobrar</div>
    <div style={{ position: "absolute", left: 13, top: 112, width: 364, height: 760, borderRadius: 7, backgroundColor: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }} />
    <div style={{ position: "absolute", left: 30, top: 146, fontSize: 11, color: GRIS }}>Seleccioná cómo querés cobrar</div>
    {OPCIONES_COBRO.map((o, i) => {
      const y = 176 + i * 63;
      const marca = i === 0 ? resalte : 0;
      return (
        <div key={o.titulo} style={{ position: "absolute", left: 30, top: y, width: 330, height: 53, borderRadius: 5, backgroundColor: "#F5F5F7", boxShadow: anillo(marca) }}>
          <div style={{ position: "absolute", left: 12, top: 17, opacity: o.activa ? 1 : 0.55 }}>
            {o.icono === "app" ? <IconoApp alto={20} style={{ marginLeft: 2, marginTop: -2 }} /> : <Icono nombre={o.icono} tam={18} color="#2A2A55" grosor={2.1} />}
          </div>
          <div style={{ position: "absolute", left: 48, top: 11, fontSize: 12, fontWeight: 700, color: o.activa ? "#2A2A55" : "#9A9AAA" }}>{o.titulo}</div>
          <div style={{ position: "absolute", left: 48, top: 29, fontSize: 9.8, color: o.activa ? GRIS : "#B0B0BC" }}>{o.sub}</div>
          <div style={{ position: "absolute", right: 14, top: 17 }}>
            <Icono nombre={o.activa ? "chevronDer" : "mas"} tam={18} color={o.activa ? "#2A2A55" : "#9A9AAA"} grosor={2} />
          </div>
        </div>
      );
    })}
  </div>
);

// ---------------------------------------------------------------- 3. Ingreso con CUIT, usuario y contraseña
const LOGIN_Y = { cuit: 150, usuario: 226, pass: 302 };
export const T_CUIT = enLienzo(195, LOGIN_Y.cuit + 27);
export const T_USUARIO = enLienzo(195, LOGIN_Y.usuario + 27);
export const T_PASS = enLienzo(195, LOGIN_Y.pass + 27);
export const T_INGRESAR = enLienzo(195, 590);
export const LOGIN_DATOS = { cuit: COMERCIO.cuit, usuario: "comercio.demo", pass: 8 };
export const Login: React.FC<{ cuit: string; usuario: string; pass: number; foco?: "cuit" | "usuario" | "pass"; caret?: boolean; ingresar: number }> = ({ cuit, usuario, pass, foco, caret, ingresar }) => {
  const FONDO = "#F7F7F7";
  return (
    <WebApp fondo={FONDO}>
      <Logo cx={195} y={42} ancho={150} />
      <Campo x={16} y={LOGIN_Y.cuit} ancho={358} etiqueta="CUIT *" valor={cuit} foco={foco === "cuit"} caret={caret} fondo={FONDO} />
      <Campo x={16} y={LOGIN_Y.usuario} ancho={358} etiqueta="Usuario *" valor={usuario} foco={foco === "usuario"} caret={caret} fondo={FONDO} />
      <Campo
        x={16}
        y={LOGIN_Y.pass}
        ancho={358}
        etiqueta="Contraseña *"
        valor={"•".repeat(pass)}
        foco={foco === "pass"}
        caret={caret}
        fondo={FONDO}
        derecha={<Icono nombre="ojoTachado" tam={22} color={AZUL} grosor={2.2} />}
      />
      <div style={{ position: "absolute", left: 18, top: 384, display: "flex", alignItems: "center", gap: 10, fontSize: 15, color: TEXTO }}>
        <div style={{ width: 15, height: 15, border: `1.6px solid ${TEXTO}`, borderRadius: 2 }} />
        Recordarme
      </div>
      <div style={{ position: "absolute", left: 0, width: CEL.ancho, top: 462, textAlign: "center", fontSize: 13, color: C.appBoton }}>Olvidé mi Contraseña</div>
      <PrimaryButton cx={195} cy={530} texto="Registrate" estado="borde" ancho={262} />
      <PrimaryButton cx={195} cy={590} texto="Ingresar" activo={ingresar} ancho={262} />
    </WebApp>
  );
};

// ---------------------------------------------------------------- 4. DNI del cliente
export const T_DNI = enLienzo(160, 245);
export const T_FLECHA = enLienzo(354, 245);
export const Buscar: React.FC<{ dni: string; foco?: boolean; caret?: boolean; flecha: number }> = ({ dni, foco, caret, flecha }) => (
  <WebApp>
    <Logo cx={195} y={123} ancho={152} />
    <div style={{ position: "absolute", left: 10, top: 219, width: 370, height: 53, borderRadius: 27, backgroundColor: "#fff", boxShadow: "0 2px 7px rgba(0,0,0,0.13)" }}>
      <div style={{ position: "absolute", left: 14, top: 15 }}>
        <Icono nombre="dni" tam={21} color="#8C8C96" grosor={2} />
      </div>
      <div style={{ position: "absolute", left: 42, top: 15, fontSize: 15.5, color: dni ? TEXTO : AZUL, display: "flex", alignItems: "center" }}>
        {dni || "DNI del cliente"}
        {foco && caret && dni && <span style={{ width: 1.6, height: 19, marginLeft: 1, backgroundColor: TEXTO }} />}
      </div>
      <div style={{ position: "absolute", left: 28, top: 46, width: 268, height: 1.6, backgroundColor: foco ? AZUL : "#2B2B33" }} />
      <div style={{ position: "absolute", left: 344 - 18 - 10, top: 26 - 18, width: 36, height: 36, borderRadius: "50%", backgroundColor: mezclar("#CFEBC6", "#7DBF52", flecha), display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono nombre="chevronDer" tam={18} color={mezclar("#2128A6", "#FFFFFF", flecha)} grosor={2.6} />
      </div>
    </div>
    <NavMovil />
  </WebApp>
);

// ---------------------------------------------------------------- 5. Cliente aprobado
export const T_CONTINUAR = enLienzo(195, 568);
export const Aprobado: React.FC<{ v: number; resalte?: number }> = ({ v, resalte = 0 }) => (
  <WebApp>
    <IlustracionCelularCheck cx={195} y={118} alto={236} texto="Aprobado" v={v} />
    <div style={{ position: "absolute", left: 16, top: 383, width: 358, height: 122, borderRadius: 34, backgroundColor: "#EEF6EA", boxShadow: anillo(resalte) }}>
      <div style={{ position: "absolute", left: 22, top: 46, width: 26, height: 26, borderRadius: 5, backgroundColor: "#DDE2F6", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono nombre="check" tam={16} color={AZUL} grosor={2.8} />
      </div>
      <div style={{ position: "absolute", left: 62, top: 22, width: 280, fontSize: 13.5, lineHeight: 1.45, color: TEXTO }}>
        APROBADO
        <br />
        El cliente <b style={{ fontWeight: 700 }}>{CLIENTE.nombreCompleto}</b> tiene un monto aprobado de <b style={{ fontWeight: 700 }}>$ 350.000</b>.
      </div>
    </div>
    <PrimaryButton cx={195} cy={568} texto="Continuar con la Venta" ancho={262} />
    <NavMovil />
  </WebApp>
);

// ---------------------------------------------------------------- tarjeta del cliente (plan y monto)
const TarjetaCliente: React.FC<{ y: number }> = ({ y }) => (
  <Tarjeta y={y} alto={231}>
    <div style={{ position: "absolute", left: 0, width: 360, top: 22, textAlign: "center", fontSize: 21, letterSpacing: "0.07em", color: AZUL }}>{CLIENTE.nombreCompleto}</div>
    {(
      [
        ["DNI", CLIENTE.dni, false],
        ["Teléfono", CLIENTE.telefono, true],
        ["Email", CLIENTE.email, true],
      ] as [string, string, boolean][]
    ).map(([k, val, lapiz], i) => (
      <div key={k} style={{ position: "absolute", left: 19, top: 70 + i * 34, display: "flex", alignItems: "center", gap: 6, fontSize: 13.5, color: TEXTO }}>
        {k}: <span style={{ color: AZUL }}>{val}</span>
        {lapiz && <Icono nombre="lapiz" tam={16} color={AZUL} grosor={2.2} style={{ marginLeft: 6 }} />}
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, width: 360, top: 184, textAlign: "center", fontSize: 17.5, color: AZUL }}>Monto disponible: $ 350.000</div>
  </Tarjeta>
);

// Desplegable con sombra (se abre hacia abajo).
const Desplegable: React.FC<{ x: number; y: number; ancho: number; items: string[]; abierto: number; resaltado?: number }> = ({ x, y, ancho, items, abierto, resaltado }) =>
  abierto <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: y, width: ancho, backgroundColor: "#fff", borderRadius: 4, boxShadow: "0 6px 16px rgba(0,0,0,0.22)", overflow: "hidden", opacity: abierto, transformOrigin: "50% 0", scale: `1 ${0.6 + 0.4 * abierto}`, zIndex: 5 }}>
      {items.map((t, i) => (
        <div key={t} style={{ height: 48, display: "flex", alignItems: "center", paddingLeft: 16, fontSize: 14.5, color: TEXTO, backgroundColor: resaltado === i ? "#ECEDFA" : "#fff" }}>
          {t}
        </div>
      ))}
    </div>
  );

// ---------------------------------------------------------------- 6. Elegir el plan
const SELECT_Y = 406;
export const T_SELECT = enLienzo(195, SELECT_Y + 27);
export const T_PLUS = enLienzo(195, SELECT_Y + 56 + 48 + 24);
export const T_SIGUIENTE_PLAN = enLienzo(195, 568);
export const NOMBRES_PLANES = ORDEN_PLANES.map((p) => PLANES[p].nombre);
export const Plan: React.FC<{ abierto: number; resaltado?: number; valor?: string; siguiente: number; resalte?: number }> = ({ abierto, resaltado, valor, siguiente, resalte = 0 }) => (
  <WebApp>
    <TarjetaCliente y={91} />
    <Tarjeta y={346} alto={129}>
      <div style={{ position: "absolute", left: 0, width: 360, top: 20, textAlign: "center", fontSize: 20, letterSpacing: "0.05em", color: AZUL }}>Seleccioná el PLAN</div>
    </Tarjeta>
    <div style={{ position: "absolute", left: 34, top: SELECT_Y, width: 322, height: 54, borderRadius: 4, border: `${abierto > 0 ? 2 : 1.3}px solid ${AZUL}`, boxSizing: "border-box", backgroundColor: "#fff", boxShadow: anillo(resalte) }}>
      {valor && <div style={{ position: "absolute", left: 10, top: -9, padding: "0 4px", backgroundColor: "#fff", fontSize: 11, color: AZUL }}>Líneas de crédito</div>}
      <div style={{ position: "absolute", left: 14, top: 15, fontSize: 15, color: valor ? TEXTO : AZUL }}>{valor ?? "Líneas de crédito"}</div>
      <div style={{ position: "absolute", right: 14, top: 23, width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid #7A7A86", rotate: abierto > 0.5 ? "180deg" : "0deg" }} />
    </div>
    <PrimaryButton cx={195} cy={568} texto="Siguiente" activo={siguiente} ancho={262} />
    <Desplegable x={34} y={SELECT_Y + 56} ancho={322} items={NOMBRES_PLANES} abierto={abierto} resaltado={resaltado} />
    <NavMovil />
  </WebApp>
);

// ---------------------------------------------------------------- 7. Monto, cuotas y forma de pago
// Coordenadas de "documento" (antes del scroll). Después de calcular, la pantalla sube SCROLL_MONTO.
export const SCROLL_MONTO = 140;
const M = { card: 256, monto: 310, cuotas: 394, calcular: 545, tira: 478, forma: 562, modificar: 680, siguiente: 728 };
export const T_MONTO = enLienzo(195, M.monto + 27);
export const T_CUOTAS = enLienzo(195, M.cuotas + 27);
export const T_CALCULAR = enLienzo(195, M.calcular);
export const T_FORMA = enLienzo(195, M.forma + 27 - SCROLL_MONTO);
export const T_PAGO = enLienzo(195, M.forma + 56 + 24 - SCROLL_MONTO);
export const T_SIGUIENTE_MONTO = enLienzo(195, M.siguiente - SCROLL_MONTO);
export const Monto: React.FC<{
  monto: string;
  cuotas: string;
  foco?: "monto" | "cuotas" | "forma";
  caret?: boolean;
  calcular: number;
  resultado: number;
  scroll: number;
  forma: number;
  formaValor?: string;
  resaltadoForma?: number;
  siguiente: number;
}> = ({ monto, cuotas, foco, caret, calcular, resultado, scroll, forma, formaValor, resaltadoForma, siguiente }) => {
  const plan = PLANES.plus;
  const altoCard = 224 + (380 - 224) * resultado;
  return (
    <WebApp>
      <div style={{ position: "absolute", left: 0, top: -scroll, width: CEL.ancho, height: 1200 }}>
        <TarjetaCliente y={8} />
        <Tarjeta y={M.card} alto={altoCard} />
        <div style={{ position: "absolute", left: 0, width: CEL.ancho, top: M.card + 20, textAlign: "center", fontSize: 18, letterSpacing: "0.06em", color: AZUL }}>{plan.nombre}</div>
        <Campo x={34} y={M.monto} ancho={322} etiqueta="Monto *" valor={monto ? `$ ${monto}` : ""} foco={foco === "monto"} caret={caret} />
        <div style={{ position: "absolute", left: 38, top: M.monto + 60, fontSize: 11, color: GRIS }}>Entre $ 1.000,00 y $ 350.000,00</div>
        <Campo x={34} y={M.cuotas} ancho={322} etiqueta="Cuotas *" valor={cuotas} foco={foco === "cuotas"} caret={caret} />
        <div style={{ position: "absolute", left: 38, top: M.cuotas + 60, fontSize: 11, color: GRIS }}>
          Entre {plan.cuotaMin} y {plan.cuotaMax} cuotas
        </div>
        {resultado < 1 && (
          <div style={{ opacity: 1 - resultado }}>
            <PrimaryButton cx={195} cy={M.calcular} texto="Calcular Cuota" activo={calcular} ancho={262} />
          </div>
        )}
        {resultado > 0 && (
          <div style={{ opacity: resultado }}>
            <div style={{ position: "absolute", left: 41, top: M.tira, width: 308, height: 67, borderRadius: 8, backgroundColor: AZUL, color: "#fff", textAlign: "center", boxShadow: "0 3px 8px rgba(33,40,166,0.35)" }}>
              <div style={{ marginTop: 9, fontSize: 15 }}>Valor de cuota</div>
              <div style={{ marginTop: 3, fontSize: 20, fontWeight: 600 }}>{pesos(valorCuota(VENTA.monto, VENTA.cuotas))}</div>
            </div>
            <div style={{ position: "absolute", left: 41, top: M.forma, width: 308, height: 54, borderRadius: 4, border: `${forma > 0 ? 2 : 1.3}px solid ${AZUL}`, boxSizing: "border-box", backgroundColor: "#fff" }}>
              <div style={{ position: "absolute", left: 10, top: -9, padding: "0 4px", backgroundColor: "#fff", fontSize: 11, color: AZUL }}>Forma de pago *</div>
              <div style={{ position: "absolute", left: 14, top: 15, fontSize: 15, color: TEXTO }}>{formaValor ?? ""}</div>
              <div style={{ position: "absolute", right: 14, top: 23, width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: "6px solid #7A7A86", rotate: forma > 0.5 ? "180deg" : "0deg" }} />
            </div>
            <PrimaryButton cx={195} cy={M.modificar} texto="Modificar Valores" estado="borde" ancho={262} />
            <PrimaryButton cx={195} cy={M.siguiente} texto="Siguiente" activo={siguiente} ancho={262} />
            <Desplegable x={41} y={M.forma + 56} ancho={308} items={[VENTA.formaDePago]} abierto={forma} resaltado={resaltadoForma} />
          </div>
        )}
      </div>
      <NavMovil />
    </WebApp>
  );
};

// ---------------------------------------------------------------- 8. Lista para validar
export const T_VERIFICAR = enLienzo(195, 540);
export const Lista: React.FC<{ giro: number; resalte?: number }> = ({ giro, resalte = 0 }) => (
  <WebApp fondo="#F7F7F7">
    <Logo cx={195} y={38} ancho={140} />
    <IlustracionReloj cx={185} y={138} tam={150} giro={giro} />
    <div style={{ position: "absolute", left: 24, width: 342, top: 340, fontSize: 14, lineHeight: 1.5, color: TEXTO }}>
      <b style={{ fontWeight: 700 }}>La venta ya puede ser validada desde la app de Prestapp.</b>
      <br />
      Solicitá al cliente que ingrese a la aplicación para completar el proceso de validación.
    </div>
    <div style={{ position: "absolute", left: 195 - 131, top: 540 - 17, width: 262, height: 34, borderRadius: 17, boxShadow: anillo(resalte) }} />
    <PrimaryButton cx={195} cy={540} texto="Verificar operación de venta" ancho={262} />
    <PrimaryButton cx={195} cy={590} texto="Volver al inicio" ancho={262} />
    <NavMovil />
  </WebApp>
);

// ---------------------------------------------------------------- 9. Venta registrada (adaptada al celular)
export const Registrada: React.FC<{ toast: number; v: number }> = ({ toast, v }) => {
  const filas = [
    ["Fecha de vencimiento", VENTA.vencimiento],
    ["Importe de la operación", pesos(VENTA.monto)],
    ["N° de convenio", VENTA.convenio],
    ["N° de operación", VENTA.operacion],
  ];
  return (
    <WebApp>
      <IlustracionCelularCheck cx={195} y={70} alto={160} texto="VENTA" v={v} />
      <div style={{ position: "absolute", left: 22, top: 240, width: 346, height: 60, borderRadius: 30, backgroundColor: "#EFF7EC", display: "flex", alignItems: "center", gap: 12, padding: "0 18px", boxSizing: "border-box", opacity: v }}>
        <div style={{ flex: "none", width: 32, height: 32, borderRadius: "50%", border: `2.5px solid ${C.verde}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono nombre="check" tam={18} color={C.verde} grosor={2.8} />
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.3, color: TEXTO }}>Operación de Venta REGISTRADA con ÉXITO</div>
      </div>
      {filas.map(([k, val], i) => (
        <div key={k} style={{ position: "absolute", left: 26, width: 338, top: 322 + i * 42, height: 42, borderBottom: "1px solid #DCDCDC", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13.5, fontWeight: 600, color: TEXTO, opacity: Math.min(1, Math.max(0, v * 5 - i)) }}>
          <span>{k}</span>
          <span>{val}</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, width: CEL.ancho, top: 512, textAlign: "center", fontSize: 13.5, color: TEXTO, opacity: v }}>
        Tocá <span style={{ color: C.appBoton }}>Aquí</span> para ver la solicitud
      </div>
      <div style={{ opacity: v }}>
        <PrimaryButton cx={195} cy={572} texto="Volver al inicio" ancho={262} />
      </div>
      <NavMovil />
      {/* aviso de éxito */}
      <div style={{ position: "absolute", left: 40, top: 14, width: 310, height: 40, borderRadius: 4, backgroundColor: "#2E7D32", color: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", boxSizing: "border-box", fontSize: 13.5, opacity: toast, translate: `0px ${(1 - toast) * -16}px`, boxShadow: "0 4px 10px rgba(0,0,0,0.25)", zIndex: 6 }}>
        <Icono nombre="check" tam={17} color="#fff" grosor={2.6} />
        Venta registrada correctamente
      </div>
    </WebApp>
  );
};

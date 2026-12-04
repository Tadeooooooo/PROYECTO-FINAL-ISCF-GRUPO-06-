import React from "react";
import { Img, staticFile } from "remotion";
import { CLIENTE, CLIENTE_NUEVO, VENTA, VENTAS_HISTORIAL, VENTAS_PENDIENTES, type FilaVenta } from "../config/datos";
import { ORDEN_PLANES, PLANES, pesos, porcentaje, sumarDias, valorCuota } from "../config/planes";
import { AppShell, ANCHO_TARJETA, Card, CX, InputField, PrimaryButton, Select, X_TARJETA, mezclar } from "../componentes/AppUI";
import { Icono } from "../componentes/Iconos";
import { C, QUICKSAND } from "../estilo";

const AZUL = C.appAzul;
const PLAN = PLANES.plus;

export const LogoApp: React.FC<{ cx: number; y: number; ancho: number }> = ({ cx, y, ancho }) => (
  <Img src={staticFile("logos/prestapp_logo_horizontal.png")} style={{ position: "absolute", left: cx - ancho / 2, top: y, width: ancho, height: (ancho * 454) / 1400 }} />
);

// Ilustraciones simples (no se usan las imágenes de las capturas).
export const IlustracionCelularCheck: React.FC<{ cx: number; y: number; alto: number; texto?: string; v?: number }> = ({ cx, y, alto, texto = "Aprobado", v = 1 }) => {
  const ancho = alto * 0.56;
  return (
    <div style={{ position: "absolute", left: cx - ancho / 2, top: y, width: ancho, height: alto, borderRadius: alto * 0.1, background: "linear-gradient(160deg, #1B2A8F 0%, #0E1A5E 100%)", border: "4px solid #10173F", boxShadow: "0 10px 24px rgba(14,26,94,0.3)" }}>
      <div style={{ position: "absolute", left: ancho / 2 - 18, top: 6, width: 36, height: 6, borderRadius: 3, backgroundColor: "#10173F" }} />
      <div style={{ position: "absolute", left: ancho / 2 - alto * 0.13, top: alto * 0.2, width: alto * 0.26, height: alto * 0.26, borderRadius: "50%", backgroundColor: C.verde, display: "flex", alignItems: "center", justifyContent: "center", scale: String(0.6 + 0.4 * v), opacity: v }}>
        <Icono nombre="check" tam={alto * 0.17} color="#fff" grosor={3.2} dibujo={v} />
      </div>
      <div style={{ position: "absolute", left: ancho * 0.14, width: ancho * 0.72, top: alto * 0.55, height: alto * 0.1, borderRadius: 6, backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: QUICKSAND, fontWeight: 700, fontSize: alto * 0.055, color: "#1B2A8F" }}>{texto}</div>
      <div style={{ position: "absolute", left: ancho * 0.2, width: ancho * 0.6, top: alto * 0.72, height: alto * 0.06, borderRadius: 4, backgroundColor: C.verde, opacity: 0.85 }} />
    </div>
  );
};

export const IlustracionReloj: React.FC<{ cx: number; y: number; tam: number; giro: number }> = ({ cx, y, tam, giro }) => (
  <div style={{ position: "absolute", left: cx - tam / 2, top: y, width: tam, height: tam }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: "50%", backgroundColor: "#D9DCE3" }} />
    <div style={{ position: "absolute", inset: tam * 0.08, borderRadius: "50%", backgroundColor: C.verde }} />
    <div style={{ position: "absolute", left: tam / 2 - 2, top: tam * 0.2, width: 4, height: tam * 0.3, borderRadius: 2, backgroundColor: "#22323F", transformOrigin: "50% 100%", rotate: `${giro}deg` }} />
    <div style={{ position: "absolute", left: tam / 2 - 2, top: tam * 0.28, width: 4, height: tam * 0.22, borderRadius: 2, backgroundColor: "#22323F", transformOrigin: "50% 100%", rotate: `${giro / 12 + 240}deg` }} />
    <div style={{ position: "absolute", right: -tam * 0.36, top: -tam * 0.12, width: tam * 0.34, height: tam * 0.34, borderRadius: "50%", border: `3px solid ${C.verde}`, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#fff" }}>
      <Icono nombre="check" tam={tam * 0.2} color={C.verde} grosor={3} />
    </div>
  </div>
);

// ---------- Tarjeta con los datos del cliente ----------
export const TarjetaCliente: React.FC<{ y: number; lapices?: boolean; monto?: boolean }> = ({ y, lapices = true, monto = true }) => (
  <Card x={X_TARJETA} y={y} ancho={ANCHO_TARJETA} alto={monto ? 126 : 92}>
    <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 22, textAlign: "center", fontSize: 20, fontWeight: 600, letterSpacing: "0.03em", color: AZUL }}>{CLIENTE.nombreCompleto}</div>
    <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 60, display: "flex", justifyContent: "space-around", fontSize: 12.5, color: C.appTexto }}>
      <span>
        DNI: <span style={{ color: AZUL }}>{CLIENTE.dni}</span>
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
        Teléfono: <span style={{ color: AZUL }}>{CLIENTE.telefono}</span>
        {lapices && <Icono nombre="lapiz" tam={14} color={AZUL} grosor={2.2} />}
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
        Email: <span style={{ color: AZUL }}>{CLIENTE.email}</span>
        {lapices && <Icono nombre="lapiz" tam={14} color={AZUL} grosor={2.2} />}
      </span>
    </div>
    {monto && (
      <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 90, textAlign: "center", fontSize: 16.5, color: AZUL }}>
        Monto disponible: <b>{pesos(CLIENTE.disponible)}</b>
      </div>
    )}
  </Card>
);

// ---------- 1. Inicio: buscador de DNI (también "cliente no encontrado") ----------
export const BUSCADOR = { x: 443, y: 352, ancho: 600, alto: 44 };
export const FLECHA = { x: 1021, y: 374 };
export const PantallaBuscar: React.FC<{ dni: string; cursor?: boolean; flecha?: number; alerta?: { dni: string; v: number }; agregar?: number; toast?: number; lateral?: { activo: number; tooltip: { texto: string; v: number } } }> = ({ dni, cursor, flecha = 0, alerta, agregar = 0, toast = 0, lateral }) => (
  <AppShell activo={lateral?.activo} tooltip={lateral?.tooltip}>
    <LogoApp cx={CX} y={180} ancho={270} />
    <div style={{ position: "absolute", left: BUSCADOR.x, top: BUSCADOR.y, width: BUSCADOR.ancho, height: BUSCADOR.alto, borderRadius: 22, backgroundColor: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.18)" }}>
      <div style={{ position: "absolute", left: 14, top: 12 }}>
        <Icono nombre="dni" tam={20} color="#8E8E96" grosor={1.9} />
      </div>
      <div style={{ position: "absolute", left: 46, top: 12, fontSize: 15, lineHeight: "20px", color: dni ? C.appTexto : "#3F2FB8", display: "flex", alignItems: "center" }}>
        {dni || "DNI del cliente"}
        {cursor && <span style={{ display: "inline-block", width: 1.5, height: 18, marginLeft: 1, backgroundColor: C.appTexto }} />}
      </div>
      <div style={{ position: "absolute", left: 34, right: 52, bottom: 0, height: 1, backgroundColor: "#8A8A93" }} />
      <div style={{ position: "absolute", right: 7, top: 7, width: 30, height: 30, borderRadius: "50%", backgroundColor: mezclar("#A5D6A7", C.verde, flecha), display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono nombre="chevronDer" tam={16} color={flecha > 0.5 ? "#fff" : AZUL} grosor={2.6} />
      </div>
    </div>
    {alerta && (
      <div style={{ position: "absolute", left: CX - 230, top: 428, width: 460, height: 60, borderRadius: 30, backgroundColor: "#FFFCC8", display: "flex", alignItems: "center", gap: 12, padding: "0 22px", boxSizing: "border-box", opacity: alerta.v, translate: `0px ${(1 - alerta.v) * 10}px` }}>
        <Icono nombre="alerta" tam={24} color="#B58B00" grosor={2.2} />
        <div style={{ fontSize: 13, color: C.appTexto }}>
          El cliente buscado con el dato DNI <b>{alerta.dni}</b> no fue encontrado.
        </div>
      </div>
    )}
    {agregar > 0 && (
      <div style={{ opacity: agregar }}>
        <PrimaryButton cx={CX} cy={560} texto="Agregar Cliente" />
      </div>
    )}
    {toast > 0 && <Toast v={toast} />}
  </AppShell>
);

export const Toast: React.FC<{ v: number }> = ({ v }) => (
  <div style={{ position: "absolute", left: CX - 125, top: 30, width: 250, height: 36, borderRadius: 3, backgroundColor: "#2E7D32", color: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", boxSizing: "border-box", fontSize: 12.5, zIndex: 3, opacity: v, translate: `0px ${(1 - v) * -14}px`, boxShadow: "0 4px 10px rgba(0,0,0,0.25)" }}>
    <Icono nombre="check" tam={16} color="#fff" grosor={2.6} />
    Venta registrada correctamente
  </div>
);

// ---------- 2. Cliente aprobado ----------
export const BOTON_ABAJO = { x: CX, y: 657 };
export const PantallaAprobado: React.FC<{ v: number }> = ({ v }) => (
  <AppShell>
    <LogoApp cx={CX} y={110} ancho={150} />
    <IlustracionCelularCheck cx={CX} y={182} alto={190} v={v} />
    <div style={{ position: "absolute", left: CX - 250, top: 410, width: 500, height: 92, borderRadius: 40, backgroundColor: "#EFF7EC", opacity: Math.min(1, v * 1.5), translate: `0px ${(1 - v) * 12}px` }}>
      <div style={{ position: "absolute", left: 26, top: 30, width: 32, height: 32, borderRadius: "50%", border: `2.5px solid ${C.verde}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icono nombre="check" tam={20} color={C.verde} grosor={2.8} />
      </div>
      <div style={{ position: "absolute", left: 74, top: 18, right: 22, fontSize: 13.5, lineHeight: 1.45, color: C.appTexto }}>
        <div style={{ fontWeight: 700 }}>APROBADO</div>
        El cliente <b>{CLIENTE.nombreCompleto}</b> tiene un monto aprobado de <b>{pesos(CLIENTE.disponible)}</b>.
      </div>
    </div>
    <PrimaryButton cx={BOTON_ABAJO.x} cy={BOTON_ABAJO.y} texto="Continuar con la Venta" />
  </AppShell>
);

// ---------- 3 y 4. Seleccioná el plan (desplegable con SOLO 0% y PLUS) y condiciones ----------
export const SELECT_PLAN = { x: X_TARJETA + 16, y: 384, ancho: ANCHO_TARJETA - 32 };
export const yOpcionPlan = (i: number) => SELECT_PLAN.y + 50 + 4 + 18 + i * 36;
export const SUBE_PLAN = 96;
export const PantallaPlan: React.FC<{ abierto: number; resaltado?: number; valor?: string; subir: number; tabla: number; siguiente: number }> = ({ abierto, resaltado, valor, subir, tabla, siguiente }) => {
  const dy = -SUBE_PLAN * subir;
  const filas = [
    ["Capital mín", pesos(PLAN.capitalMin)],
    ["Capital máx", pesos(CLIENTE.disponible)],
    ["Arancel", porcentaje(PLAN.arancel)],
    ["Cuota mínima", String(PLAN.cuotaMin)],
    ["Cuota máxima", String(PLAN.cuotaMax)],
    ["Plazo de pago", `${PLAN.plazoPagoDias} días`],
  ];
  return (
    <AppShell>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${dy}px` }}>
        <TarjetaCliente y={200} />
        <Card x={X_TARJETA} y={342} ancho={ANCHO_TARJETA} alto={104 + 214 * tabla}>
          <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 16, textAlign: "center", fontSize: 19, fontWeight: 600, letterSpacing: "0.03em", color: AZUL }}>Seleccioná el PLAN</div>
          {filas.map(([k, v], i) => {
            const fv = Math.min(1, Math.max(0, tabla * 7 - i));
            return (
              <div key={k} style={{ position: "absolute", left: 22, right: 22, top: 108 + i * 34, height: 34, borderBottom: "1px solid #E1E1E1", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13.5, color: C.appTexto, opacity: fv }}>
                <span style={{ fontWeight: 600 }}>{k}</span>
                <span>{v}</span>
              </div>
            );
          })}
        </Card>
        <Select x={SELECT_PLAN.x} y={SELECT_PLAN.y} ancho={SELECT_PLAN.ancho} etiqueta="Líneas de crédito" valor={valor} abierto={abierto} opciones={ORDEN_PLANES.map((p) => PLANES[p].nombre)} resaltado={resaltado} centrado />
      </div>
      <PrimaryButton cx={BOTON_ABAJO.x} cy={BOTON_ABAJO.y} texto="Siguiente" activo={siguiente} />
    </AppShell>
  );
};

// ---------- 5 y 6. Monto, cuotas, valor de cuota y forma de pago ----------
export const MONTO = { x: X_TARJETA + 16, y: 336, ancho: 318 };
export const CUOTAS = { x: X_TARJETA + 342, y: 336, ancho: 318 };
export const FORMA = { x: X_TARJETA + 22, y: 476, ancho: ANCHO_TARJETA - 44 };
export const BOTONES_DOBLES = { modificar: CX - 108, siguiente: CX + 108 };
export const PantallaMonto: React.FC<{
  monto: string;
  cuotas: string;
  enfoque?: "monto" | "cuotas";
  calcular: number;
  cuota: number;
  formaAbierta: number;
  formaValor?: string;
  resaltado?: number;
  siguiente: number;
}> = ({ monto, cuotas, enfoque, calcular, cuota, formaAbierta, formaValor, resaltado, siguiente }) => (
  <AppShell>
    <TarjetaCliente y={150} lapices={false} />
    <Card x={X_TARJETA} y={292} ancho={ANCHO_TARJETA} alto={118 + 150 * cuota}>
      <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 14, textAlign: "center", fontSize: 18, fontWeight: 600, letterSpacing: "0.03em", color: AZUL }}>{PLAN.nombre}</div>
    </Card>
    <InputField x={MONTO.x} y={MONTO.y} ancho={MONTO.ancho} etiqueta="Monto *" valor={monto} enfoque={enfoque === "monto"} cursor={enfoque === "monto"} ayuda={`Entre ${pesos(PLAN.capitalMin)} y ${pesos(CLIENTE.disponible)}`} />
    <InputField x={CUOTAS.x} y={CUOTAS.y} ancho={CUOTAS.ancho} etiqueta="Cuotas *" valor={cuotas} enfoque={enfoque === "cuotas"} cursor={enfoque === "cuotas"} ayuda={`Entre ${PLAN.cuotaMin} y ${PLAN.cuotaMax} cuotas`} />
    {cuota > 0 && (
      <>
        <div style={{ position: "absolute", left: X_TARJETA + 22, top: 404, width: ANCHO_TARJETA - 44, height: 54, borderRadius: 12, backgroundColor: C.appCuota, color: "#fff", textAlign: "center", opacity: cuota, scale: `1 ${0.8 + 0.2 * cuota}` }}>
          <div style={{ marginTop: 6, fontSize: 14.5 }}>Valor de cuota</div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{pesos(valorCuota(VENTA.monto, VENTA.cuotas))}</div>
        </div>
        <div style={{ opacity: cuota }}>
          <Select x={FORMA.x} y={FORMA.y} ancho={FORMA.ancho} etiqueta="Forma de pago" valor={formaValor} abierto={formaAbierta} opciones={[VENTA.formaDePago]} resaltado={resaltado} />
        </div>
      </>
    )}
    {cuota > 0.5 ? (
      <>
        <PrimaryButton cx={BOTONES_DOBLES.modificar} cy={BOTON_ABAJO.y} texto="Modificar Valores" estado="borde" />
        <PrimaryButton cx={BOTONES_DOBLES.siguiente} cy={BOTON_ABAJO.y} texto="Siguiente" activo={siguiente} />
      </>
    ) : (
      <PrimaryButton cx={BOTON_ABAJO.x} cy={BOTON_ABAJO.y} texto="Calcular Cuota" activo={calcular} />
    )}
  </AppShell>
);

// ---------- 7. Verificar los datos de contacto ----------
export const PantallaContacto: React.FC = () => (
  <AppShell>
    <TarjetaCliente y={196} lapices={false} monto={false} />
    <Card x={X_TARJETA} y={306} ancho={ANCHO_TARJETA} alto={168}>
      <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 18, textAlign: "center", fontSize: 18, fontWeight: 600, letterSpacing: "0.03em", color: AZUL }}>
        {CLIENTE.apellido} {CLIENTE.nombre}
      </div>
      <div style={{ position: "absolute", left: 18, top: 52, fontSize: 13.5, color: C.appTexto }}>Por favor, verificá que los datos de contacto ingresados sean correctos antes de continuar.</div>
    </Card>
    <InputField x={X_TARJETA + 16} y={398} ancho={318} etiqueta="Email *" valor={CLIENTE.email} />
    <InputField x={X_TARJETA + 342} y={398} ancho={318} etiqueta="Número de teléfono *" valor={CLIENTE.telefono} />
    <PrimaryButton cx={BOTON_ABAJO.x} cy={BOTON_ABAJO.y} texto="Siguiente" />
  </AppShell>
);

// ---------- 8. La venta ya puede ser validada ----------
export const PantallaLista: React.FC<{ giro: number }> = ({ giro }) => (
  <AppShell>
    <LogoApp cx={CX} y={150} ancho={150} />
    <IlustracionReloj cx={CX - 10} y={250} tam={130} giro={giro} />
    <div style={{ position: "absolute", left: CX - 300, width: 600, top: 432, textAlign: "center", fontSize: 14, lineHeight: 1.55, color: C.appTexto }}>
      <b>La venta ya puede ser validada desde la app de Prestapp.</b>
      <br />
      Solicitá al cliente que ingrese a la aplicación para completar el proceso de validación.
    </div>
    <PrimaryButton cx={BOTONES_DOBLES.modificar} cy={BOTON_ABAJO.y} texto="Verificar operación de venta" />
    <PrimaryButton cx={BOTONES_DOBLES.siguiente} cy={BOTON_ABAJO.y} texto="Volver al inicio" />
  </AppShell>
);

// ---------- 9. Venta registrada con éxito ----------
export const PantallaRegistrada: React.FC<{ toast: number; v: number }> = ({ toast, v }) => {
  const filas = [
    ["Fecha de vencimiento", VENTA.vencimiento],
    ["Importe de la operación", pesos(VENTA.monto)],
    ["N° de convenio", VENTA.convenio],
    ["N° de operación", VENTA.operacion],
  ];
  return (
    <AppShell>
      <Toast v={toast} />
      <IlustracionCelularCheck cx={CX} y={86} alto={170} texto="VENTA" v={v} />
      <div style={{ position: "absolute", left: CX - 210, top: 276, width: 420, height: 64, borderRadius: 32, backgroundColor: "#EFF7EC", display: "flex", alignItems: "center", gap: 14, padding: "0 22px", boxSizing: "border-box", opacity: v }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", border: `2.5px solid ${C.verde}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icono nombre="check" tam={20} color={C.verde} grosor={2.8} />
        </div>
        <div style={{ fontSize: 14, color: C.appTexto }}>Operación de Venta REGISTRADA con ÉXITO</div>
      </div>
      {filas.map(([k, val], i) => (
        <div key={k} style={{ position: "absolute", left: 66, right: 26, top: 372 + i * 30, height: 30, borderBottom: "1px solid #DCDCDC", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13.5, color: C.appTexto, opacity: Math.min(1, Math.max(0, v * 5 - i)) }}>
          <span style={{ fontWeight: 600 }}>{k}</span>
          <span style={{ fontWeight: 600 }}>{val}</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, width: 1440 + 46, top: 516, textAlign: "center", fontSize: 13.5, color: C.appTexto, opacity: v }}>
        Click <span style={{ color: C.appBoton }}>Aquí</span> para ver la solicitud
      </div>
      <div style={{ opacity: v }}>
        <PrimaryButton cx={CX} cy={566} texto="Volver al inicio" />
      </div>
    </AppShell>
  );
};

// ---------- Apertura de cuenta: datos del cliente ----------
export const CAMPOS_CLIENTE = {
  nombre: { x: X_TARJETA + 16, y: 244, ancho: 318 },
  apellido: { x: X_TARJETA + 342, y: 244, ancho: 318 },
  dni: { x: X_TARJETA + 16, y: 300, ancho: 206 },
  nacimiento: { x: X_TARJETA + 230, y: 300, ancho: 210 },
  sexo: { x: X_TARJETA + 448, y: 300, ancho: 212 },
  email: { x: X_TARJETA + 16, y: 356, ancho: 318 },
  telefono: { x: X_TARJETA + 342, y: 356, ancho: 318 },
};
export type ValoresCliente = { nombre: string; apellido: string; nacimiento: string; sexo: string; email: string; telefono: string };
export const PantallaDatosCliente: React.FC<{ val: ValoresCliente; enfoque?: keyof ValoresCliente }> = ({ val, enfoque }) => {
  const K = CAMPOS_CLIENTE;
  return (
    <AppShell>
      <Card x={X_TARJETA} y={188} ancho={ANCHO_TARJETA} alto={264}>
        <div style={{ position: "absolute", left: 0, width: ANCHO_TARJETA, top: 16, textAlign: "center", fontSize: 19, fontWeight: 600, letterSpacing: "0.03em", color: AZUL }}>Datos del cliente</div>
      </Card>
      <InputField {...K.nombre} etiqueta="Nombre *" valor={val.nombre} enfoque={enfoque === "nombre"} cursor={enfoque === "nombre"} />
      <InputField {...K.apellido} etiqueta="Apellido *" valor={val.apellido} enfoque={enfoque === "apellido"} cursor={enfoque === "apellido"} />
      <InputField {...K.dni} etiqueta="DNI *" valor={CLIENTE_NUEVO.dniTipeo} />
      <InputField {...K.nacimiento} etiqueta="Fecha de nacimiento *" valor={val.nacimiento} enfoque={enfoque === "nacimiento"} cursor={enfoque === "nacimiento"} icono="calendario" />
      <Select x={K.sexo.x} y={K.sexo.y} ancho={K.sexo.ancho} etiqueta="Sexo *" valor={val.sexo || undefined} />
      <InputField {...K.email} etiqueta="Email *" valor={val.email} enfoque={enfoque === "email"} cursor={enfoque === "email"} icono="mail" />
      <InputField
        {...K.telefono}
        etiqueta="Número de teléfono *"
        valor={val.telefono}
        enfoque={enfoque === "telefono"}
        cursor={enfoque === "telefono"}
        icono="telefono"
        ayuda={'El número debe ser ingresado incluyendo el código de área, pero sin el prefijo "0" y sin el prefijo "15".'}
      />
      <div style={{ position: "absolute", left: 0, width: 1440 + 46, top: 470, textAlign: "center", fontSize: 12.5, color: AZUL }}>Los campos con * son obligatorios.</div>
      <PrimaryButton cx={BOTON_ABAJO.x} cy={BOTON_ABAJO.y} texto="Validar" />
    </AppShell>
  );
};

// ---------- Mis ventas ----------
const COLUMNAS = [
  { t: "Estado", w: 62 },
  { t: "Fecha", w: 92 },
  { t: "Apellido y nombre", w: 190 },
  { t: "DNI", w: 92 },
  { t: "Plan", w: 132 },
  { t: "Monto venta", w: 112 },
  { t: "Monto arancel", w: 112 },
  { t: "Monto a cobrar", w: 116 },
  { t: "Fecha de cobro", w: 108 },
];
const ANCHO_TABLA = COLUMNAS.reduce((a, c) => a + c.w, 0);
const X_TABLA = CX - ANCHO_TABLA / 2;
const ALTO_FILA = 38;

const Tabla: React.FC<{ y: number; filas: FilaVenta[]; confirmadas: boolean }> = ({ y, filas, confirmadas }) => (
  <div style={{ position: "absolute", left: X_TABLA - 30, top: y, width: ANCHO_TABLA + 60, height: 40 + filas.length * ALTO_FILA + 14, backgroundColor: "#fff", boxShadow: "0 1px 4px rgba(0,0,0,0.16)", borderRadius: 4 }}>
    <div style={{ position: "absolute", left: 30, top: 0, width: ANCHO_TABLA, height: 40, backgroundColor: "#E6E6E6", display: "flex", alignItems: "center" }}>
      {COLUMNAS.map((c) => (
        <div key={c.t} style={{ width: c.w, paddingLeft: 8, fontSize: 13, color: AZUL, whiteSpace: "nowrap" }}>
          {c.t}
        </div>
      ))}
    </div>
    {filas.map((r, i) => {
      const plan = PLANES[r.plan];
      const arancel = r.monto * plan.arancel;
      const celdas = [r.fecha, r.nombre, r.dni, plan.nombre, pesos(r.monto), pesos(arancel), pesos(r.monto - arancel), sumarDias(r.fecha, plan.plazoPagoDias)];
      return (
        <div key={i} style={{ position: "absolute", left: 30, top: 40 + i * ALTO_FILA, width: ANCHO_TABLA, height: ALTO_FILA, borderBottom: "1px solid #E4E4E4", display: "flex", alignItems: "center" }}>
          <div style={{ width: COLUMNAS[0].w, paddingLeft: 12 }}>
            {confirmadas ? (
              <div style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: "#1E7B34", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icono nombre="check" tam={14} color="#fff" grosor={3} />
              </div>
            ) : (
              <Icono nombre="alerta" tam={21} color="#C9A21A" grosor={2} />
            )}
          </div>
          {celdas.map((c, k) => (
            <div key={k} style={{ width: COLUMNAS[k + 1].w, paddingLeft: 8, fontSize: 12, color: "#3A3A44", whiteSpace: "nowrap", overflow: "hidden" }}>
              {c}
            </div>
          ))}
        </div>
      );
    })}
  </div>
);

const Refrescar: React.FC<{ x: number; y: number; pulso?: number }> = ({ x, y, pulso = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 100, height: 30, borderRadius: 15, backgroundColor: AZUL, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontSize: 13, fontWeight: 700, boxShadow: pulso ? `0 0 0 ${6 * pulso}px rgba(78,193,72,${0.5 * (1 - pulso / 2)})` : "0 2px 4px rgba(0,0,0,0.2)" }}>
    <Icono nombre="refrescar" tam={15} color="#fff" grosor={2.4} />
    Refrescar
  </div>
);

export const REFRESCAR = { x: X_TABLA + ANCHO_TABLA - 100 + 30, y: 126 };
export const Y_HISTORIAL = 152 + 40 + VENTAS_PENDIENTES.length * ALTO_FILA + 14 + 40;
export const PantallaMisVentas: React.FC<{ scroll: number; tooltip: number; pulso: number; v: number }> = ({ scroll, tooltip, pulso, v }) => (
  <AppShell titulo="Mis ventas" activo={1} tooltip={{ texto: "Mis ventas", v: tooltip }}>
    <div style={{ position: "absolute", inset: 0, translate: `0px ${-scroll}px`, opacity: v }}>
      <div style={{ position: "absolute", left: 78, right: 38, top: 72, height: Y_HISTORIAL - 72 - 14, backgroundColor: "#F7F7F7", boxShadow: "0 1px 4px rgba(0,0,0,0.12)" }} />
      <div style={{ position: "absolute", left: 46, width: 1394, top: 92, textAlign: "center", fontSize: 18, fontWeight: 600, color: AZUL }}>Tienes ventas pendientes de confirmar</div>
      <Refrescar x={REFRESCAR.x} y={REFRESCAR.y} pulso={pulso} />
      <Tabla y={170} filas={VENTAS_PENDIENTES} confirmadas={false} />
      <div style={{ position: "absolute", left: 78, right: 38, top: Y_HISTORIAL, height: 560, backgroundColor: "#F7F7F7", boxShadow: "0 1px 4px rgba(0,0,0,0.12)" }} />
      <div style={{ position: "absolute", left: 46, width: 1394, top: Y_HISTORIAL + 22, textAlign: "center", fontSize: 18, fontWeight: 600, color: AZUL }}>Tu historial de ventas</div>
      <Refrescar x={REFRESCAR.x} y={Y_HISTORIAL + 56} />
      <Tabla y={Y_HISTORIAL + 100} filas={VENTAS_HISTORIAL} confirmadas />
    </div>
  </AppShell>
);

// ---------- Simulador ----------
export const SIM = { select: { x: CX - 210, y: 220, ancho: 420 }, monto: { x: CX - 245, y: 296, ancho: 210 }, cuotas: { x: CX + 35, y: 296, ancho: 210 } };
export const PantallaSimulador: React.FC<{
  tooltip: number;
  abierto: number;
  resaltado?: number;
  plan?: string;
  monto: string;
  cuotas: string;
  enfoque?: "monto" | "cuotas";
  resultado: number;
  cuotaValor: number;
  fecha: string;
}> = ({ tooltip, abierto, resaltado, plan, monto, cuotas, enfoque, resultado, cuotaValor, fecha }) => (
  <AppShell titulo="Simulador" activo={2} tooltip={{ texto: "Simulador", v: tooltip }}>
    <div style={{ position: "absolute", left: CX - 300, width: 600, top: 102, textAlign: "center", fontSize: 30, lineHeight: 1.2, color: AZUL }}>Completá para iniciar la simulación</div>
    <div style={{ position: "absolute", left: CX - 300, width: 600, top: 186, textAlign: "center", fontSize: 12.5, color: AZUL }}>{fecha}</div>
    <InputField {...SIM.monto} etiqueta="Monto *" valor={monto} enfoque={enfoque === "monto"} cursor={enfoque === "monto"} />
    <InputField {...SIM.cuotas} etiqueta="Cuotas *" valor={cuotas} enfoque={enfoque === "cuotas"} cursor={enfoque === "cuotas"} />
    <div style={{ position: "absolute", left: 46, right: 0, top: 384, height: 1, backgroundColor: "#DCDCDC" }} />
    {resultado > 0 && (
      <div style={{ position: "absolute", left: CX - 245, top: 410, width: 490, height: 58, borderRadius: 12, backgroundColor: C.appCuota, color: "#fff", textAlign: "center", opacity: resultado, scale: `1 ${0.8 + 0.2 * resultado}` }}>
        <div style={{ marginTop: 7, fontSize: 14.5 }}>Valor de cuota</div>
        <div style={{ fontSize: 19, fontWeight: 700 }}>{pesos(cuotaValor)}</div>
      </div>
    )}
    <Select x={SIM.select.x} y={SIM.select.y} ancho={SIM.select.ancho} etiqueta="Seleccione línea de crédito" valor={plan} abierto={abierto} opciones={ORDEN_PLANES.map((p) => PLANES[p].nombre)} resaltado={resaltado} />
  </AppShell>
);

import React from "react";
import { useCurrentFrame } from "remotion";
import { CLIENTE, CLIENTE_NUEVO, FECHA_SIMULADOR, SIMULACION, VENTA } from "../config/datos";
import { ORDEN_PLANES, PLANES, valorCuota } from "../config/planes";
import { CX, yIconoLateral } from "../componentes/AppUI";
import { Icono, type NombreIcono } from "../componentes/Iconos";
import { ConVerde } from "../componentes/Textos";
import {
  BOTON_ABAJO,
  BOTONES_DOBLES,
  BUSCADOR,
  CAMPOS_CLIENTE,
  CUOTAS,
  FLECHA,
  FORMA,
  MONTO,
  PantallaAprobado,
  PantallaBuscar,
  PantallaContacto,
  PantallaDatosCliente,
  PantallaLista,
  PantallaMisVentas,
  PantallaMonto,
  PantallaPlan,
  PantallaRegistrada,
  PantallaSimulador,
  REFRESCAR,
  SELECT_PLAN,
  SIM,
  SUBE_PLAN,
  Y_HISTORIAL,
  yOpcionPlan,
} from "../pantallas/Web";
import { CelCompras, CelFirma, CelInicio, COMPRA, CONFIRMAR, VALIDAR } from "../pantallas/Celular";
import { C, JAKARTA, NUNITO, tipear, tramo } from "../estilo";
import type { PasoEscena } from "./Capitulo";

const PLUS = PLANES.plus.nombre;
const iPlus = ORDEN_PLANES.indexOf("plus");
const montoTexto = (n: number) => "$" + n.toLocaleString("es-AR");
const centro = (c: { x: number; y: number; ancho: number }, alto = 44) => ({ x: c.x + c.ancho / 2, y: c.y + alto / 2 });
const yOpcionForma = FORMA.y + 50 + 4 + 18;

// ======================= CAPÍTULO 01 · NUEVA VENTA =======================
export const cap01: PasoEscena[] = [
  {
    dur: 200,
    caption: { chip: "PASO 1", titulo: "Ingresá el *DNI* del cliente", apoyo: "Escribilo en el buscador y tocá la flecha verde." },
    pantalla: (f) => <PantallaBuscar dni={tipear(CLIENTE.dniTipeo, f, 46)} cursor={f >= 40 && f < 100} flecha={tramo(f, 70, 78)} />,
    cam: [{ en: 0, z: 1 }, { en: 26, z: 1.25, foco: [CX, 374] }],
    cursor: [{ en: 18, x: 900, y: 560 }, { en: 40, x: BUSCADOR.x + 220, y: 374, click: true }, { en: 96, x: FLECHA.x, y: FLECHA.y, click: true }],
  },
  {
    dur: 200,
    caption: { chip: "PASO 2", titulo: "Cliente *aprobado*", apoyo: "Vas a ver el monto que tiene disponible. Tocá *Continuar con la Venta*." },
    pantalla: (f) => <PantallaAprobado v={tramo(f, 8, 34)} />,
    cam: [{ en: 0, z: 1.15, foco: [CX, 420] }, { en: 26, z: 1.25, foco: [CX, 460] }, { en: 112, z: 1.2, foco: [CX, 560] }],
    cursor: [{ en: 0, x: FLECHA.x, y: FLECHA.y }, { en: 120, x: CX + 60, y: 600 }, { en: 150, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y, click: true }],
    montos: true,
  },
  {
    dur: 170,
    caption: { chip: "PASO 3", titulo: "Seleccioná el *plan*", apoyo: "Abrí *Líneas de crédito* para ver los planes." },
    pantalla: (f) => (
      <PantallaPlan
        abierto={f < 108 ? tramo(f, 44, 54) : 1 - tramo(f, 108, 114)}
        resaltado={f >= 64 ? (f >= 86 ? iPlus : 0) : undefined}
        valor={f >= 110 ? PLUS : undefined}
        subir={0}
        tabla={0}
        siguiente={0}
      />
    ),
    cam: [{ en: 0, z: 1 }, { en: 20, z: 1.22, foco: [CX, 430] }],
    cursor: [{ en: 0, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y }, { en: 42, x: CX + 120, y: SELECT_PLAN.y + 22, click: true }, { en: 66, x: CX + 60, y: yOpcionPlan(0) }, { en: 88, x: CX + 40, y: yOpcionPlan(iPlus) }, { en: 108, x: CX + 40, y: yOpcionPlan(iPlus), click: true }],
    montos: true,
  },
  {
    dur: 300,
    caption: {
      chip: "PASO 4",
      titulo: "Elegí con qué *plan* vas a hacer la venta",
      apoyo: "Seleccioná el plan, revisá sus condiciones y tocá *Siguiente*.",
      cartel: "Los pasos son los mismos para *PRESTAPP 0%* y *PRESTAPP PLUS*; solo cambian las condiciones de cada plan.",
      cartelDesde: 90,
    },
    pantalla: (f) => <PantallaPlan abierto={0} valor={PLUS} subir={tramo(f, 8, 32)} tabla={tramo(f, 18, 58)} siguiente={tramo(f, 40, 50)} />,
    cam: [{ en: 0, z: 1.22, foco: [CX, 430] }, { en: 14, z: 1.22, foco: [CX, 400] }, { en: 220, z: 1.18, foco: [CX, 520] }],
    cursor: [{ en: 0, x: CX + 40, y: yOpcionPlan(iPlus) }, { en: 60, x: CX + 280, y: 500 - SUBE_PLAN }, { en: 250, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y, click: true }],
    montos: true,
  },
  {
    dur: 270,
    caption: { chip: "PASO 5", titulo: "Ingresá *monto y cuotas*", apoyo: "Tocá *Calcular Cuota* para ver el valor de cada cuota. Con *Modificar Valores* podés cambiarlos." },
    pantalla: (f) => (
      <PantallaMonto
        monto={tipear(montoTexto(VENTA.monto), f, 30)}
        cuotas={tipear(String(VENTA.cuotas), f, 74)}
        enfoque={f >= 24 && f < 68 ? "monto" : f >= 68 && f < 110 ? "cuotas" : undefined}
        calcular={tramo(f, 84, 92)}
        cuota={tramo(f, 112, 128)}
        formaAbierta={0}
        siguiente={0}
      />
    ),
    cam: [{ en: 0, z: 1.15, foco: [CX, 420] }, { en: 14, z: 1.25, foco: [CX, 380] }, { en: 104, z: 1.2, foco: [CX, 500] }],
    cursor: [
      { en: 0, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y },
      { en: 24, x: centro(MONTO).x, y: centro(MONTO).y, click: true },
      { en: 68, x: centro(CUOTAS).x, y: centro(CUOTAS).y, click: true },
      { en: 108, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y, click: true },
      { en: 190, x: BOTONES_DOBLES.modificar, y: BOTON_ABAJO.y },
    ],
    montos: true,
  },
  {
    dur: 210,
    caption: { chip: "PASO 6", titulo: "Elegí la *forma de pago*", apoyo: "Seleccioná *Pago Voluntario* y tocá *Siguiente*." },
    pantalla: (f) => (
      <PantallaMonto
        monto={montoTexto(VENTA.monto)}
        cuotas={String(VENTA.cuotas)}
        calcular={1}
        cuota={1}
        formaAbierta={f < 70 ? tramo(f, 30, 40) : 1 - tramo(f, 70, 76)}
        resaltado={f >= 50 ? 0 : undefined}
        formaValor={f >= 72 ? VENTA.formaDePago : undefined}
        siguiente={tramo(f, 78, 88)}
      />
    ),
    cam: [{ en: 0, z: 1.2, foco: [CX, 500] }, { en: 20, z: 1.25, foco: [CX, 520] }],
    cursor: [
      { en: 0, x: BOTONES_DOBLES.modificar, y: BOTON_ABAJO.y },
      { en: 28, x: CX + 200, y: FORMA.y + 22, click: true },
      { en: 52, x: CX - 80, y: yOpcionForma },
      { en: 70, x: CX - 80, y: yOpcionForma, click: true },
      { en: 130, x: BOTONES_DOBLES.siguiente, y: BOTON_ABAJO.y, click: true },
    ],
    montos: true,
  },
  {
    dur: 240,
    caption: { chip: "PASO 7", titulo: "Verificá los *datos de contacto*", apoyo: "Revisá que el email y el teléfono estén bien: ahí el cliente recibe la confirmación de la compra." },
    pantalla: () => <PantallaContacto />,
    cam: [{ en: 0, z: 1.25, foco: [CX, 410] }, { en: 170, z: 1.2, foco: [CX, 520] }],
    cursor: [{ en: 0, x: BOTONES_DOBLES.siguiente, y: BOTON_ABAJO.y }, { en: 50, x: CX - 170, y: 420 }, { en: 100, x: CX + 170, y: 420 }, { en: 200, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y, click: true }],
    montos: true,
  },
  {
    dur: 220,
    caption: { chip: "PASO 8", titulo: "Lista para *validar*", apoyo: "Pedile al cliente que valide la compra desde la app de Prestapp. Todavía no toques nada." },
    pantalla: (f) => <PantallaLista giro={f * 3} />,
    cam: [{ en: 0, z: 1.2, foco: [CX, 450] }],
    cursor: [{ en: 0, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y }, { en: 60, x: CX + 220, y: 560 }],
  },
];

// ======================= CAPÍTULO 02 · VALIDACIÓN EN EL CELULAR =======================
export const cap02: PasoEscena[] = [
  {
    dur: 200,
    caption: { chip: "PASO 1", titulo: "Tocá *Validar*", apoyo: "En el inicio de la app de Prestapp aparece la compra pendiente de validar." },
    pantalla: (f) => <CelInicio resalte={tramo(f, 30, 46) * (1 - tramo(f, 150, 170))} />,
    toques: [{ x: VALIDAR.x, y: VALIDAR.y, en: 120 }],
  },
  {
    dur: 190,
    caption: { chip: "PASO 2", titulo: "Elegí la *compra*", apoyo: "En Compras pendientes, tocá la compra que acabás de cargar." },
    pantalla: (f) => <CelCompras resalte={tramo(f, 24, 40)} />,
    toques: [{ x: COMPRA.x, y: COMPRA.y, en: 120 }],
    barraAzul: true,
    montos: true,
  },
  {
    dur: 280,
    caption: { chip: "PASO 3", titulo: "*Firmá* y confirmá", apoyo: "Firmá con el dedo, tal como aparece en tu DNI, y tocá el botón verde." },
    pantalla: (f) => <CelFirma trazo={tramo(f, 30, 140, (t) => t)} boton={tramo(f, 140, 152)} />,
    toques: [{ x: CONFIRMAR.x, y: CONFIRMAR.y, en: 200 }],
    barraAzul: true,
  },
];

// ======================= CAPÍTULO 03 · CONFIRMÁ LA VENTA =======================
export const cap03: PasoEscena[] = [
  {
    dur: 200,
    caption: { chip: "PASO 1", titulo: "Verificá la *operación*", apoyo: "Una vez que el cliente firmó, presioná *Verificar operación de venta*." },
    pantalla: (f) => <PantallaLista giro={f * 3} />,
    cam: [{ en: 0, z: 1 }, { en: 30, z: 1.2, foco: [CX, 540] }],
    cursor: [{ en: 20, x: CX + 260, y: 420 }, { en: 120, x: BOTONES_DOBLES.modificar, y: BOTON_ABAJO.y, click: true }],
  },
  {
    dur: 250,
    caption: { chip: "PASO 2", titulo: "Venta *registrada*", apoyo: "Listo: la venta quedó confirmada. Podés ver la solicitud o volver al inicio." },
    pantalla: (f) => <PantallaRegistrada toast={tramo(f, 8, 20) * (1 - tramo(f, 200, 214))} v={tramo(f, 12, 46)} />,
    cam: [{ en: 0, z: 1 }],
    cursor: [{ en: 0, x: BOTONES_DOBLES.modificar, y: BOTON_ABAJO.y }, { en: 140, x: CX - 30, y: 524 }],
    montos: true,
  },
];

// ======================= CAPÍTULO 04 · APERTURA DE CUENTA =======================
const RESULTADOS: { icono: NombreIcono; color: string; titulo: string; texto: string }[] = [
  { icono: "check", color: C.verde, titulo: "Aprobado", texto: "Se muestra el monto disponible y la venta continúa." },
  { icono: "prohibido", color: "#F2A541", titulo: "No autorizado", texto: "Sin capacidad crediticia: el cliente no puede operar." },
  { icono: "refrescar", color: "#7FA7FF", titulo: "Rechazado", texto: "Hay que ingresar los datos nuevamente." },
];
const Resultados: React.FC = () => {
  const f = useCurrentFrame();
  const cartel = tramo(f, 200, 220);
  const fuera = tramo(f, 368, 380);
  return (
    <div style={{ position: "absolute", left: 760, top: 210, width: 1040, opacity: 1 - fuera }}>
      {RESULTADOS.map((r, i) => {
        const v = tramo(f, 24 + i * 40, 44 + i * 40);
        return (
          <div key={r.titulo} style={{ display: "flex", alignItems: "center", gap: 30, marginBottom: 26, padding: "26px 34px", borderRadius: 26, backgroundColor: "rgba(255,255,255,0.07)", border: "1.5px solid rgba(255,255,255,0.16)", opacity: v, translate: `${(1 - v) * 60}px 0px` }}>
            <div style={{ width: 84, height: 84, borderRadius: "50%", border: `3px solid ${r.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icono nombre={r.icono} tam={46} color={r.color} grosor={2.4} dibujo={tramo(f, 30 + i * 40, 56 + i * 40)} />
            </div>
            <div>
              <div style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 42, color: r.color }}>{r.titulo}</div>
              <div style={{ marginTop: 4, fontFamily: NUNITO, fontWeight: 600, fontSize: 30, color: C.apoyo }}>{r.texto}</div>
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 18, padding: "24px 32px", borderRadius: 22, backgroundColor: "rgba(78,193,72,0.14)", border: `2px solid ${C.verde}`, fontFamily: NUNITO, fontWeight: 700, fontSize: 32, lineHeight: 1.35, color: C.blanco, opacity: cartel, translate: `0px ${(1 - cartel) * 20}px` }}>
        <ConVerde texto="Si el cliente queda *aprobado*, la venta sigue igual que en el capítulo 01." />
      </div>
    </div>
  );
};

export const cap04: PasoEscena[] = [
  {
    dur: 240,
    caption: { chip: "PASO 1", titulo: "Cliente *no encontrado*", apoyo: "Si nunca compró con Prestapp, el buscador te avisa. Tocá *Agregar Cliente*." },
    pantalla: (f) => (
      <PantallaBuscar dni={tipear(CLIENTE_NUEVO.dniTipeo, f, 36)} cursor={f >= 30 && f < 90} flecha={tramo(f, 60, 68)} alerta={{ dni: CLIENTE_NUEVO.dni, v: tramo(f, 96, 110) }} agregar={tramo(f, 104, 116)} />
    ),
    cam: [{ en: 0, z: 1 }, { en: 16, z: 1.22, foco: [CX, 420] }],
    cursor: [{ en: 10, x: 900, y: 600 }, { en: 30, x: BUSCADOR.x + 220, y: 374, click: true }, { en: 86, x: FLECHA.x, y: FLECHA.y, click: true }, { en: 180, x: CX, y: 560, click: true }],
  },
  {
    dur: 400,
    caption: { chip: "PASO 2", titulo: "Completá sus *datos*", apoyo: "El teléfono va con código de área, sin el 0 y sin el 15. Después tocá *Validar*." },
    pantalla: (f) => (
      <PantallaDatosCliente
        val={{
          nombre: tipear(CLIENTE_NUEVO.nombre, f, 26),
          apellido: tipear(CLIENTE_NUEVO.apellido, f, 60),
          nacimiento: tipear(CLIENTE_NUEVO.nacimiento, f, 98, 2),
          sexo: f >= 142 ? CLIENTE_NUEVO.sexo : "",
          email: tipear(CLIENTE_NUEVO.email, f, 166, 2),
          telefono: tipear(CLIENTE_NUEVO.telefono, f, 226, 2),
        }}
        enfoque={f >= 20 && f < 54 ? "nombre" : f >= 54 && f < 92 ? "apellido" : f >= 92 && f < 132 ? "nacimiento" : f >= 160 && f < 220 ? "email" : f >= 220 && f < 290 ? "telefono" : undefined}
      />
    ),
    cam: [{ en: 0, z: 1.25, foco: [CX, 300] }, { en: 150, z: 1.25, foco: [CX, 400] }, { en: 320, z: 1.18, foco: [CX, 520] }],
    cursor: [
      { en: 0, x: CX, y: 560 },
      { en: 20, ...centro(CAMPOS_CLIENTE.nombre), click: true },
      { en: 54, ...centro(CAMPOS_CLIENTE.apellido), click: true },
      { en: 92, ...centro(CAMPOS_CLIENTE.nacimiento), click: true },
      { en: 134, ...centro(CAMPOS_CLIENTE.sexo), click: true },
      { en: 160, ...centro(CAMPOS_CLIENTE.email), click: true },
      { en: 220, ...centro(CAMPOS_CLIENTE.telefono), click: true },
      { en: 350, x: BOTON_ABAJO.x, y: BOTON_ABAJO.y, click: true },
    ],
  },
  {
    dur: 380,
    caption: { chip: "PASO 3", titulo: "Tres *resultados* posibles", apoyo: "Después de tocar Validar, el sistema responde con uno de estos estados." },
    derecha: () => <Resultados />,
  },
];

// ======================= CAPÍTULO 05 · MIS VENTAS =======================
const yEtiqueta = yIconoLateral(1);
export const cap05: PasoEscena[] = [
  {
    dur: 280,
    caption: { chip: "MIS VENTAS", titulo: "Ventas *pendientes*", apoyo: "Desde *Mis ventas* ves las ventas pendientes de confirmar. Con *Refrescar* actualizás la lista." },
    pantalla: (f) =>
      f < 46 ? (
        <PantallaBuscar dni="" lateral={{ activo: 1, tooltip: { texto: "Mis ventas", v: tramo(f, 26, 34) } }} />
      ) : (
        <PantallaMisVentas scroll={0} tooltip={1 - tramo(f, 90, 100)} pulso={f > 130 && f < 200 ? (Math.sin(((f - 130) / 18) * Math.PI) + 1) / 2 : 0} v={tramo(f, 46, 60)} />
      ),
    cam: [{ en: 0, z: 1 }, { en: 60, z: 1.15, foco: [CX, 250] }, { en: 112, z: 1.3, foco: [1120, 250] }, { en: 210, z: 1.15, foco: [CX, 250] }],
    cursor: [{ en: 10, x: 400, y: 300 }, { en: 36, x: 23, y: yEtiqueta, click: true }, { en: 130, x: REFRESCAR.x + 50, y: REFRESCAR.y + 15 }],
    montos: true,
  },
  {
    dur: 240,
    caption: { chip: "MIS VENTAS", titulo: "Tu *historial*", apoyo: "Más abajo está todo tu historial de ventas confirmadas." },
    pantalla: (f) => <PantallaMisVentas scroll={(Y_HISTORIAL - 62) * tramo(f, 20, 80)} tooltip={0} pulso={0} v={1} />,
    cam: [{ en: 0, z: 1.15, foco: [CX, 250] }, { en: 30, z: 1.15, foco: [CX, 330] }],
    montos: true,
  },
];

// ======================= CAPÍTULO 06 · SIMULADOR =======================
const iSim = ORDEN_PLANES.indexOf(SIMULACION.plan);
export const cap06: PasoEscena[] = [
  {
    dur: 400,
    caption: { chip: "SIMULADOR", titulo: "Simulá *montos y cuotas*", apoyo: "Usá el simulador para conocer montos y cuotas antes de confirmar una venta." },
    pantalla: (f) =>
      f < 44 ? (
        <PantallaBuscar dni="" lateral={{ activo: 2, tooltip: { texto: "Simulador", v: tramo(f, 24, 32) } }} />
      ) : (
        <PantallaSimulador
          tooltip={1 - tramo(f, 80, 90)}
          abierto={f < 100 ? tramo(f, 64, 74) : 1 - tramo(f, 100, 106)}
          resaltado={f >= 84 ? iSim : undefined}
          plan={f >= 102 ? PLANES[SIMULACION.plan].nombre : undefined}
          monto={tipear(montoTexto(SIMULACION.monto), f, 128)}
          cuotas={tipear(String(SIMULACION.cuotas), f, 170)}
          enfoque={f >= 122 && f < 164 ? "monto" : f >= 164 && f < 186 ? "cuotas" : undefined}
          resultado={tramo(f, 184, 200)}
          cuotaValor={valorCuota(SIMULACION.monto, SIMULACION.cuotas)}
          fecha={FECHA_SIMULADOR}
        />
      ),
    cam: [{ en: 0, z: 1 }, { en: 54, z: 1.22, foco: [CX, 290] }, { en: 176, z: 1.18, foco: [CX, 360] }],
    cursor: [
      { en: 10, x: 400, y: 300 },
      { en: 34, x: 23, y: yIconoLateral(2), click: true },
      { en: 62, x: CX + 120, y: SIM.select.y + 22, click: true },
      { en: 86, x: CX + 40, y: SIM.select.y + 72 + iSim * 36 },
      { en: 100, x: CX + 40, y: SIM.select.y + 72 + iSim * 36, click: true },
      { en: 122, ...centro(SIM.monto), click: true },
      { en: 164, ...centro(SIM.cuotas), click: true },
      { en: 240, x: CX + 280, y: 500 },
    ],
    montos: true,
  },
];

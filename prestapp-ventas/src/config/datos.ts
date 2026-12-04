// Datos FICTICIOS del tutorial (siempre los mismos en todo el video). Nunca datos reales.

export const COMERCIO = { nombre: "COMERCIO DEMO", cuit: "30-00000000-0" };

export const CLIENTE = {
  nombre: "JUAN",
  apellido: "PÉREZ",
  nombreCompleto: "JUAN PÉREZ",
  dni: "30.123.456",
  dniTipeo: "30123456",
  telefono: "+54 9 343 555-0101",
  email: "juan.perez@email.com",
  disponible: 350000,
};

export const CLIENTE_NUEVO = {
  nombre: "LAURA",
  apellido: "GÓMEZ",
  dni: "35.987.654",
  dniTipeo: "35987654",
  nacimiento: "12/03/1990",
  sexo: "Femenino",
  telefono: "3435550202",
  email: "laura.gomez@email.com",
  disponible: 250000,
};

// La venta del recorrido (capítulos 01 a 03).
export const VENTA = {
  monto: 150000,
  cuotas: 12,
  formaDePago: "Pago Voluntario",
  fecha: "04/12/2026",
  vencimiento: "2027-01-10",
  convenio: "1234",
  operacion: "56789",
};

// Simulador (capítulo 06).
export const SIMULACION = { plan: "cero" as const, monto: 60000, cuotas: 6 };

export const FECHA_SIMULADOR = "04 de diciembre de 2026";

export const LEYENDA = "Datos y montos de ejemplo";

// Mis ventas: filas inventadas. Arancel y fecha de cobro se calculan con las condiciones de cada plan (planes.ts).
export type FilaVenta = { fecha: string; nombre: string; dni: string; plan: "cero" | "plus"; monto: number };
export const VENTAS_PENDIENTES: FilaVenta[] = [
  { fecha: "04/12/2026", nombre: "PÉREZ JUAN", dni: "30123456", plan: "plus", monto: 150000 },
  { fecha: "03/12/2026", nombre: "FERNÁNDEZ SOFÍA", dni: "38456120", plan: "cero", monto: 45000 },
  { fecha: "02/12/2026", nombre: "RODRÍGUEZ MARTÍN", dni: "33789654", plan: "plus", monto: 80000 },
  { fecha: "01/12/2026", nombre: "LÓPEZ CAMILA", dni: "41235987", plan: "cero", monto: 22500 },
];
export const VENTAS_HISTORIAL: FilaVenta[] = [
  { fecha: "28/11/2026", nombre: "GARCÍA LUCAS", dni: "36541278", plan: "cero", monto: 30000 },
  { fecha: "26/11/2026", nombre: "MARTÍNEZ VALENTINA", dni: "40112233", plan: "plus", monto: 120000 },
  { fecha: "21/11/2026", nombre: "SOSA DIEGO", dni: "29874561", plan: "cero", monto: 15000 },
  { fecha: "18/11/2026", nombre: "ROMERO JULIETA", dni: "37965412", plan: "plus", monto: 200000 },
  { fecha: "14/11/2026", nombre: "ACOSTA NICOLÁS", dni: "34521876", plan: "cero", monto: 60000 },
  { fecha: "10/11/2026", nombre: "BENÍTEZ CAROLINA", dni: "39654781", plan: "plus", monto: 95000 },
  { fecha: "05/11/2026", nombre: "TORRES FEDERICO", dni: "31478523", plan: "cero", monto: 42000 },
];

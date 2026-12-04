// Planes que se muestran en el video (solo estos dos) y sus condiciones.
// ⚠️ Revisar: los valores de cuota y el arancel del plan 0% son ILUSTRATIVOS. Corregilos acá y el video se actualiza solo.

export type IdPlan = "cero" | "plus";

export const PLANES: Record<IdPlan, { nombre: string; capitalMin: number; arancel: number; cuotaMin: number; cuotaMax: number; plazoPagoDias: number }> = {
  cero: { nombre: "PRESTAPP 0%", capitalMin: 1000, arancel: 0.119, cuotaMin: 1, cuotaMax: 24, plazoPagoDias: 7 },
  plus: { nombre: "PRESTAPP PLUS", capitalMin: 1000, arancel: 0, cuotaMin: 1, cuotaMax: 24, plazoPagoDias: 7 },
};

// Orden en el desplegable "Líneas de crédito".
export const ORDEN_PLANES: IdPlan[] = ["cero", "plus"];

// Valor de cuota ILUSTRATIVO: monto / cuotas (la app real usa su propia fórmula).
export const valorCuota = (monto: number, cuotas: number) => monto / cuotas;

export const pesos = (n: number) =>
  "$ " + n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const porcentaje = (p: number) => `${(p * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })}%`;

// Fecha de cobro = fecha de venta + plazo de pago del plan.
export const sumarDias = (fecha: string, dias: number) => {
  const [d, m, a] = fecha.split("/").map(Number);
  const x = new Date(Date.UTC(a, m - 1, d + dias));
  return `${String(x.getUTCDate()).padStart(2, "0")}/${String(x.getUTCMonth() + 1).padStart(2, "0")}/${x.getUTCFullYear()}`;
};

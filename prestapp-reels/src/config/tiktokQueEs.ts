/**
 * CONFIGURACIÓN — TikTok "¿Qué es Prestapp?" (1080x1920, 30 fps, 24 s)
 *
 * Todos los textos, tiempos y colores del video están acá (no en los componentes).
 * - Lo que va entre *asteriscos* sale en verde (una sola idea por titular) y se subraya al aparecer.
 * - "\n" = salto de línea.
 * - Tiempos en CUADROS a 30 fps (30 cuadros = 1 segundo). La música va a 120 BPM: 1 tiempo = 15 cuadros,
 *   así que los cambios de escena caen siempre sobre un tiempo de la canción.
 * - Sin voz en off: el video se entiende solo con los titulares (no hay subtítulos de voz).
 */

export const FPS = 30;
export const CUADROS_POR_TIEMPO = 15; // 120 BPM

// ---------------------------------------------------------------- colores
export const COLORES = {
  azulPrestapp: "#283B96",
  azulNoche: "#1A2466",
  tinta: "#121845",
  verde: "#50B948",
  verdeClaro: "#7DD36F",
  azulSuave: "#C9D0F0",
  blanco: "#FFFFFF",
};

// ---------------------------------------------------------------- zonas seguras de TikTok
// Arriba 160 px, abajo 450 px, derecha 140 px. Todo el texto importante va dentro de este rectángulo.
export const AREA_SEGURA = { x0: 60, x1: 940, y0: 160, y1: 1470 };
/** Eje vertical común de TODO el diseño (títulos, celular, chips, logo): centro del área segura. */
export const EJE_X = (AREA_SEGURA.x0 + AREA_SEGURA.x1) / 2; // 500

// Grilla vertical fija (igual en todas las escenas, para que nada quede desalineado).
export const GRILLA = {
  etiqueta: 196, // chip chico arriba del título
  titulo: 272, // primera línea del título
  celular: 640, // borde superior del celular
};

// ---------------------------------------------------------------- escenas
export const ESCENAS = {
  gancho: { desde: 0, dur: 60 },
  queEs: { desde: 60, dur: 90 },
  cuotas: { desde: 150, dur: 120 },
  qr: { desde: 270, dur: 90 },
  servicios: { desde: 360, dur: 90 },
  rendimientos: { desde: 450, dur: 90 },
  resumen: { desde: 540, dur: 90 },
  cierre: { desde: 630, dur: 90 },
};
export const DURACION = 720;
/** Últimos cuadros del cierre que vuelven al fondo y al celular de la escena 1 (loop). */
export const CUADROS_LOOP = 10;

// ---------------------------------------------------------------- textos de cada escena
export const TEXTOS = {
  gancho: { titulo: "¿Qué es\n*Prestapp*?", bajada: "Te lo explico en 20 segundos" /* + flecha animada (sin emoji en el diseño) */ },
  queEs: { etiqueta: "BILLETERA VIRTUAL", titulo: "Una *billetera\nvirtual*\nde Entre Ríos" },
  cuotas: {
    etiqueta: "COMPRAS",
    titulo: "Comprá en\n*cuotas con DNI*",
    bajada: "en comercios adheridos",
    // Datos FICTICIOS de la pantalla del cliente.
    nombreCliente: "JUAN PÉREZ",
    disponible: "$350.000",
  },
  qr: { etiqueta: "PAGAR CON QR · TRANSFERENCIAS", titulo: "*Pagá con QR*\ny transferí\nal instante", cambioPantalla: 45 /* cuadro (dentro de la escena) del paso QR → transferir */ },
  servicios: { etiqueta: "PAGAR SERVICIOS", titulo: "*Pagá tus\nservicios*\ndesde la app", iconos: ["Luz", "Agua", "Celular", "Gas"] },
  rendimientos: {
    etiqueta: "RENDIMIENTOS",
    titulo: "Tu saldo genera\n*rendimientos*\ntodos los días",
    tarjeta: "Tu saldo",
    legal: "Simulación informativa. TNA de referencia sujeta a variación. Rendimientos no garantizados.",
  },
  resumen: { titulo: "Todo en\n*una sola app*", chips: ["Cuotas con DNI", "Pago con QR", "Transferencias", "Servicios"] },
  cierre: { titulo: "Descargá\n*Prestapp*", bajada: "Link en nuestro perfil" },
  leyendaDatos: "Datos de ejemplo",
};

// ---------------------------------------------------------------- audio (todo opcional)
// Si un archivo no está en public/, el video se renderiza igual.
// Versión para publicar: SIN música. El tema se suma al publicar, desde la Biblioteca de Música Comercial de TikTok
// (los cortes caen cada 2 a 4 s; un tema de ~120 BPM acompaña mejor). Para revisar con un tema propio con licencia
// comercial, poné el archivo en public/ y su nombre en "musica". Los "pop" quedan apagados ("") porque no
// coincidirían con el tempo del tema que se elija en TikTok.
export const AUDIO = {
  musica: "",
  pop: "",
  volumenMusica: 0.9, // sin voz: la música va adelante (ya viene normalizada)
  volumenPop: 0.6,
  fundidoFinal: 18, // cuadros de fundido de la música al final
};

// ---------------------------------------------------------------- textura
export const GRANO_OPACIDAD = 0.025; // 2–3 %

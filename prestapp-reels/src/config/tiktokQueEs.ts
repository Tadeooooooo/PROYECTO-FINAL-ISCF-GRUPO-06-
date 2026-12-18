/**
 * CONFIGURACIÓN — TikTok "¿Qué es Prestapp?" (1080x1920, 30 fps, 24 s)
 *
 * Todos los textos, tiempos y colores del video están acá (no en los componentes).
 * - Lo que va entre *asteriscos* sale en verde (una sola idea por titular).
 * - "\n" = salto de línea.
 * - Tiempos en CUADROS a 30 fps (30 cuadros = 1 segundo).
 * - Subtítulos: cuando grabes la voz (public/voz.mp3), corregí "desde"/"hasta" de cada frase para que coincidan.
 */

export const FPS = 30;

// ---------------------------------------------------------------- colores
// Del brief del video. Verde e azul de marca coinciden con los del isotipo que ya usamos en las piezas.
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
export const CENTRO_X = (AREA_SEGURA.x0 + AREA_SEGURA.x1) / 2; // 500: eje de los textos centrados

// ---------------------------------------------------------------- escenas
// Un cambio visual cada 1,5 a 2,5 s. Total: 720 cuadros = 24 s.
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
  gancho: { titulo: "¿Qué es\n*Prestapp*?" },
  queEs: { chip: "BILLETERA VIRTUAL", titulo: "Una *billetera\nvirtual*\nde Entre Ríos" },
  cuotas: {
    titulo: "Comprá en\n*cuotas con DNI*",
    bajada: "en comercios adheridos",
    // Datos FICTICIOS de la pantalla del cliente.
    nombreCliente: "JUAN PÉREZ",
    disponible: "$350.000",
  },
  qr: { titulo: "*Pagá con QR*\ny transferí\nal instante", cambioPantalla: 45 /* cuadro (dentro de la escena) del corte QR → transferir */ },
  servicios: { titulo: "*Pagá tus\nservicios*\ndesde la app", iconos: ["Luz", "Agua", "Celular", "Gas"] },
  rendimientos: {
    titulo: "Tu saldo genera\n*rendimientos*\ntodos los días",
    legal: "Simulación informativa. TNA de referencia sujeta a variación. Rendimientos no garantizados.",
  },
  resumen: { titulo: "Todo en\n*una sola app*", chips: ["Cuotas con DNI", "Pago con QR", "Transferencias", "Servicios"] },
  cierre: { titulo: "Descargá\n*Prestapp*", bajada: "Link en nuestro perfil" },
  leyendaDatos: "Datos de ejemplo",
};

// ---------------------------------------------------------------- subtítulos (voz en off)
// Cada frase de la voz aparece como texto. "*palabra*" = resaltada en verde. Una o dos líneas.
export type Subtitulo = { desde: number; hasta: number; texto: string };
export const SUBTITULOS: Subtitulo[] = [
  { desde: 0, hasta: 28, texto: "¿Qué es *Prestapp*?" },
  { desde: 28, hasta: 60, texto: "Te lo explico en 20 segundos 👇" },
  { desde: 60, hasta: 105, texto: "Es una *billetera virtual*" },
  { desde: 105, hasta: 150, texto: "de *Entre Ríos*…" },
  { desde: 150, hasta: 205, texto: "…para comprar en *cuotas con tu DNI*" },
  { desde: 205, hasta: 270, texto: "en comercios adheridos." },
  { desde: 270, hasta: 315, texto: "*Pagás con QR*," },
  { desde: 315, hasta: 360, texto: "*transferís* al instante…" },
  { desde: 360, hasta: 450, texto: "…*pagás tus servicios*…" },
  { desde: 450, hasta: 495, texto: "…y tu saldo genera *rendimientos*" },
  { desde: 495, hasta: 540, texto: "todos los días." },
  { desde: 540, hasta: 630, texto: "Todo en *una sola app*." },
  { desde: 630, hasta: 675, texto: "*Descargá Prestapp*" },
  { desde: 675, hasta: 715, texto: "desde el link de nuestro perfil." },
];

// ---------------------------------------------------------------- audio (todo opcional)
// Si los archivos no están en public/, el video se renderiza igual, sin sonido.
export const AUDIO = {
  voz: "voz.mp3",
  musica: "musica.mp3",
  pop: "pop.mp3",
  volumenMusica: 0.18, // 15–20 %
  volumenMusicaConVoz: 0.08, // baja al 8 % mientras habla la voz
  volumenPop: 0.6,
};

// ---------------------------------------------------------------- textura
export const GRANO_OPACIDAD = 0.025; // 2–3 %

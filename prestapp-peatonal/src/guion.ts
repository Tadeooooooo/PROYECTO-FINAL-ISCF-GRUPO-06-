// Guion del video de la peatonal: tiempos en SEGUNDOS del video original (copy_D8E4EECF...mov, 72.82 s).
// Los tiempos salen de la transcripción palabra por palabra y los textos están revisados con el equipo.
// No se transcriben risas ni exclamaciones sueltas.

export const DURACION_S = 72.816327;
export const FPS = 60;

// Subtítulos: cada bloque aparece en "ini" y se va en "fin" (o cuando empieza el siguiente).
export type Sub = { ini: number; fin: number; texto: string };
export const SUBTITULOS: Sub[] = [
  // Presentación
  { ini: 0.0, fin: 1.16, texto: "Hoy con Prestapp" },
  { ini: 1.18, fin: 2.02, texto: "salimos a la peatonal" },
  { ini: 2.04, fin: 2.78, texto: "a preguntar a la gente" },
  { ini: 2.8, fin: 3.64, texto: "cómo vive la Navidad." },
  { ini: 3.68, fin: 4.3, texto: "¡Vamos!" },
  // Pregunta 1 (la pregunta va en el cartel, no en subtítulo)
  { ini: 7.3, fin: 8.3, texto: "Un pan dulce." },
  { ini: 8.94, fin: 9.42, texto: "Mantecol." },
  { ini: 9.62, fin: 10.4, texto: "Sin sanguchitos." },
  { ini: 10.8, fin: 11.84, texto: "Estar con la familia." },
  { ini: 12.46, fin: 12.94, texto: "Familia." },
  { ini: 13.26, fin: 13.7, texto: "Regalos." },
  { ini: 14.44, fin: 15.32, texto: "Bien, es verdad." },
  // Pregunta 2
  { ini: 18.36, fin: 19.18, texto: "Una compu." },
  { ini: 19.44, fin: 20.4, texto: "Maquillaje importado." },
  { ini: 20.56, fin: 21.06, texto: "Un celular." },
  { ini: 21.64, fin: 23.64, texto: "Una bici Viking personalizada." },
  { ini: 24.18, fin: 24.7, texto: "Un auto." },
  { ini: 25.14, fin: 25.84, texto: "¡Ah, muy bien!" },
  { ini: 26.9, fin: 28.1, texto: "Unos buenos anteojos de sol." },
  // Pregunta 3 (Grinch o Papá Noel)
  { ini: 32.04, fin: 32.66, texto: "Papá Noel." },
  { ini: 32.68, fin: 33.06, texto: "El Grinch." },
  { ini: 33.32, fin: 34.28, texto: "Papá Noel, sí, Papá Noel." },
  { ini: 34.84, fin: 35.58, texto: "Con Papá Noel." },
  { ini: 35.94, fin: 36.78, texto: "¡Ah, muy bien!" },
  { ini: 37.0, fin: 37.96, texto: "Papá Noel, siempre." },
  { ini: 38.4, fin: 39.28, texto: "Con el Grinch." },
  { ini: 40.04, fin: 40.56, texto: "Totalmente." },
  { ini: 41.06, fin: 42.24, texto: "Con ninguno de los dos…" },
  { ini: 42.36, fin: 43.3, texto: "con Papá Noel, capaz." },
  { ini: 43.38, fin: 44.02, texto: "Papá Noel." },
  { ini: 44.3, fin: 45.18, texto: "¡Ah, muy bien!" },
  // Pregunta 4
  { ini: 47.22, fin: 48.62, texto: "Que esté mi familia bien." },
  { ini: 49.1, fin: 50.38, texto: "Que salgamos mucho de joda." },
  { ini: 50.66, fin: 51.16, texto: "Muy bien." },
  { ini: 51.6, fin: 53.32, texto: "Iba a decir… paz mundial." },
  { ini: 53.82, fin: 54.2, texto: "Plata." },
  { ini: 54.8, fin: 55.66, texto: "Plata y pasarla bien" },
  { ini: 55.68, fin: 56.7, texto: "con mi familia." },
  { ini: 56.72, fin: 57.64, texto: "Que sea antes de las fiestas," },
  { ini: 57.66, fin: 58.32, texto: "pero que River gane" },
  { ini: 58.34, fin: 59.0, texto: "el fin de semana." },
  // 59.09–60.13: congelado en gris con el cartel "Que River gane siempre" (ya está en el video): sin subtítulo.
  { ini: 60.42, fin: 60.9, texto: "¡Obvio!" },
  { ini: 61.78, fin: 62.34, texto: "Pasarla bien." },
  { ini: 63.1, fin: 63.82, texto: "Que todos la pasen bien" },
  { ini: 63.82, fin: 64.84, texto: "con sus seres queridos." },
  // Cierre
  { ini: 65.18, fin: 65.96, texto: "Ojalá que se cumplan" },
  { ini: 65.98, fin: 66.7, texto: "todos esos deseos." },
  { ini: 66.86, fin: 67.66, texto: "Y si el deseo es un regalo," },
  { ini: 67.7, fin: 68.06, texto: "con Prestapp" },
  { ini: 68.08, fin: 69.1, texto: "lo conseguís en cuotas." },
  { ini: 69.42, fin: 69.92, texto: "¡Felices fiestas" },
  { ini: 69.94, fin: 70.38, texto: "de parte de todo" },
  { ini: 70.4, fin: 71.3, texto: "el equipo de Prestapp!" },
];

// Cartel con la pregunta: aparece cuando se hace la pregunta (el texto se escribe al ritmo de la voz)
// y queda mientras responden.
export type Pregunta = { numero: number; texto: string; ini: number; habla: number; fin: number };
export const PREGUNTAS: Pregunta[] = [
  { numero: 1, texto: "Para vos, la Navidad no es Navidad sin…", ini: 4.8, habla: 6.9, fin: 15.5 },
  { numero: 2, texto: "¿Cuál es el regalo que siempre quisiste y nunca te dieron?", ini: 15.78, habla: 18.04, fin: 28.12 },
  { numero: 3, texto: "¿Te identificás más con el Grinch o con Papá Noel?", ini: 28.14, habla: 31.74, fin: 45.22 },
  { numero: 4, texto: "Un deseo para estas fiestas", ini: 45.3, habla: 46.22, fin: 64.9 },
];

// Contador de la pregunta 3: cada voto suma en el momento en que se dice.
// Congelado en gris del video (59.09–60.13 s, con el cartel "Que River gane siempre"): ahí no se muestra nada encima.
export const CONGELADO = { ini: 59.088, fin: 60.131 };

export const MARCADOR = { desde: 31.9, hasta: 45.22, ganador: 44.3 };
export const VOTOS: { en: number; para: "noel" | "grinch" }[] = [
  { en: 32.38, para: "noel" },
  { en: 32.68, para: "grinch" },
  { en: 35.16, para: "noel" },
  { en: 37.0, para: "noel" },
  { en: 38.74, para: "grinch" },
  { en: 42.44, para: "noel" },
  { en: 43.38, para: "noel" },
];

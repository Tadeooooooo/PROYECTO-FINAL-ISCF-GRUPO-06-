"""Guion de edición de "Entrevistas en la oficina". Los clips van en el orden en que los mandó Prestapp.

Cada clip lleva TODO lo que se dice, palabra por palabra:
  [entre corchetes]  se corta (muletillas, repeticiones, olvidos)
  {entre llaves}     se corta solo en la versión corta (menos de 3 minutos)
  /                  cambio de bloque de subtítulo
  <R a b v>          cámara rápida: del segundo a al b del original, a velocidad v
  <! t>              tope: lo anterior termina antes del segundo t (para que no se busque más allá)
  texto|dicho        se muestra "texto" y se busca en el audio "dicho" (palabras unidas con _)
"""
FPS = 30
# clip: (zoom base, centro x, centro y) del encuadre. 1675 tenía mucha pared arriba: se acerca.
ENCUADRE = {"1675": (1.16, .49, 1.0), "1698": (1.0, .0, .5), "1698b": (1.0, .5, .5), "1702": (1.0, 1.0, .4), "1703": (1.0, .3, .45), "1706": (1.0, .8, .3), "1708": (1.0, .7, .4), "1716": (1.0, .7, .4)}

GUION = [
("1698", """<R 0.75 2.35 2> Hoy, / en las oficinas de Prestapp|prestap, / vamos a preguntar a los chicos / cómo terminaron el año. / Vengan.
<R 6.75 21.95 6.2> Chicos, / arrancamos la entrevista con... / Alan Vinzón.|wilson / Alan, / ¿cómo resumirías [este año,] / tu año, en una palabra?
[¿Con qué palabra?] / Oportunidades. / {Oportunidades, mirá.}
/ ¿Y qué promesa te diste este año / que vos no te cumpliste? / Arrancar el gimnasio. / Todos nos prometimos lo mismo.
/ Vamos a seguir las entrevistas con... <R 42.75 43.75 2.4> / Exequiel.|ezequiel / Exe.|ese / ¿Cómo resumirías vos tu año / en una sola palabra? / [claro] Crecimiento, crecimiento, crecimiento. <! 51.4>"""),
("1700", """Exe,|ese / ¿qué deseo les das / a las personas que nos siguen / en Prestapp?|prestap / Primero que nada, que [bueno,] / para 2027|veinte_veintisiete tengan / salud, trabajo, / y que más que nada puedan / hacer crecer su dinero / generando rendimiento / con Prestapp.|prestap / Importantísimo."""),
("1702", """<R 0.4 3.4 3> Seguimos con... / Emilio Perelstein.|pérez / Emilio. / ¿Cómo resumirías vos / tu año en una palabra? / Aprendizaje. / Aprendizaje, excelente.
{/ ¿Y qué premio le darías / a algún compañero de la oficina / y a qué? / Se lo daría a Joaquín, / ya que siempre me da tarea / y siempre me acompaña. / ¡Qué grande el Joa!}"""),
("1703", """Seguimos las entrevistas [con...] / con Cecilia López. / Ok, Ceci, / ¿qué promesa te diste vos / para este año y no cumpliste? / [Y] Lo que no cumplí fue / hacer actividad física este año.
/ Fuimos todos flojos / con actividad física, ¿eh? [Sí, sí, sí.] / {¿Qué promesa le das / a los que nos siguen / en Prestapp?|prestap [Una de las] / Lo que les deseo / a todos los seguidores / de Prestapp|prestap / es mucha felicidad, / amor y paz, / y que nos recomienden / por Instagram, / que nos sigan en las redes / y que sigan utilizando / la billetera / y utilicen todos los beneficios / que tienen con nosotros.}
[Esperemos que cumplan queridos seguidores] / Vamos a seguir con... <R 38.45 39.45 2.4> / Ana Rosario. [Ana] / ¿Cómo resumís vos / tu año en una palabra? / Cambios, movimiento / y transformación. / [Ah,] Tres palabras, ok.
/ ¿Y qué le deseamos / a nuestros seguidores / de Prestapp?|prestap / Que todos amen Prestapp|prestap / como yo. / Ah, muy bien."""),
("1706", """Seguimos las entrevistas con... / Narella.|narela / Nare, / ¿cómo resumís vos tu año / en una palabra? / Crecimiento. {/ ¿Y qué le querés decir / a nuestros seguidores / de Prestapp?|prestap / Que nos sigan eligiendo, / porque el año que viene / se vienen muchas cosas nuevas. / Muy bien.}"""),
("1708", """<R 0.5 2.2 2.6> Ahora nos encontramos con... / Flavia. / Ok, Flavia, / ¿vos con qué palabra / resumís tu año? <R 7.75 9.9 4> / [Con] Éxito. / Éxito, muy buena.
/ {[Y,] ¿Qué le deseás / a nuestros seguidores / de Prestapp?|prestap / Deseo que nos sigan, / que crezcan, que sean felices / y, sobre todo, que puedan / disfrutar [eh] de la aplicación, / que está muy buena. / ¡Qué cariñosa, Flavia!}
/ Ahora seguimos con... / Renata. / Renata, / ¿cómo resumís vos tu 2026|veinte_veintiséis / en una palabra? / [eh] Esfuerzo. / [Esfuerzo.] {¿Y qué premio le darías / a un compañero de la oficina / y a qué? / A Flavia, por la más paciente. / Ah, ¡qué genia!} <! 42.05>"""),
("1712", """Continuamos con... / Agustina Markowsky.|marcos / Agus, / ¿cómo resumís vos tu 2026|veinte_veintiséis / en una palabra? / Cambios. / {¿Y qué les deseás / a nuestros seguidores / de Prestapp?|prestap / Que sean muy felices, / que pasen con mucho amor / y que sigan eligiendo Prestapp.|prestap / ¡Genia, Agus!}"""),
("1713", """Y ahora estamos con... / Tadeo Perelstein. / Bien, Tadeo. / [Bueno,] ¿Con qué palabra / resumirías tu año? / Oportunidades. / Muy bien. / ¿Y a qué compañero / le darías un premio y por qué? / Al Exe,|ese al más segundero, / porque me soluciona / todos los problemas. / Ah, genio Exe.|ese"""),
("1716", """Seguimos con... <R 2.25 3.6 2.4> / Constanza. / Conti, / ¿cómo resumís vos tu 2026|veinte_veintiséis / en una palabra? / [En una palabra,] Confianza. / Confianza, nadie dijo|la_dijo eso. [Confianza.]
{/ ¿Y qué premio le darías / a alguien de la oficina / y premio a qué? / [Bueno,] Le daría [a alguien de la oficina] / el premio a Agus [por] / por lo duro que fue su año / y por meterle todo / acá en la empresa. / Lo dio todo.} [así] <! 26.6>"""),
("1675", """Nos encontramos con... / Javier Peralta. / Javi, / ¿qué es lo mejor que te pasó / este año en Prestapp?|prestap / Este año en Prestapp,|prestap / lo mejor que pasó [eh que] fue / el crecimiento [que] / que tuvo la empresa [eh] / como marca. / [y que] Espero que en el 2027|veinte_veintisiete / [eh] vamos a apostar / a que se posicione cada vez más. [así que bien un crecimiento]
[Hermoso deseo del Javi.] / {Javi, / ¿y qué premio le darías / a un compañero de la oficina, / y a qué? / [El] El premio se lo daría / a Agustina Markowsky|marcoski [eh] / por lo que es ella, / por lo que nos da al grupo, / [por su] por su impronta [y] / y por lo que da [en] / en el trabajo propiamente dicho. / Es muy buena / en|_ lo que hace.} / ¡Qué grande, Javi!|yavi / Muchísimas gracias / por las palabras."""),
("1714", """<R 0.1 1.2 2> Y ahora terminamos / las entrevistas con... / <R 3.4 4.75 3> Gaspar. / Gaspar, / ¿cómo resumís vos tu 2026|veinte_veintiséis / en una palabra? <R 8.75 10.0 3> / Proyectos. / Proyectos, qué bueno. / [Y,] ¿Qué fue lo mejor que te pasó / este año con Prestapp?|prestap / {[Y] Este año fue un año / de proyectos: / de concluir proyectos, / de iniciar nuevos proyectos.} / {Yo creo que Prestapp|prestap / está asociado a eso: / a seguir creciendo, / a seguir reinventándonos.} / [Y] Lo mejor fue el lanzamiento / de la billetera. / {Venimos trabajando / hace muchos años / y este año, 2026,|dos_mil_veintiséis / lo esperábamos hace mucho tiempo / y logramos poner / en funcionamiento la billetera / para todos nuestros clientes.} / Es la primera billetera virtual / no bancaria en Entre Ríos / y en el litoral, / {así que es un proyecto / muy importante / que nos mantiene ocupados / a todos,} [y] / y que en el 2027|dos_mil_veintisiete / vamos a seguir trabajando / para seguir mejorando / nuestra aplicación / y que nuestros clientes puedan / [e] utilizarla de la forma / más fácil, más segura / y con más beneficios. / Muchísimas gracias. [Gracias, chicos.] <R 72.45 72.72 0.75>"""),
]

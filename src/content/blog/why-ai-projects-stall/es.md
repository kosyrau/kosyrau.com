---
title: "Proyectos de IA estancados: siete causas y cómo evitarlas"
description: "Siete razones por las que un proyecto de IA se estanca en una pyme, el síntoma de cada una y seis líneas que conviene escribir antes de pagar el desarrollo."
date: 2026-07-13
tags: [Automatización, IA]
keywords: ["por qué fracasan los proyectos de IA", "proyectos de inteligencia artificial que fracasan", "errores al implementar IA en la empresa", "problemas al adoptar la IA", "checklist para un proyecto de IA"]
cover: ./cover.webp
coverAlt: "Grabado de un barco de madera a medio construir, parado en la grada de un astillero"
---

La mayoría de los proyectos de IA que se estancan no fracasan con estruendo. Van más despacio, incumplen una fecha y dejan de mencionarse en las reuniones. Este artículo enumera las siete causas que vigilo, el síntoma de cada una, la solución y el paso de mi proceso en el que habría que detectarla.

## Lo que dicen los estudios

En 2024, investigadores de RAND entrevistaron a 65 científicos de datos e ingenieros con experiencia sobre por qué fracasan los proyectos de IA. [Su informe](https://www.rand.org/pubs/research_reports/RRA2680-1.html) señala que, según algunas estimaciones, más del 80% de los proyectos de IA fracasa, cerca del doble que los proyectos de TI sin IA, y nombra cinco causas de fondo.

En la primera, las personas implicadas entienden mal el problema que hay que resolver, o se lo explican mal al equipo. En la segunda, a la organización le faltan los datos para el trabajo. Las otras tres son centrarse en la tecnología más nueva en lugar del problema, una infraestructura débil y tareas demasiado difíciles para la IA.

En julio de 2024, Gartner [predijo](https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025) que al menos el 30% de los proyectos de IA generativa se abandonaría después de la prueba de concepto antes de que terminara 2025. Las razones que nombró fueron la mala calidad de los datos, controles de riesgo débiles, costos crecientes y un valor de negocio poco claro.

La cifra del 80% es una estimación que el informe cita, así que léala como una orientación y no como una medición. El hallazgo más útil es que casi ninguna de las causas está dentro del modelo. Están en la elección del problema, en los datos y en la organización que rodea al proyecto.

El patrón es más antiguo que el software. El trabajo en la máquina diferencial de Charles Babbage [se detuvo en 1832](https://www.computerhistory.org/babbage/engines/) tras una disputa con su ingeniero, y la financiación del gobierno terminó en 1842. Las causas que constan son una pelea y un presupuesto.

## Las siete causas de un vistazo

Mi lista es más larga que la de RAND porque sigue un proyecto en el tiempo, desde la primera conversación hasta los meses posteriores al lanzamiento. Trabajo en seis pasos: Discover, Identify, Design, Build, Optimize y Scale. Los tres primeros ocurren antes de escribir una línea de código, y es ahí donde se puede prevenir la mayoría de los estancamientos.

| # | Causa | Síntoma | Paso en el que se detecta |
|---|-------|---------|-------------------------|
| 1 | No se eligió un único proceso | “Queremos IA en la empresa” | Identify |
| 2 | No hay números antes del desarrollo | Nadie sabe decir cuánto deja el éxito | Design |
| 3 | Datos malos o ausentes | La demo funciona, los archivos reales no | Discover |
| 4 | No hay responsable del lado del cliente | Las preguntas esperan semanas | Build |
| 5 | Apuntar al 100% | La fecha de lanzamiento se sigue moviendo | Design |
| 6 | Nadie recibió capacitación | El equipo sigue con el método de siempre | Build |
| 7 | No se mide nada tras el lanzamiento | Nadie sabe si funciona | Optimize |

Scale falta en la tabla a propósito. Es el paso en el que un proceso que funciona se copia al siguiente, y nada debería llegar a él hasta que las siete primeras filas estén resueltas.

## Antes del desarrollo: tres causas

### No se eligió un único proceso

El síntoma es un objetivo que nombra una tecnología y ninguna tarea: “usar IA en ventas”, “añadir un asistente”, “automatizar la administración”. Un equipo con ese objetivo pasa el primer mes comparando herramientas, y no hay nada con qué ponerlas a prueba.

La solución es elegir un proceso con un primer paso claro y un último paso claro. Un pedido llega por correo y termina como un registro en el CRM. Una factura de proveedor llega y termina como un asiento contabilizado.

Esto corresponde a Identify, el paso en el que marco por dónde se escapan dinero, tiempo y oportunidades y elijo la fuga que hay que cerrar primero. Si no sabe cuál elegir, hice una lista de [doce procesos para automatizar primero en una empresa de servicios](/es/blog/processes-to-automate-first).

### No hay números antes del desarrollo

El síntoma es que nadie sabe decir cuánto va a devolver el proyecto, así que cada decisión posterior se vuelve una cuestión de gustos. Cuando en el tercer mes se cuestiona el presupuesto, no hay una cifra con la que defenderlo.

![Grabado de un metro plegable y un compás de puntas de latón sobre un plano enrollado](./1.webp)

La solución requiere cuatro números: las personas que hacen la tarea, las horas que cada una le dedica a la semana, el costo por hora de ese tiempo y la parte que un sistema puede asumir. La [fórmula de retorno](/es/blog/automation-payback) los convierte en meses. Si no conoce las horas, [mida el proceso](/es/blog/measure-process-before-automation) durante una o dos semanas antes de que nadie le dé un precio.

Esto es Design: la solución se diseña, y su retorno se calcula, antes de que nadie construya nada.

### Datos malos o ausentes

El síntoma es una demo que funciona con 5 muestras ordenadas y se rompe con archivos reales: escaneos torcidos, un mismo cliente escrito de tres maneras, precios que solo existen en la cabeza de un ejecutivo. RAND incluye la falta de datos entre sus cinco causas de fondo, y Gartner pone la mala calidad de los datos en primer lugar entre sus razones.

La solución es aburrida y barata. Durante Discover, cuando averiguo cómo funciona el negocio en la práctica, pido de 20 a 50 ejemplos reales de lo que entra, incluidos los feos, y el lugar donde hoy se guarda la respuesta correcta.

Si la respuesta correcta vive solo en la memoria de una persona, el primer proyecto es ponerla por escrito. La IA viene después.

## Durante el desarrollo: dos causas

### No hay responsable del lado del cliente

El síntoma es la espera. Quien construye el sistema pregunta qué debe pasar con un pedido sin dirección de entrega, y la respuesta llega 9 días después, de alguien que no estuvo en la primera reunión. Una pregunta así cuesta poco. Un proyecto tiene decenas.

![Grabado de una garita de centinela de madera, vacía, junto a una barrera cerrada](./2.webp)

La solución es una persona con nombre y apellido dentro de la empresa que conozca el proceso, pueda decidir cómo se tratan las excepciones y tenga unas horas a la semana reservadas para el proyecto. Debe ser la persona que lleva el proceso, y no simplemente la que más sabe de computadoras.

Esto corresponde a Build, y pido el nombre antes de que empiece el desarrollo.

### Apuntar al 100%

El síntoma es una fecha de lanzamiento que se sigue moviendo por casos raros: el cliente que todavía pide por fax, la factura en dos monedas, el formulario que cambia una vez al año. Cada caso es real, y cada uno añade una semana.

En tareas basadas en reglas, con documentos y carga de datos, una parte realista para un sistema es el 60-80%. El resto queda en manos de personas, como revisión y excepciones. Así es como debe funcionar el sistema, y describí [lo que queda en manos de las personas después de automatizar](/es/blog/human-in-the-loop) en un artículo aparte.

La decisión se toma en Design, cuando se pone por escrito el alcance: qué casos resuelve el sistema y cuáles pasa a una persona con una nota. La presión para reabrir esa decisión llega en Build, normalmente en forma de una excepción más. El responsable es la persona que dice “más adelante”.

## Después del lanzamiento: dos causas

### Nadie recibió capacitación

El síntoma es un sistema que funciona y un equipo que no ha cambiado. Los ejecutivos siguen copiando pedidos a mano “por si acaso”, y la pantalla nueva se abre una vez a la semana. Un sistema que a nadie le enseñaron a usar es un salvapantallas muy caro.

La causa es corriente: el sistema le cambia a alguien la jornada de trabajo, y a pocas personas les gusta que se la cambien por sorpresa.

La solución es pequeña. Recorra el flujo nuevo durante 30 minutos con las personas que lo van a usar. Deles una página que diga qué hace el sistema y qué hacer cuando se equivoca. Fije una fecha a partir de la cual el método anterior se apaga.

Todo esto lo cuento como parte de Build, porque un lanzamiento que se lo salta solo entrega software.

### No se mide nada tras el lanzamiento

El síntoma es la pregunta “¿funciona?” respondida con un encogimiento de hombros. Sin una medición de partida, hecha antes del desarrollo, nadie puede distinguir un sistema que ahorra 90 horas al mes de uno que ahorra 9.

![Grabado de un manómetro de latón con la esfera en blanco montado en una tubería](./3.webp)

La solución es conservar los números con los que aprobó el proyecto y volver a leerlos 30 y 90 días después del lanzamiento: las horas que todavía se dedican a la tarea, la parte de los casos resueltos sin una persona y los errores encontrados en la revisión.

Esto es Optimize, el paso en el que se mide y se arregla lo que no rinde. Solo un proceso que lo ha superado merece copiarse al siguiente, y esa copia es Scale.

## Un ejemplo con números inventados

Tome una empresa mayorista en la que 4 personas dedican 12 horas a la semana cada una a pasar pedidos del correo al sistema de pedidos. Su tiempo cuesta $30 la hora.

Son 4 × 12 × 4.33 = 207.84 horas al mes en una sola tarea. Un sistema que asume el 70% ahorra 207.84 × 0.7 = 145.5 horas, es decir, 145.5 × $30 = $4,365 al mes. Un desarrollo que cuesta $9,000 recupera su costo en 9,000 ÷ 4,365 = 2.06 meses, o sea, algo más de 2.

Ahora añada la causa número 5. A mitad de camino, el equipo decide que el sistema también debe resolver los tipos de pedido raros antes del lanzamiento, y apunta al 95%. Eso añade 4 meses al desarrollo.

Los 25 puntos adicionales de cobertura valen 207.84 × 0.25 = 51.96 horas, es decir, 51.96 × $30 = $1,559 al mes. Los 4 meses de retraso cuestan 4 × $4,365 = $17,460 en ahorros que nunca llegaron. A $1,559 al mes, la cobertura adicional necesita 17,460 ÷ 1,559 = 11.2 meses solo para recuperar el retraso, y eso sin contar lo que cuesta construirla.

El mismo trabajo en otro orden queda mejor. Lance con el 70% el primer mes. Durante 3 meses, cuente las excepciones que las personas resuelven a mano. Después añada las dos más frecuentes como un segundo proyecto pequeño, con recuentos reales sobre la mesa en lugar de suposiciones.

## Lo que esta lista deja fuera

La lista describe proyectos que automatizan un proceso conocido en una empresa pequeña o mediana. Dice poco sobre los proyectos de investigación, en los que nadie sabe de antemano si la tarea se puede hacer siquiera. Ahí vive la quinta causa de RAND: algunos problemas todavía son demasiado difíciles para la IA.

También deja fuera las causas que vienen de fuera del proyecto: un recorte de presupuesto, un proveedor que cambia sus precios o su producto, una persona clave que se va. Esas no se eliminan con diseño. Lo que sí puede hacer usted es mantener el proyecto lo bastante pequeño para que una de ellas no lo hunda.

Algunos proyectos deben estancarse. Si los números de Design muestran un plazo de recuperación de 3 años, parar es el resultado correcto, y costó unos días de pensar y ningún desarrollo.

Por último, esta lista es la que uso para trabajar y no un estudio.

## Una regla de decisión antes de empezar

Escriba una línea para cada uno de estos seis puntos:

1. El proceso: dónde empieza y dónde termina.
2. El plazo de recuperación en meses, a partir de los cuatro números.
3. Los datos: 20 ejemplos reales y el lugar donde se guardan las respuestas correctas.
4. El responsable: un nombre, y las horas a la semana que esa persona tiene para el proyecto.
5. La parte que queda en manos de personas, y quién la revisa.
6. Los números que va a leer 30 y 90 días después del lanzamiento.

Si las seis líneas están completas y el plazo de recuperación es inferior a un año, pase al desarrollo. Si dos o más están en blanco, no pase todavía al desarrollo. Los espacios en blanco son el trabajo de Discover, Identify y Design, y sale más barato llenarlos en papel que en código.

![Grabado de una hilera de seis ganchos con cinco llaves de hierro, el último gancho vacío](./4.webp)

Si el plazo de recuperación supera los dos años, automatice primero otra cosa.

## Preguntas frecuentes

### ¿Por qué fracasa la mayoría de los proyectos de IA?

Según las entrevistas de RAND, sobre todo por razones que están alrededor del modelo y no dentro de él: el problema equivocado, la falta de datos, el foco en la tecnología, una infraestructura débil o una tarea demasiado difícil. En empresas más pequeñas yo añadiría dos más: que no haya responsable del lado del cliente y que no se mida nada tras el lanzamiento.

### ¿Cuánto debería durar un primer proyecto de IA?

Lo bastante poco para que un proceso esté en marcha mientras a la gente todavía le importa. Yo defino el alcance de una primera automatización como un proceso, de principio a fin, en 2 a 4 semanas. Si el plan necesita 6 meses antes de que alguien use algo, el alcance es demasiado amplio.

### ¿Qué parte de un proceso puede automatizar la IA?

En tareas basadas en reglas, con documentos y carga de datos, un 60-80% es un rango realista. Lo que queda es revisión y excepciones, y sigue en manos de personas. Cuente con esa parte desde el principio y la fecha de lanzamiento dejará de moverse.

### ¿Quién debería ser el responsable de un proyecto de IA dentro de la empresa?

La persona que hoy lleva el proceso, con autoridad para decidir cómo se tratan las excepciones. El personal de TI o un desarrollador externo pueden hacer el trabajo técnico, pero no pueden decidir cómo es un pedido correcto.

Si tiene un proceso en mente, empiece por la segunda línea de la lista: ponga sus cuatro números en la [calculadora de retorno](/es/lab#roi) y vea cuántos meses salen.

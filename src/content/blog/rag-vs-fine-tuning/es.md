---
title: "RAG, fine-tuning o un prompt largo: enseñe su negocio a la IA"
description: "Prompt largo, RAG o fine-tuning para que la IA responda con sus propios documentos: un ejemplo de costos, un método de prueba y una regla de decisión."
date: 2026-05-20
tags: [IA, Documentos]
keywords: ["RAG vs fine-tuning", "qué es RAG", "entrenar una IA con datos de la empresa", "base de conocimiento con IA", "RAG para empresas", "generación aumentada por recuperación"]
cover: ./cover.webp
coverAlt: "Grabado de la sala de lectura de una biblioteca con estanterías altas y una escalera con ruedas"
---

Un modelo de IA sabe muchísimo del mundo y nada de su empresa: su lista de precios, sus contratos, sus procedimientos. Hay tres formas de cerrar esa brecha, y difieren mucho en costo y esfuerzo. Este artículo explica cada una, muestra cuándo conviene y le da una manera de probar el resultado antes de que alguien dependa de él.

## Tres caminos y una analogía

Imagine a un empleado nuevo y capaz en su primer día. Tiene buena formación y nunca ha visto el manual de la empresa.

**El prompt largo** es entregarle el manual entero y pedirle que lo relea antes de cada respuesta. Funciona bien mientras el manual sea corto.

**RAG**, sigla en inglés de generación aumentada por recuperación (retrieval-augmented generation), es darle un archivador con un buen índice. Para cada pregunta saca las pocas páginas que importan, las lee, responde y le dice qué páginas usó.

**El fine-tuning** es mandarlo a un curso de capacitación. Vuelve con hábitos nuevos: un tono, un formato, una manera de clasificar los casos. No vuelve sabiendo la lista de precios de este mes.

| | Prompt largo | RAG | Fine-tuning |
| --- | --- | --- | --- |
| Qué cambia | Lo que el modelo lee cada vez | Lo que el modelo lee cada vez | Cómo se comporta el modelo |
| Conviene para | Un conjunto pequeño de documentos | Un archivo grande o que crece | Un estilo o formato fijo a gran volumen |
| Falla cuando | Los documentos superan el límite de lectura del modelo | La búsqueda devuelve las páginas equivocadas | Los datos cambian |
| Esfuerzo de desarrollo | Días | Semanas | Semanas, más muchos ejemplos resueltos |

## El prompt largo

Todo modelo tiene una ventana de contexto, la cantidad de texto que puede leer de una vez, medida en tokens. Un token equivale a unas tres cuartas partes de una palabra. Expliqué cómo se cuentan y se cobran los tokens en [el costo real de automatizar con IA](/es/blog/ai-automation-costs).

Esas ventanas han crecido. Google indica que muchos de sus modelos Gemini aceptan [1 millón de tokens o más](https://ai.google.dev/gemini-api/docs/long-context). La recomendación de Anthropic es que una base de conocimiento de menos de 200,000 tokens, unas 500 páginas, [puede incluirse sin más en el prompt](https://www.anthropic.com/engineering/contextual-retrieval), sin ninguna búsqueda.

Así que para una empresa pequeña la primera opción suele bastar. No hay un paso de búsqueda que pueda fallar, el desarrollo es corto y actualizarlo consiste en reemplazar un archivo.

![Grabado de un grueso manual cerrado con broches de latón junto a unos anteojos plegados](./1.webp)

Tiene dos costos. Usted paga por cada página en cada pregunta, aunque los proveedores cobran el texto repetido a una tarifa reducida de caché. Y las entradas muy largas se leen de forma menos uniforme: un estudio de 2023 titulado [Lost in the Middle](https://arxiv.org/abs/2307.03172) encontró que los modelos aprovechaban mejor la información al principio o al final de una entrada larga, y peor en el medio. Los modelos han mejorado desde entonces, pero es un motivo para probar con preguntas cuyas respuestas estén muy adentro de los documentos.

## La recuperación, paso a paso

El nombre RAG viene de [un artículo de investigación de 2020](https://arxiv.org/abs/2005.11401), y la idea es sencilla: primero buscar, luego responder con lo que la búsqueda encontró. Funciona en cinco pasos.

1. **Dividir.** Cada documento se corta en fragmentos, pasajes de unos cientos de tokens, junto con el encabezado al que pertenecen.
2. **Indexar.** Los fragmentos se guardan para dos tipos de búsqueda. Una es por significado: un embedding convierte un pasaje en una lista de números, de modo que los pasajes que hablan de lo mismo quedan cerca unos de otros. La otra es por palabras exactas, y atrapa números de artículo y códigos de producto.
3. **Buscar.** Para cada pregunta, el sistema encuentra los fragmentos con más probabilidad de contener la respuesta. Una segunda pasada puede reordenarlos, para que solo los mejores lleguen al modelo.
4. **Responder.** El modelo recibe la pregunta, esos fragmentos y una instrucción: responda solo a partir de este texto, y dígalo cuando la respuesta no esté ahí.
5. **Citar.** La respuesta muestra de qué documento y de qué pasaje salió cada afirmación.

La mayoría de los fallos ocurre en los pasos 1 y 3. Una tabla cortada por la mitad, o una cláusula separada del encabezado que le da sentido, ya no se puede volver a encontrar. Cuando la búsqueda trae las páginas equivocadas, el modelo responde con las páginas equivocadas, con cortesía y soltura.

## Fuentes en cada respuesta

Una respuesta que señala su fuente se puede comprobar en 10 segundos. Una respuesta sin fuente hay que creerla o investigarla de nuevo, y entonces preguntar deja de tener sentido.

Las citas también dejan al descubierto los errores del propio sistema. Si el pasaje citado no tiene nada que ver con la pregunta, usted sabe que la búsqueda falló y sabe dónde mirar.

Una buena cita es precisa: el documento, la sección y la frase citada. “Véase el manual” no es una fuente.

En algunos campos la referencia es la mayor parte de la respuesta. КадроВед AI, un asistente de recursos humanos que construí para Bielorrusia, [responde preguntas de derecho laboral con RAG sobre la normativa](/es/work/kadroved) y genera documentos de recursos humanos. El derecho es el caso más claro para la recuperación: el texto cambia, y una respuesta solo sirve si nombra la norma que la respalda.

![Grabado de un libro abierto con una lupa apoyada sobre la página](./2.webp)

El mismo cuidado le corresponde a usted como lector de esas respuestas. En cuestiones legales, fiscales o de recursos humanos, trate el resultado como un borrador con referencias, compruebe las normas vigentes y consulte a un profesional cuando la decisión importe.

## Fine-tuning

El fine-tuning consiste en seguir entrenando un modelo existente con sus propios ejemplos: muchos pares de “esta entrada, esta salida ideal”. Después el modelo se comporta así por defecto, sin que haya que decírselo cada vez.

Es la herramienta adecuada para el comportamiento, no para el conocimiento. La propia guía de OpenAI sobre el tema [separa los dos problemas](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy): cuando al modelo le falta información, dele contexto mediante la recuperación, y cuando tiene la información pero responde de forma inconsistente, considere el fine-tuning.

Para una empresa pequeña en 2026 lo trato como último recurso, por tres razones. Preparar buenos ejemplos consume tiempo de las personas, y el modelo entrenado hay que rehacerlo cuando el modelo base se retira.

La tercera razón es que la opción misma se está estrechando. En mayo de 2026 OpenAI [empezó a cerrar el fine-tuning de autoservicio a las organizaciones que no lo habían usado antes](https://developers.openai.com/api/docs/deprecations). Los modelos abiertos que usted aloja por su cuenta todavía se pueden ajustar, pero entonces usted está operando servidores.

## Una comparación de costos con números inventados

Tome una empresa con 400 páginas de procedimientos y listas de precios, y un personal que hace 1,500 preguntas al mes.

A 500 palabras por página, son 200,000 palabras, o unos 267,000 tokens. Use un precio inventado de $3 por millón de tokens de entrada y $15 por millón de tokens de salida, y respuestas de 300 tokens cada una. La salida es la misma en todas las opciones: 1,500 × 300 = 450,000 tokens, que cuestan $6.75.

**Prompt largo.** Cada pregunta envía los 267,000 tokens completos. Son 1,500 × 267,000 = 400.5 millones de tokens, o $1,201.50 al mes a precio completo. Si el texto en caché se cobra a una décima parte, baja a unos $120, y con la salida el mes cuesta unos $127.

Una advertencia sobre ese descuento: el texto en caché se conserva solo por poco tiempo, así que depende de que las preguntas lleguen de manera constante a lo largo del día.

**RAG.** Cada pregunta envía 6 fragmentos de 400 tokens más 600 tokens de instrucciones y pregunta, 3,000 en total. Son 4.5 millones de tokens, o $13.50. Sume $6.75 de salida y unos $30 inventados para alojar el índice de búsqueda, y el mes cuesta unos $50.

| | Desarrollo (inventado) | Al mes |
| --- | --- | --- |
| Prompt largo, con caché | $1,000 | $127 |
| RAG | $4,000 | $50 |

RAG ahorra $77 al mes y cuesta $3,000 más de construir. Solo por costo necesita 3,000 ÷ 77 = 39 meses para ponerse a la par, así que con este tamaño gana el prompt largo.

![Grabado de dos pilas desiguales de monedas junto a un pequeño monedero de cuero](./3.webp)

Ahora multiplique las preguntas por 10. A la tarifa de caché, el prompt largo cuesta $1,201.50 + $67.50 = $1,269 al mes. RAG cuesta $135 + $67.50 + $30 = $232.50. La diferencia es de unos $1,036 al mes, y el desarrollo adicional se recupera en menos de 3 meses.

La lección es que deciden el volumen y el tamaño de los documentos, no la moda. El fine-tuning no aparece en la tabla porque no resuelve esta tarea: no conocería la lista de precios.

## Un conjunto de prueba para la calidad

Sea cual sea el camino que tome, pruébelo de la misma manera, con preguntas cuyas respuestas usted ya conoce.

1. Reúna 50 preguntas reales del personal o de los clientes.
2. Incluya 10 cuya respuesta no esté en absoluto en los documentos.
3. Pida a la persona que conoce el tema que escriba la respuesta correcta y la página donde está.
4. Ejecute las 50 y evalúe tres cosas: si la respuesta es correcta, si la fuente citada es la correcta y si las 10 preguntas sin respuesta reciben un “no lo sé”.
5. Cambie una sola cosa a la vez y ejecute el conjunto de nuevo.

Una puntuación como “44 de 50” es algo que un dueño puede leer sin glosario. Yo no lo pondría en marcha mientras alguna de las 10 preguntas sin respuesta reciba una respuesta inventada y dicha con seguridad.

Cuando una pregunta falla, mire primero el pasaje citado. Si el pasaje es el equivocado, la falla está en la búsqueda. Si el pasaje es el correcto y la respuesta sigue mal, la falla está en las instrucciones o en el modelo.

Conserve el conjunto. Ejecútelo de nuevo cada vez que cambien los documentos, las instrucciones o el modelo.

## Lo que ninguno de los tres puede hacer

Ninguno arregla los documentos. Dos versiones de una lista de precios que se contradicen producirán dos respuestas. Los escaneos con texto deficiente hay que limpiarlos primero, algo que traté en [procesar documentos con IA](/es/blog/ai-document-processing).

Ninguno gestiona los permisos a menos que usted los implemente. Un sistema de recuperación le mostrará el archivo de salarios a quien lo pida, si el archivo de salarios está en el índice.

![Grabado de un candado de latón en el pasador que cierra las puertas de un armario alto](./4.webp)

La recuperación también es débil con las preguntas que abarcan todo el archivo a la vez, como “cuáles de nuestros 300 contratos tienen una cláusula de penalización”. Encuentra pasajes, y no cuenta a lo largo de todo el archivo. Eso requiere un diseño distinto, en el que cada contrato se lee una vez y los datos van a una tabla.

Y ninguno acierta siempre. En las decisiones que importan, una persona sigue revisando, que es el tema de [la regla del 60-80%](/es/blog/human-in-the-loop).

## Una regla de decisión

- **Empiece con un prompt largo** cuando los documentos quepan en la ventana del modelo con margen de sobra y el número de preguntas sea moderado.
- **Pase a RAG** cuando los documentos ya no quepan, cuando distintas personas tengan permiso para ver distintos documentos, cuando cada respuesta deba señalar un pasaje exacto en un archivo grande, o cuando el volumen haga caro releerlo todo.
- **Considere el fine-tuning** solo después de resolver los datos, cuando el problema que queda sea de comportamiento: un formato, un tono o una clasificación que se repite a gran volumen.

Los tres se pueden combinar. Un sistema puede recuperar los datos y aun así usar un modelo ajustado para escribirlos con el estilo de la casa.

## Preguntas frecuentes

### ¿Qué es RAG en términos sencillos?

RAG es una manera de hacer que un modelo de IA consulte antes de responder. El sistema busca en sus documentos los pasajes relacionados con una pregunta y se los da al modelo, que responde a partir de ese texto y lo cita.

### ¿Es RAG mejor que el fine-tuning?

Resuelven problemas distintos. RAG le da al modelo datos que no tiene, y el fine-tuning cambia cómo se comporta. Para responder a partir de documentos de la empresa, la recuperación o un prompt largo es casi siempre el comienzo correcto.

### ¿Cuántos documentos necesito para que RAG tenga sentido?

Como guía aproximada, unos cientos de páginas todavía caben en un prompt largo. Más allá de eso, o cuando el número de preguntas crece mucho, la recuperación pasa a ser la opción práctica. El ejemplo de costos de arriba muestra cómo comprobarlo con sus propias cifras.

### ¿RAG impide que la IA invente cosas?

Lo reduce y lo hace visible, porque cada afirmación se puede rastrear hasta un pasaje. No lo elimina, y por eso el conjunto de prueba incluye preguntas sin respuesta.

Hay una demo de lectura de documentos en [el Lab](/es/lab) si quiere probar la idea primero a pequeña escala.

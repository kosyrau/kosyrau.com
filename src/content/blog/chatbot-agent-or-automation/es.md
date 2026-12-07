---
title: "Chatbot, agente de IA o automatización simple: cuál le conviene"
description: "Tres preguntas y una tabla de decisión que le dicen si un proceso necesita un flujo de trabajo con reglas, un chatbot o un agente de IA, y cuánto cuesta cada uno."
date: 2026-03-19
tags: [Agentes de IA, Automatización]
keywords: ["chatbot o agente de IA", "diferencia entre chatbot y agente de IA", "agente de IA o automatización", "tipos de automatización con IA", "automatización con reglas o con IA", "cómo elegir automatización con IA"]
cover: ./cover.webp
coverAlt: "Grabado de un empalme ferroviario con tres vías que se separan y un guardagujas junto a una palanca"
---

La “automatización con IA” se vende como un solo producto. En la práctica son tres máquinas distintas: un flujo de trabajo que sigue reglas fijas, un chatbot que responde a partir de su conocimiento y un agente que decide y actúa. Este artículo le da tres preguntas y una tabla de decisión para elegir entre ellas antes de pagar por la equivocada.

## Tres máquinas bajo un mismo nombre

Un **flujo de trabajo** es una receta. Cuando pasa esto, hacer aquello, y después lo otro. Cada paso lo decidió la persona que lo construyó.

Un **chatbot** es un compañero muy leído en el mostrador de información. Responde preguntas a partir de los documentos que usted le dio, y no hace nada más.

Un **agente** es un empleado júnior con un objetivo y un juego de herramientas. Lee la situación, elige él mismo el siguiente paso y lo da.

La diferencia que importa es quién decide el siguiente paso. En un flujo de trabajo, quien lo construyó decidió todo de antemano. En un chatbot no hay siguiente paso, solo una respuesta. En un agente, el modelo decide mientras el trabajo ocurre.

Las empresas que hacen los modelos trazan la misma línea. La guía de Anthropic [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) separa los flujos de trabajo, donde los pasos están fijados en el código, de los agentes, donde el modelo dirige su propio proceso. La guía de OpenAI [A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) dice que un chatbot sencillo no es un agente, y que cuando una tarea no lo necesita claramente, “puede bastar una solución determinista”. Determinista significa que la misma entrada da siempre la misma salida.

## Automatización simple: pasos fijos para reglas estables

Un flujo de trabajo conecta sus herramientas y mueve datos entre ellas según reglas. Se envía un formulario, aparece una oportunidad en el CRM, se crea una tarea para un gestor, sale un correo de confirmación. Nada de eso necesita IA. Herramientas como n8n, Make y Zapier existen justamente para esto, y las comparo en [n8n, Make o Zapier: cómo elijo para cada tarea](/es/blog/n8n-vs-make-vs-zapier).

La idea es más antigua que las computadoras. El telar de Jacquard de 1804 tejía su dibujo a partir de tarjetas perforadas, un paso fijo tras otro.

El CRM que hay detrás de este sitio tiene una regla del mismo tipo: cuando una oportunidad entra en una etapa, se crea una tarea. No opina ni toma la iniciativa, que es lo que quiero de él.

![Grabado de una caja de música de latón abierta que muestra su cilindro de púas y su peine de acero](./1.webp)

Un flujo de trabajo puede contener un paso de IA y seguir siendo un flujo de trabajo. Leer una factura en PDF con un modelo y escribir los números en una tabla es un paso fijo dentro de una secuencia fija. El modelo rellena los campos. No elige qué pasa después.

Los flujos de trabajo encajan cuando la entrada llega con una forma conocida (un formulario, una fila de una hoja de cálculo, un aviso de pago) y las reglas caben en una página. Les cuesta cuando la entrada es texto libre o cuando a las reglas les sale una rama nueva cada semana.

## Un chatbot: respuestas a partir de su conocimiento

Un chatbot recibe una pregunta en lenguaje corriente y escribe una respuesta a partir del material que usted le dio: una lista de precios, políticas, descripciones de productos, normativa. El nombre técnico de “primero búscalo en mis documentos y después responde” es RAG, sigla en inglés de “generación aumentada por recuperación”.

Dos de mis propios proyectos funcionan así. El consultor de IA de este sitio responde preguntas sobre los servicios, los precios y cómo se desarrolla un proyecto, y dice que para un presupuesto en firme sigo haciendo falta yo. КадроВед AI, un asistente de recursos humanos, responde preguntas de derecho laboral a partir del texto de la normativa.

Un chatbot lee y escribe. No cambia nada en sus sistemas, y eso lo hace más seguro que un agente. No es inofensivo, porque una respuesta equivocada sigue siendo la respuesta de su empresa. En 2024, un tribunal canadiense ordenó a [Air Canada indemnizar a un cliente](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) después de que el chatbot de su sitio web dijera que una tarifa por duelo se podía reclamar después de comprar el pasaje, algo que la política de la aerolínea no permitía.

Los chatbots encajan cuando la gente hace las mismas 40 preguntas de 400 maneras, las respuestas existen por escrito y hay una persona disponible para todo lo que queda fuera de ese material.

## Un agente: un objetivo, herramientas y un ciclo

Un agente recibe un objetivo, un juego de herramientas y permiso para usarlas. Aquí una herramienta es una acción que el modelo puede invocar: consultar un calendario, crear una reserva, enviar un correo, emitir un reembolso. [MCP en palabras sencillas](/es/blog/mcp-for-business-owners) explica cómo se conectan esas herramientas.

El agente trabaja en un ciclo. Lee la situación, elige una herramienta, mira el resultado y decide qué hacer después, hasta que se cumple el objetivo o se rinde y llama a una persona.

![Grabado de un timón de barco junto a una bitácora de latón con su brújula sobre una cubierta de madera](./2.webp)

Los agentes encajan en el trabajo donde el camino cambia de un caso a otro. La misma solicitud lleva 2 pasos con un cliente y 7 con otro, y nadie puede dibujar el diagrama de flujo completo.

Esa flexibilidad tiene un precio. Un agente hace varias llamadas al modelo por tarea, así que cada tarea cuesta más de ejecutar. Como elige sus propios pasos, usted no puede probar todos los caminos antes del lanzamiento, solo una muestra grande de ellos.

Cada herramienta que usted le entrega es también una acción que puede ejecutar en el momento equivocado. Repaso lo básico en [Agentes de IA para pequeñas empresas: qué hacen y qué no](/es/blog/ai-agents-for-small-business).

## Las tres preguntas

Para ubicar un proceso, haga tres preguntas en este orden.

1. **¿La entrada está estructurada?** Una entrada estructurada tiene campos fijos: un formulario web, una fila de una tabla, un pedido de la tienda. Una entrada no estructurada es texto libre, un mensaje de voz o una carta escaneada.
2. **¿Las reglas son estables?** Las reglas estables se pueden escribir una vez y siguen siendo válidas durante meses. Las reglas inestables dependen del contexto, de las excepciones y del criterio.
3. **¿Una acción equivocada sale cara?** Una etiqueta equivocada en un ticket no cuesta nada. Un reembolso equivocado, una cláusula de contrato equivocada o una promesa equivocada a un cliente cuestan dinero o confianza, y algunos no se pueden deshacer.

Entrada estructurada y reglas estables apuntan a un flujo de trabajo, sea cual sea el riesgo. El riesgo está en las reglas, y usted puede leerlas.

Entrada no estructurada con respuestas estables apunta a un chatbot, o a un flujo de trabajo con un paso de IA que convierte el texto en campos. El modelo se ocupa de la redacción. Las reglas siguen decidiendo la acción.

Entrada no estructurada y reglas inestables son el territorio del agente. Aquí la tercera pregunta decide cuánta libertad recibe. Donde una acción equivocada es barata y reversible, el agente puede actuar solo. Donde sale cara, el agente prepara la acción y una persona la aprueba.

![Grabado de una lámpara de seguridad de minero con malla metálica sobre una repisa de piedra tosca](./3.webp)

Una prueba para la tercera pregunta: imagine que la máquina se equivoca 1 vez de cada 50. Si usted se encogería de hombros y lo arreglaría, automatice la acción. Si perdería un cliente, mantenga a una persona en el último paso.

## Costo y fallos, lado a lado

| | Flujo de trabajo | Chatbot | Agente |
|---|---|---|---|
| Quién decide el siguiente paso | Quien lo construyó, de antemano | Nadie, solo responde | El modelo, durante el trabajo |
| Qué entrada maneja | Campos estructurados | Preguntas en texto libre | Texto libre, archivos, casos mixtos |
| Puede cambiar sus sistemas | Sí, según una regla fija | No | Sí, por decisión propia |
| Costo de funcionamiento | Fijo y bajo | Por mensaje | Por tarea, varias llamadas al modelo |
| Fallo típico | Se detiene ante una entrada inesperada | Una respuesta equivocada dicha con seguridad | Una acción equivocada |
| Pruebas antes del lanzamiento | Todas las ramas | Una lista de preguntas reales | Muchos casos y, después, supervisión |

Los fallos se distinguen por el ruido que hacen. Un flujo de trabajo normalmente se detiene, y alguien nota la cola. Un chatbot falla en silencio, con una frase fluida que suena bien. Un agente puede fallar en silencio y seguir adelante, y por eso sus acciones necesitan un registro que una persona lea.

El costo de desarrollo sigue el mismo orden: un flujo de trabajo es lo más barato de construir y de cambiar, y un agente es lo que más cuesta, sobre todo en pruebas y en las barreras de protección alrededor de sus herramientas.

## Una tabla de decisión con ejemplos

| Proceso | Entrada | Reglas | Acción equivocada | Qué encaja |
|---|---|---|---|---|
| Del formulario web al CRM, con tarea y correo de confirmación | Estructurada | Estables | Barata | Flujo de trabajo |
| Facturas en PDF a una tabla contable | Semiestructurada | Estables | Se detecta en la revisión | Flujo de trabajo con un paso de lectura con IA |
| Preguntas sobre precios, entregas y políticas | Texto libre | Por escrito | Moderada | Chatbot con traspaso a una persona |
| Reservas y cambios de fecha por chat | Texto libre | Casi siempre estables | Reversible | Agente con una lista corta de herramientas |
| Reembolsos, cambios de contrato, preguntas legales | Cualquiera | Criterio | Cara | Una persona, con un borrador preparado por IA |

La mayoría de los sistemas reales mezcla los tres. Un chatbot responde la pregunta, un flujo de trabajo crea la oportunidad y un agente atiende solo las conversaciones que no encajan en ninguno de los dos. El error es entregar todo el proceso a la máquina más potente porque, en teoría, puede hacerlo todo.

## Un ejemplo con números inventados

Tome una empresa que alquila maquinaria de construcción. 2 coordinadores dedican cada uno 15 horas a la semana a las consultas entrantes, y su tiempo cuesta $30 la hora. Son 2 × 15 × 4.33 = 129.9 horas al mes. Digamos 130 horas, o $3,900.

Las tres preguntas reparten esas horas en tres montones.

- **Solicitudes de reserva desde el formulario del sitio web: 60% de las horas, 78 al mes.** Entrada estructurada, reglas estables. Un flujo de trabajo comprueba la disponibilidad, crea la reserva y envía la confirmación. Asume el 80% de este montón: 62.4 horas.
- **Preguntas sobre depósitos, entregas y condiciones: 25%, o 32.5 horas.** Texto libre, pero las respuestas están por escrito. Un chatbot responde y pasa el resto a un coordinador. Asume el 60% de este montón: 19.5 horas.
- **Cambios, daños y disputas: 15%, o 19.5 horas.** Reglas inestables y errores caros. Este montón se queda con las personas.

Horas ahorradas: 62.4 + 19.5 = 81.9 al mes, que es el 63% del total. A $30 la hora, son $2,457 al mes.

![Grabado de una carretilla de albañil con una pala, un cubo y un rollo de cuerda](./4.webp)

Supongamos que construir el flujo de trabajo cuesta $3,500 y el chatbot $4,000, y que los dos juntos cuestan $150 al mes de funcionamiento. El ahorro neto es $2,457 − $150 = $2,307 al mes. El plazo de recuperación es $7,500 ÷ $2,307 = 3.3 meses.

Nada en este plan necesitó un agente. El montón que más se parece a trabajo de agente, las disputas, es aquel donde una acción equivocada cuesta más, así que se quedó con los coordinadores. La cuenta en sí viene de [Cómo calcular el retorno de la automatización](/es/blog/automation-payback).

## Lo que las tres preguntas no incluyen

Las preguntas clasifican procesos. No le dicen si vale la pena automatizar un proceso, y hay trabajo que debe seguir siendo manual por razones que no tienen nada que ver con la tecnología. Las enumero en [Procesos que yo no automatizaría](/es/blog/processes-not-to-automate).

Las etiquetas también son menos ordenadas que mi tabla. Muchos productos que se venden como agentes son chatbots o flujos de trabajo con un modelo dentro. Ignore la etiqueta. Pregunte quién decide el siguiente paso y qué tiene permitido cambiar esa cosa.

Un chatbot es tan bueno como los documentos que tiene detrás, no más. Si sus precios viven en tres hojas de cálculo que no coinciden, el chatbot elegirá una. Arregle la fuente antes de construir la máquina.

Ninguna de las tres elimina a las personas. Cada una las traslada a la revisión, las excepciones y el criterio.

## La regla de decisión

Tome la máquina más simple que encaje, en este orden.

Si la entrada está estructurada y las reglas caben en una página, construya un flujo de trabajo y deténgase ahí.

Si la gente hace preguntas y las respuestas están por escrito, añada un chatbot con un traspaso claro a una persona.

Si el camino cambia de un caso a otro y un paso equivocado es barato de deshacer, use un agente con una lista corta de herramientas y un registro.

Si una acción equivocada sale cara, deje que la máquina prepare y que una persona decida, sea cual sea la máquina.

## Preguntas frecuentes

### ¿Un chatbot es un agente de IA?

No según la definición habitual. Un chatbot responde preguntas a partir del conocimiento que recibió y no ejecuta acciones en otros sistemas. Se convierte en agente cuando recibe herramientas, como crear una reserva, y decide por sí mismo cuándo usarlas.

### ¿Necesito IA para automatizar un proceso?

A menudo no. Si la entrada llega en campos fijos y las reglas son estables, un flujo de trabajo basado en reglas hace el trabajo a menor costo y se comporta igual todas las veces. La IA se gana su lugar cuando la entrada es texto libre, documentos o voz.

### ¿Puedo empezar con un flujo de trabajo y añadir un agente después?

Sí, y es el orden que recomiendo. El flujo de trabajo resuelve los casos limpios desde el primer día y le muestra, con sus fallos, qué casos no encajan en las reglas. Esos casos son la especificación para un chatbot o un agente posterior.

## El siguiente paso

La forma más rápida de notar la diferencia es ver trabajar a un agente. La demo de agente de ventas en [el Lab](/es/lab) muestra cada llamada a una herramienta en el momento en que ocurre.

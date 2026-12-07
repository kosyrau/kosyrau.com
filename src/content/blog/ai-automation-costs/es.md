---
title: "El costo real de automatizar con IA: construir, operar y mantener"
description: "Presupueste una automatización con IA completa: diagnóstico, desarrollo, integraciones, uso del modelo, hosting, supervisión y mantenimiento, con un ejemplo."
date: 2026-05-05
tags: [Automatización, ROI]
keywords: ["costo de la automatización con IA", "cuánto cuesta automatizar con IA", "costos de funcionamiento de la IA", "precio de los tokens", "costo de mantenimiento de una automatización", "presupuesto de automatización"]
cover: ./cover.webp
coverAlt: "Grabado de una locomotora de vapor que carga agua y carbón en un pequeño depósito"
---

La fórmula simple de retorno pide un solo costo: el precio del desarrollo. Una automatización en funcionamiento tiene varios más, unos se pagan una vez y otros cada mes, y los mensuales deciden si el ahorro es real. Este artículo los enumera, explica cómo se cobra el uso de la IA y recorre un presupuesto completo para un proceso.

## Dos tipos de costo

Piense en una camioneta de reparto. El precio de compra es un número, y el combustible, el seguro y las revisiones son otro conjunto que no se acaba nunca. Una automatización funciona igual: está lo que usted paga por tenerla y lo que paga por mantenerla en marcha.

| Costo | Cuándo | De qué depende |
| --- | --- | --- |
| Diagnóstico | Una vez | Lo bien que ya se entiende el proceso |
| Desarrollo | Una vez | El número de pasos y excepciones |
| Integraciones | Una vez, y después mantenimiento | El número de sistemas que se tocan |
| Pruebas y capacitación | Una vez | Las horas de su propio equipo |
| Uso del modelo | Mensual | El volumen y la longitud de los documentos |
| Hosting y plataforma | Mensual | Casi todo fijo |
| Supervisión | Mensual | Las horas de alguien |
| Mantenimiento y cambios | Mensual | Con qué frecuencia cambia su negocio |

La [fórmula de retorno de cuatro números](/es/blog/automation-payback) usa solo la segunda fila. Para un primer vistazo está bien. Antes de firmar nada, complete las otras siete.

## El diagnóstico antes del desarrollo

El diagnóstico es el trabajo de averiguar cómo funciona de verdad el proceso: quién hace qué, con qué frecuencia y dónde se esconden las excepciones. Traté la parte de medición en el artículo sobre [cómo medir un proceso antes de automatizarlo](/es/blog/measure-process-before-automation).

Tiene un precio incluso cuando nadie lo factura. Su gente dedica horas a explicar su trabajo y a reunir ejemplos. Si el mapeo lo hace una persona externa, hay además unos honorarios. Mi propia Auditoría de IA para su negocio, que figura en [la página de servicios](/es/services), cuesta $950 y lleva de 1 a 2 semanas.

Saltarse el diagnóstico no elimina el costo. Lo traslada al desarrollo, donde las mismas preguntas aparecen como solicitudes de cambio a un precio más alto.

## El desarrollo y las integraciones

El desarrollo es el número por el que todo el mundo pregunta, y para un proceso debería ser un precio fijo acordado antes de empezar el trabajo.

Lo que más mueve ese precio son las integraciones. Una integración es una conexión entre la automatización y uno de sus sistemas: el buzón de correo, el CRM, el programa de contabilidad, una hoja de cálculo compartida. A cada uno hay que llegar, leerlo, escribir en él y probarlo.

![Grabado de dos tubos de hierro unidos por una brida atornillada con un volante](./1.webp)

Los sistemas con una API, una puerta que un programa ofrece a otros programas, son baratos de conectar. Los programas de escritorio antiguos y los portales por los que solo una persona puede ir haciendo clic son caros. Así que cuente los sistemas antes de pedir una cotización. Un proceso que toca 2 sistemas y otro que toca 5 son proyectos distintos, aunque los pasos se parezcan.

Cada integración es además una futura partida de mantenimiento. Cuando el otro proveedor cambia su sistema, lo que se rompe es su conexión.

## El uso del modelo y el precio de los tokens

El modelo de IA se alquila, y el alquiler va con contador. La unidad es el token, un trozo de palabra. La regla práctica de OpenAI para el inglés es que [un token equivale a unas tres cuartas partes de una palabra](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), así que 100 tokens son más o menos 75 palabras.

Proveedores como [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) y [Google](https://ai.google.dev/gemini-api/docs/pricing) publican precios por millón de tokens. Tres cosas de esas listas de precios importan para un presupuesto.

- **La entrada y la salida se cobran por separado.** La entrada es todo lo que usted envía: las instrucciones y el documento. La salida es lo que el modelo escribe de vuelta, y cuesta varias veces más por token.
- **Los modelos vienen en varios tamaños.** Los modelos más pequeños cuestan una fracción de los más grandes, y muchas tareas rutinarias no necesitan el más grande.
- **Hay descuentos.** El trabajo que puede esperar suele costar más o menos la mitad mediante el procesamiento por lotes, y el texto que se repite en cada solicitud, como las instrucciones, se puede facturar a una tarifa reducida por caché.

No cito precios actuales porque cambian. Lea la lista de precios el día en que haga el presupuesto, y anote la fecha al lado de lo que copie de ella.

## Una estimación del uso mensual

No necesita un desarrollador para estimar la factura. Necesita una muestra y una multiplicación.

1. Cuente las unidades al mes: documentos, correos o pedidos.
2. Pase 20 reales por el modelo y lea el número de tokens en el informe de uso del proveedor: entrada y salida por unidad.
3. Multiplique unidades × tokens por unidad ÷ 1,000,000 × el precio por millón. Hágalo por separado para la entrada y la salida.
4. Sume un 30% por reintentos, documentos más largos y crecimiento.

Dos detalles suelen sorprender. El primero es que las instrucciones se envían con cada unidad, así que un prompt largo se paga miles de veces.

![Grabado de un contador de gas de latón con las esferas en blanco y un tubo de suministro enrollado](./2.webp)

El segundo es que la proporción de tres cuartos vale para texto en inglés. Otros idiomas y los escaneos desordenados pueden producir más tokens por la misma página, que es otra razón para medir y no adivinar.

## Hosting, supervisión y mantenimiento

**El hosting** es donde vive la automatización. Es una suscripción a una plataforma de automatización o un servidor pequeño, y suele ser la partida más previsible. Comparé las plataformas en [n8n, Make o Zapier](/es/blog/n8n-vs-make-vs-zapier).

**La supervisión** es la partida que la mayoría de los presupuestos olvida. Las automatizaciones fallan en silencio: un proveedor cambia el formato de un correo, una contraseña caduca, un campo cambia de nombre. Alguien tiene que ver la alerta y vaciar la cola de elementos que el sistema no pudo resolver. Ese alguien tiene un costo por hora.

**El mantenimiento** es el trabajo de mantenerla viva mientras el mundo a su alrededor se mueve. Los proveedores retiran versiones antiguas de los modelos, y la sustituta hay que probarla con sus documentos antes del cambio. Los sistemas conectados se actualizan. Como regla práctica, reservo entre el 15% y el 20% del precio del desarrollo al año.

## Solicitudes de cambio y capacitación

Su negocio no se va a quedar quieto por la automatización. Un nuevo tipo de documento, un nuevo proveedor o una nueva regla de aprobación significan, cada uno, un pequeño trabajo adicional. Yo aparto alrededor del 10% del precio del desarrollo al año para cambios, y desconfiaría de un presupuesto que no tenga nada en esa partida.

La capacitación se paga en horas. Las personas que antes hacían la tarea ahora revisan lo que produce el sistema y se ocupan de las excepciones, y tienen que aprender ese trabajo nuevo. La parte que se queda con ellas es el tema de [la regla del 60-80%](/es/blog/human-in-the-loop).

![Grabado de una aceitera, una llave inglesa y un trapo doblado sobre un banco de trabajo](./3.webp)

No cuente dos veces ese tiempo de revisión. La fórmula de retorno ya deja entre el 20% y el 40% de las horas con las personas, así que ya está descontado del ahorro y no se suma a los costos.

## Un presupuesto paso a paso con números inventados

Tome el ejemplo del artículo sobre el retorno. Tres ejecutivos dedican 10 horas a la semana cada uno a copiar pedidos del correo a un CRM, su tiempo cuesta $25 la hora y el 70% se puede automatizar. El ahorro es 3 × 10 × 4.33 × 0.7 × $25 = $2,273 al mes. Frente a un desarrollo de $6,000, el plazo de recuperación simple es de 2.6 meses.

Ahora el costo único completo.

| Partida única | Importe |
| --- | --- |
| Diagnóstico | $950 |
| Desarrollo | $6,000 |
| Una integración adicional con el sistema de contabilidad | $1,200 |
| Pruebas y capacitación: 24 horas del personal × $25 | $600 |
| **Total** | **$8,750** |

Para el uso del modelo, suponga que hay 2,000 pedidos al mes y que la muestra da 2,500 tokens de entrada y 500 tokens de salida por pedido. A un precio inventado de $3 por millón de tokens de entrada y $15 por millón de tokens de salida, la entrada son 5 millones de tokens × $3 = $15 y la salida es 1 millón de tokens × $15 = $15. Con el 30% encima, $30 se convierten en $39.

| Partida mensual | Importe |
| --- | --- |
| Uso del modelo | $39 |
| Plataforma y hosting | $50 |
| Supervisión: 1.5 horas a la semana × 4.33 × $25 | $162 |
| Mantenimiento: 15% de $6,000 ÷ 12 | $75 |
| Cambios: 10% de $6,000 ÷ 12 | $50 |
| **Total** | **$376** |

El ahorro neto es $2,273 − $376 = $1,897 al mes, y el plazo de recuperación es $8,750 ÷ $1,897 = 4.6 meses. Es casi el doble de la respuesta simple, y el proyecto sigue siendo un buen candidato.

Destacan dos cosas. El uso del modelo, el costo que más preocupa a la gente, es la partida más pequeña. La persona que vigila el sistema es la más grande.

Ahora haga el proceso más pequeño: 1 ejecutivo en lugar de 3. El ahorro baja a $758 al mes, mientras que los costos de funcionamiento apenas se mueven, porque solo el uso del modelo sigue al volumen. Incluso con los mismos $376, el ahorro neto es de $382 y el plazo de recuperación es $8,750 ÷ $382 = 23 meses. El mismo desarrollo ha pasado de un sí fácil a uno dudoso.

## Los costos de funcionamiento, a la vista

Los costos de funcionamiento crecen cuando nadie los mira. Cuatro hábitos los mantienen visibles.

- **Una línea por automatización** en las cuentas mensuales, no una parte de una factura general de software.
- **Una clave distinta por automatización.** Una clave es la contraseña que su sistema usa con el proveedor del modelo. Con una clave por proceso, el informe de uso del proveedor le desglosa la factura.
- **Un límite de gasto o una alerta** en la consola del proveedor, donde se ofrezca, fijado un poco por encima de la estimación.
- **Costo por unidad.** Divida el costo de funcionamiento del mes entre las unidades procesadas. En el ejemplo, $376 ÷ 2,000 pedidos es alrededor de $0.19 por pedido.

Ese último número es el que hay que vigilar con el tiempo.

![Grabado de un indicador de nivel de agua de vidrio en una caldera con un farol de mano al lado](./4.webp)

Si el costo por unidad sube mientras el volumen se mantiene, algo ha cambiado: un prompt más largo, más reintentos o un modelo más grande de lo que la tarea necesita.

## Lo que un presupuesto no puede prever

Un presupuesto es una estimación hecha antes de que el sistema se haya enfrentado al trabajo real. Los proveedores cambian los precios, en ambas direcciones. El volumen crece o se reduce. La precisión puede desviarse cuando los documentos que llegan cambian de forma, y el costo de un error que se cuela, como una factura equivocada enviada a un cliente, queda fuera de cualquier tabla.

Así que trate las cifras como un primer borrador. Después de 3 meses de uso real, sustituya cada estimación por el número real y vuelva a calcular el retorno.

## Una regla de decisión

Reste del ahorro los costos mensuales de funcionamiento antes de dividir. Si el plazo de recuperación neto es inferior a un año, el proceso es un buen candidato. Si supera los dos años, automatice primero otra cosa.

Yo añado dos comprobaciones propias. Si los costos de funcionamiento se comen más de un tercio, aproximadamente, del ahorro bruto, el proceso es demasiado pequeño o el diseño demasiado pesado. Y si no se puede nombrar a la persona que vigila el sistema, no lo construya todavía.

## Preguntas frecuentes

### ¿Cuánto cuesta la automatización con IA para una pequeña empresa?

Para un proceso, cuente con un costo único de diagnóstico, desarrollo e integraciones, más un costo mensual de funcionamiento. Mi Sprint de automatización, que cubre un proceso de principio a fin, parte de $3,500. La parte mensual depende del volumen y de quién supervisa el sistema, y el presupuesto de ejemplo de arriba muestra cómo estimarla.

### ¿Qué son los tokens en los precios de la IA?

Los tokens son los trozos de texto que un modelo lee y escribe, cada uno de unas tres cuartas partes de una palabra en inglés. Los proveedores cobran por millón de tokens, con un precio para lo que usted envía y otro más alto para lo que el modelo escribe de vuelta.

### ¿El modelo de IA es el mayor costo de funcionamiento?

A menudo no. En el presupuesto de ejemplo de arriba es la partida más pequeña, y las horas de la persona que supervisa el sistema cuestan cuatro veces más. El modelo pasa a ser el costo principal con volúmenes altos o cuando se envían documentos muy largos con cada solicitud.

### ¿Cuánto debo presupuestar para mantenimiento?

Mi regla práctica es entre el 15% y el 20% del precio del desarrollo al año, más alrededor de un 10% para cambios y una o dos horas semanales de la atención de alguien.

Calcule el ahorro bruto en la [calculadora de retorno](/es/lab#roi) y después reste sus costos mensuales de funcionamiento antes de fiarse del resultado.

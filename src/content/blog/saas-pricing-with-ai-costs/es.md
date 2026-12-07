---
title: "Precios de un SaaS cuando la IA es el mayor costo"
description: "Calcule lo que le cuesta un usuario al mes en llamadas de IA, elija entre precio por usuario, uso, créditos o planes y fije límites que protejan su margen."
date: 2026-07-21
tags: [SaaS, Precios]
keywords: ["precios de un SaaS con IA", "precio por uso", "precios por créditos", "costo de IA por usuario", "estrategia de precios SaaS", "margen de un producto con IA"]
cover: ./cover.webp
coverAlt: "Grabado de una caseta de peaje junto a un camino rural con un viajero que espera ante la barrera"
---

Al software clásico casi no le cuesta nada atender a un usuario más, y por eso un precio mensual fijo funciona. Un producto construido sobre modelos de IA paga por cada solicitud, y un solo cliente entusiasta puede costar más de lo que paga. Este artículo muestra cómo calcular el costo por usuario, elegir un modelo de precios y fijar límites antes de que llegue la primera factura grande del proveedor del modelo.

Construyo productos SaaS de IA propios: [Accountant AI](/es/work/accountant-ai), [КадроВед AI](/es/work/kadroved), que es un asistente de recursos humanos, y [SubmitPilot](/es/work/submitpilot). El método que sigue es el que uso para resolver esta cuestión.

## Por qué falla la tarifa fija

Una tarifa fija es una apuesta a que atender a cualquier cliente cuesta más o menos lo mismo. Con el software clásico la apuesta es segura. Un cliente que entra 50 veces al día usa un poco más de tiempo de servidor que uno que entra dos, y la diferencia es tan pequeña que no se ve.

Con la IA la diferencia aparece en la factura. Cada pregunta, cada documento generado y cada archivo procesado es una llamada de pago a un modelo. Un cliente que usa el producto 10 veces más cuesta unas 10 veces más.

Además, el uso rara vez es parejo. Cuente con que un grupo pequeño de usuarios intensivos genere buena parte de las solicitudes, y compruebe el reparto real en sus propios registros. Con un precio fijo, los clientes a los que más les gusta el producto son justo aquellos con los que usted pierde dinero.

## Costo por usuario al mes

Empiece por la unidad en la que cobran los proveedores. Un token es un trozo de palabra: según la regla práctica de OpenAI, [un token equivale a unas tres cuartas partes de una palabra en inglés](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). El modelo lee tokens, y eso es la entrada: sus instrucciones, la pregunta del cliente, los documentos que usted adjunte. Después escribe tokens, y eso es la salida.

Las listas de precios de [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) y [Google](https://ai.google.dev/gemini-api/docs/pricing) están hechas de la misma manera: un precio por millón de tokens de entrada y un precio más alto por millón de tokens de salida, distintos para cada modelo. En el momento de escribir esto, la salida cuesta varias veces más que la entrada en las tres, y los modelos más grandes cuestan muchas veces más que los más pequeños. Consulte las listas vigentes, porque cambian.

El costo de una acción en su producto es entonces:

costo por acción = (tokens de entrada × precio de entrada + tokens de salida × precio de salida) ÷ 1,000,000

Tres cosas hacen que la cifra real sea más alta que la primera estimación:

- **Entrada oculta.** Las instrucciones que usted envía con cada solicitud, los fragmentos que busca y adjunta, el historial de la conversación. En un chat, cada mensaje nuevo vuelve a enviar los anteriores.
- **Varias llamadas por acción.** Un solo botón “Generar informe” puede tener 5 llamadas detrás.
- **Reintentos y fallos.** Una llamada que agota el tiempo de espera o devuelve algo inservible también se paga.

Así que no estime a partir del prompt que escribió. Registre los tokens de cada llamada real desde el primer día, junto con el cliente y la acción, y lea los números en el registro.

![Grabado de un montón de carbón sobre una báscula de plataforma de hierro con una pesa corrediza](./1.webp)

Después tome dos cifras al mes. La primera es la del cliente típico, el que queda en la mitad de la lista. La segunda es la del cliente intensivo, el que usa más que 95 de cada 100. Un promedio, por sí solo, esconde justamente a los clientes que rompen el plan.

## Cuatro modelos de precios

| Modelo | Cómo funciona | Encaja cuando | Riesgo principal |
|---|---|---|---|
| Por usuario | Un precio fijo por usuario al mes | El uso por usuario es bajo y parejo | Los usuarios intensivos cuestan más de lo que pagan |
| Por uso | El cliente paga por documento, respuesta o tarea | Los volúmenes varían mucho de un cliente a otro | La factura es difícil de prever, y el comprador duda |
| Créditos | El cliente compra un paquete; cada acción gasta una parte | Las acciones tienen costos muy distintos | Los créditos hay que explicarlos, y los que no se usan traen disputas |
| Planes con límites | Un precio fijo incluye una cantidad; lo demás se paga aparte | La mayoría de los productos para empresas | El límite tiene que salir de datos reales |

El precio por usuario es el más fácil de vender, porque el comprador multiplica dos números y ya tiene un presupuesto. Sobrevive solo mientras el costo de IA por usuario sea pequeño frente al precio.

El precio por uso puro es el más honesto con el costo y el más difícil de comprar. Quien aprueba una herramienta quiere saber cuánto costará el mes que viene.

Los créditos ponen una sola moneda entre sus costos y las acciones del cliente. Eso ayuda cuando una respuesta breve y un análisis de 40 páginas conviven en el mismo producto. También le permite cambiar lo que cuesta una acción sin reescribir los planes.

![Grabado de un rollo de boletos de papel junto a la perforadora de acero de un revisor](./2.webp)

Por los planes con límites empezaría yo en la mayoría de los productos para empresas: un precio mensual conocido, una cantidad incluida clara y un precio publicado para lo que se use de más. Se lee como un plan de telefonía, y todo el mundo ya sabe leer uno.

Elija el modelo que elija, venda en unidades que el cliente reconozca: documentos, respuestas, informes. Los tokens son su unidad de costo, y nadie fuera de su equipo debería tener que pensar en ellos.

## Reglas de margen

El costo marca el piso de un precio. El valor marca el precio. Si el producto le ahorra a un cliente 20 horas al mes, ponga el precio en función de esas horas y use el costo solo para comprobar que ningún plan pueda dar pérdidas.

Mis reglas de trabajo para esa comprobación:

1. Para el cliente típico de un plan, el costo de IA se mantiene por debajo del 25% del precio del plan.
2. Para un cliente que usa todo lo que el plan incluye, se mantiene por debajo del 50%.
3. Ningún cliente puede costar más de lo que paga. Todo plan tiene un límite, o un precio por consumo por encima de él.
4. La prueba gratuita tiene un tope en unidades. Nunca es “ilimitada durante 14 días”.

Los porcentajes son mis reglas prácticas, y no hay ningún estándar del sector detrás de ellos. El espacio que dejan es para todo lo demás que cuesta un producto: hosting, soporte, comisiones de pago y el mes en que un prompt se vuelve más pesado de lo previsto. Repasé esas partidas en [el costo real de la automatización con IA](/es/blog/ai-automation-costs).

Antes de subir un precio, mire el lado del costo. Envíe las solicitudes fáciles a un modelo más pequeño. Acorte lo que adjunta a cada llamada. Use los descuentos de los proveedores para el trabajo que puede esperar: en el momento de escribir esto, OpenAI, Anthropic y Google ofrecen el procesamiento por lotes a mitad de precio, y la entrada repetida que se lee de una caché a una fracción de la tarifa normal.

## Límites, uso razonable y el medidor de consumo

Un límite protege el margen solo si el producto sabe qué hacer cuando un cliente lo alcanza. Decídalo antes del lanzamiento y escríbalo en la página de precios.

Hay tres opciones honestas. La primera es un corte total hasta el siguiente periodo, con un botón para comprar más. La segunda es un excedente de pago a un precio publicado por unidad. La tercera es un aterrizaje suave: el producto sigue funcionando con un modelo más pequeño y más barato, o más despacio, hasta que el periodo se reinicia.

Lo que no funciona es una cláusula vaga de “uso razonable” sin ningún número detrás. El cliente no puede planificar con ella, y usted acaba haciéndola cumplir por correo.

Añada un segundo límite, técnico: un tope de solicitudes por minuto para cada cuenta. No tiene nada que ver con los precios. Impide que un script, un error o un acceso robado gasten el presupuesto de un mes en una hora.

![Grabado de una vela gruesa marcada con anillos, consumida hasta la mitad en un candelero de latón](./3.webp)

Después muestre a los clientes en qué punto están:

- un medidor en el panel: lo usado y lo incluido, en las unidades del propio plan;
- un aviso por correo y dentro del producto al 80% y al 100%;
- un registro de consumo con la fecha, la acción y las unidades gastadas;
- la fecha de reinicio y el precio de ampliar, justo al lado del medidor.

Un medidor a la vista convierte el límite de una sorpresa en una decisión que el cliente toma por adelantado. También debería traer menos mensajes a soporte que empiezan con “por qué se detuvo”.

## Un ejemplo con números inventados

Tome un asistente de documentos para empresas pequeñas. Los precios de aquí están inventados para que la aritmética sea fácil y no son la lista de precios de ningún proveedor.

Una respuesta envía 6,000 tokens de entrada (instrucciones, fragmentos adjuntos, la pregunta) y devuelve 500 tokens de salida. El modelo cuesta $3 por millón de tokens de entrada y $15 por millón de tokens de salida.

- Entrada: 6,000 × $3 ÷ 1,000,000 = $0.018
- Salida: 500 × $15 ÷ 1,000,000 = $0.0075
- Una respuesta: $0.0255. Con un 15% más por reintentos, $0.0293. Digamos $0.03.

El registro muestra que un usuario típico hace 200 preguntas al mes y uno intensivo hace 1,500. De cada 100 usuarios, 95 son típicos y 5 son intensivos.

- Usuario típico: 200 × $0.03 = $6 al mes.
- Usuario intensivo: 1,500 × $0.03 = $45 al mes.

En un plan fijo de $29 por usuario, el usuario típico va bien: $6 es el 21% del precio. Cada usuario intensivo cuesta $45 y paga $29, una pérdida de $16 al mes antes de cualquier otro costo.

Toda la base cuesta 95 × $6 + 5 × $45 = $795 frente a $2,900 de ingresos, es decir, el 27%. Los 5 usuarios intensivos suponen $225 de esa cifra. Así que el 5% de los clientes genera el 28% del costo.

![Grabado de una compuerta de madera a medio levantar en el canal estrecho de un molino](./4.webp)

Ahora un plan con límite. El plan de $29 incluye 400 respuestas, y un paquete de 500 más cuesta $30.

- Un usuario en el límite cuesta 400 × $0.03 = $12, que es el 41% de $29. La regla 2 se cumple.
- Atender un paquete cuesta 500 × $0.03 = $15, la mitad de su precio.
- Un usuario intensivo necesita 1,500 − 400 = 1,100 respuestas extra, o sea 3 paquetes. Paga $29 + $90 = $119 y cuesta $45, que es el 38%.

Ningún plan da pérdidas, el plan del usuario típico no cambió y los usuarios intensivos pagan en proporción a lo que usan. Cuente con que algunos protesten. Es una conversación para la que conviene prepararse, y es más fácil que atenderlos a pérdida.

## Lo que el método no incluye

Los precios de los modelos se mueven, y cada modelo cuenta los tokens de forma distinta para el mismo texto. Repita el cálculo cada vez que cambie de modelo.

El método cubre solo la partida de IA. El hosting, el soporte, las comisiones de pago y el costo de conseguir un cliente necesitan sus propias partidas. Las normas fiscales y de facturación para el cobro por uso varían según el país, así que consulte a un contador antes de facturar excedentes.

No dice nada sobre lo que los clientes pagarán. Eso sale del valor del resultado y de lo que cuestan las alternativas, y la única prueba fiable es enseñar el precio a compradores reales.

También da por hecho que usted puede medir el uso por cliente. Si el producto todavía no sabe decir quién gastó qué, construya eso primero. Yo lo pondría en la primera versión, junto al inicio de sesión y la facturación, al decidir [qué conserva un MVP y qué recorta](/es/blog/mvp-in-twelve-weeks).

## Una regla de decisión

- Si el costo de IA del usuario intensivo está por debajo del 10% del precio del plan, cobre por usuario y siga adelante. La IA todavía no es su mayor costo.
- Si el usuario típico cabe por debajo del 25% y el intensivo no, use planes con límites y paquetes de pago.
- Si los clientes difieren 10 veces o más en volumen, o las acciones tienen costos muy distintos, venda por uso o por créditos con una cuota mensual mínima.
- Si hasta el usuario típico cuesta más de la mitad de cualquier precio que el mercado acepte, la página de precios no puede arreglarlo. Reduzca primero el costo por acción.

## Preguntas frecuentes

### ¿Cuánto cuesta una función de IA por usuario?

Depende de tres números: acciones por usuario al mes, tokens por acción y el precio del modelo por millón de tokens. Multiplíquelos, añada un margen para reintentos y haga el cálculo por separado para el usuario típico y para el intensivo. La fuente honesta de los dos primeros números es su propio registro.

### ¿Un producto de IA debe cobrar por usuario o por uso?

Cobrar por usuario funciona cuando el costo de IA por usuario es pequeño y parejo. Cuando el uso varía mucho de un cliente a otro, un plan fijo con una cantidad incluida y un precio publicado para lo demás le da al comprador una factura previsible y protege su margen.

### ¿Cómo funcionan los créditos de IA?

Un crédito es la unidad propia del producto. El cliente compra una cantidad de créditos, y cada acción gasta algunos según una tabla pública. Mantenga la tabla corta y diga con claridad si los créditos sin usar pasan al mes siguiente.

### ¿Qué margen debe buscar un SaaS de IA?

No hay una cifra única. Yo compruebo que el costo de IA se mantenga por debajo de más o menos una cuarta parte del precio para un cliente típico y por debajo de la mitad para uno que usa todo lo incluido, y que ningún plan pueda dar pérdidas.

Haga las cuentas de su propio producto antes de publicar un precio. Si quiere que otro par de ojos las revise, [escríbame](/es/contact).

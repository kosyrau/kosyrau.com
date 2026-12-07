---
title: "PayPal, Stripe o Paddle: cómo cobrar por un producto pequeño"
description: "Elija entre PayPal, Stripe y Paddle según quién se ocupa de los impuestos, cuánto cuesta cada venta, qué le dejan vender y cómo se resuelven las disputas."
date: 2026-09-28
tags: [Herramientas, SaaS]
keywords: ["PayPal o Stripe", "Stripe o Paddle", "merchant of record", "pasarela de pago para SaaS", "comisiones de las pasarelas de pago", "IVA en productos digitales"]
cover: ./cover.webp
coverAlt: "Grabado de una aduana en un muelle de piedra junto a un velero amarrado"
---

Elegir un proveedor de pagos parece una comparación de comisiones, y las comisiones resultan ser la parte menor. La parte mayor es quién pasa a ser el vendedor legal, porque eso decide quién se registra para el impuesto sobre las ventas y el IVA en otros países. Este artículo le presenta los dos modelos, las comisiones publicadas de tres proveedores conocidos, un ejemplo resuelto y una tabla de decisión.

## Dos tipos de proveedor

Un procesador de pagos mueve dinero. Su empresa vende el producto, el procesador cobra la tarjeta y le transfiere el dinero, menos una comisión. Usted es el vendedor que figura en el recibo, y todas las obligaciones de un vendedor siguen siendo suyas: impuestos, facturas, reembolsos y disputas.

Un comerciante registrado (merchant of record) es un revendedor. Legalmente, le compra el producto y se lo vende al cliente en el mismo segundo. En el recibo figura el nombre del revendedor, que cobra el impuesto, lo declara y lo paga, y responde ante el banco cuando un comprador disputa el cargo.

Una comparación sencilla ayuda. Un procesador es un terminal de tarjetas en su propio mostrador. Un comerciante registrado es una tienda por departamentos que pone el producto de usted en su estantería, lo cobra en su propia caja y le envía lo recaudado.

Stripe y PayPal son, en el fondo, procesadores. Paddle es un comerciante registrado. La frontera se ha difuminado un poco: Stripe también ofrece una opción de comerciante registrado, llamada Managed Payments, para [productos digitales que cumplen sus requisitos de elegibilidad](https://docs.stripe.com/payments/managed-payments/eligibility).

## La cuestión fiscal detrás de la elección

El impuesto sobre los productos digitales sigue al comprador. Si vende software o una suscripción a un consumidor de otro país, ese país puede querer su impuesto, a su tasa, aunque usted no tenga oficina allí.

La Unión Europea es el caso más claro. En los servicios digitales vendidos a consumidores, el IVA se debe en el país del cliente, y una empresa de fuera de la UE no tiene umbral mínimo. La [ventanilla única](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en) de la UE, el One Stop Shop, lo suaviza: usted se registra en un Estado miembro y presenta una sola declaración trimestral que los cubre a todos.

Estados Unidos funciona estado por estado, y cada estado fija sus propias reglas sobre cuándo tiene que registrarse un vendedor a distancia. Otros países tienen sus propias versiones.

![Grabado de una caja registradora de latón abierta, con monedas en el cajón y una campanilla](./1.webp)

Con un procesador, todo esto es trabajo suyo. El procesador puede venderle una herramienta que calcula el impuesto correcto en el momento del pago, pero registrarse y declarar le sigue tocando a usted. Con un comerciante registrado, el vendedor es el proveedor, así que los registros y las declaraciones son trabajo de él. Ese trabajo es lo que paga la comisión más alta.

No soy asesor fiscal, y estas reglas cambian. Antes de decidir, pregunte a un contador qué registros exigirían su producto y sus clientes.

## Qué cobra cada uno

Estas son las tarifas publicadas para Estados Unidos en el momento de escribir esto. Las tarifas cambian según el país, así que abra la página de precios del país donde está registrada su empresa.

| | Stripe | PayPal | Paddle |
|---|---|---|---|
| Modelo | Procesador | Procesador | Comerciante registrado |
| Comisión por venta | 2.9% + 30¢ con tarjetas nacionales | 3.49% + $0.49 con PayPal Checkout, 2.99% + $0.49 en pagos estándar con tarjeta | 5% + 50¢ |
| Venta internacional | +1.5% con tarjetas internacionales, +1% si se convierte la moneda | +1.5% en transacciones internacionales | Sin recargo en la página de precios |
| Impuesto sobre las ventas e IVA | Suyos. Stripe Tax los calcula, desde 0.5% por transacción | Suyos | Paddle los cobra, los declara y los paga |
| Suscripciones | Stripe Billing, 0.7% del volumen facturado | Disponibles | Incluidas |
| Disputas | $15 por disputa | $20 por contracargo de tarjeta, $15 por disputa abierta desde una cuenta de PayPal | Las gestiona Paddle |

Las cifras vienen de la [página de precios de Stripe](https://stripe.com/pricing), las [comisiones de PayPal para comercios](https://www.paypal.com/us/business/paypal-business-fees) y la [página de precios de Paddle](https://www.paddle.com/pricing). Managed Payments de Stripe cuesta un 3.5% por transacción exitosa, además de la comisión de pago normal.

Dos cosas de esta tabla importan más que el porcentaje anunciado.

La primera es la parte fija. En una venta de $5, la comisión de Stripe es el 2.9% de $5 más 30¢, unos 45¢, o el 9% del precio. PayPal Checkout sale por unos 66¢, o el 13%, y Paddle por 75¢, o el 15%.

La página de precios de Paddle invita a quienes venden productos de menos de $10 a pedir un precio aparte. Los productos baratos son sensibles a la parte fija, los caros al porcentaje.

La segunda es lo que hay que sumar. La tarifa anunciada de un procesador cubre solo el pago con tarjeta, y las suscripciones, el cálculo de impuestos y las tarjetas extranjeras añaden una línea cada uno.

## Países, liquidaciones y monedas

Cada proveedor mantiene dos listas de países. Una es desde dónde pueden pagar sus clientes, y en los tres cubre casi todo el mundo. La otra es dónde puede abrir una cuenta una empresa, y es más corta y distinta en cada proveedor. Revise esa segunda lista antes de comparar cualquier otra cosa.

Las liquidaciones tienen ritmos distintos. Un procesador suele enviar el dinero a su banco de forma continua, unos días después de cada venta. Un comerciante registrado le paga como a un proveedor, con su propio calendario, que puede ser menos frecuente.

![Grabado de una barrera de peaje atravesada en un camino, con la caseta del guarda](./2.webp)

La moneda es el costo silencioso. Si un comprador paga en euros y su cuenta se liquida en dólares, alguien convierte el dinero y se queda con un margen. Cuente ese margen como un costo de vender en el extranjero.

## Las suscripciones y la página de pago

Una suscripción es más que un cobro repetido. Las tarjetas caducan y fallan, los clientes suben de plan a mitad de mes, y alguien tiene que reintentar los pagos fallidos y enviar los recordatorios. Ese proceso de reintentos se llama dunning. Los tres proveedores pueden gestionar suscripciones, y se diferencian en cuánto de eso tiene que montar usted mismo.

La página de pago es la parte que ve su cliente. El punto fuerte de PayPal es el botón que la gente ya conoce: un comprador con cuenta de PayPal paga sin teclear un número de tarjeta. El de Stripe es el control, porque el formulario de pago puede estar dentro de su propia página y tener su mismo aspecto. Con un comerciante registrado, la página de pago y el recibo llevan el nombre del proveedor junto al suyo, y el proveedor responde las preguntas de facturación de los compradores.

Hay un límite que decide la elección para muchas pequeñas empresas. Los comerciantes registrados están hechos para software y bienes digitales. La [política de uso aceptable](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle) de Paddle excluye los productos físicos y los servicios prestados por personas, como la consultoría, y Managed Payments de Stripe exige igualmente un producto digital totalmente automatizado. Si vende un servicio, necesita un procesador.

## Disputas y fondos retenidos

Un contracargo es un reembolso forzado por el banco del comprador. El comprador le dice al banco que el cargo era incorrecto, el banco recupera el dinero y usted tiene un plazo corto para demostrar que la venta fue legítima. Paga una comisión por cada uno, y si son demasiados ponen en riesgo toda la cuenta.

Con un procesador, la disputa la pelea usted: sube la prueba de entrega, los registros y los correos. Con un comerciante registrado, el vendedor es el proveedor, así que la disputa la gestiona él.

Todos los proveedores revisan además el riesgo de las cuentas, y una revisión puede pausar las liquidaciones mientras dura. Describa el producto con claridad al registrarse, publique una política de reembolsos y responda rápido a las disputas.

## Un ejemplo con números inventados

Tome una empresa de Estados Unidos que vende una aplicación por $30 al mes y hace 300 ventas al mes, $9,000 en total. Para que la aritmética sea corta, todos los compradores pagan con una tarjeta nacional.

- **Stripe como procesador**, con Billing y Stripe Tax: 2.9% + 0.7% + 0.5% son 4.1%. El 4.1% de $30 es $1.23, más 30¢ da $1.53 por venta. 300 × $1.53 = $459 al mes.
- **PayPal Checkout**: el 3.49% de $30 es $1.05, más 49¢ da $1.54 por venta. 300 × $1.54 = $462 al mes, antes de cualquier herramienta de impuestos.
- **Paddle**: el 5% de $30 es $1.50, más 50¢ da $2.00 por venta. 300 × $2.00 = $600 al mes.

La diferencia entre Stripe y Paddle es $600 − $459 = $141 al mes, o $1,692 al año. Ese es el precio de entregar a otro los registros fiscales, las declaraciones y las disputas.

![Grabado de una caja fuerte de hierro con bandas remachadas, un candado y una llave grande](./3.webp)

Ahora cambie un supuesto. Digamos que 120 de los 300 compradores pagan con tarjetas extranjeras en otra moneda. Stripe añade 1.5% y 1%, es decir, el 2.5% de $30, que son 75¢ en cada una de esas ventas.

120 × $0.75 = $90, y el total de Stripe sube a $549. La diferencia se reduce a $51 al mes.

Así que la comparación rara vez es 2.9% contra 5%. En este ejemplo es $549 contra $600, y a cambio de esos $51 otro presenta sus declaraciones de IVA. Si los 300 compradores vivieran en su propio país, donde usted ya declara impuestos, esos mismos $141 le comprarían muy poco.

## Lo que la comparación deja fuera

Los precios cambian, y varían según el país y el volumen. Tome cada cifra de arriba como una foto del momento y lea las páginas de precios actuales antes de comprometerse.

El ejemplo no cuenta los reembolsos, los pagos fallidos ni el costo de construir la integración, que en un producto pequeño puede superar un año de diferencias de comisión. Sobre ese lado de la cuenta escribí en [construir o comprar](/es/blog/build-or-buy-software).

Un comerciante registrado no le lleva a usted la contabilidad. Usted sigue declarando sus ingresos y pagando los impuestos de su empresa. Lo que le quita es el impuesto sobre las ventas y el IVA que cada venta debe al país del comprador.

Cambiar más adelante es posible y nunca sale gratis. Las suscripciones activas están atadas a las tarjetas guardadas en un proveedor, y moverlas es un proyecto aparte. Elija pensando en los próximos dos o tres años.

## Una tabla de decisión

| Su situación | Una primera opción razonable | Por qué |
|---|---|---|
| Un servicio o un paquete de consultoría | PayPal o Stripe | Los comerciantes registrados no venden servicios prestados por personas |
| Bienes físicos | PayPal o Stripe, normalmente a través de la plataforma de su tienda | El mismo límite vale para los productos físicos |
| Un producto digital con compradores sobre todo en su propio país | Stripe o PayPal | Ya declara impuestos en casa, así que gana la comisión más baja |
| Software o una suscripción vendidos a consumidores de muchos países | Paddle, o Stripe con Managed Payments | Los registros y las declaraciones pasan al proveedor |
| Un producto de menos de $10 | La comisión fija más baja que pueda conseguir | La parte fija decide el margen |
| Compradores que esperan un botón conocido | PayPal, solo o junto a las tarjetas | Un botón en el que ya confían quita una duda en el último paso |

Si le corresponden dos filas, que gane la de los impuestos. Una diferencia de comisión le cuesta una cantidad conocida cada mes. Una declaración sin presentar cuesta una cantidad desconocida más adelante.

![Grabado de una diligencia de correos con cuatro caballos que lleva baúles por un camino rural](./4.webp)

En un producto por suscripción, decida el precio antes de elegir el proveedor. De eso hablé en [cómo poner precio a un SaaS cuando la IA es el mayor costo](/es/blog/saas-pricing-with-ai-costs), y la comisión de pago es una línea más del mismo cálculo.

## Cómo cobro yo

Los servicios de precio fijo de este sitio se pueden comprar en línea con PayPal. Quien compra un servicio quiere pagar y recibir un recibo, y un botón de PayPal hace eso. El pago también crea un lead en el CRM propio del sitio.

[Dotwatt](/es/work/dotwatt), mi aplicación para macOS, es otro tipo de producto: software con sus propias licencias, actualizaciones y pagos. Ese es el patrón general. Un servicio necesita una forma de cobrar, mientras que un producto de software necesita pagos conectados con lo que recibe el cliente.

Mi regla para una primera versión es un proveedor y un precio. En una [primera versión construida en semanas](/es/blog/mvp-in-twelve-weeks), un segundo método de pago es una de las primeras cosas que recortaría.

## Preguntas frecuentes

### ¿Stripe es más barato que PayPal?

En un pago sencillo con tarjeta de Estados Unidos, la tarifa publicada de Stripe es más baja: 2.9% + 30¢ contra 3.49% + $0.49 de PayPal Checkout, en el momento de escribir esto. Cuando del lado de Stripe se suman las suscripciones, el cálculo de impuestos y las tarjetas extranjeras, los dos quedan cerca.

### ¿Qué es un comerciante registrado (merchant of record)?

Es la empresa que legalmente le vende al cliente. Aparece en el recibo, cobra y paga el impuesto sobre las ventas o el IVA, y gestiona los reembolsos y los contracargos. Usted aporta el producto y recibe lo recaudado menos su comisión.

### ¿Tengo que cobrar IVA por un producto digital?

A menudo sí, cuando vende a consumidores de un país que grava los servicios digitales, y la UE es uno de ellos. La obligación exacta depende de dónde están usted y sus compradores y de cuánto vende. Pregunte a un contador, o use un comerciante registrado que asuma esa obligación.

### ¿Puedo ofrecer PayPal y tarjetas al mismo tiempo?

Sí, muchas páginas de pago muestran un formulario de tarjeta y un botón de PayPal uno al lado del otro. Empiece por el método que prefiere la mayoría de sus compradores y añada el segundo cuando su ausencia le cueste ventas.

Si los pagos son una pieza de un producto que está a punto de construir, la [página de servicios](/es/services) muestra qué incluye un desarrollo y cuánto cuesta.

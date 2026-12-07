---
title: "Meta Ads en 2026: Pixel, Conversions API y un seguimiento limpio"
description: "Cómo se combinan el Pixel de Meta y la Conversions API, un plan de eventos limpio para tiendas y sitios de leads, y cómo auditar una configuración desordenada."
date: 2026-07-05
tags: [Marketing, Herramientas]
keywords: ["API de conversiones de Meta", "configurar el píxel de Meta", "seguimiento de Facebook Ads", "deduplicación de eventos", "calidad de coincidencias de eventos", "seguimiento de conversiones en Meta Ads"]
cover: ./cover.webp
coverAlt: "Grabado de una diligencia de correos en un camino junto a una barcaza en un canal"
---

El sistema de anuncios de Meta decide quién ve sus anuncios a partir de las conversiones de las que se entera. Si se entera de 7 ventas de cada 10, o de la misma venta dos veces, optimiza hacia una imagen equivocada. Este artículo explica cómo el seguimiento pierde y duplica eventos, cómo el Pixel y la Conversions API lo arreglan juntos, y cómo auditar su propia configuración en alrededor de una hora.

## Por qué el navegador por sí solo pierde conversiones

El Pixel de Meta es un pequeño script en su sitio. Cuando un visitante hace algo que importa, como ver un producto o pagar, el script envía a Meta, desde el navegador del visitante, un mensaje llamado evento.

Todo en esa frase depende de que el navegador coopere. Un bloqueador de anuncios puede impedir que el script se cargue. Los ajustes de privacidad de un navegador pueden limitar las cookies de las que depende el script. Un visitante puede cerrar la pestaña antes de que la página de confirmación haya cargado.

Un visitante también puede rechazar el seguimiento en su banner de consentimiento. En ese caso el evento no debe enviarse en absoluto, y esa pérdida es el sistema funcionando como debe.

La propia [documentación de la Conversions API](https://developers.facebook.com/docs/marketing-api/conversions-api/best-practices) de Meta dice que el Pixel puede perder eventos por problemas de red y errores de carga de la página. El efecto sobre la publicidad es directo. Una venta de la que Meta nunca se entera no se puede atribuir a un anuncio, y el sistema aprende de una imagen incompleta.

Gestiono Google Ads y Meta Ads para empresas clientes, entre ellas [EdStone Inc.](/es/work/edstone-inc), y revisaría el seguimiento antes de tocar una sola campaña.

## Cómo trabajan juntos el Pixel y la Conversions API

La Conversions API es una segunda ruta para los mismos eventos. Su servidor, es decir, la plataforma de su tienda o su CRM y no el navegador del visitante, envía el evento directamente a Meta. En esa ruta no hay ningún bloqueador de anuncios.

Meta recomienda usar las dos, con el Pixel y la Conversions API enviando los mismos eventos. Lo llama una configuración redundante.

![Grabado de un balde de madera que pierde agua, con chorros que salen entre sus duelas](./1.webp)

Piense en 2 mensajeros que llevan copias de la misma carta por caminos distintos. Si a uno lo detienen por el camino, el otro llega igual. Si llegan los dos, el destinatario tiene que reconocer las 2 copias como una sola carta, o el pedido se anota dos veces.

Ese reconocimiento se llama deduplicación. Según la [documentación de Meta](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events), 2 eventos cuentan como uno cuando llevan el mismo nombre de evento y el mismo ID de evento y llegan con menos de 48 horas de diferencia. El ID es cualquier referencia única que usted genere, como el número de pedido, enviada tanto por el navegador como por el servidor.

Si los ID son distintos, o un lado no envía ninguno, Meta cuenta 2 compras donde hubo 1. Ese solo detalle es lo primero que hay que revisar cuando los recuentos de compras parecen demasiado buenos.

## Calidad de coincidencias de eventos

Un evento le sirve a Meta solo si se puede vincular con una persona en sus plataformas. Para hacer ese vínculo, cada evento lleva información del cliente: una dirección de correo, un número de teléfono, la dirección IP del navegador y 2 cookies de Meta que identifican el navegador y el clic en el anuncio.

Los datos personales como el correo y el teléfono se convierten en hash antes de enviarse, lo que significa que se transforman en un código que no se puede descifrar. La [referencia de parámetros](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters) de Meta indica qué campos deben llevar hash y cuáles no.

Events Manager es la sección de las herramientas para empresas de Meta donde aparecen sus eventos. Da a cada evento una puntuación sobre 10 llamada calidad de coincidencias de eventos, que muestra hasta qué punto la información del cliente que usted envía se puede emparejar con una cuenta.

![Grabado de un baúl de viaje de cuero con una etiqueta en blanco atada al asa](./2.webp)

Una compra o un lead normalmente vienen con una dirección de correo, así que deberían puntuar más alto que una visita a una página, donde usted no sabe casi nada del visitante. Suba la puntuación enviando lo que tiene legítimamente, con el consentimiento del visitante. No persiga un 10 recogiendo datos que no tiene motivo para guardar.

## Un plan de eventos limpio

Meta publica una [lista de eventos estándar](https://developers.facebook.com/docs/meta-pixel/reference) con nombres fijos. Use los nombres tal como están, y envíe solo los pocos eventos que describen su embudo.

| Sitio | Evento | Cuándo se dispara | Qué debe llevar |
|---|---|---|---|
| Tienda | ViewContent | Se ve una página de producto | ID del producto |
| Tienda | AddToCart | Se añade un producto al carrito | ID del producto, valor, moneda |
| Tienda | InitiateCheckout | Empieza el checkout | Valor, moneda |
| Tienda | Purchase | El pedido queda pagado, una sola vez | Valor, moneda, número de pedido como ID de evento |
| Sitio de leads | Lead | Un formulario se envía correctamente | ID de evento, correo o teléfono |
| Sitio de leads | Contact | Se inicia una llamada o un chat | ID de evento |
| Sitio de leads | Schedule | Se reserva una cita | ID de evento |

Tres reglas mantienen limpio el plan.

1. Un solo Pixel por negocio. Events Manager también lo llama conjunto de datos.
2. Una sola fuente por evento. Si la integración con Meta de la plataforma de la tienda envía Purchase, ni el código del tema ni un gestor de etiquetas pueden enviarlo también.
3. Cada evento se dispara una vez, en el momento en que la cosa ocurrió de verdad: Purchase con un pedido pagado, Lead con un envío correcto, no con un clic en un botón.

En una plataforma conocida rara vez hace falta código a medida. Shopify, por ejemplo, tiene un [ajuste de uso compartido de datos](https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing) con 3 niveles: Standard usa solo el Pixel, mientras que Enhanced y Maximum añaden la Conversions API. Si usa WooCommerce u otra plataforma, busque su integración oficial con Meta antes de añadir nada a mano. En qué se diferencian las 2 plataformas en términos más generales está en [Shopify o WooCommerce](/es/blog/shopify-vs-woocommerce).

Decida una vez qué significa valor y manténgalo idéntico en las dos rutas. Yo enviaría el total del pedido antes de envío e impuestos, en la moneda de la tienda, como número decimal.

Para la generación de leads hay un paso más. Si usted capta leads con los formularios instantáneos de Meta, Meta acepta por la misma API eventos posteriores de su CRM, como que un lead pase a cualificado. Así las campañas pueden apuntar a la calidad de los leads en lugar de a los formularios enviados. La configuración está en la [guía de la Conversions API para CRM](https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration) de Meta, y lo que debe pasar con un lead después del formulario está en [el camino de un lead](/es/blog/lead-path-click-to-crm).

## El desorden habitual y una auditoría para él

Estos son los fallos que hay que buscar.

- **Dos Pixels en un sitio.** Uno antiguo en el tema y uno nuevo de una aplicación, y cada uno recibe parte de los datos.
- **Eventos disparados dos veces.** El mismo Purchase enviado por la integración de la plataforma y por un gestor de etiquetas, sin un ID de evento compartido.
- **Eventos con el disparador equivocado.** Lead con un clic en un botón, así que cuenta cada envío fallido. Purchase en cada recarga de la página de agradecimiento.
- **Valores equivocados.** Centavos enviados como dólares, impuestos y envío incluidos en una ruta y no en la otra, o falta la moneda.
- **Eventos de servidor sin información del cliente.** Llegan, no coinciden con nadie y no ayudan en nada.

Ninguno de estos aparece como un error. Los números simplemente se ven mejor o peor que la realidad.

![Grabado de un tablero de campanillas de servicio con los cables enredados debajo](./3.webp)

La auditoría lleva alrededor de una hora. Encontrar los fallos no requiere un desarrollador, aunque quitar algunos quizá sí.

1. Abra el sitio con la extensión de navegador de Meta para comprobar el Pixel, conocida durante años como Meta Pixel Helper. Anote cuántos ID de Pixel se cargan y qué eventos se disparan en cada paso.
2. En Events Manager, abra la herramienta de prueba de eventos, haga un pedido de prueba o envíe un formulario de prueba, y mire lo que llega. Cada evento debería venir tanto del navegador como del servidor, y aparecer como deduplicado.
3. Para cada evento, revise la parte que llega por cada ruta y la calidad de coincidencias de eventos.
4. Compare el número y el valor de los Purchase en Events Manager con los pedidos de su sistema de tienda en el mismo periodo. Haga lo mismo con Lead frente al CRM.
5. Anote cada lugar que envía eventos: integración de la plataforma, código del tema, gestor de etiquetas, plugins. Quite todos menos uno por evento.
6. Repita el pedido de prueba después de cada cambio, y lleve una nota con fecha de lo que quitó.

## Un ejemplo con números inventados

Tome una tienda de velas inventada. En junio su sistema de tienda registró 200 pedidos por un valor de $12,000, un promedio de $60.

Solo con el Pixel, Events Manager muestra 148 compras. 148 ÷ 200 = 74%, así que 52 pedidos, el 26%, nunca llegaron a Meta.

El dueño activa la Conversions API, pero una etiqueta antigua sigue enviando Purchase sin ID de evento. Ahora el servidor informa de los 200 y el navegador de 148, y nada se deduplica: 200 + 148 = 348 compras, el 174% de la realidad. Los ingresos informados son 348 × $60 = $20,880 frente a $12,000 reales.

Después de quitar la etiqueta antigua y de que las dos rutas envíen el número de pedido como ID de evento, Events Manager muestra 200 compras y $12,000.

![Grabado de un palo de cuenta de madera partido en dos mitades con muescas que coinciden](./4.webp)

Un mes posterior trae un fallo distinto. El recuento es correcto, 200, pero los ingresos marcan $1,200,000. El valor se está enviando en centavos, 6,000 en lugar de 60, y 200 × 6,000 = 1,200,000.

Una sola división detectó los 2 primeros fallos: compras en Events Manager ÷ pedidos en el sistema de tienda. Yo aceptaría cualquier valor entre 0.95 y 1.05 e investigaría el resto. La misma división aplicada a los ingresos detectó el tercero.

Un sitio de leads tiene la misma prueba. Si Events Manager muestra 131 eventos Lead y el CRM tiene 80 leads nuevos, la proporción es 131 ÷ 80 = 1.64, y el primer sospechoso es un evento que se dispara con el clic en el botón.

## Lo que el seguimiento no puede hacer

Una configuración limpia informa de lo que ocurrió. No decide qué anuncio se lleva el mérito: eso es la atribución, y ahí las cifras de Meta son en parte estimaciones. Cuente con que difieran de su sistema de tienda y de su analítica web. El lado de Google del mismo problema está en [Google Ads para servicios locales](/es/blog/google-ads-local-services).

No está por encima del consentimiento. La ley de privacidad decide qué puede usted recoger y enviar, y en muchos lugares eso significa preguntar primero al visitante, tanto para los eventos de servidor como para el Pixel. Donde los visitantes rechazan, sus recuentos quedarán por debajo de sus pedidos, y eso es lo correcto. Revise las normas vigentes en su mercado o consulte a un profesional.

No hace que una oferta floja venda. El seguimiento le dice al sistema quién compró. No puede hacer que más gente quiera comprar.

Y necesita mantenimiento. Una actualización del tema, una nueva aplicación para el checkout o una página de agradecimiento cambiada pueden romper un evento sin ningún aviso, así que repita el paso 4 de la auditoría todos los meses.

## Una regla de decisión

Si gasta en Meta Ads, aunque sea poco, configure las dos rutas con deduplicación antes de subir el presupuesto. En una plataforma de tienda conocida esto es un ajuste, no un proyecto.

Si la proporción entre compras informadas y pedidos reales está fuera del rango de 0.95 a 1.05 por razones que el consentimiento no explica, deje de ajustar campañas y arregle primero el seguimiento. Las decisiones tomadas con números equivocados hay que volver a tomarlas.

Si recibe un puñado de leads al mes, limite el plan a un solo evento, Lead, disparado una vez con un envío real. Más eventos no ayudarán a un sistema que tiene tan poco de lo que aprender.

## Preguntas frecuentes

### ¿Necesito la Conversions API si ya tengo el Pixel?

Sí, si los anuncios le importan. El Pixel por sí solo pierde eventos que el navegador bloquea o deja caer, y la propia Meta recomienda usar los dos. La ruta del servidor llena los huecos, y la deduplicación mantiene honesto el recuento.

### ¿Qué puntuación de calidad de coincidencias de eventos es buena?

Cuanto más alta, mejor, y la puntuación es sobre 10. Los eventos en los que usted conoce el correo del cliente, como Purchase y Lead, deberían puntuar muy por encima de las visitas a páginas. Compare cada evento consigo mismo a lo largo del tiempo en lugar de perseguir un único objetivo.

### ¿Por qué Meta informa de más compras que mi tienda?

Normalmente porque la misma compra llega dos veces sin un ID de evento compartido, o porque Purchase se dispara de nuevo cuando se recarga la página de confirmación. Compruebe si hay un segundo Pixel y una etiqueta que duplique la integración de la plataforma.

### ¿El RGPD permite usar la Conversions API?

La ruta no cambia las normas: los datos personales enviados desde un servidor necesitan la misma base legal que los enviados desde un navegador. En la práctica eso suele significar respetar en las dos rutas la decisión de consentimiento del visitante. Es una cuestión legal, así que confírmela con alguien cualificado en su mercado.

El seguimiento es un eslabón de una cadena más larga que va del anuncio a la venta. Unir toda esa cadena, desde el sitio y los anuncios hasta la analítica y el CRM, es lo que cubre el [Sistema de crecimiento](/es/services).

---
title: "Comercio agéntico: cómo preparar su tienda online para la IA"
description: "Prepare una tienda online pequeña para los asistentes de compra con IA: datos limpios, datos estructurados, políticas, feeds, reseñas y lo que puede esperar."
date: 2026-05-12
tags: [E-commerce, IA]
keywords: ["comercio agéntico", "agentes de compra con IA", "vender en ChatGPT", "preparar tienda online para IA", "optimizar feed de productos", "datos estructurados de producto"]
cover: ./cover.webp
coverAlt: "Grabado de una botica con hileras de cajones y un joven mensajero"
---

Algunos de sus clientes ya le preguntan a un asistente de IA qué comprar, y el asistente lee su tienda antes que cualquier persona. En el último año las grandes plataformas han abierto vías para que las tiendas aparezcan dentro de esos asistentes, y las reglas ya han cambiado más de una vez. Este artículo explica cómo están las cosas en la primavera de 2026 y qué puede hacer de útil una tienda pequeña este mes.

## Qué significa comercio agéntico

El comercio agéntico es la compra en la que un asistente de IA hace parte del trabajo por una persona. Encuentra productos, los compara y, en algunos casos, inicia o completa la compra. “Agéntico” viene de agente: una IA que, además de responder preguntas, puede ejecutar acciones. Describí lo que los agentes pueden y no pueden hacer en [Agentes de IA para pequeñas empresas](/es/blog/ai-agents-for-small-business).

Una imagen útil es la del mensajero. Usted manda a alguien de compras con una lista: una chaqueta impermeable, por menos de $150, con entrega para el viernes. El mensajero no se queda admirando vitrinas. Lee las etiquetas, pregunta el precio, comprueba si hay existencias y se va a la tienda de al lado cuando en una no saben responderle.

Hay tres niveles, y cada uno está en una etapa distinta.

1. **Descubrimiento.** El asistente recomienda productos y enlaza a ellos.
2. **Traspaso.** El asistente envía al comprador a su checkout para pagar.
3. **Checkout del agente.** La compra se completa dentro del asistente.

## La situación en la primavera de 2026

Tres anuncios marcan el panorama. Todo lo que recoge esta sección describe la situación en el momento de escribir, y estos programas cambian rápido, así que lea las páginas de cada plataforma antes de actuar.

| Plataforma | Lo que ha dicho | Qué significa para una tienda pequeña |
| --- | --- | --- |
| OpenAI (ChatGPT) | Marzo de 2026: foco en el descubrimiento de productos, los comerciantes conservan su propio checkout | La venta sigue ocurriendo en su sitio |
| Shopify | Marzo de 2026: Agentic Storefronts se abre a los comerciantes y se gestiona desde el panel de administración | A las tiendas Shopify las conecta la plataforma |
| Google | Enero de 2026: un protocolo nuevo y un checkout en las fichas de producto aptas | Un feed en Merchant Center es la vía de entrada |

**OpenAI.** El 24 de marzo de 2026 OpenAI escribió que la primera versión de su checkout dentro del chat, Instant Checkout, “no ofrecía el nivel de flexibilidad” que quería. Dijo que está [permitiendo a los comerciantes usar su propio checkout](https://openai.com/index/powering-product-discovery-in-chatgpt/) mientras se concentra en el descubrimiento de productos, y que los comerciantes comparten sus feeds de productos mediante su Agentic Commerce Protocol.

**Shopify.** Ese mismo día, Shopify anunció que [millones de comerciantes pueden vender a los usuarios de ChatGPT](https://www.shopify.com/news/agentic-commerce-momentum) a través de Agentic Storefronts, que se gestiona desde el panel de administración de Shopify sin aplicaciones adicionales. Los productos se encuentran a través de Shopify Catalog, la compra se completa en el checkout del propio comerciante y Shopify dice que no hay comisiones por transacción más allá de las tarifas de procesamiento estándar. El anuncio también nombra como canales a Microsoft Copilot, AI Mode en la Búsqueda de Google y la aplicación Gemini.

**Google.** En enero de 2026 Google [presentó el Universal Commerce Protocol](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/), desarrollado con Shopify, Etsy, Wayfair, Target y Walmart, y anunció un checkout en las fichas de producto aptas dentro de AI Mode y de la aplicación Gemini. Empieza con minoristas de Estados Unidos que cumplen los requisitos, y quien figura como vendedor sigue siendo el minorista.

![Grabado de una canasta de mimbre para mandados con una lista doblada bajo la tapa](./1.webp)

Un protocolo, aquí, es un formato acordado que permite que dos programas se entiendan. Expliqué uno de ellos en [MCP en palabras sencillas](/es/blog/mcp-for-business-owners).

Mi lectura de todo esto: el descubrimiento dentro de los asistentes es real, y el checkout dentro de los asistentes sigue sin asentarse. En cuestión de meses, uno de los actores más grandes dio marcha atrás: pasó de “compre en el chat” a “compre en el sitio del comerciante”. Lo que no cambia, sea cual sea la vía, es el punto de partida: datos de producto que una máquina pueda leer.

## Datos de producto

Un asistente elige según los datos. Si la etiqueta no dice que es la botella de 500 ml, el mensajero la deja pasar.

He trabajado en las dos plataformas principales: optimización de la conversión y automatización de contenidos para [GreekLife.Store](/es/work/greeklife) en Shopify, y optimización de la conversión y analítica para [Grumpy Dad Co.](/es/work/grumpy-dad-co) en WooCommerce. El trabajo de catálogo que sigue es el mismo en cualquiera de las dos.

- **Títulos que dicen qué es la cosa.** Marca, tipo de producto y el atributo clave: “Delantal de lino, azul marino, ajustable”. Un nombre poético por sí solo no le dice nada a una máquina.
- **Descripciones que responden a las preguntas de los compradores.** Para quién es, de qué está hecho, medidas, compatibilidad, qué viene en la caja, cómo se cuida.
- **Atributos en campos.** La talla, el color, el material y el peso van en sus propios campos o variantes, donde el software puede filtrar por ellos.
- **Identificadores.** Complete la marca y el GTIN, el número que hay bajo el código de barras, siempre que el producto lo tenga.
- **Una imagen clara.** Al menos una foto debe mostrar el producto solo, sin objetos de decoración que oculten su forma.
- **Precio y existencias reales.** Un precio equivocado es peor que un precio que falta, porque el comprador se entera al pagar.

## Datos estructurados

Los datos estructurados son un pequeño bloque de código en la página de producto que repite los datos clave en un formato que las máquinas leen sin tener que adivinar. Los compradores nunca lo ven.

Google documenta exactamente lo que quiere para las [fichas de comerciante](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing): el nombre del producto, una imagen y una oferta con precio y moneda son obligatorios, y se recomiendan la marca, el GTIN, los datos de envío, la política de devoluciones, las valoraciones y las reseñas. La mayoría de los temas de Shopify y WooCommerce añaden lo básico. Los huecos suelen estar en los campos recomendados.

![Grabado de un paquete de papel atado con cordel, con una etiqueta de equipaje en blanco](./2.webp)

Para ver qué declara hoy una página, pegue la dirección de un producto en el Rich Results Test de Google y compare el resultado con esa lista. Diez minutos con sus 3 productos más vendidos muestran si el tema está haciendo su trabajo.

Ningún asistente publica su receta completa, así que no puedo prometer que un campo concreto haga subir un producto. Aun así, los datos estructurados son la forma más barata de indicar precio, disponibilidad e identificadores sin ambigüedad, y también ayudan en la búsqueda de siempre.

## Políticas que una máquina pueda leer

La segunda pregunta del mensajero, después de “cuánto cuesta”, es “qué pasa si no queda bien”. Envíos, devoluciones y garantía deben ser páginas de texto sencillo con números: el costo, el plazo de entrega por país, el plazo de devolución, quién paga la devolución.

Evite las políticas dentro de imágenes o archivos PDF, y evite frases vagas como “se aceptan devoluciones en la mayoría de los casos”. Si una persona tiene que escribirle un correo para saber el plazo de devolución, un asistente no puede saberlo de ninguna manera.

En Shopify, complete las páginas de políticas en el panel de administración. En cualquier plataforma, los mismos datos se pueden repetir en los datos estructurados, donde la documentación de Google cubre las políticas de devolución y de envío.

## Feeds, reseñas y rastreadores

Un feed de productos es un archivo o una conexión que enumera todos los productos con sus campos y que se envía a una plataforma de forma programada. Es la manera en que su catálogo llega a un sistema sin que ese sistema tenga que rastrear su sitio.

En el caso de Google, el feed va a Merchant Center, y Google ha dicho que está añadiendo allí atributos nuevos para la compra conversacional. En el caso de ChatGPT, OpenAI dice que los comerciantes de Shopify ya están cubiertos a través de Shopify Catalog. WooCommerce dijo en octubre de 2025 que está [trabajando con Stripe para admitir el Agentic Commerce Protocol](https://developer.woocommerce.com/2025/10/03/ai-agentic-commerce-in-woocommerce/), así que en una tienda Woo el feed de Merchant Center es hoy el primer paso práctico. Las diferencias más generales entre plataformas están en mi [comparación entre Shopify y WooCommerce](/es/blog/shopify-vs-woocommerce).

Las reseñas importan por una razón sencilla: un asistente al que le preguntan si una chaqueta viene pequeña de talla solo puede responder con lo que escribieron los compradores. Mantenga las reseñas reales como texto en la página de producto, y nunca las invente.

![Grabado de una campanilla de latón de tienda sobre un muelle curvo encima de una puerta](./3.webp)

Por último, revise la puerta. Un archivo llamado robots.txt les dice a los rastreadores qué pueden leer. OpenAI [documenta sus rastreadores](https://developers.openai.com/api/docs/bots) por separado: OAI-SearchBot es para la búsqueda, y los sitios que lo excluyen no aparecen en las respuestas de búsqueda de ChatGPT, mientras que GPTBot recopila datos de entrenamiento y se puede bloquear aparte. Una regla general de “bloquear todos los bots de IA”, añadida por un plugin o por un ajuste de seguridad, puede estar ocultando la tienda justo al asistente que usan sus clientes.

## Una auditoría de catálogo con números inventados

Tome una tienda con 300 productos. Exporte el catálogo a una hoja de cálculo y revise cada producto con cinco comprobaciones.

| Comprobación | Productos que fallan | Minutos por producto | Horas |
| --- | --- | --- | --- |
| El título nombra el tipo de producto y el atributo clave | 90 | 3 | 4.5 |
| La descripción responde sobre talla, material y uso | 150 | 8 | 20 |
| Marca y GTIN completados | 210 | 2 | 7 |
| Talla y color guardados como atributos | 60 | 5 | 5 |
| La imagen principal muestra el producto solo | 45 | 10 | 7.5 |
| **Total** | | | **44** |

A $25 la hora, 44 horas son $1,100. Es demasiado para una semana en un equipo pequeño, así que ordénelo por prioridad. Suponga que 60 de los 300 productos, una quinta parte, generan el 70% de los ingresos. Arreglar esos primero lleva más o menos una quinta parte del tiempo: 44 × 0.2 = 8.8 horas, o $220.

Esa es una primera semana realista. Las 35 horas restantes se pueden repartir en los dos meses siguientes, y una herramienta de IA puede redactar los borradores de las descripciones siempre que una persona compruebe cada dato con el producto real.

## Qué dejar para más adelante

Hay trabajo que es mejor dejar hasta que el terreno deje de moverse.

- **Una conexión a medida con un protocolo de checkout.** Las plataformas las están construyendo para sus comerciantes, y las condiciones cambiaron en cuestión de meses. Salvo que usted tenga su propia plataforma, deje que la suya lo haga.
- **Servicios que prometen una posición dentro de un asistente.** Ninguno de los asistentes publica cómo ordena los productos, así que nadie puede garantizar un puesto.
- **Un rediseño “para agentes”.** Una página que es clara para una persona y lleva datos limpios ya es legible para una máquina.

Esperar no es lo mismo que ignorar. Lea los anuncios de su plataforma una vez al mes, y active un canal nuevo cuando llegue al panel de administración que ya usa.

## Lo que esta lista de control no puede hacer

Los datos limpios hacen que un producto pueda ser encontrado. No hacen que un asistente lo recomiende. Eso lo siguen decidiendo el precio, el plazo de entrega y lo que dicen los compradores, igual que con los compradores humanos.

![Grabado de una pila de cajoncitos de botica, uno de ellos abierto](./4.webp)

La medición también es escasa. Algunos pedidos llegan con un asistente indicado como origen, y muchas conversaciones que influyeron en una compra no dejan rastro.

La geografía también cuenta. Estos programas empezaron en Estados Unidos, así que una tienda que solo vende en Europa o en Canadá puede notar pocos cambios por ahora.

## Una regla de decisión

Si una tarea también mejora la página de producto para un comprador humano, hágala ahora. Si solo tiene sentido cuando los agentes compren por sí solos, espere a que su plataforma lo incorpore.

Según esa regla, los datos de producto, los datos estructurados, las políticas, el feed, las reseñas y la revisión del robots.txt son el trabajo de este mes. Nada de eso se pierde si los asistentes tardan más de lo esperado, porque los mismos datos alimentan Google Shopping y la búsqueda de siempre.

## Preguntas frecuentes

### ¿Qué es el comercio agéntico?

Es la compra en la que un asistente de IA encuentra, compara y a veces compra productos por una persona. En el momento de escribir, la mayor parte es descubrimiento: el asistente recomienda y el comprador paga en el sitio de la propia tienda.

### ¿Puede ChatGPT comprar productos de mi tienda?

En el momento de escribir, ChatGPT recomienda productos y OpenAI ha dicho que los comerciantes usan su propio checkout. Así que al comprador se le envía a su sitio para pagar. Consulte las páginas actuales de OpenAI, porque esto ya ha cambiado antes.

### ¿Tengo que cambiar mi tienda Shopify para la compra con IA?

Según el anuncio de Shopify de marzo de 2026, los comerciantes se conectan a través de Agentic Storefronts en el panel de administración, sin aplicaciones adicionales. Lo que queda es su parte: datos de producto exactos, políticas completas y reseñas reales.

### ¿Los datos estructurados ayudan a que los asistentes de IA encuentren mis productos?

Nadie fuera de los asistentes puede decir cuánto. Google los documenta y los usa, eliminan la ambigüedad sobre precio y existencias y cuestan poco, así que yo lo haría.

Empiece por los 20 productos que más se venden y páselos por las cinco comprobaciones. Si prefiere hablarlo antes, hay una sesión de estrategia en [la página de servicios](/es/services).

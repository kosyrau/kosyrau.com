---
title: "Qué reviso en el sitio de un cliente en los primeros 30 minutos"
description: "Revise su propio sitio web en 30 minutos: ocho comprobaciones, de la primera pantalla a la medición y la búsqueda, con una lista y un orden de arreglos."
date: 2026-10-14
tags: [Sitios web, Marketing]
keywords: ["auditoría de sitio web", "cómo auditar una página web", "revisión rápida de un sitio web", "comprobar Core Web Vitals", "auditoría de conversión", "checklist web para pymes"]
cover: ./cover.webp
coverAlt: "Grabado de la fachada de una tienda en una calle comercial, con una gran vitrina y un toldo"
---

Antes de proponer cualquier trabajo en un sitio web, paso 30 minutos mirándolo como lo harían un cliente y un buscador. La revisión son ocho comprobaciones en un orden fijo, y ninguna necesita acceso al panel de administración del sitio. Aquí va cada comprobación, qué hace falta para aprobarla y cómo ordenar lo que encuentre.

## Las ocho comprobaciones

El orden sigue el camino de un visitante: llegar, entender, esperar, actuar, quedar registrado, recibir respuesta. Los problemas al principio del camino cuestan más, porque todos los pasos posteriores dependen de ellos.

| # | Comprobación | Minutos | Qué hace falta para aprobar |
|---|---|---|---|
| 1 | Primera pantalla | 3 | Un desconocido puede decir qué se vende, a quién y qué hacer después, sin desplazarse |
| 2 | Velocidad | 4 | Los Core Web Vitals tienen calificación buena con visitantes reales |
| 3 | Vista en el teléfono | 4 | Todas las páginas funcionan con un pulgar, y nada tapa el botón principal |
| 4 | Formularios | 5 | Una consulta de prueba recibe confirmación en pantalla y por correo |
| 5 | Adónde van los leads | 3 | La consulta llega a un solo lugar, con un responsable y con su origen adjunto |
| 6 | Medición y consentimiento | 5 | Una sola instalación de analítica, conversiones definidas, un banner de consentimiento que hace lo que dice |
| 7 | Lo básico de la búsqueda | 4 | Las páginas están indexadas, los títulos son únicos, Search Console está conectada |
| 8 | Confianza | 2 | Fotos reales, personas con nombre, reseñas con fuente, precios o rangos de precios |

Treinta minutos bastan para encontrar los problemas, y son pocos para arreglarlos. El resultado es una lista, ordenada por lo que cuesta cada problema.

## La primera pantalla

Abra la página de inicio en una ventana privada del navegador, mírela 5 segundos y aparte la vista. Después responda tres preguntas: qué vende esta empresa, para quién es y qué debo hacer ahora. Si usted construyó el sitio, no puede hacerse esta prueba a sí mismo. Pídasela a alguien que nunca lo haya visto.

Una primera pantalla aprueba cuando tiene cuatro cosas:

- Un titular que nombra el producto o servicio con las palabras del cliente. “Cubiertas de cocina, medidas e instaladas en una semana” me dice más que “Excelencia en cada detalle”.
- La zona que se atiende, si el negocio es local.
- Un solo botón principal, con un verbo.
- Un número de teléfono en la cabecera, si los clientes suelen llamar.

Después haga la misma prueba con la página a la que llevan sus anuncios. Para el tráfico de pago, esa página es la verdadera puerta de entrada.

## La velocidad y la vista en el teléfono

Para la velocidad, abro [PageSpeed Insights](https://pagespeed.web.dev/), pego la dirección y leo primero el bloque de arriba. Muestra datos de campo: cómo rindió la página para usuarios reales de Chrome durante los 28 días anteriores. Debajo están los datos de laboratorio, que son una sola prueba simulada. Los datos de campo son los fiables, y un sitio con pocas visitas puede tener solo el resultado de laboratorio.

El bloque de arriba informa de los [Core Web Vitals](https://web.dev/articles/vitals), tres mediciones que define Google. En el momento de escribir esto son:

- **LCP, Largest Contentful Paint.** Cuánto tarda en aparecer lo más grande de la pantalla. Bueno es 2.5 segundos o menos.
- **INP, Interaction to Next Paint.** Con qué rapidez reacciona la página a un toque o un clic. Bueno es 200 milisegundos o menos.
- **CLS, Cumulative Layout Shift.** Cuánto salta la página mientras carga. Bueno es 0.1 o menos.

Cada una se juzga en el percentil 75, lo que significa que 3 de cada 4 visitas tienen que cumplir el umbral. Un resultado rápido en la conexión de su oficina demuestra poco, porque la nota la decide el cuarto más lento de sus visitantes.

![Grabado de un reloj de bolsillo de latón abierto, con una esfera sencilla de marcas, sobre una cadena enrollada](./1.webp)

Cuando una página reprueba, la causa suele verse en el mismo informe: una fotografía de varios megabytes en lo alto de la página, una pila de scripts de chat, ventanas emergentes y seguimiento, o fuentes cargadas desde cuatro sitios. Apunto la causa y sigo.

Después tomo un teléfono de verdad. Una ventana de escritorio estrechada no muestra con qué tropieza un pulgar. Además, Google [indexa la versión móvil](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) de un sitio, así que lo que falta en el teléfono falta para la búsqueda.

En el teléfono compruebo que el menú se abre y se cierra, que el texto se lee sin ampliar, que el número de teléfono inicia una llamada al tocarlo y que ninguna burbuja de chat ni banner de cookies queda encima del botón principal. Ese último fallo es uno que el dueño del sitio nunca ve, porque cerró el banner hace un año.

## Los formularios y el camino de un lead

Con permiso del dueño, envío una consulta de prueba y la marco claramente como prueba. Después observo qué pasa.

En el sitio, miro cuántos campos pide el formulario, qué dice cuando dejo uno vacío y qué muestra la pantalla después de presionar el botón. Un formulario que se vacía sin una palabra deja al cliente dudando de si debe enviarlo otra vez.

Después del sitio, sigo el mensaje. Debe producir un correo de confirmación para el cliente y un aviso para la empresa. Las preguntas son sencillas: a qué bandeja llegó, si cayó en spam y cuánto pasó hasta que lo vio una persona.

![Grabado de una ranura de latón para cartas en una puerta de cuarterones, con un sobre a medio entrar](./2.webp)

El fallo que busco con más empeño es el silencioso. El formulario funciona, el cliente ve “gracias”, y el aviso va a un buzón que nadie abre. Nada en el sitio parece roto, así que nadie lo arregla.

La última pregunta es qué lleva consigo el lead. Si la consulta llega sin la página, el anuncio o la búsqueda que la trajo, usted no puede saber qué marketing funciona. Describí la cadena completa en [el camino de un lead](/es/blog/lead-path-click-to-crm), y los argumentos para responder rápido en [la velocidad de respuesta a un lead](/es/blog/speed-to-lead).

## Medición y consentimiento

Sin medición, toda decisión posterior es una conjetura. Esta comprobación tiene cuatro partes.

1. **La analítica está instalada una sola vez.** Dos copias de la misma etiqueta cuentan cada visita dos veces, y los informes dan una imagen mejor que la que el negocio percibe.
2. **Las conversiones están definidas.** Una conversión es la acción que usted quiere: un formulario enviado, un toque en el enlace de llamada, una compra. Si la analítica solo cuenta páginas vistas, no puede distinguir una página buena de una concurrida.
3. **Las plataformas de anuncios reciben la conversión.** Si no, el sistema de anuncios optimiza para clics. La configuración del lado de Meta está en [el seguimiento de Meta Ads](/es/blog/meta-ads-tracking).
4. **El banner de consentimiento hace lo que dice.** Hago clic en “rechazar” y miro si las etiquetas se detienen de verdad.

No necesita software especial para esto. Todo navegador tiene un panel integrado que lista las peticiones que envía una página, y Tag Assistant de Google muestra qué etiquetas de Google se activan y qué transmiten. Recargo la página y leo la lista.

En el consentimiento, el detalle importa si tiene visitantes de Europa. El [modo de consentimiento](https://developers.google.com/tag-platform/security/guides/consent) de Google transmite la elección del visitante a las etiquetas de Google, y un banner que es solo decoración no hace eso. Las normas sobre cookies y consentimiento varían según el país, así que revise las vigentes o pregunte a un profesional.

## Lo básico de la búsqueda

Cuatro cosas caben en 4 minutos.

Primero, escribo en Google `site:` seguido del dominio. El resultado es una lista aproximada de las páginas que Google tiene en su índice. Es aproximada a propósito: la propia [nota de Google sobre el operador](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) dice que puede no devolver todas las páginas indexadas. Busco sorpresas, como 5 páginas donde debería haber 50, o páginas de prueba que nunca debieron ser públicas.

Segundo, los títulos. Cada página necesita su propio título que describa la página, y las [directrices de Google sobre los enlaces de título](https://developers.google.com/search/docs/appearance/title-link) advierten contra los vagos, como “Inicio”. Un sitio donde todas las páginas se llaman solo con el nombre de la empresa no se ha preparado para la búsqueda.

![Grabado de un mueble fichero de madera con filas de cajoncitos, uno de ellos abierto](./3.webp)

Tercero, pregunto quién puede entrar en Search Console, la herramienta gratuita de Google que muestra cómo aparece el sitio en la búsqueda. Si nadie en la empresa puede, ese es el hallazgo. La función de inspección de URLs de la herramienta responde la pregunta de la indexación para cualquier página concreta.

Cuarto, busco un “noindex” olvidado. Es una instrucción en el código de la página que les dice a los buscadores que no entren, y a menudo se activa mientras el sitio se construye. Si nadie la desactiva en el lanzamiento, el sitio parece terminado y Google nunca lo lista.

## Confianza

Los últimos 2 minutos van a la pregunta que se hace un comprador cuidadoso: si hay una empresa real detrás de esta página.

Busco fotografías de las personas, los locales y los trabajos reales, un nombre y una forma de llegar a una persona, y reseñas que enlacen al lugar del que salieron. Busco precios, o al menos rangos de precios. Un comprador que no encuentra un precio supone que es alto, y esa es una razón por la que mi propia página de servicios muestra precios fijos.

También miro las fechas. Una sección de noticias cuya última entrada tiene 3 años le dice al visitante más que la entrada misma.

## Un ejemplo con números inventados

Tome una empresa local de servicios. El sitio recibe 1,500 visitas al mes, el 2% de los visitantes envía una consulta, 1 de cada 3 consultas se convierte en un trabajo, y un trabajo medio vale $600.

- Consultas: 1,500 × 2% = 30 al mes.
- Trabajos: 30 ÷ 3 = 10 al mes.
- Ingresos del sitio: 10 × $600 = $6,000 al mes.

La revisión encuentra tres problemas. El aviso del formulario va a un buzón que se lee una vez por semana, así que 6 de las 30 consultas se responden demasiado tarde y se pierden. La página de inicio tarda 6 segundos en mostrar su imagen principal en un teléfono. Y las conversiones no se miden, mientras la empresa gasta $1,000 al mes en anuncios.

Solo el primer problema tiene hoy un número. 6 consultas perdidas ÷ 3 = 2 trabajos, y 2 × $600 = $1,200 al mes. Arreglarlo significa cambiar una dirección de correo.

![Grabado de un tablero de terciopelo con una fila de medallas de premio colgadas de cintas](./4.webp)

Los otros dos también cuestan dinero, pero nadie puede decir cuánto, y ese es el argumento para que la medición vaya justo en segundo lugar. Cuando las conversiones se cuentan, la página lenta también recibe un número, y los $1,000 también.

## Lo que 30 minutos no pueden mostrar

La revisión es un triaje. Le dice dónde mirar con más atención, y calla sobre varias cosas.

No tiene números de dentro. Las tasas de conversión, el costo por lead y las páginas donde la gente se va necesitan acceso a la analítica y a las cuentas de anuncios.

No mira el código, el hosting, las copias de seguridad ni la seguridad. Un sitio puede pasar las ocho comprobaciones y aun así funcionar con software que se actualizó por última vez hace años.

Ve una sola visita en un solo momento. Un formulario que falla en un navegador, o una página que se vuelve lenta todas las tardes, se le pueden escapar.

Y no juzga la oferta. Un sitio claro, rápido y bien medido para un servicio que nadie quiere no lo venderá.

## El orden de los arreglos

Ordeno los hallazgos con una sola regla: arregle primero lo que pierde a un cliente que ya intentó contactarle.

1. Formularios, avisos y enlaces de teléfono que fallan.
2. Medición: analítica, conversiones y consentimiento.
3. La velocidad y la vista en el teléfono, en las páginas que reciben el tráfico.
4. La primera pantalla.
5. Lo básico de la búsqueda.
6. El material de confianza.

Si fallan 2 o 3 comprobaciones, repare el sitio que tiene. Si falla la mayoría y cada arreglo es lento en la plataforma actual, pida precio de un sitio nuevo y compare los dos. Los rangos de [cuánto cuesta el sitio web de una pequeña empresa](/es/blog/website-cost-2026) ayudan con esa cuenta.

## Preguntas frecuentes

### ¿Cómo compruebo la velocidad de mi sitio web?

Pegue su dirección en PageSpeed Insights y lea los datos de campo de arriba, en la pestaña de dispositivos móviles. Muestra cómo rindió la página para visitantes reales durante los 28 días anteriores.

### ¿Qué son los Core Web Vitals?

Son tres mediciones de Google sobre cómo percibe un visitante una página: con qué rapidez aparece el contenido principal, con qué rapidez reacciona la página y cuánto se mueve mientras carga. En el momento de escribir esto, los umbrales buenos son 2.5 segundos, 200 milisegundos y 0.1.

### ¿Cómo sé si Google ha indexado mi sitio?

Busque `site:` seguido de su dominio para tener una imagen aproximada. Para una respuesta segura sobre una página, use la herramienta de inspección de URLs de Search Console.

### ¿Cada cuánto debo revisar mi sitio web?

Después de cada cambio que toque los formularios, la medición o la plantilla de la página, envíe una consulta de prueba. Para la lista completa, una vez por trimestre es un ritmo sensato para una empresa pequeña.

Si quiere un segundo par de ojos sobre su propio sitio, [envíeme la dirección](/es/contact).

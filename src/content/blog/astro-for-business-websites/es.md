---
title: "Astro para sitios web de empresa: por qué este sitio carga rápido"
description: "Cómo Astro genera las páginas de antemano y envía poco JavaScript, qué significa eso para la velocidad, la búsqueda y el hosting, y cuándo elegir otra herramienta."
date: 2026-11-22
tags: [Sitios web, Herramientas]
keywords: ["framework Astro", "Astro para sitios web de empresa", "sitio web estático rápido", "Astro vs Next.js", "Core Web Vitals", "generador de sitios estáticos"]
cover: ./cover.webp
coverAlt: "Grabado de una imprenta con una prensa manual de hierro y pilas de pliegos impresos"
---

Muchos sitios web de empresa están construidos como aplicaciones, aunque lo único que hacen es mostrar texto, imágenes y un formulario. El visitante lo paga con segundos de espera. Este artículo explica cómo Astro evita el problema, cómo lo usa este sitio y cuándo conviene elegir otra herramienta.

## Dos formas de entregar una página

Una página web llega al visitante de una de dos formas.

En la primera, el servidor envía el HTML terminado. El HTML es el texto y la estructura de una página, listos para mostrarse. El navegador lo recibe y lo muestra.

En la segunda, el servidor envía una página casi vacía y un paquete grande de JavaScript. JavaScript es código que se ejecuta en el navegador del visitante. El navegador descarga el paquete, lo ejecuta, y solo entonces aparece la página.

La segunda forma sirve para las aplicaciones de verdad: clientes de correo, editores en línea, paneles de control. Ahí el costo se justifica, porque la pantalla cambia con cada clic. En una página que explica sus servicios, obliga al teléfono a hacer trabajo de montaje antes de que nadie pueda leer una frase.

Un impresor del siglo XIX componía los tipos una vez y después tiraba tantos ejemplares como necesitara el pueblo. Nadie le pedía a cada lector que volviera a componer los tipos en casa. Una página generada de antemano es el ejemplar impreso. Una página que se arma en el navegador es una caja de tipos con instrucciones.

## Qué hace Astro

Astro es un framework, es decir, un conjunto de herramientas para construir sitios web. Su documentación lo define como [el framework web para construir sitios centrados en el contenido](https://docs.astro.build/en/concepts/why-astro/), como blogs, sitios de marketing y tiendas en línea. Tres de sus costumbres le importan al dueño de un negocio.

**Genera las páginas de antemano.** Por defecto, las páginas de Astro [se generan como páginas estáticas durante la compilación](https://docs.astro.build/en/guides/on-demand-rendering/). La compilación es un paso que se ejecuta una vez después de cada cambio y convierte los archivos de origen en HTML terminado. Los visitantes reciben el resultado, y para ellos no hace falta ejecutar ningún código.

**Envía poco JavaScript o ninguno.** Los desarrolladores siguen armando las páginas con componentes, los bloques reutilizables como un encabezado, una tarjeta de precios o un pie de página. Astro convierte cada uno en HTML y CSS simples y quita el JavaScript, salvo que el desarrollador pida conservarlo.

![Grabado de un islote rocoso con una cabaña y un bote de remos](./1.webp)

**Añade interactividad en lugares pequeños y separados.** La documentación los llama islas: [una isla es un componente de interfaz mejorado dentro de una página HTML que por lo demás es estática](https://docs.astro.build/en/concepts/islands/). Una calculadora, un carrusel de imágenes o una ventana de chat recibe su propio script pequeño. El resto de la página sigue siendo estático, y el desarrollador puede indicarle a una isla que se cargue solo cuando el visitante llegue hasta ella al desplazarse.

Astro tampoco obliga a elegir una biblioteca de componentes. Su documentación menciona React, Preact, Svelte, Vue y Solid entre las compatibles, así que lo que un desarrollador ya sabe le sigue sirviendo.

También son posibles las páginas que hay que calcular en cada solicitud. El desarrollador las marca una por una, y se ejecutan en un servidor mientras todo lo demás sigue generado de antemano.

## Velocidad, búsqueda y costo de hosting

Estas tres costumbres tienen consecuencias sencillas.

| Pregunta | Páginas generadas de antemano | Aplicación que se arma en el navegador |
| --- | --- | --- |
| Cuándo se arma la página | Una vez, durante la compilación | En cada visita, en el dispositivo del visitante |
| Qué llega primero | La página terminada | Una carcasa y un script que construye la página |
| Qué recibe un rastreador | El texto completo en la primera respuesta | A menudo, una carcasa que necesita scripts para llenarse |
| Qué tiene que hacer el hosting | Entregar archivos | Entregar archivos o ejecutar código en cada solicitud |
| Dónde le cuesta | Pantallas que cambian con cada clic | Teléfonos lentos y conexiones débiles |

**Velocidad.** Google mide las visitas reales con tres números llamados [Core Web Vitals](https://web.dev/articles/vitals). El contenido principal debe aparecer en un máximo de 2.5 segundos, la página debe responder a un toque en un máximo de 200 milisegundos y el diseño no debe dar saltos. Una página con poco JavaScript sale con ventaja en los dos primeros, porque el teléfono tiene menos que descargar y menos que ejecutar.

![Grabado de un cronómetro de latón junto a una corneta de posta enrollada](./2.webp)

**Búsqueda.** El texto está en el HTML desde la primera respuesta, así que un rastreador que no ejecuta scripts lo ve todo igualmente. Sobre el posicionamiento, la propia guía de Google sobre la [experiencia de página](https://developers.google.com/search/docs/appearance/page-experience) es prudente: sus sistemas de clasificación usan los Core Web Vitals, unas buenas puntuaciones no garantizan un primer puesto y el contenido relevante va primero. La velocidad no salva una página con poco contenido. Ayuda cuando usted compite con páginas tan útiles como la suya.

**Hosting.** Las páginas generadas de antemano son archivos. Cualquier servidor web puede entregarlos, y una red como Cloudflare puede guardar copias cerca de los visitantes. Un pico de tráfico significa más descargas de archivos, sin una base de datos que trabaje más por cada visitante. Así la factura de hosting se mantiene pequeña y previsible, algo que cuenta cuando usted suma [lo que cuesta el sitio web de una pequeña empresa](/es/blog/website-cost-2026).

## Cómo está armado este sitio

Este sitio está construido con Astro. Las páginas se generan de antemano, y el blog es una carpeta de archivos Markdown, uno por idioma.

El código de servidor se ejecuta solo en tres lugares: el CRM, el chat de IA y el pago. Cada uno tiene su razón.

[El CRM que construí para este sitio](/es/blog/building-my-own-crm) tiene que guardar los leads. El chat tiene que llamar a un modelo de IA con una clave que nunca debe llegar al navegador. El pago tiene que hablar con el proveedor de pagos y registrar el resultado.

Todo lo demás es estático, incluida la página que usted está leyendo. El sitio está [alojado en un servidor propio con Coolify](/es/blog/self-hosting-with-coolify), con Cloudflare por delante, y cada cambio que se sube a la rama principal vuelve a generar las páginas y las publica.

Las partes interactivas siguen la misma lógica. La [calculadora de retorno](/es/lab#roi) es un buen ejemplo: una herramienta pequeña que necesita código en el navegador, dentro de una página que por lo demás está generada de antemano. Ese es el patrón en miniatura. La interactividad es la excepción, y la página es rápida porque las excepciones son pocas.

## El contenido como archivos Markdown

Markdown es texto simple con unas pocas marcas: una almohadilla para un título, corchetes para un enlace. Un artículo de este sitio es un conjunto de archivos así, uno por cada uno de los cinco idiomas: inglés, español, alemán, francés y ruso.

Cada archivo empieza con un bloque corto de campos: el título, la descripción, la fecha y las etiquetas. Después viene el texto. Los artículos no tienen detrás ni panel de administración ni base de datos de contenido.

Astro agrupa esos archivos en [colecciones de contenido](https://docs.astro.build/en/guides/content-collections/) y puede comprobar cada archivo contra un esquema, que es una lista de campos obligatorios. Un archivo que incumple el esquema produce un error durante la compilación, así que una fecha que falta se detecta antes de publicar la página.

![Grabado de cinco libros encuadernados de pie en fila entre dos sujetalibros](./3.webp)

Esta organización tiene cuatro ventajas. El contenido está en el mismo repositorio que el código, con el historial completo. No hay un CMS que actualizar ni que defender de ataques. Una traducción es un archivo más junto al original. Y los archivos de texto son fáciles de leer y escribir para cualquier herramienta, incluidas las de IA.

También tiene costos. Publicar significa subir un archivo al repositorio y esperar la compilación, algo natural para un desarrollador y extraño para un responsable de marketing. Si varias personas sin perfil técnico publican todos los días, añada encima un sistema de gestión de contenidos o elija una herramienta con editor incorporado. Los pros y contras más generales de tener cinco idiomas están en [un sitio web, cinco idiomas](/es/blog/multilingual-website).

## Un ejemplo con números inventados

Tome dos versiones de la misma página de servicios. Las dos cargan 250 KB de HTML, estilos e imágenes comprimidas. La versión tipo aplicación añade 900 KB de JavaScript. La versión generada de antemano añade 40 KB para una isla, un formulario de contacto.

Tome un visitante con una conexión móvil débil de 1.6 megabits por segundo. Divida entre 8 y obtiene 200 KB por segundo.

- Tipo aplicación: (250 + 900) ÷ 200 = 5.75 segundos de descarga.
- Generada de antemano: (250 + 40) ÷ 200 = 1.45 segundos de descarga.

La diferencia es de 4.3 segundos, y eso es antes de que el teléfono ejecute los 900 KB de código, lo que lleva más tiempo en un dispositivo barato. Frente a un objetivo de 2.5 segundos para el contenido principal, a la página generada de antemano le sobra margen. La página tipo aplicación ha fallado el objetivo antes de empezar a funcionar.

Las páginas reales varían, y un equipo cuidadoso puede hacer un sitio tipo aplicación mucho más ligero que este. El ejemplo muestra la dirección y el tamaño del efecto. Haga una prueba de velocidad con sus propias páginas antes de decidir nada.

## Dónde Astro es la herramienta equivocada

Astro está hecho para el contenido. Es un mal punto de partida cuando el producto es la interfaz.

Un panel de control con datos en vivo, un editor en línea, un sistema de reservas con muchos pasos que dependen unos de otros: en ellos, la mayor parte de la pantalla cambia con cada clic y el estado tiene que mantenerse de una vista a la siguiente. La propia documentación de Astro dice que la mayoría de los frameworks modernos se diseñaron para aplicaciones web y destacan en experiencias de tipo aplicación en el navegador. Para un producto así, empiece con uno de ellos.

![Grabado de un martillo de uña junto a tres tornillos sobre un banco de trabajo](./4.webp)

El CRM de este sitio es su parte más parecida a una aplicación. Es pequeño, así que vive dentro del mismo proyecto. Si ese tipo de pantalla fuera el producto principal, elegiría otra cosa.

Astro tampoco encaja bien cuando las personas importan más que las páginas. Si sus editores conocen WordPress y publican a diario, o su tienda depende de una docena de extensiones ya hechas, una migración costaría más de lo que devuelve. También trabajo con WordPress, Shopify y WooCommerce, y no movería una tienda que funciona por una puntuación de velocidad.

El tamaño también es un límite. Cada cambio inicia una compilación, y la compilación tarda más a medida que crece el número de páginas. Un sitio con unos cientos de páginas no lo notará. Un catálogo con decenas de miles de páginas necesita un plan para eso.

Por último, Astro no escribe el contenido ni hace el diseño. Un sitio lento con textos flojos se convierte en un sitio rápido con textos flojos.

## Una regla para elegir

Elija Astro, u otra herramienta que genere las páginas de antemano, cuando se cumplan las tres condiciones:

- la mayoría de las páginas son contenido que cambia una vez por semana o menos;
- los visitantes llegan desde la búsqueda y los anuncios, muchos de ellos desde el teléfono;
- la interactividad se limita a unas pocas partes, como formularios, calculadoras o un chat.

Elija un framework de aplicaciones cuando la mayoría de las pantallas están detrás de un inicio de sesión y responden a cada clic. Quédese con WordPress o con una tienda alojada cuando personas sin perfil técnico publican todos los días o cuando los plugins ya hechos hacen la mayor parte del trabajo.

Muchas empresas necesitan las dos cosas: un sitio público generado de antemano y una aplicación aparte detrás del inicio de sesión. Esa división es normal y suele ser la más barata de mantener.

## Preguntas frecuentes

### ¿Astro es bueno para el SEO?

Les da a los buscadores lo que quieren en la parte técnica: el texto completo en el HTML, carga rápida y páginas limpias. No sustituye el contenido útil, una buena estructura ni los enlaces desde otros sitios. Véalo como quitar un obstáculo.

### ¿Astro es más rápido que WordPress?

Un sitio WordPress bien ajustado y con caché puede ser rápido, y un sitio Astro hecho sin cuidado puede ser lento. La diferencia está en el punto de partida. Astro parte de páginas estáticas sin scripts y le obliga a añadir peso a propósito, mientras que un sitio WordPress típico gana peso a medida que se le añaden plugins.

### ¿Puede editar un sitio Astro alguien que no es desarrollador?

Sí, con ayuda. Editar un archivo Markdown es sencillo, pero la publicación pasa por el repositorio de código. Los equipos sin desarrollador suelen conectar un sistema de gestión de contenidos para que los editores tengan una pantalla conocida.

### ¿Un sitio Astro necesita un servidor?

Un sitio generado por completo de antemano, no: es una carpeta de archivos que cualquier hosting estático puede servir. El servidor hace falta solo para las partes que ejecutan código en cada solicitud, como el procesamiento de un formulario, un chat o el pago.

Si su sitio es lento y quiere saber si rehacerlo se pagaría solo, las opciones y los precios fijos están en la [página de servicios](/es/services).

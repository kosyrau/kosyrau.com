---
title: "Canibalización de palabras clave: cómo detectarla y corregirla"
description: "Encuentre en Google Search Console las páginas de su propio sitio que compiten por una misma búsqueda, elija la que debe ganar y corrija el resto."
date: 2026-09-13
tags: [SEO, Sitios web]
keywords: ["canibalización de palabras clave", "canibalización SEO", "cómo solucionar la canibalización de keywords", "detectar canibalización en Search Console", "páginas que compiten por la misma palabra clave"]
cover: ./cover.webp
coverAlt: "Grabado de dos molinos de viento muy juntos en una misma colina, uno con las aspas quietas"
---

Cuando dos páginas de su sitio responden a la misma búsqueda, Google tiene que elegir una, y puede elegir la más débil o cambiar de opinión una y otra vez. Ninguna de las dos se posiciona entonces tan bien como lo haría una sola página buena. Este artículo muestra cómo encontrar esos pares en Google Search Console, elegir la ganadora y corregir el resto.

## Qué es y qué no es la canibalización

La canibalización de palabras clave significa que varias páginas de un mismo sitio compiten por la misma consulta de búsqueda. Imagine a un molinero que construye un segundo molino de viento justo detrás del primero. Ahora los dos comparten un solo viento, y cada uno gira más despacio de lo que giraría un molino solo.

La palabra que importa es “compiten”. Dos páginas pueden contener la misma palabra clave y vivir en paz. Una página de categoría de cubiertas de cocina y una guía para limpiar una cubierta de cuarzo comparten una frase, pero quienes buscan quieren cosas distintas. Ese querer tiene un nombre, la intención de búsqueda: lo que la persona intenta resolver. La canibalización son dos páginas con una sola intención.

Tampoco es un problema que dos de sus páginas ocupen las posiciones 1 y 2 para una consulta. Eso es un buen día. Déjelo como está.

El caso real tiene tres síntomas:

- La página que aparece para una consulta cambia una y otra vez entre dos de sus URL.
- Las dos páginas están en algún lugar de la segunda página de resultados y ninguna sube.
- Aparece la página equivocada: un artículo del blog donde usted quería la página del servicio.

El costo es una simple división. Los enlaces desde otros sitios, los enlaces internos y los clics que podrían sostener una página se reparten entre dos, y Google recibe dos medias respuestas donde quería una.

## De dónde viene

La canibalización es un efecto secundario de un sitio que crece. Nadie la planea. Un sitio rara vez se queda del tamaño que tenía cuando [se construyó y se pagó por primera vez](/es/blog/website-cost-2026), y cada página nueva es una oportunidad de repetir una antigua.

![Grabado de dos brújulas de latón idénticas, una junto a la otra, con las agujas apuntando en direcciones distintas](./1.webp)

Las fuentes habituales son pocas. Un blog trata el mismo tema tres veces en tres años. Las páginas de servicio se diferencian solo por el nombre de una ciudad. Cada color o talla de un producto tiene su propia página. Los archivos de etiquetas y de categorías listan las mismas entradas. Una guía antigua y su versión actualizada siguen las dos publicadas.

Las herramientas de redacción con IA aceleran todo esto, porque el décimo artículo sobre un tema ahora se produce en minutos.

## Cómo encontrarla en Search Console

Google Search Console es la herramienta gratuita de Google que muestra qué búsquedas hacen aparecer su sitio. Su [informe de rendimiento](https://support.google.com/webmasters/answer/7576553) lista consultas y páginas con sus clics, sus impresiones (las veces que se mostró su resultado) y su posición media.

Compruebe una consulta cada vez:

1. Abra el informe de rendimiento de los resultados de búsqueda. La vista por defecto cubre los últimos 3 meses, que es suficiente para una primera pasada.
2. En la pestaña Consultas, busque una consulta que importe al negocio y haga clic en su fila. El informe queda filtrado por esa consulta.
3. Cambie a la pestaña Páginas. Ahora ve todas sus URL que se mostraron para la consulta, cada una con sus clics, impresiones y posición.
4. Si una URL tiene casi todas las impresiones, no hay nada que corregir. Si dos o más se las reparten, anote el par.
5. Mantenga el filtro de consulta, añada un filtro de página para la primera URL y abra la pestaña Fechas. Repita con la segunda URL. Si una página se muestra los días en que la otra no, se están alternando.

El informe también puede poner dos páginas una al lado de la otra. La guía de Google sobre [filtros y comparaciones](https://support.google.com/webmasters/answer/17011165) muestra cómo.

![Grabado de una lupa de latón sobre un mapa enrollado, junto a un compás de puntas](./2.webp)

Una nota sobre cómo leer las cifras. Cuando las filas se agrupan por página, Search Console cuenta por página. Cuando se agrupan por consulta, cuenta para el sitio en conjunto. Los totales de las dos pestañas serán distintos, y eso no es un fallo.

Consulta por consulta es lento. En un sitio con cientos de páginas, pida a un desarrollador, o use una herramienta de SEO, que reúna cada consulta con sus páginas en una sola tabla, y después filtre las consultas con 2 o más URL. Para un vistazo rápido sin ninguna herramienta, busque en Google `site:yourdomain.com` seguido de la palabra clave y vea cuántas de sus páginas aparecen.

## Cómo leer lo que encuentra

La mayor parte de lo que aparece no requiere ninguna acción. Esta tabla separa los casos.

| Lo que ve para una consulta | Qué significa | Qué hacer |
|---|---|---|
| Una página tiene el 90% o más de las impresiones | Normal | Nada |
| Dos páginas, las dos entre los 3 primeros | Usted ocupa dos lugares | Nada |
| Dos páginas se reparten las impresiones, las posiciones se alternan, las dos por debajo de los 5 primeros | Canibalización | Elegir una ganadora y corregir |
| Aparece el tipo de página equivocado | La intención no encaja | Reorientar, corregir los enlaces internos |
| Muchas URL con unas pocas impresiones cada una | Archivos o casi copias | Consolidar |

Los umbrales son míos y son aproximados. Úselos para ordenar la lista, no para zanjar discusiones.

## La página que gana

Elija la ganadora con cuatro criterios, en este orden:

1. El encaje con lo que quiere quien busca. Haga usted mismo la búsqueda. Si en la primera página de resultados todo son guías, a una página de producto le costará entrar ahí, y lo contrario también es cierto.
2. Los clics que cada página ya recibe para la consulta.
3. Los enlaces desde otros sitios. Son difíciles de ganar una segunda vez.
4. El valor de cada página para el negocio.

Cuando el primero y el último se contradicen, gana la intención. Usted no puede hacer que una página de servicio se posicione donde la gente quiere leer. Ponga ahí la guía y haga que enlace a la página del servicio.

## Los cuatro arreglos

**Fusionar y redirigir.** Es para dos páginas con la misma intención. Pase las mejores partes de la página más débil a la ganadora y después ponga una redirección permanente, conocida como 301, de la URL antigua a la ganadora. Google [trata una redirección permanente](https://developers.google.com/search/docs/crawling-indexing/301-redirects) como una señal de que el destino es la página que debe mostrar en los resultados. No borre sin más la página más débil, porque sus visitantes y sus enlaces irían a parar a un error.

**Reorientar.** Es para una página que vale la pena conservar y que se desvió hacia la consulta equivocada. Reescriba su título, sus encabezados y su comienzo para una consulta distinta y más específica, y quite del título la frase en disputa.

**Etiqueta canónica.** Es para casi copias que deben quedarse las dos para los visitantes: un producto en dos colores, una versión para imprimir, una lista filtrada. La etiqueta es una línea en el código de la página que nombra la URL preferida. La [guía de Google sobre URL canónicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) llama señales fuertes a las redirecciones y a la etiqueta canónica, y señal débil a una entrada en el sitemap. Una señal no es una orden, y la etiqueta solo sirve para páginas que son casi idénticas. No resolverá el caso de dos artículos distintos.

![Grabado de dos cuerdas empalmadas en una sola cuerda más gruesa, con un pasador al lado](./3.webp)

**Enlaces internos.** Todo enlace dentro de su sitio que use la consulta como texto de anclaje, las palabras en las que se hace clic, debe apuntar a la ganadora. La página perdedora también debe enlazar a la ganadora. La guía de Google da el mismo consejo: enlace a la URL canónica, no al duplicado.

La mayoría de las reparaciones combina dos de estos, normalmente una fusión y una ronda de enlaces internos.

## Un ejemplo con un sitio inventado

Un instalador de pisos inventado tiene tres páginas que aparecen para “precio de piso de madera de ingeniería”. Estos son 3 meses de datos de Search Console para esa consulta.

| Página | Impresiones | Clics | Posición media |
|---|---|---|---|
| /blog/precio-piso-madera-ingenieria | 1,900 | 38 | 11.2 |
| /blog/cuanto-cuesta-piso-de-ingenieria | 1,400 | 21 | 13.5 |
| /servicios/piso-madera-ingenieria | 700 | 6 | 18.4 |

En conjunto son 4,000 impresiones y 65 clics, así que 65 ÷ 4,000 = 1.6% de las impresiones se convierte en una visita. Por fecha, los dos artículos del blog se turnan. La página del servicio, en 18.4, nunca fue una candidata real para esta consulta.

La primera página de resultados de esta consulta está llena de guías de precios, así que gana una guía. El primer artículo tiene más clics y, en esta historia, los únicos enlaces desde otros sitios. El segundo artículo se fusiona con él y su URL recibe una redirección 301.

La página del servicio se queda, porque vende. Se reorienta a “instalación de piso de madera de ingeniería” más la ciudad, la palabra “precio” sale de su título, y enlaza a la guía con el texto de anclaje “precio de piso de madera de ingeniería”. La guía enlaza de vuelta a la página del servicio.

El éxito, 2 meses después y todavía inventado, se vería así: una sola página con 3,600 impresiones, una posición media de 7.5 y 126 clics, que es 126 ÷ 3,600 = 3.5%. Son menos impresiones, porque dos resultados pasaron a ser uno, y más o menos el doble de clics.

El fracaso se vería como una sola página en la posición 11, igual que antes. Entonces la canibalización no era lo que frenaba a la página, y hay que trabajar el contenido o los enlaces. Usted ha perdido poco: hay un duplicado menos que mantener.

## Lo que el método no puede decirle

Search Console deja algunas consultas fuera del informe para proteger la privacidad de los usuarios, y una posición es un promedio. Una página mostrada en 11.2 estuvo a veces en la 6 y a veces en la 20.

Que se alternen no siempre es malo. Los resultados cambian según el lugar y el dispositivo, y que una segunda página aparezca de vez en cuando es normal. En una consulta con 50 impresiones al mes, cualquier patrón es ruido.

Una fusión es difícil de deshacer, y nadie puede prometer en qué posición quedará la página fusionada. Es posible una caída mientras Google vuelve a procesar el cambio.

El informe tampoco dice nada sobre las respuestas de la IA. Cómo se citan ahí las páginas es un tema aparte, que traté en [SEO para la búsqueda con IA](/es/blog/seo-for-ai-search).

## Un mapa de palabras clave por página

La prevención es una hoja de cálculo. Tiene una fila por cada página que debería posicionarse para algo, y cuatro columnas: la URL, su única consulta principal, la intención (comprar, comparar, aprender o encontrar un lugar) y 2 o 3 consultas secundarias.

La regla es una consulta principal, una página. Antes de que alguien escriba una página nueva, busca en el mapa. Si la consulta está ocupada, se mejora la página existente y no se añade ninguna nueva.

![Grabado de un mueble de botica con cajoncitos, uno de ellos abierto](./4.webp)

En un sitio con blog yo empezaría el mapa antes del segundo artículo, no después del artículo número cincuenta. Lleva minutos por página, y es la única de estas herramientas que funciona antes de que exista el problema. También sirve de guía para quien escriba a continuación, sea persona o máquina.

## Una regla para saber cuándo actuar

Actúe cuando se cumplan cuatro cosas. La consulta importa comercialmente. Dos o más páginas se reparten sus impresiones y ninguna tiene el 80% de ellas. Las dos están por debajo de los 5 primeros. Y el patrón ha durado los 3 meses enteros.

Déjelo como está cuando las dos páginas están arriba o los números son minúsculos. Si la lista es larga, empiece por las consultas más cercanas a una venta: las que contienen un precio, un costo, un lugar o el nombre de un servicio.

Haga un arreglo cada vez, anote la fecha y vuelva a mirar después de 6 a 8 semanas.

## Preguntas frecuentes

### ¿Es malo tener dos páginas posicionadas para la misma palabra clave?

No por sí solo. Si las dos están cerca de los primeros puestos, usted ocupa dos lugares. Es un problema solo cuando las páginas responden a la misma intención y ninguna se posiciona bien.

### ¿Una etiqueta canónica corrige la canibalización de palabras clave?

Solo en páginas que son casi idénticas, como las variantes de un producto. Si son dos artículos distintos sobre un mismo tema, fusiónelos y redirija la URL antigua.

### ¿Debo borrar la página más débil?

No sin una redirección. Primero pase sus partes útiles a la ganadora y después apunte la URL antigua a la ganadora con un 301.

### ¿Cuánto se tarda en ver un resultado después de fusionar páginas?

Google tiene que rastrear otra vez las dos URL y procesar la redirección. Yo espero de 6 a 8 semanas antes de juzgar, y mientras tanto no cambio nada más en esas páginas.

Si dos de sus propias páginas comparten un solo viento, la reparación suele ser pequeña: una fusión, una redirección y unos pocos enlaces. Para recibir ayuda con el mapa o con los arreglos, vea la [página de servicios](/es/services).

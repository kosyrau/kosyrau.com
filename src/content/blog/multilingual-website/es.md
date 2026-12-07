---
title: "Un sitio web, cinco idiomas: qué hace falta y qué se rompe"
description: "Planifique un sitio multilingüe: estructura de URL, hreflang, contenido guardado por idioma, traducción con IA y revisión humana, y los fallos que hay que probar."
date: 2026-10-29
tags: [Sitios web, SEO]
keywords: ["sitio web multilingüe", "hreflang", "traducir un sitio web con IA", "SEO multilingüe", "SEO internacional", "página web en varios idiomas"]
cover: ./cover.webp
coverAlt: "Grabado de un nudo ferroviario donde una vía se abre en abanico en cinco líneas"
---

Un segundo idioma parece un trabajo de traducción. En la práctica es un cambio de estructura: cada página, título, formulario y correo existe ahora varias veces, y las versiones tienen que apuntar unas a otras correctamente. Este artículo enumera lo que necesita un sitio multilingüe, dónde ayuda la traducción con IA y qué se rompe con más facilidad.

## Un idioma como multiplicador

El modelo mental útil es la multiplicación. Un sitio con 30 páginas en 1 idioma tiene 30 páginas. En 5 idiomas tiene 150, y cada cambio posterior se hace 5 veces: un precio nuevo, un servicio que cambia de nombre, un teléfono corregido.

Este sitio funciona en inglés, español, alemán, francés y ruso, con el inglés como idioma por defecto. Así que cada página escrita para él tiene que existir 5 veces, decir lo mismo en cada versión, enlazar con sus hermanas y seguirles el paso cuando una de ellas cambia.

Por eso las decisiones que siguen tratan primero de estructura y después de palabras.

## Las URL y el idioma por defecto

Cada versión de idioma necesita su propia dirección. La guía de Google sobre [sitios multilingües](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) recomienda URL distintas para cada versión de idioma y desaconseja cambiar el idioma de una misma dirección mediante cookies o la configuración del navegador. Una página cuyo idioma depende de quién la mira no se puede compartir, enlazar ni indexar de forma fiable.

Hay tres formas habituales de construir las direcciones.

| Estructura | Ejemplo | Sirve para | El costo |
|---|---|---|---|
| Subcarpetas en un solo dominio | example.com/de/ | La mayoría de los sitios pequeños y medianos | Todas las versiones comparten un mismo alojamiento |
| Subdominios | de.example.com | Versiones alojadas en lugares distintos | Puede que el visitante no deduzca el idioma o el país por la dirección |
| Dominios de país | example.de | Un negocio que se dirige a un país con una oferta propia | Un dominio que comprar y mantener por cada país, y cada uno se dirige a un solo país |

Para una empresa que añade idiomas a un solo sitio, las subcarpetas son lo que menos trabajo da. La guía de Google menciona una cuarta opción, un parámetro de idioma al final de la dirección, y la marca como no recomendada.

![Grabado de un globo terráqueo sobre un pie de latón torneado, con un arco de meridiano curvo](./1.webp)

Después elija un idioma por defecto. Es la versión que recibe un visitante cuando ninguna otra coincide, y la que usted escribe primero. Decida pronto si vive en la raíz del sitio o en su propia carpeta, porque moverlo más tarde cambia todas las direcciones.

Una regla más de la misma guía: no redirija automáticamente a los visitantes según su ubicación o el idioma del navegador. Una persona de habla alemana que está de vacaciones en España no quiere el español, y una redirección puede impedir que los buscadores vean todas las versiones. Muestre una pequeña sugerencia y deje que el visitante elija.

## Hreflang, el mapa entre versiones

Hreflang es un fragmento de código que les dice a los buscadores: esta página también existe en estos idiomas, en estas direcciones. Sin él, Google puede encontrar las versiones por su cuenta de todos modos. Con él, es más probable que a alguien que busca desde Alemania se le muestre la página en alemán.

En una página que existe en inglés y en alemán, se ve así:

```html
<link rel="alternate" hreflang="en" href="https://example.com/pricing" />
<link rel="alternate" hreflang="de" href="https://example.com/de/pricing" />
<link rel="alternate" hreflang="x-default" href="https://example.com/pricing" />
```

Las [reglas de Google para hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) son breves y estrictas:

- Cada versión se incluye a sí misma y a todas las demás.
- Los enlaces tienen que ir en los dos sentidos. Si la página en inglés apunta a la alemana y la alemana no apunta de vuelta, las etiquetas se ignoran.
- Las direcciones se escriben completas, con `https://` al principio.
- El valor reservado `x-default` indica la página para los visitantes cuyo idioma no coincide con ninguno de los demás.

La misma guía dice algo que sorprende: Google no usa hreflang, ni el código de idioma del HTML de la página, para averiguar en qué idioma está una página. Lee el texto visible. Las etiquetas solo conectan las versiones.

Nadie debería escribir estas etiquetas a mano. Se generan a partir de una única lista de páginas e idiomas, de modo que al añadir una página se actualizan todas las versiones a la vez.

## Contenido y metadatos por idioma

Las traducciones deben estar guardadas, una copia por idioma, donde una persona pueda leerlas y corregirlas. En este sitio el blog es un conjunto de archivos Markdown, un archivo por idioma para cada artículo. El texto de la interfaz, como menús, botones y etiquetas de formularios, va en un diccionario por idioma.

La alternativa, un widget que traduce la página en el navegador del visitante, no le da una dirección propia ni una forma de arreglar una frase que salió mal.

![Grabado de un aro con cinco llaves, cada una tallada con una forma distinta](./2.webp)

Hay tres cosas fáciles de olvidar cuando el texto visible ya está hecho.

La primera son los metadatos: el título y la descripción de la página que se muestran en los resultados de búsqueda, el texto que describe cada imagen y la vista previa que aparece cuando se comparte un enlace. Una página en alemán con el título en inglés en Google parece un error, y lo es.

La segunda es la identidad. El sistema tiene que saber que la página de precios en alemán y la página de precios en inglés son la misma página. Una clave compartida para cada página hace posibles el selector de idioma y las etiquetas hreflang.

La tercera es una regla para los huecos. Tarde o temprano una página existe en inglés y todavía no en francés. Decida de antemano qué ve un visitante francés: la página en inglés con una nota, o nada. Las dos opciones son aceptables, y un enlace roto no lo es.

## El selector, las fechas y los números

El selector de idioma debe llevar a la misma página en el otro idioma. Un selector que manda al lector de un artículo a la página de inicio lo obliga a buscar el artículo otra vez.

Escriba el nombre de cada idioma en ese mismo idioma: Deutsch, Français, Español, Русский. Las banderas representan países, y el español o el inglés pertenecen a muchos.

Los formatos también cambian con el idioma. 03/04/2026 es el 4 de marzo en Estados Unidos y el 3 de abril en la mayor parte de Europa. El número que en inglés se escribe 1,000.50 es 1.000,50 en alemán. Los navegadores y los lenguajes de programación traen un [formateador incorporado](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) que recibe un código de idioma y devuelve la forma correcta, así que nadie debería armar fechas a partir de piezas.

La gramática también llega a la interfaz. El inglés tiene una forma para 1 day y otra para 2 days. El ruso tiene una tercera: 1 день, 2 дня, 5 дней. Un contador construido como un número más una palabra fija saldrá mal en uno de los dos.

El alemán es la prueba de resistencia habitual para el diseño: las palabras son más largas, y sus botones son los primeros en enterarse.

## La traducción con IA y la revisión humana

La traducción con IA ha cambiado el costo de un segundo idioma. Un modelo produce en horas una primera versión fluida de un sitio entero, mantiene intacta la estructura de cada archivo y usa siempre el mismo término si usted le da un glosario.

Lo que no puede juzgar es su mercado. Una persona que lee el idioma tiene que revisar estas cosas:

1. **El tratamiento.** El alemán, el francés, el español y el ruso tienen un “usted” formal y un “tú” informal. La elección marca el tono de todo el sitio, y tiene que ser la misma en todas partes.
2. **Los términos del sector.** Cada sector tiene palabras que los clientes usan de verdad, y la traducción literal muchas veces no es una de ellas.
3. **Los términos de búsqueda.** La gente de otro país no busca la traducción de su palabra clave en inglés. Busca con sus propias frases.
4. **Las llamadas a la acción y los precios.** Son cortos, van en los botones y la venta depende de ellos.
5. **Las páginas legales.** Los términos, la política de privacidad y la de reembolsos necesitan a un profesional, porque la ley cambia de un país a otro.

![Grabado de unas gafas de alambre apoyadas sobre un libro grueso y cerrado](./3.webp)

La revisión no tiene que cubrir todas las páginas por igual. Yo pediría a un lector nativo que repase por completo la página de inicio, las páginas de servicios y de precios, los formularios y los correos automáticos, y que revise el resto por muestreo. Cada corrección vuelve al glosario, así que la siguiente traducción parte de un punto mejor. Es el mismo reparto del trabajo que en [la regla del 60-80%](/es/blog/human-in-the-loop): la máquina redacta el borrador, y una persona responde de lo que se publica.

## Qué se rompe

| Qué se rompe | Cómo se nota | La solución |
|---|---|---|
| Idiomas mezclados en una página | Una página en alemán con un botón, un mensaje de error o un aviso de cookies en inglés | Lleve todos los textos de la interfaz al diccionario y pruebe los estados de error |
| Páginas que faltan | El selector lleva a una página de “no encontrado” | Una regla para los huecos, y ninguna entrada hreflang para una versión que no existe |
| Versiones fusionadas en el buscador | En Google solo aparece la página en inglés | Cada versión se declara a sí misma como página canónica, y hreflang va en los dos sentidos |
| Formularios y correos | Un formulario en francés respondido con una confirmación en inglés | Guarde el idioma con cada consulta y traduzca todos los correos automáticos |
| Traducciones desactualizadas | El precio en inglés cambió y la página en español muestra el anterior | Mantenga los precios en un solo lugar y marque las traducciones que se quedan atrás |

La tercera fila merece una frase. Una etiqueta canónica le dice a Google qué dirección es la copia principal de una página. Si todas las versiones de idioma señalan la página en inglés, usted le ha pedido a Google que ignore las demás. La [guía de Google sobre páginas canónicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) dice que hay que indicar una página canónica en el mismo idioma.

La cuarta fila es la que cuesta dinero. Envíe una consulta de prueba en cada idioma, como en [la revisión del sitio web en 30 minutos](/es/blog/website-audit-30-minutes).

## Un ejemplo con números inventados

Tomemos un sitio con 12 páginas y 20 artículos de blog, 32 en total, que pasa de 1 idioma a 5.

- Páginas: 32 × 5 = 160.
- Entradas hreflang: cada página incluye 5 versiones y la versión por defecto, así que 160 × 6 = 960.
- Palabras: a 800 palabras por página, 32 × 800 = 25,600 palabras, traducidas a 4 idiomas nuevos: 102,400 palabras.

Ahora, la revisión humana. Digamos que un revisor lee y corrige 2,000 palabras por hora. Revisarlo todo lleva 102,400 ÷ 2,000 = 51 horas. Revisar por completo 8 páginas clave son 8 × 800 × 4 = 25,600 palabras, o 13 horas, y el resto se revisa por muestreo.

![Grabado de una pesada cadena de hierro con un eslabón roto y abierto en el centro](./4.webp)

El costo de funcionamiento es la parte que la gente olvida. Si el blog suma 4 artículos al mes, son 4 × 800 × 4 = 12,800 palabras de traducción nueva cada mes, mientras el sitio viva. Sume esas horas al presupuesto que fijó en [cuánto cuesta un sitio web para una pequeña empresa](/es/blog/website-cost-2026).

## Lo que un sitio traducido no puede hacer

No puede atender al cliente. Si alguien le escribe en francés y la respuesta llega en inglés tres días después, el sitio en francés hizo una promesa que la empresa no cumplió.

No se posiciona solo. Hreflang ayuda a Google a elegir qué versión mostrar, y cada idioma tiene que ganarse igualmente sus propios visitantes.

No cubre los requisitos locales. Algunos países esperan determinadas páginas legales, métodos de pago o condiciones para consumidores, y esa es una pregunta para un profesional de allí.

## Una regla de decisión

Añada un idioma cuando se cumplan tres cosas:

- Su analítica o su bandeja de entrada ya muestran demanda de personas que lo hablan.
- Alguien en la empresa puede responder una consulta en ese idioma en un día hábil.
- Usted está dispuesto a actualizar todas las páginas en ese idioma cada vez que cambie el original.

Si solo se cumple la primera, empiece por algo más pequeño: una sola página de destino bien hecha en ese idioma, con un formulario que diga con claridad en qué idioma responde usted. Si no se cumple ninguna, un sitio mejor en un solo idioma hará más por usted que cinco hechos a medias.

La herramienta rara vez es el obstáculo. Astro, con el que está hecho este sitio, tiene una [guía de internacionalización](https://docs.astro.build/en/guides/internationalization/) para el enrutamiento, y la mayoría de los frameworks tienen algo equivalente.

## Preguntas frecuentes

### ¿Necesito etiquetas hreflang?

Si la misma página existe en más de un idioma, vale la pena añadirlas. Google puede encontrar las versiones sin ellas, pero las etiquetas le dicen qué páginas van juntas. Cada versión tiene que incluirse a sí misma y a todas las demás, y los enlaces tienen que ir en los dos sentidos; si no, las etiquetas se ignoran.

### ¿La traducción con IA es mala para el SEO?

No por sí misma. Las [políticas de spam](https://developers.google.com/search/docs/essentials/spam-policies) de Google apuntan a las páginas hechas en masa y con poco valor para los usuarios, sea cual sea la herramienta que las hizo. Traduzca su propio contenido, haga que una persona que lee el idioma revise las páginas importantes y publique solo lo que le gustaría que leyera un cliente.

### ¿Cada idioma debe tener su propio dominio?

Para la mayoría de las empresas pequeñas, no. Las subcarpetas en un solo dominio son más sencillas de construir y de mantener. Un dominio de país tiene sentido cuando usted atiende a un país con una oferta, unos precios y un equipo propios.

### ¿Debo redirigir a los visitantes según su ubicación o el idioma del navegador?

Google desaconseja las redirecciones automáticas, porque pueden impedir que los visitantes y los buscadores vean todas las versiones. Muestre una pequeña sugerencia con un enlace al otro idioma y recuerde la elección del visitante.

Si está planificando un sitio en más de un idioma, el alcance y los precios de un desarrollo están en la [página de servicios](/es/services).

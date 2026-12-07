---
title: "SEO para la búsqueda con IA: que AI Mode y ChatGPT lo citen"
description: "Cómo eligen sus fuentes las respuestas de IA, qué puede hacer el sitio de una empresa pequeña para que lo citen, cómo medirlo y qué significa la caída de clics."
date: 2026-06-05
tags: [SEO, Marketing]
keywords: ["SEO para búsquedas con IA", "optimización para motores generativos", "SEO para el modo IA de Google", "cómo aparecer en ChatGPT", "cómo salir en los resúmenes de IA de Google", "GEO o SEO"]
cover: ./cover.webp
coverAlt: "Grabado de la sala de lectura de una biblioteca con estanterías altas y un bibliotecario que lleva un libro"
---

Cada vez más búsquedas terminan en una respuesta de IA que nombra un puñado de fuentes y envía menos visitantes a todos los demás. Este artículo explica cómo eligen esas respuestas sus fuentes y qué puede hacer el sitio de una empresa pequeña para ser una de ellas. También repasa los trucos que no funcionan y qué pasa con sus clics en cualquiera de los dos casos.

## Cómo elige sus fuentes una respuesta de IA

Una respuesta de IA se produce en 2 pasos. Primero el sistema busca: lanza su pregunta, y varias relacionadas, contra un índice de páginas web. Después un modelo de lenguaje lee las páginas encontradas y escribe una respuesta con enlaces a algunas de ellas.

El segundo paso se lleva la atención, pero el primero decide quién entra en la sala. Los ingenieros lo llaman recuperación, y explico el mecanismo en [RAG, fine-tuning o un prompt largo](/es/blog/rag-vs-fine-tuning). Aquí basta con una consecuencia: una página que el paso de búsqueda nunca encuentra no puede ser citada, por bien escrita que esté.

Google describe el mismo diseño en su [guía sobre las funciones de IA para propietarios de sitios](https://developers.google.com/search/docs/appearance/ai-features). AI Overviews y AI Mode se apoyan en el mismo índice y en los mismos sistemas de clasificación que la Búsqueda de siempre. Una página tiene que estar indexada y tener permitido mostrar un fragmento, y Google dice que aparte de eso no hace falta ningún archivo ni marcado especial.

La guía también nombra una técnica llamada query fan-out: el sistema divide una pregunta en varias búsquedas más estrechas y reúne resultados para cada una. Pregunte por el cambio de una caldera y puede que busque por separado los precios, el tiempo de instalación y el ruido. Cada búsqueda estrecha es una puerta por la que un sitio pequeño puede entrar.

ChatGPT sigue el mismo patrón con su propio rastreador, un programa que visita páginas y copia su texto en un índice. OpenAI [documenta un rastreador llamado OAI-SearchBot](https://developers.openai.com/api/docs/bots) que alimenta las respuestas de búsqueda de ChatGPT, distinto del que recoge datos de entrenamiento.

## Páginas que responden bien a una sola pregunta

El fan-out premia a la página que resuelve una pregunta por completo. Una página que toca 12 temas por encima pierde frente a 12 páginas que terminan cada una su trabajo.

Parta de las preguntas que sus clientes hacen de verdad. Las fuentes ya están dentro de la empresa: el buzón de ventas, las notas de las llamadas, las preguntas que la gente hace antes de firmar y la lista de consultas de Google Search Console.

![Grabado de un libro de consulta abierto sobre un atril de madera con una cinta marcapáginas](./1.webp)

Después dé forma a cada página para que un modelo y una persona con prisa saquen de ella lo mismo:

1. Ponga la respuesta en las 2 primeras frases bajo el título, con palabras sencillas.
2. Siga con el detalle: los números, las condiciones, las excepciones.
3. Use un título por cada subpregunta, redactado como lo diría un cliente.
4. Ponga las comparaciones en una tabla y los pasos en una lista numerada.
5. Muestre quién escribió la página y cuándo se revisó por última vez.

Esto es simplemente escribir bien, y de eso se trata. Un modelo tiende a tomar el pasaje que responde a la pregunta de la forma más directa. Si su respuesta está debajo de 3 párrafos de introducción, la que se cita es la primera frase de un competidor.

## Algo que solo usted puede publicar

Una respuesta clara hace que lo tengan en cuenta. Ser el origen de un dato hace que lo citen, porque un modelo que repite una cifra necesita un lugar al que señalar.

Una empresa pequeña tiene más material original del que cree:

- Sus propios rangos de precios, con lo que lleva un trabajo del extremo bajo al extremo alto.
- Números de su propio trabajo: cuánto dura un trabajo típico, qué falla con más frecuencia, qué debe preparar el cliente.
- Su propio método: una lista de verificación, una fórmula o una regla de dimensionamiento que usted use de verdad.
- Una herramienta: una calculadora o un cuestionario breve que da una respuesta.

Este sitio hace lo mismo. La [fórmula de retorno](/es/blog/automation-payback) es un método que publiqué con sus 4 datos de entrada y sus límites, y el Lab tiene una calculadora que la aplica. Que una respuesta de IA la cite no depende de mí. Lo que sí depende de mí es que la página exista, exponga el método con claridad y lleve mi nombre.

## Páginas rastreables y datos estructurados

Nada de lo anterior importa si un rastreador no puede leer la página. Cuatro comprobaciones cubren la mayoría de los sitios pequeños.

| Comprobación | Qué buscar | Dónde mirar |
|---|---|---|
| La página está indexada | Sin etiqueta noindex, sin muro de inicio de sesión, incluida en el sitemap | La inspección de URL en Search Console |
| El texto está en el HTML | La respuesta se puede leer con JavaScript desactivado | El código fuente de la página en su navegador |
| Los rastreadores tienen permiso | robots.txt no bloquea a Googlebot ni a OAI-SearchBot | susitio.com/robots.txt |
| Los datos estructurados coinciden con la página | El nombre de la empresa, la dirección, los servicios y los precios repiten lo que un visitante puede leer | Rich Results Test de Google |

Los datos estructurados son un bloque de etiquetas en el código de la página que le dice a una máquina qué es cada dato: este es el nombre de la empresa, este es el precio, este es el horario de apertura. La guía de Google dice que no son obligatorios para las funciones de IA. Yo los añadiría aun así, porque eliminan las conjeturas sobre lo básico, y de todos modos tienen que coincidir con el texto visible.

![Grabado de un fichero de madera con un cajón largo abierto](./2.webp)

La segunda comprobación merece una frase más. Algunos sitios arman la página en el navegador del visitante con JavaScript, y un rastreador que no ejecuta el script ve una cáscara vacía. Este sitio está hecho con Astro y sus páginas se generan de antemano, así que el texto completo está en el archivo que un rastreador descarga.

Hay una decisión que le corresponde a usted. OpenAI lista rastreadores separados para la búsqueda y para el entrenamiento, así que usted puede permitir el primero y rechazar el segundo en robots.txt. Su documentación dice que un cambio tarda unas 24 horas en aplicarse.

## Menciones fuera de su propio sitio

El paso de búsqueda no se detiene en sus propias páginas. Las reseñas, las fichas en directorios, la página de socios de un proveedor, una nota en la prensa local y la lista de miembros de una asociación del sector lo describen con palabras de otros, y una respuesta sobre usted puede apoyarse en cualquiera de ellas.

Hay tres cosas que vale la pena hacer:

- Mantenga el nombre, la dirección, el teléfono y la lista de servicios idénticos en todas partes, empezando por su Google Business Profile.
- Gánese menciones que existirían sin SEO: una charla, un trabajo que un proveedor cuenta por escrito, una respuesta en un foro del sector con su nombre real.
- Pida reseñas a los clientes de la manera normal, y respóndalas.

Las menciones compradas son otra cosa. Son primas de los enlaces de pago, que las [políticas de spam](https://developers.google.com/search/docs/essentials/spam-policies) de Google tratan como manipulación desde hace años.

## Qué medir

La medición es la parte débil de este tema, y es mejor saberlo desde el principio.

Google Search Console ha contado las apariciones en AI Overviews y AI Mode dentro de sus totales normales de Rendimiento, sin separarlas. El 3 de junio de 2026 Google [anunció informes específicos de IA generativa](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) que muestran las impresiones en esas funciones por página, país y fecha. Se están activando primero para una parte de los sitios, así que puede que su propiedad todavía no los tenga.

Bing Webmaster Tools tiene un [informe AI Performance](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), en vista previa pública desde febrero de 2026. Cuenta cuántas veces se citan sus páginas en Copilot y en los resúmenes de IA de Bing. Informa de citas, no de clics.

Para ChatGPT, el número en el que puede confiar son las visitas que envía. ChatGPT etiqueta sus enlaces con utm_source=chatgpt.com, así que aparecen en su analítica como una fuente aparte.

Con eso en mente, yo seguiría 4 números una vez al mes:

1. **Tasa de citas.** Mantenga una lista fija de 20 preguntas de clientes. Haga cada una en AI Mode y en ChatGPT, y anote si su sitio está entre las fuentes.
2. **Impresiones en funciones de IA**, donde el informe esté disponible.
3. **Visitas desde fuentes de IA** en su analítica.
4. **Consultas por origen.** Añada “¿Cómo nos conoció?” al formulario, con “un asistente de IA” entre las opciones.

El cuarto número es el que paga las cuentas.

![Grabado de un poste con escala de mareas en aguas poco profundas junto a un bote de remos](./3.webp)

Cómo seguir una consulta desde el primer clic hasta la venta está explicado en [el camino de un lead](/es/blog/lead-path-click-to-crm).

## Un ejemplo con números inventados

Tome una empresa inventada que instala bombas de calor, con 12 empleados y un sitio de 30 páginas. Todos los números de abajo están inventados para mostrar la aritmética.

El dueño anota 20 preguntas de clientes y prueba cada una en AI Mode y en ChatGPT: 40 respuestas. La empresa aparece citada en 4 de ellas: 4 ÷ 40 = 10%.

En 3 meses el equipo reescribe 8 páginas con la respuesta al principio, publica una tabla de precios hecha con sus propios trabajos y quita una regla de robots.txt que bloqueaba a un rastreador. La misma prueba encuentra ahora 14 citas: 14 ÷ 40 = 35%.

Search Console cuenta una historia menos alegre. Los clics desde Google bajan de 1,500 al mes a 1,275, una caída de 225, o del 15%.

El número de consultas lo zanja. Antes, el 2% de los visitantes enviaba una consulta: 1,500 × 0.02 = 30 al mes. Después, los visitantes son menos pero llegan mejor informados, y consulta el 2.6%: 1,275 × 0.026 = 33 al mes.

El tráfico bajó y las consultas subieron en 3. En una empresa real esa última línea podría salir igual de fácilmente sin cambios o más baja, y por eso se cuentan las consultas y no los clics.

## Lo que no funciona y lo que esto no puede arreglar

Cada cambio en la búsqueda crea un mercado de atajos. Estos son los que yo no pagaría.

- **Texto oculto.** El texto blanco sobre fondo blanco, o las instrucciones para el modelo escondidas en el código, son el truco más viejo que existe. Las políticas de spam de Google nombran el texto oculto directamente, y una página a la que sorprendan usándolo puede perder también su lugar en los resultados normales.
- **Páginas por centenares.** Generar una página para cada variante de una pregunta, todas con la misma respuesta pobre, es lo que Google llama abuso de contenido a gran escala.
- **Un archivo especial para la IA.** La guía de Google dice que no hace falta ningún archivo nuevo legible por máquinas para aparecer en sus funciones de IA.
- **Citas garantizadas.** Nadie fuera de estas empresas controla qué fuentes muestra una respuesta, y la misma pregunta puede devolver fuentes distintas una hora después.

La mayoría comparte un patrón. El truco apunta a la máquina, mientras que los sistemas están diseñados para premiar las páginas escritas para personas.

![Grabado del sombrero de copa de un prestidigitador boca arriba junto a unos guantes blancos y una varita](./4.webp)

También hay algo que el trabajo honesto no puede arreglar. Que lo citen no devuelve los clics que las respuestas de IA quitan. En un [estudio del Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) sobre la navegación de 900 adultos de Estados Unidos en marzo de 2025, la gente hizo clic en un resultado de búsqueda en el 8% de las visitas a una página de resultados con un resumen de IA, frente al 15% sin él. Hizo clic en un enlace dentro del resumen en el 1% de las visitas.

Es un solo estudio en un solo país, así que tómelo como una dirección, no como un pronóstico para su sitio.

Las páginas que espero que pierdan más son las que respondían a una pregunta sencilla y nada más: una definición, un horario de apertura, una tabla de conversión. Las páginas que aguantan son las que una persona todavía necesita visitar: un precio para su propio caso, una reserva, una calculadora, un portafolio.

Así que el objetivo cambia. Llegan menos visitas, y algunos de esos visitantes ya leyeron un resumen que lo nombraba a usted.

## Una regla de decisión

Haga este trabajo si los clientes investigan antes de comprarle, si usted tiene material que nadie más puede publicar y si puede contar las consultas por origen. Una tarde a la semana durante 3 meses es un primer presupuesto sensato.

Déjelo para más adelante si su sitio todavía no se puede rastrear bien, o si nadie registra de dónde vienen las consultas. Arregle eso primero, porque también rinde en la búsqueda de siempre.

Desconfíe de cualquier paquete aparte de “SEO para IA” que no empiece por sus páginas y su medición. La propia guía de Google dice que las prácticas habituales de SEO siguen valiendo.

## Preguntas frecuentes

### ¿El SEO para la búsqueda con IA es distinto del SEO normal?

En su mayor parte, no. En Google, el mismo índice y las mismas señales de calidad alimentan a los dos, así que un sitio rastreable con páginas claras y originales es la base de ambos. La diferencia está en el énfasis: escribir con la respuesta primero, tener datos propios y contar las citas además de los clics.

### ¿Necesito un archivo llms.txt?

Para Google, no. Su guía dice que no hace falta ningún archivo especial de IA para aparecer en AI Overviews ni en AI Mode. Añadir uno no hace daño, pero yo dedicaría esa hora a una página que responda a una pregunta de un cliente.

### ¿Cómo compruebo si ChatGPT menciona mi empresa?

Hágale las preguntas que hacen sus clientes, en un chat nuevo, y anote las fuentes que lista. Repítalo cada mes con la misma lista, porque las respuestas varían de una vez a otra. En su analítica, busque las visitas que tienen chatgpt.com como fuente.

Empiece con 20 preguntas y una tarde de pruebas: no cuesta nada y muestra en qué punto está. Si quiere todo el camino desde la búsqueda hasta la venta conectado y medido, eso es lo que cubre el [Sistema de crecimiento](/es/services).

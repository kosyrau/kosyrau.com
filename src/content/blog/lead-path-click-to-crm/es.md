---
title: "El camino de un lead: del anuncio a la oportunidad en el CRM"
description: "Siga a un lead del clic a la venta cerrada: etiquetas UTM, ID de clic, campos ocultos, el registro en el CRM y el informe semanal que dice qué anuncio trajo ventas."
date: 2026-04-11
tags: [Marketing, Operaciones]
keywords: ["seguimiento de leads", "de qué anuncio viene un cliente", "parámetros UTM en el CRM", "importar conversiones offline", "origen de los leads", "atribución de leads"]
cover: ./cover.webp
coverAlt: "Grabado de una escalera de esclusas en un canal, con una barcaza estrecha y un esclusero junto a la compuerta"
---

Muchas empresas saben cuánto gastan en anuncios y cuánto venden, y no pueden conectar las dos cosas. La plataforma de anuncios cuenta formularios enviados, el CRM cuenta oportunidades, y nadie puede decir qué anuncio produjo qué venta. Este artículo recorre el camino completo de un lead y muestra cómo hacer que su origen lo acompañe en cada paso.

## La cadena en una imagen

Piense en un lead como en una maleta en un viaje largo. En la primera estación alguien ata al asa una etiqueta que dice de dónde viene. Después la maleta cambia de manos 4 o 5 veces.

Si la etiqueta sobrevive a todos los cambios de manos, usted puede leerla en el destino. Si un maletero la deja caer, la maleta llega igual, pero nadie sabe de dónde.

El viaje tiene seis paradas:

1. El clic en el anuncio.
2. La página de destino en su sitio web.
3. El formulario, la llamada o el chat.
4. El registro en el CRM.
5. La venta, días o semanas después.
6. El informe, y el mensaje de vuelta a la plataforma de anuncios.

La etiqueta tiene dos partes: los parámetros UTM y el ID de clic. El resto del artículo los sigue de parada en parada.

Gestiono Google Ads y Meta Ads para empresas clientes, entre ellas [EdStone Inc.](/es/work/edstone-inc), y esta cadena es lo primero que reviso en una cuenta.

## La etiqueta del enlace: los parámetros UTM

Los parámetros UTM son etiquetas cortas que se añaden al final de un enlace. Usted mismo las escribe al crear el anuncio, y las herramientas de analítica las leen cuando llega el visitante.

La [documentación de Analytics](https://support.google.com/analytics/answer/10917952) de Google los enumera. Estos cinco hacen casi todo el trabajo:

| Parámetro | Qué dice | Ejemplo |
|---|---|---|
| utm_source | De dónde viene el visitante | google, facebook, newsletter |
| utm_medium | El tipo de canal | cpc, paid_social, email |
| utm_campaign | Qué campaña | spring_offer |
| utm_term | La palabra clave de pago | kitchen_countertops |
| utm_content | Qué anuncio o enlace | video_a, banner_b |

Dos hábitos ahorran mucha limpieza después. Escriba todo en minúsculas, porque los valores distinguen entre mayúsculas y minúsculas, y “Facebook” y “facebook” se convierten en dos fuentes distintas. Y mantenga una sola lista compartida de valores permitidos, para que 3 personas no inventen 3 nombres para el mismo canal.

Los parámetros UTM describen la campaña. No identifican el clic concreto. Ese es el trabajo de la segunda parte de la etiqueta.

## El ID de clic

Cuando alguien hace clic en un anuncio, la plataforma de anuncios añade al enlace su propio parámetro: un código largo que identifica ese único clic. El de Google se llama [GCLID](https://support.google.com/google-ads/answer/9744275), y lo activa un ajuste llamado etiquetado automático. El de Meta se llama fbclid.

Usted no puede leer nada en ese código. Su valor está en que la plataforma sí puede. Detrás de cada ID de clic conoce la campaña, el anuncio, la palabra clave y la audiencia. Si más tarde usted le devuelve el código con las palabras “este clic se convirtió en una venta de $1,500”, la plataforma puede conectar la venta con todo lo que sabe del clic.

![Grabado de una etiqueta de equipaje en blanco atada con un cordel al asa de un baúl de cuero](./1.webp)

Así que las dos partes hacen trabajos distintos. Los parámetros UTM son para sus informes, en palabras que eligió usted. El ID de clic es para la conversación con la plataforma de anuncios, en un código que eligió ella.

## Campos ocultos del formulario

Ahora la etiqueta tiene que pasar de la barra de direcciones al formulario. Este es el cambio de manos en el que se rompen la mayoría de las cadenas.

El visitante llega a una página cuya dirección lleva los parámetros UTM y el ID de clic. Lee, pasa a otra página, quizá se va y vuelve al día siguiente. Para cuando rellena el formulario, la dirección está limpia.

La solución tiene dos partes pequeñas:

1. **Un script en cada página** lee los parámetros a la llegada y los guarda en el navegador del visitante, en una cookie propia. Es una nota pequeña que su propio sitio guarda en ese navegador.
2. **Campos ocultos en el formulario.** El formulario tiene campos adicionales que el visitante nunca ve: fuente, medio, campaña, término, contenido, ID de clic y página de destino. Al enviarlo, el script los rellena con los valores guardados, y viajan junto con el nombre y el correo.

Guarde por separado la primera fuente y la más reciente. Un visitante que llegó primero desde un anuncio de Google y volvió una semana después desde un boletín tiene dos respuestas verdaderas, y usted querrá las dos.

La mayoría de las herramientas de formularios y de los creadores de sitios admiten campos ocultos. Antes de fiarse de la configuración, pruébela con un clic real en un anuncio real, y repita la prueba después de cada cambio en el formulario.

## El registro en el CRM

Ahora el formulario crea un lead o una oportunidad en el CRM, y los campos ocultos necesitan un lugar donde caer.

Cree campos específicos en la oportunidad: fuente, medio, campaña, ID de clic, página de destino y fecha de la primera visita. Asigne cada campo oculto a su campo del CRM. Después protéjalos: nadie los edita a mano, y ningún envío posterior del formulario sobrescribe los campos de la primera fuente.

El CRM añade lo que solo él sabe: la etapa en la que está la oportunidad, la fecha de cada cambio de etapa, el valor y, si la oportunidad se pierde, el motivo. A partir de aquí, cada oportunidad lleva consigo de dónde vino y en qué acabó.

![Grabado de un cajón de fichero de madera abierto, lleno de fichas en blanco](./2.webp)

Los leads que llegan por otra vía necesitan los mismos campos. En este sitio, los leads llegan al CRM integrado desde el formulario y desde los pagos de PayPal. Sean cuales sean sus entradas, dé a cada una un valor de fuente, aunque sea solo “teléfono” o “recomendación”, para que el informe no tenga filas en blanco.

La rapidez también tiene su lugar aquí. Un lead con una etiqueta perfecta vale poco si nadie llama en dos días, y de eso trata [Speed to lead: responder a una consulta nueva en cinco minutos](/es/blog/speed-to-lead).

## El camino de vuelta a la plataforma de anuncios

Las plataformas de anuncios optimizan para lo que usted les comunica. Si lo único que les comunica es “formulario enviado”, le encuentran más gente que envía formularios. Si les comunica qué leads se convirtieron en clientes, pueden buscar más gente parecida a esos clientes.

Devolver las ventas a la plataforma se llama importación de conversiones offline. Cuando una oportunidad llega a una etapa que usted elige, como “cualificada” o “ganada”, su sistema envía a la plataforma el ID de clic, la fecha y el valor.

La versión actual de Google son las [conversiones mejoradas de clientes potenciales](https://support.google.com/google-ads/answer/15713840). Su sitio envía una copia con hash del correo del lead en el momento del formulario. Con hash quiere decir codificada en un solo sentido, de modo que se puede cotejar pero no leer. Cuando el lead se convierte, usted sube el mismo correo con hash, y Google recomienda incluir el GCLID cuando lo tenga.

![Grabado de una paloma mensajera con un tubo portamensajes en la pata, posada en una cornisa](./3.webp)

El equivalente de Meta es la Conversions API, que acepta eventos desde su servidor. Su documentación describe [cómo se conserva el ID de clic](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc) en una cookie llamada _fbc y recomienda enviar ese valor con sus eventos.

El envío se puede automatizar con una herramienta de flujos de trabajo. El CRM anuncia un cambio de etapa, y el flujo da formato al evento y lo entrega. Comparo las herramientas habituales en [n8n, Make o Zapier: cómo elijo para cada tarea](/es/blog/n8n-vs-make-vs-zapier).

## El informe semanal

Con los campos en su lugar, el informe es una tabla que usted podría armar en una hoja de cálculo: una fila por campaña, con el gasto tomado de la plataforma de anuncios y todo lo demás del CRM.

Las columnas son campaña, gasto, leads, leads cualificados, oportunidades ganadas, ingresos, costo por lead y costo por oportunidad ganada.

Léalo una vez por semana, el mismo día. Mire primero el costo por oportunidad ganada y al final el costo por lead.

## Un ejemplo con números inventados

Una empresa tiene 2 campañas en marcha durante un mes y gasta $1,200 en cada una. Su venta media es de $1,500.

| | Campaña A | Campaña B |
|---|---|---|
| Gasto | $1,200 | $1,200 |
| Leads | 60 | 20 |
| Costo por lead | $20 | $60 |
| Oportunidades ganadas | 3 | 6 |
| Ingresos | $4,500 | $9,000 |
| Costo por oportunidad ganada | $400 | $200 |
| Ingresos por cada $1 en anuncios | $3.75 | $7.50 |

La plataforma de anuncios ve solo las tres primeras filas. Vista así, la campaña A sale 3 veces más barata por lead, y lo sensato es pasar presupuesto de B a A.

El CRM ve el resto. La campaña B cierra 6 de sus 20 leads, es decir, el 30%. La campaña A cierra 3 de 60, el 5%. Cada dólar puesto en B devuelve el doble que un dólar puesto en A.

Sin la etiqueta en cada oportunidad, esta empresa habría llevado su dinero a la campaña que vende la mitad de bien.

## Lo que rompe la cadena

**Las llamadas telefónicas.** Un visitante que llama en vez de rellenar el formulario no deja campos ocultos. El seguimiento de llamadas, que muestra un número de teléfono distinto a los visitantes de cada fuente, cierra la mayor parte del hueco. La alternativa barata es preguntar a cada persona que llama cómo los conoció y anotar la respuesta en el campo de fuente.

**Varios dispositivos.** Alguien hace clic en el anuncio desde el teléfono a la hora de comer y rellena el formulario en un portátil por la noche. El portátil nunca vio el ID de clic. El cotejo por correo con hash recupera algunos de estos casos. El resto aparece como visitas directas.

![Grabado de una pesada cadena de hierro con un eslabón roto sobre un suelo de piedra](./4.webp)

**Las cookies de vida corta.** Los navegadores limitan cuánto tiempo puede recordar cosas el script de un sitio. La prevención de seguimiento de Safari [limita a siete días las cookies escritas por scripts](https://webkit.org/blog/8613/intelligent-tracking-prevention-2-1/) desde 2019, y acorta aún más ese plazo para algunos enlaces de anuncios. Un lead que vuelve a las 2 semanas puede llegar sin etiqueta.

**El consentimiento.** En la UE, el Reino Unido y varios otros lugares, guardar identificadores con fines publicitarios requiere el consentimiento del visitante. Cuando un visitante lo rechaza, el ID de clic no se guarda, y ese lead no tendrá fuente publicitaria. El [modo de consentimiento](https://support.google.com/google-ads/answer/10000067) de Google transmite la decisión del visitante a las etiquetas de Google. Las normas varían de un país a otro y cambian, así que revise las vigentes o consulte a un profesional de la privacidad antes de configurar esto.

**Las personas.** Un vendedor crea una oportunidad a mano y deja la fuente vacía, o fusiona dos registros y se queda con el equivocado. Haga obligatorio el campo de fuente.

**Las redirecciones y los formularios incrustados.** Una redirección que elimina todo lo que va después del signo de interrogación en la dirección pierde la etiqueta sin avisar. Lo mismo pasa con un formulario incrustado desde otro servicio que no puede ver las cookies de su página.

Cuente con que la cadena aguante en la mayoría de los leads, no en todos. Un informe en el que 8 de cada 10 oportunidades tienen una fuente conocida es mucho más útil que un informe perfecto que nunca llega a hacerse.

## La regla de decisión

Construya la cadena completa si gasta en anuncios, sus ventas se cierran días o semanas después del primer contacto y quien vende es una persona. Ahí es donde la plataforma de anuncios está más ciega y donde el informe cambia decisiones.

Sáltese la mayor parte si vende a través de un checkout en línea. La plataforma de la tienda y la plataforma de anuncios ya intercambian datos de compra, y su esfuerzo rinde más si lo dedica a comprobar esa conexión.

Si recibe menos de unos 20 leads al mes, empiece por algo más pequeño: parámetros UTM, campos ocultos y un campo de fuente en el CRM. El informe semanal será demasiado escaso para guiarse por él, pero al cabo de unos meses tendrá pruebas donde ahora tiene suposiciones.

## Preguntas frecuentes

### ¿Cuál es la diferencia entre los parámetros UTM y un GCLID?

Los parámetros UTM son etiquetas que usted mismo escribe para describir con palabras la fuente, el canal y la campaña. Un GCLID es un código que Google Ads añade automáticamente para identificar un clic concreto. Use los parámetros UTM para sus propios informes y el GCLID para devolver las ventas a Google Ads.

### ¿Cómo veo de qué anuncio vino un lead?

Capture los parámetros UTM y el ID de clic cuando llega el visitante, guárdelos en el navegador y páselos por campos ocultos del formulario a campos específicos de la oportunidad en el CRM. Desde ese momento el nombre de la campaña está en la oportunidad, junto a su valor y su etapa.

### ¿Los parámetros UTM se conservan cuando el visitante pasa a otra página?

No. Forman parte de la dirección de la primera página y desaparecen en el siguiente clic. Por eso un script tiene que guardarlos a la llegada y añadirlos después al formulario.

### ¿Puedo guardar los ID de clic en mi CRM según el RGPD?

Depende del consentimiento y de cómo use los datos, y la respuesta varía de un país a otro. Una configuración prudente trata el ID de clic como un dato personal y lo recoge solo cuando el visitante ha aceptado las cookies de marketing. Esto no es asesoramiento legal, así que pida a un profesional de la privacidad que confirme su configuración.

## El siguiente paso

Si prefiere que le construyan esta cadena en lugar de construirla usted, unir el sitio web, los anuncios, la analítica y el CRM es el alcance del Sistema de crecimiento, en la [página de servicios](/es/services).

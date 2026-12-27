---
title: "WhatsApp y Telegram para empresas: qué automatizar y cuánto cuesta"
description: "Cómo funcionan la ventana de 24 horas y el precio por mensaje de WhatsApp, qué puede y qué no puede hacer un bot de Telegram y qué automatizar primero."
date: 2026-12-12
tags: [Automatización, Marketing]
keywords: ["WhatsApp Business API", "automatizar WhatsApp para pequeñas empresas", "bot de Telegram para empresas", "cuánto cuesta un chatbot de WhatsApp", "WhatsApp Business app o API", "ventana de 24 horas de WhatsApp"]
cover: ./cover.webp
coverAlt: "Grabado de un mostrador de correos donde un empleado clasifica sobres en una pared de casilleros mientras espera un mensajero"
---

En muchas empresas pequeñas, el canal de ventas más activo es un teléfono en el bolsillo de alguien. Los clientes escriben por WhatsApp o Telegram, alguien responde entre otras tareas y la conversación nunca llega al CRM. Nadie más la ve, nadie puede medirla y, cuando esa persona se va de vacaciones, el canal se detiene.

La automatización de mensajería suele venderse como “un chatbot”. El bot es la parte más pequeña. La parte útil es que cada conversación llegue a un solo lugar, reciba una primera respuesta a tiempo y deje un registro. Este artículo cubre las reglas de los dos grandes mensajeros, lo que cuestan y el orden en que yo automatizaría.

## Dónde le escriben ya sus clientes

WhatsApp superó los 3,000 millones de usuarios mensuales en 2025, [según dijo Mark Zuckerberg en la llamada de resultados de Meta](https://nairametrics.com/2025/05/01/whatsapp-crosses-3-billion-monthly-users-as-meta-doubles-down-on-ai-strategy). Telegram informó [más de 1,000 millones de usuarios activos](https://techcrunch.com/2025/03/19/telegram-founder-pavel-durov-says-app-now-has-1b-users-calls-whatsapp-a-cheap-watered-down-imitation/) ese mismo año. Cuál de los dos prefieren sus clientes depende sobre todo del país, así que confíe más en sus propios números que en un gráfico mundial.

Antes de construir nada, cuente las consultas del mes pasado por canal: formulario, correo, teléfono, WhatsApp, Telegram, Instagram. Es una hora de trabajo, con el teléfono en una mano y una hoja de cálculo en la otra. Si los mensajeros traen menos de una décima parte de las consultas, empiece por el canal que trae más.

Las oficinas de correos del siglo XIX resolvían el mismo problema con una pared de casilleros. Cada carta entraba en esa pared, ordenada por destino, para que cualquier empleado pudiera tomar la siguiente. Una bandeja compartida para los mensajeros es esa pared.

![Grabado de una paloma mensajera sobre una percha de madera con una cápsula para mensajes en la pata](./1.webp)

## WhatsApp: la aplicación y la plataforma

WhatsApp tiene dos productos para empresas, y la diferencia decide qué se puede automatizar.

La **aplicación WhatsApp Business** es la aplicación gratuita del teléfono. Puede enviar un saludo, un mensaje de ausencia y respuestas rápidas guardadas, y puede etiquetar chats. Sirve a un negocio en el que una o dos personas responden desde su teléfono. No tiene API, así que ningún otro sistema puede leer ni responder sus chats.

La **WhatsApp Business Platform**, a menudo llamada simplemente API, es la versión para sistemas. Usted conecta un número a través de la Cloud API de Meta o de un proveedor, y a partir de ahí su CRM, su servicio de soporte o su propio código envían y reciben los mensajes. Varias personas pueden atender el mismo número, y un bot puede encargarse de la primera respuesta.

Para cualquier automatización de este artículo necesita la plataforma.

## Las reglas que dan forma a un bot de WhatsApp

Tres reglas de Meta deciden qué puede hacer el sistema y cuánto paga.

**La ventana de 24 horas.** Cuando un cliente le escribe, se abre una ventana de atención al cliente que permanece abierta 24 horas después de su último mensaje. Dentro de ella puede responder con cualquier texto. Fuera de ella solo puede enviar una plantilla aprobada. Desde el 1 de octubre de 2026 esas respuestas ya no son gratuitas sin límite: cada número de empresa tiene 1,000 mensajes de servicio gratuitos al mes, y cada respuesta adicional se cobra con una tarifa que depende del país del destinatario. Los detalles están en la [página de precios de Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).

![Grabado de un reloj de arena con la arena cayendo](./2.webp)

**Plantillas y precios.** Una plantilla es un mensaje escrito de antemano y aprobado por Meta, con huecos para nombres y fechas. Hay tres categorías: marketing, utilidad (confirmaciones, recordatorios, estados de pedidos) y autenticación (códigos de un solo uso). Desde el 1 de julio de 2025 Meta cobra por cada mensaje de plantilla, y la tarifa depende de la categoría y del país del número del destinatario. Desde el 1 de octubre de 2026 eso incluye las plantillas de utilidad enviadas dentro de una ventana de atención abierta, que antes eran gratuitas.

Hay una puerta gratuita más. Cuando un cliente inicia el chat desde un anuncio Click to WhatsApp, Meta abre una ventana de punto de entrada gratuito. Mientras está abierta, Meta no cobra ninguno de sus mensajes, plantillas incluidas, y puede seguir abierta hasta 7 días.

**Consentimiento y límites.** Antes de escribirle primero a alguien, necesita su número y su [permiso para recibir mensajes](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in) de su empresa, con el nombre de la empresa indicado. Una empresa nueva puede enviar plantillas a 250 personas fuera de las ventanas de atención en un periodo móvil de 24 horas. El [límite](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits) sube con la verificación de la empresa y con un historial de mensajes de alta calidad, y Meta frena a la empresa cuya calidad se mantiene baja.

![Grabado de un sobre cerrado con un sello de lacre](./3.webp)

En 2026 llegó una regla más. Desde el 15 de enero, las condiciones de Meta excluyen de la plataforma a los asistentes de IA de uso general, del tipo de ChatGPT. Un bot que responde preguntas sobre su propio negocio, agenda visitas y pasa la conversación a una persona es otro caso: [la regla no se aplica](https://techcrunch.com/2026/03/05/meta-will-allow-rival-ai-chatbots-on-whatsapp-in-europe-but-for-a-fee/) a las empresas que usan IA para atender a sus propios clientes.

## Telegram: bots gratuitos que no escriben primero

Telegram no cobra por los mensajes normales de los bots: [los bots escriben a sus usuarios sin costo](https://core.telegram.org/bots/faq). La trampa es la contraria a la de WhatsApp. Un bot [no puede iniciar una conversación](https://core.telegram.org/bots). La persona tiene que abrirlo primero, desde un enlace t.me o un botón en su sitio web, o añadirlo a un grupo.

También hay límites de velocidad: alrededor de un mensaje por segundo en un mismo chat, 20 mensajes por minuto en un grupo y unos 30 mensajes por segundo entre todos los chats. Los envíos masivos más rápidos, de hasta 1,000 por segundo, se pagan en Telegram Stars y requieren un bot grande. Para una pequeña empresa ninguno de estos límites importa. Lo que importa es que a un cliente que nunca abrió su bot no se le puede llegar a través de él.

Por eso Telegram sirve bien para tres tareas: un bot que los clientes abren desde su sitio web para preguntar o reservar; avisos que ellos mismos pidieron, como el estado de un pedido; y alertas para su propio equipo.

![Grabado de un manipulador telegráfico de latón sobre una base de madera](./4.webp)

## Los dos, lado a lado

| | WhatsApp Business Platform | Bot de Telegram |
| --- | --- | --- |
| Quién escribe primero | Usted puede, con consentimiento y una plantilla aprobada | Solo el cliente |
| Mensajes gratuitos | 1,000 respuestas al mes por número, y todo lo enviado en una ventana de punto de entrada gratuito abierta por un anuncio | Todos los mensajes normales |
| Mensajes de pago | Todas las plantillas, y las respuestas que pasan de las 1,000 gratuitas al mes, con precio por categoría y país | Solo envíos de más de unos 30 por segundo |
| Aprobación | Meta aprueba cada plantilla | Ninguna para los mensajes |
| IA | Su propio asistente del negocio: sí. Asistentes de uso general: excluidos desde el 15 de enero de 2026 | Su propio asistente, dentro de las condiciones de Telegram |
| Puesta en marcha | Un número conectado por la Cloud API o un proveedor, verificación para límites más altos | Un token de @BotFather en pocos minutos |
| Ideal para | Clientes que ya usan WhatsApp, recordatorios, estados de pedidos | Clientes en Telegram, avisos con suscripción, alertas del equipo |

## Qué automatizar y en qué orden

1. **Una sola bandeja.** Cada chat de WhatsApp, Telegram y del formulario del sitio llega al CRM como un lead con su origen. Solo este paso acaba con el “el cliente le escribió al teléfono de mi compañero”. Todo el recorrido está en [el camino de un lead](/es/blog/lead-path-click-to-crm).
2. **La primera respuesta.** En menos de un minuto, de día o de noche: gracias, el horario, la única pregunta que hace avanzar la venta (dirección, fecha, una foto del objeto) y cuándo responderá una persona. Por qué importa ese minuto se explica en [speed to lead](/es/blog/speed-to-lead).
3. **Respuestas a partir de su propia información.** Precios, zonas de servicio, qué incluye. Un asistente responde con sus documentos y pasa a una persona todo lo que queda fuera de ellos. Las reglas de lanzamiento de [un asistente de IA en su sitio web](/es/blog/ai-assistant-on-website) valen también para los mensajeros.
4. **Reservas y recordatorios.** Una confirmación justo después de reservar puede salir como respuesta normal mientras el chat está abierto, y entonces cuenta dentro de los 1,000 mensajes de servicio gratuitos. Un recordatorio el día anterior suele quedar fuera de la ventana, así que es una plantilla de utilidad de pago. Cuándo enviarlo y qué escribir está en [cómo reducir las citas perdidas](/es/blog/reduce-no-shows).
5. **Avisos de estado.** “Su pedido ya salió”, “el técnico llega en 30 minutos”.
6. **Seguimientos y reseñas.** Un seguimiento de un presupuesto que no se aceptó y una petición de reseña tras el trabajo. En WhatsApp suelen ser plantillas de marketing, la categoría más cara y la forma más rápida de que lo bloqueen. Envíe pocas. Más sobre reseñas en [más reseñas en Google sin saltarse las normas](/es/blog/more-google-reviews).

Lo que queda para las personas: la negociación de precios, las quejas, todo lo relacionado con reembolsos, salud o asuntos legales, y cada conversación en la que el cliente pide hablar con alguien.

## Un ejemplo con números inventados

Una empresa de limpieza recibe 300 consultas al mes por WhatsApp. Una persona de administración responde cada una, pregunta la dirección y el tamaño de la vivienda, envía un presupuesto y copia los datos en el CRM: 8 minutos por consulta. 120 clientes reservan, y cada reserva recibe un recordatorio el día anterior.

El tiempo: 300 × 8 = 2,400 minutos, o 40 horas al mes. Un sistema se encarga de la primera respuesta, las preguntas y la copia de datos. La persona de administración sigue revisando presupuestos y atendiendo los casos poco habituales, unos 3 minutos por consulta. Ahorro: 300 × 5 = 1,500 minutos, o 25 horas al mes. A $25 la hora son $625 al mes.

Los mensajes: digamos que el sistema envía 6 mensajes por consulta dentro de la ventana, la confirmación de reserva incluida. Son 300 × 6 = 1,800 mensajes de servicio. Los primeros 1,000 del mes son gratuitos y los otros 800 se cobran. Los 120 recordatorios salen un día después, fuera de la ventana, como plantillas de utilidad. Los seguimientos de los 180 presupuestos que no se reservaron salen como plantillas de marketing. Las tarifas cambian según el país, así que el ejemplo usa cifras redondas de referencia: $0.02 por mensaje de servicio o plantilla de utilidad y $0.06 por plantilla de marketing. 800 × $0.02 + 120 × $0.02 + 180 × $0.06 = $16.00 + $2.40 + $10.80 = $29.20 al mes.

Sume $50 al mes por el modelo de IA y el alojamiento. El ahorro neto es de $625 − $29.20 − $50 = $545.80 al mes. Si la implementación cuesta $4,500, el retorno llega en 4,500 ÷ 545.80 = 8.2 meses.

La factura de mensajes es la línea más pequeña de esta cuenta. Y falta el número más grande: cuántas de las 300 consultas se pierden hoy porque la respuesta llega cuando el cliente ya reservó con otra empresa.

## Lo que un bot de mensajería no arregla

- **Una persona lenta después del traspaso.** Si el bot responde en un minuto y el comercial en dos días, el cliente espera igualmente dos días. Mida también el tiempo hasta la respuesta humana.
- **Un número que la gente bloquea.** Demasiados mensajes de marketing bajan su calificación de calidad, y Meta frena el número.
- **Clientes que prefieren llamar.** Algunos nunca escriben. Mantenga el teléfono y lleve las llamadas al mismo CRM.
- **Los datos.** Los mensajes contienen nombres, direcciones y a veces datos de salud o de pago. Decida qué guarda el sistema, dónde y durante cuánto tiempo. Cómo lo hago yo en los proyectos está en la [página sobre datos](/es/data).

## Una regla para empezar

Automatice un mensajero cuando se cumplan las cuatro condiciones:

- trae al menos una quinta parte de sus consultas, o 100 al mes;
- hoy la primera respuesta tarda más de 15 minutos en horario laboral, o nadie responde de noche;
- las mismas cinco preguntas ocupan la mayor parte de las conversaciones;
- una persona puede dedicar una hora a la semana a revisar las respuestas del bot durante el primer mes.

Espere si los mensajes son pocos, si son sobre todo quejas o si cada conversación necesita un especialista desde la primera línea.

## Preguntas frecuentes

### ¿La API de WhatsApp Business es gratuita?

En parte. Desde el 1 de octubre de 2026 cada número de empresa tiene 1,000 mensajes de servicio gratuitos al mes, es decir, respuestas dentro de la ventana de atención de 24 horas, y cada respuesta adicional se cobra. Las plantillas se cobran por mensaje, según la categoría y el país del número del destinatario, también dentro de la ventana. Los mensajes dentro de una ventana de punto de entrada gratuito abierta por un anuncio Click to WhatsApp son gratuitos. Los proveedores que le conectan a la plataforma suelen añadir una cuota mensual propia.

### ¿Puede un bot de Telegram escribirle primero a un cliente?

No. Un bot solo puede escribir a quien lo abrió o lo añadió a un grupo. Ponga un enlace al bot en su sitio web, en sus correos y en el recibo, para que los clientes lo inicien por su cuenta.

### ¿Puedo usar ChatGPT para mi negocio en WhatsApp?

Puede usar un modelo de IA dentro de su propio asistente, que responde preguntas sobre su negocio, agenda visitas y pasa la conversación a una persona. Desde el 15 de enero de 2026 las condiciones de Meta excluyen de la WhatsApp Business Platform a los asistentes de uso general, a los que se les pregunta cualquier cosa.

### ¿WhatsApp o Telegram: qué debería automatizar primero una pequeña empresa?

El que ya usan sus clientes, así que cuente las consultas del mes pasado por canal. Si necesita recordar algo a personas que hace tiempo no escriben, WhatsApp puede hacerlo con consentimiento y plantillas. Telegram solo llega a quienes abrieron su bot.

## El siguiente paso

La [calculadora de retorno](/es/lab#roi) del Lab tiene un modo que cuenta leads en lugar de horas, así que puede ver cuánto vale una respuesta más rápida con sus números. Si los mensajeros son una fuga entre varias, la [Auditoría Hours-Back](/es/audit) las ordena todas por retorno.

---
title: "Lead magnet con IA: el cliente ve el resultado antes de comprar"
description: "Planifique un visualizador con IA que muestra su producto sobre la foto del propio visitante: cómo se construye, cuánto cuesta por visitante y dónde encaja."
date: 2026-09-05
tags: [Marketing, IA]
keywords: ["lead magnet con IA", "visualizador con IA para remodelaciones", "generación de leads con IA", "visualizador de cocinas con IA", "simulador de cocinas con IA", "lead magnet interactivo"]
cover: ./cover.webp
coverAlt: "Grabado de una linterna mágica que proyecta una habitación amueblada sobre la pared de una sala de exposición"
---

Algunos productos son difíciles de comprar porque son difíciles de imaginar: una cubierta de piedra, un color de pared, un piso nuevo. Una herramienta que muestra el producto sobre la foto del propio visitante quita esa duda, y el visitante deja sus datos de contacto para conservar el resultado. Este artículo explica cómo se construye una herramienta así, cuánto cuesta por visitante, cómo frenar el abuso y dónde encaja la idea.

## Por qué funciona una imagen personal

Un lead magnet es algo útil que un visitante recibe a cambio de sus datos de contacto. El clásico es una guía en PDF. Su punto débil es que le dice lo mismo a todo el mundo.

Un visualizador da lo que una guía no puede: una respuesta sobre la habitación del propio visitante. Sube una foto y ve esa cocina con esa piedra. La pregunta cambia de “¿me gusta este material?” a “¿me gusta en mi casa?”, y la segunda pregunta era la que frenaba la compra.

Es el probador de los productos que no se pueden probar.

También cambia el lead. Un formulario que dice “contácteme” no le dice nada al vendedor. Un lead de un visualizador llega con la foto, los materiales que el visitante probó y los que guardó, así que la primera llamada puede empezar por ahí.

## Cómo se construye la herramienta

Construí una de estas para una empresa de cubiertas: [EdStone Design Studio](/es/work/edstone-design-studio). Un visitante sube una foto de su cocina y la ve con materiales del catálogo de la empresa.

El alcance de ese proyecto es un buen mapa de las piezas. Esto es lo que cada una tiene que hacer en cualquier herramienta de este tipo:

1. **Carga de la foto.** Funciona desde un teléfono, toma una imagen directamente de la cámara y comprueba el tipo y el tamaño del archivo.
2. **Generación del diseño con IA.** Un modelo de imagen redibuja la superficie elegida en el material elegido y deja el resto de la foto como está.
3. **Comparación de opciones.** Dos o más resultados aparecen uno junto al otro, o como antes y después.
4. **Resultados guardados.** El visitante puede volver a ellos, y esa es una razón legítima para pedir una dirección de correo.
5. **Exportación a PDF.** Una página con la imagen y los nombres de los materiales, para enseñársela a su pareja o llevarla a la sala de exposición.
6. **Formularios de contacto.** El nombre, los datos de contacto y los diseños guardados viajan juntos.
7. **Integración con el correo y despliegue.** El lead llega al buzón de ventas, el visitante recibe los diseños por correo y la herramienta funciona en el propio sitio web de la empresa.

Solo la segunda pieza es IA. Las otras seis son desarrollo web corriente, y son las que deciden si la herramienta produce leads o solo imágenes.

![Grabado de una cámara de fuelle de madera sobre un trípode con un paño oscuro sobre la parte trasera](./1.webp)

Las piezas no tienen que llegar juntas. La carga, la generación y el formulario de contacto forman una primera versión que funciona. La comparación, los resultados guardados y el PDF pueden venir después, cuando visitantes reales la hayan usado, y su comportamiento le dirá cuál de las tres echan más en falta.

## El catálogo como la parte difícil

Un modelo de imagen general sabe cómo es el mármol blanco. No sabe cómo es su losa, y el visitante tiene que ver lo que usted vende. Por eso cada generación recibe como referencia la imagen real del producto: la imagen de catálogo de esa piedra, de ese color de pintura, de esa tabla.

Esto significa que el catálogo tiene que existir como datos: una imagen limpia y con luz uniforme por producto, con su nombre, su código y si hay existencias. Si el catálogo vive en un folleto impreso, prepararlo es la primera tarea, antes de cualquier IA.

Luego viene la honestidad. El resultado es una ilustración, no una especificación. Un modelo puede mover la manija de un armario, alisar una pared o cambiar la luz. Tres hábitos mantienen la imagen honesta:

- Use un modelo que edite solo la superficie marcada en lugar de redibujar toda la foto.
- Muestre el nombre del producto debajo de cada imagen.
- Diga junto al resultado que el color y el veteado reales serán distintos, y que antes de un pedido viene una muestra o una visita a la sala de exposición.

Para elegir el modelo, pruebe 3 o 4 candidatos con 20 fotos reales como las que toman los clientes, cocinas con poca luz incluidas, y compare dos cosas: lo fiel que es el material y lo bien que sobrevive el resto de la habitación. El método está en mi artículo sobre [cómo elegir un modelo de IA para una tarea de negocio](/es/blog/choosing-an-ai-model).

## El lugar del formulario de contacto

El formulario puede estar en tres sitios, y en cada uno se gana y se pierde algo distinto.

| Dónde está el formulario | Qué recibe primero el visitante | Efecto |
|---|---|---|
| Antes de la carga | Nada | El menor número de usuarios, ningún costo desperdiciado, la experiencia más floja |
| Después del primer resultado | Una imagen, gratis | Más usuarios, un costo conocido por intento |
| Solo al guardar, comparar y exportar a PDF | Varias imágenes | El mayor número de usuarios, el costo más alto, los leads que más han avanzado |

Yo prefiero la fila del medio. Muestre un resultado sin pedir nada, y después pida los datos de contacto para guardar, comparar o exportar. Para entonces el visitante ha visto que funciona y tiene un motivo para seguir. Un formulario antes de la carga convierte la herramienta en un formulario con una promesa pegada.

![Grabado de una bandeja de plata para tarjetas con unas pocas tarjetas de presentación en blanco y un lápiz](./2.webp)

Lo que pasa después del formulario importa igual. El lead debe llegar pronto a una persona, por las razones expuestas en [la velocidad de respuesta a un lead](/es/blog/speed-to-lead), y debe caer en el CRM con su origen registrado, como se describe en [el recorrido de un lead](/es/blog/lead-path-click-to-crm).

## El costo por visitante

Cada imagen generada cuesta dinero. La herramienta llama a un modelo de imagen a través de una API, que es una conexión de pago con los servidores del proveedor, y paga por cada resultado.

OpenAI, Google, Black Forest Labs y otros venden modelos así. Según el proveedor, el precio se fija por imagen, por megapíxel o por token, como puede ver en [la lista de precios de Google](https://ai.google.dev/gemini-api/docs/pricing) y en [la lista de precios de Black Forest Labs](https://bfl.ai/pricing). En el momento de escribir esto, una imagen cuesta centavos, no dólares, y más a mayor resolución. Compruebe los precios actuales antes de hacer números.

Tres cosas multiplican ese precio: el número de imágenes que hace cada visitante, la resolución y los reintentos cuando un resultado falla. Los costos fijos son pequeños a su lado: el hosting, el almacenamiento de las fotos y el envío de los correos.

## Un ejemplo con números inventados

Tome una empresa de pisos. Todos los números de aquí son inventados.

- 2,000 visitantes al mes llegan a la página y 500 de ellos prueban la herramienta.
- Cada uno hace 4 imágenes en promedio, así que son 2,000 imágenes.
- A un precio supuesto de $0.08 por imagen: 2,000 × $0.08 = $160.
- El hosting, el almacenamiento y el correo suman $40, así que son $200 al mes en total.
- Costo por persona que prueba la herramienta: $200 ÷ 500 = $0.40.
- 100 de los 500 dejan sus datos de contacto: $200 ÷ 100 = $2.00 por lead.

Ahora el retorno. Suponga que la misma página con un formulario simple traía antes 60 consultas al mes, así que la herramienta añade 40. Si 1 de cada 10 se convierte en un trabajo, son 4 trabajos más. Con un margen de $800 cada uno aportan $3,200 al mes, o $3,000 después del costo de funcionamiento.

Un desarrollo que costara $9,000, que es donde empieza mi propio precio publicado para el desarrollo de un producto de IA, recuperaría su costo en 3 meses.

Dos de estos números lo deciden todo y no se pueden conocer de antemano: cuántos leads adicionales trae la herramienta y cuántos de ellos compran. No todos los que juegan con un visualizador son compradores. Mida los dos durante 2 o 3 meses antes de creerse una cifra de retorno, incluida esta.

## El abuso y sus límites

Una página pública que gasta dinero con cada clic será encontrada por programas automáticos, y por curiosos que quieren imágenes gratis de algo completamente distinto.

![Grabado de un torniquete de latón con una caja para monedas a la entrada de un pabellón](./3.webp)

Sin límites, el ejemplo cambia rápido. Un programa automático que envía 100,000 solicitudes a $0.08 cuesta $8,000. Estas son las defensas, en el orden en que yo las añadiría:

- Un tope por visitante, por ejemplo 6 imágenes al día, con más después de que deje una dirección de correo.
- Un tope de gasto diario para toda la herramienta. A $15 al día, el peor mes es 30 × $15 = $450.
- También un límite de gasto en la cuenta del proveedor, cuando el proveedor lo ofrece, para que un error del programa no pueda saltarse su propio tope.
- Una comprobación antibots antes de la primera generación.
- Reglas de archivo: solo imágenes, con un límite de tamaño.
- Una comprobación del contenido de las cargas, para que la herramienta rechace las fotos que no son habitaciones.

Aquí va un punto más. Una foto de la casa de alguien puede contar como dato personal. Diga qué guarda y durante cuánto tiempo, borre lo que no necesita, y compruebe las normas de privacidad que le corresponden o consulte a un profesional.

## Dónde encaja la idea

La idea encaja cuando se cumplen cuatro cosas en el producto. Es visible. Se elige por su aspecto. Cuesta lo bastante como para dudar. Y acaba en el espacio del propio cliente. Las cubiertas, la pintura, los pisos, el paisajismo y los muebles pasan todos la prueba.

No son igual de fáciles. La pintura y los pisos son superficies grandes y planas, que es el caso más fácil. Las cubiertas necesitan que el dibujo de la piedra se mantenga fiel. Los muebles tienen un problema de escala: un sofá que se ve bien en la imagen puede no caber en la habitación, así que la página debe decirlo. La imagen de un jardín muestra un ambiente, no un plan de plantación.

![Grabado de una escalera de pintor, una brocha y dos botes de pintura contra una pared a medio pintar](./4.webp)

La idea no encaja cuando el resultado no se puede ver, como en la contabilidad, los seguros o la logística, o cuando el precio es demasiado bajo para que alguien dude. Yo también la mantendría lejos de todo aquello donde la imagen se lee como una promesa sobre un cuerpo o un resultado de salud, porque ahí una imagen equivocada hace daño.

El tráfico es la última prueba. La herramienta convierte visitantes y no los trae, así que una página con pocos visitantes obtiene pocos leads de ella, por buenas que sean las imágenes.

## Lo que la imagen no puede prometer

La imagen no es una medición ni una cotización. No sabe nada del tamaño de la habitación ni del precio del trabajo, y alguien todavía tiene que ir, medir y poner precio.

Los colores cambian de una pantalla a otra, y los materiales naturales cambian de una pieza a otra. La página tiene que decirlo con claridad.

La herramienta tampoco hace el seguimiento. Un lead al que nadie llama es solo un costo, y una imagen ingeniosa no salvará una respuesta lenta.

## Una regla para decidir

Construya una cuando se cumplan estas cuatro condiciones:

1. Los clientes eligen por el aspecto y dudan porque no pueden imaginar el resultado.
2. El catálogo existe como imágenes limpias, o usted está dispuesto a prepararlo.
3. Unos cientos de personas al mes ya llegan a la página donde estaría la herramienta.
4. Alguien responderá a cada lead en el mismo día.

Si falta una, arregle eso primero. Es más barato que la herramienta. Y empiece por poco: una categoría de producto, una superficie, un resultado gratis.

## Preguntas frecuentes

### ¿Qué es un lead magnet con IA?

Es una herramienta en su sitio web que le da a un visitante un resultado personal hecho con IA, como su propia habitación con el producto de usted dentro, a cambio de sus datos de contacto. Sustituye la guía genérica en PDF por algo hecho para una sola persona.

### ¿Cuánto cuesta mantener en marcha un visualizador con IA?

El costo de funcionamiento es sobre todo el modelo de imagen: centavos por imagen en el momento de escribir esto, multiplicados por las imágenes que hace cada visitante. En el ejemplo inventado de arriba salió a $0.40 por usuario y $2.00 por lead. El desarrollo es un costo aparte, que se paga una sola vez.

### ¿Son las imágenes de la IA lo bastante precisas como para vender con ellas?

Son lo bastante precisas como para ayudar a una persona a decidir qué mirar, y no lo bastante como para hacer un pedido a partir de ellas. Trate cada una como una ilustración y ponga una muestra o una visita a la sala de exposición entre la imagen y el pedido.

### ¿Conviene pedir el correo antes o después del primer resultado?

Después. Un resultado gratis demuestra que la herramienta funciona y le da al visitante un motivo para dejar una dirección: guardar, comparar o exportar.

Un visualizador se gana su sitio cuando acorta la distancia entre “no me lo puedo imaginar” y una conversación con usted. Si está considerando uno para su propio catálogo, [cuénteme su caso](/es/contact).

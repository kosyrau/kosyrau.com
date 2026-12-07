---
title: "Un MVP en seis a doce semanas: alcance, stack y qué recortar"
description: "Cómo definir una primera versión de producto que sale en 6 a 12 semanas: qué entra, qué se recorta, un plan semana a semana y los errores que añaden meses."
date: 2026-03-12
tags: [Desarrollo, SaaS]
keywords: ["cómo crear un MVP", "cuánto se tarda en desarrollar un MVP", "alcance de un MVP", "cuánto cuesta desarrollar un MVP", "MVP para SaaS", "producto mínimo viable"]
cover: ./cover.webp
coverAlt: "Grabado de un bote pequeño en la grada de un astillero, junto a las cuadernas de un barco más grande"
---

La forma más segura de convertir una primera versión de 3 meses en un año es no dejar nada fuera. Este artículo muestra cómo defino el alcance de una primera versión que sale en 6 a 12 semanas: qué entra, qué se recorta, para qué sirve cada semana y qué errores añaden meses.

## Un usuario, una tarea, un camino hasta el pago

MVP significa producto mínimo viable, por sus siglas en inglés. Eric Ries, que popularizó el término, [lo definió en 2009](https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html) como la versión de un producto nuevo que permite a un equipo aprender lo máximo sobre sus clientes, con evidencias, con el mínimo esfuerzo.

Dicho con palabras sencillas, un MVP es una prueba con caja de cobro. Existe para responder una pregunta: ¿pagará un tipo concreto de persona por resolver una tarea concreta? Todo lo que no ayuda a responder esa pregunta puede esperar.

Así que el alcance de una primera versión cabe en una frase con tres huecos:

> **Un usuario** puede **hacer una tarea** y **pagarla de una sola forma**.

En [SubmitPilot](/es/work/submitpilot), un servicio que construí, los dos primeros huecos dicen: una startup encarga envíos a directorios, con una descripción del producto adaptada a cada uno, y recibe un informe. Hay un usuario y una tarea. Todo lo demás que el producto podría hacer no aparece en la frase, y para eso sirve la frase.

La frase hace por usted la mayor parte del recorte. Una función que sirve a un segundo tipo de usuario no pasa el filtro. Una función que atiende una segunda tarea no pasa el filtro. Una segunda forma de pagar no pasa el filtro. Cada una puede ser una buena idea, y cada una va a una lista llamada “después”.

Si no puede rellenar los huecos, el trabajo pendiente es elegir, no construir. En mi framework de seis pasos, los tres primeros, Discover, Identify y Design, ocurren antes de escribir una línea de código, y esta frase es donde desembocan.

## Qué entra y qué se recorta

En toda primera versión que defino entran cinco cosas. Son la función principal, el inicio de sesión, el pago, la analítica y una página de administración.

La función principal es la tarea de la frase, que funciona de principio a fin. El inicio de sesión permite que el producto recuerde quién es el usuario. El pago es la prueba de que la tarea vale dinero. Analítica aquí significa de 3 a 5 eventos registrados a lo largo del camino hasta el pago, lo suficiente para ver dónde se detiene la gente. La página de administración es una pantalla sencilla donde usted ve usuarios, pedidos y errores sin pedirle a un desarrollador que abra la base de datos.

La página de administración es la primera candidata al recorte, y yo la conservo. [КадроВед AI](/es/work/kadroved), un asistente de recursos humanos que construí, tiene un panel de administración junto a sus calculadoras y su generación de documentos, porque alguien tiene que llevar el producto después del lanzamiento.

| Área | En la primera versión | Recortado hasta que haya un motivo |
| --- | --- | --- |
| Usuarios | Un solo tipo de usuario | Equipos, roles, permisos |
| Inicio de sesión | Acceso por correo con un servicio ya hecho | Un sistema de acceso propio, inicio de sesión corporativo |
| Función principal | La única tarea, de principio a fin | La segunda y la tercera tarea |
| Pago | Un precio, una página de pago alojada | Planes, cupones, lógica de periodo de prueba |
| Analítica | De 3 a 5 eventos en el camino hasta el pago | Paneles e informes a medida |
| Administración | Una página sencilla: usuarios, pedidos, errores | Un back office completo |
| Plataformas | Una aplicación web que también funciona en el teléfono | Aplicaciones móviles nativas |
| Idiomas | Uno | Traducciones |
| Diseño | Un conjunto estándar y limpio de componentes | Un sistema de diseño propio, animación |
| Integraciones | La única sin la que la tarea no puede funcionar | Todas las demás |

“Hasta que haya un motivo” tiene un significado preciso. Una función recortada vuelve cuando la piden usuarios que pagan, o cuando su ausencia frena una venta de forma visible. Una función que solo usted echa de menos se queda en la lista.

![Grabado de unas tijeras de podar junto a un montón de ramas cortadas y un árbol podado](./1.webp)

Recortar incomoda porque cada elemento de la derecha era el favorito de alguien. Ayuda recordar que la columna de la derecha es una cola, y que el orden lo decidirán después las personas que pagaron.

### Un ejemplo con números inventados

Tomemos un producto inventado: una herramienta de reservas en línea para peluquerías caninas. La frase es “el dueño de una peluquería recibe reservas en línea y paga una cuota mensual con tarjeta”. La lista completa de deseos del fundador, estimada en días de trabajo, es esta.

En la primera versión:

- Calendario de reservas con recordatorios por correo: 15 días.
- Inicio de sesión: 2 días.
- Pago: 4 días.
- Página de administración: 4 días.
- Analítica: 1 día.
- Pruebas con usuarios reales, correcciones y lanzamiento: 9 días.

Son 15 + 2 + 4 + 4 + 1 + 9 = 35 días, o 35 ÷ 5 = 7 semanas.

Recortado:

- Aplicación móvil: 30 días.
- Cuentas para el personal, con roles: 8 días.
- Recordatorios por mensaje de texto: 5 días.
- Un segundo idioma: 6 días.
- Una conexión para otros programas, llamada API: 7 días.
- Informes a medida: 8 días.

Son 30 + 8 + 5 + 6 + 7 + 8 = 64 días, o 12.8 semanas. La lista entera llevaría 35 + 64 = 99 días, cerca de 20 semanas, y el fundador sabría si las peluquerías pagan 13 semanas más tarde.

El mismo ejemplo muestra qué busca la prueba. Digamos que el desarrollo cuesta $9,000, la cuota es de $29 al mes y el hosting cuesta $40 al mes. Con 30 peluquerías que pagan, el producto ingresa 30 × $29 = $870, menos $40 son $830 al mes, y el desarrollo se recupera en 9,000 ÷ 830 = 10.8 meses. Si 30 peluquerías pagarán es justo lo que la primera versión tiene que averiguar.

## El plan semana a semana

Mi servicio Desarrollo de productos de IA dura de 6 a 12 semanas, con un precio fijo acordado antes de empezar el trabajo. Las etapas son las mismas en los dos extremos del rango. Una función principal más difícil alarga la parte central.

| Desarrollo de 6 semanas | Desarrollo de 12 semanas | Qué ocurre | Qué ve usted al final |
| --- | --- | --- | --- |
| Semana 1 | Semanas 1-2 | La frase de alcance, el recorrido del usuario en papel, la lista de datos que se guardan, la parte más arriesgada identificada | Un alcance de una página y pantallas en las que se puede hacer clic |
| Semana 2 | Semanas 3-4 | La parte más arriesgada se construye primero | La evidencia de que lo difícil funciona |
| Semanas 3-4 | Semanas 5-8 | La función principal de principio a fin, el inicio de sesión | Usted mismo hace la tarea en una dirección de prueba |
| Semana 5 | Semanas 9-10 | Pago, página de administración, analítica | Un pago real se completa |
| Semana 6 | Semanas 11-12 | 5 usuarios reales, correcciones, lanzamiento, entrega | Un producto en funcionamiento, con el código y las cuentas a su nombre |

Dos decisiones de este plan son deliberadas. La parte más arriesgada va primero, porque un riesgo descubierto en la semana 2 cuesta una conversación y el mismo riesgo descubierto en la semana 10 cuesta la fecha de lanzamiento. En un producto de IA la parte más arriesgada es casi siempre la propia función de IA, así que se prueba con datos de entrada reales antes de construir nada a su alrededor.

![Grabado de cinco escalones de piedra que suben hasta una puerta de madera sencilla](./2.webp)

La segunda decisión es que usted ve algo funcionando al final de cada etapa. Un plan que no muestra nada hasta la última semana esconde sus problemas hasta la última semana.

## La elección del stack

El stack es el conjunto de tecnologías con las que se construye un producto. Para una primera versión sigo cuatro reglas, y ninguna nombra una marca.

**Común y bien documentado.** Después del último pago, el código, las cuentas y la documentación pertenecen al cliente, así que otro desarrollador tiene que poder hacerse cargo del producto. Las herramientas populares lo hacen posible. Las poco habituales lo atan a quien las eligió.

**Primero la web.** Una aplicación web que funciona en el navegador del teléfono llega a todos los dispositivos con un solo código. Las aplicaciones nativas son para tareas que viven en el dispositivo. [Dotwatt](/es/work/dotwatt), mi aplicación para macOS, es nativa, escrita en Swift y SwiftUI, porque gestiona la carga de la batería en los Mac con Apple Silicon y una página web no puede hacer eso.

**Alquile lo que no es su producto.** El inicio de sesión, el pago, el envío de correos y el almacenamiento de archivos son problemas resueltos, con servicios ya hechos. Con la página de pago alojada por un proveedor de pagos, los datos de la tarjeta nunca tocan su sistema. Las normas sobre impuestos a las ventas y facturación cambian de un país a otro, así que revise las vigentes o pregunte a un contador antes de la primera venta.

![Grabado de una caja de herramientas de carpintero abierta, con un cepillo, una sierra y un mazo](./3.webp)

**Fácil de dejar.** Al modelo de IA se accede a través de su API, y su nombre está en un ajuste, así que cambiar de proveedor es un cambio de configuración. El hosting debería ser igual de portátil.

Las herramientas de programación con IA acortan la construcción. No toman las decisiones de alcance, como explico en [vibe coding para fundadores](/es/blog/vibe-coding-for-founders).

## Errores que añaden meses

1. **Un segundo tipo de usuario.** “Y el personal de la peluquería también puede entrar” duplica las pantallas y trae consigo los permisos.
2. **El pago, dejado para el final.** El camino hasta el pago es lo que se está probando. Construirlo al final significa encontrar sus problemas al final.
3. **Construir lo que se puede alquilar.** Un sistema de acceso o de cobro hecho en casa lleva semanas y no prueba nada de la idea.
4. **Sin una única persona que decida.** Cuando cada pantalla pasa por un comité, cada semana de trabajo espera una semana de opiniones.
5. **Añadir sin quitar.** Una idea nueva durante el desarrollo o reemplaza algo del mismo tamaño o va a la lista de “después”.
6. **Pulir antes de tener usuarios.** Las semanas dedicadas al detalle visual antes de que 5 personas hayan probado el producto se dedican a suposiciones.
7. **La parte de IA, probada al final.** Si la función depende de un modelo, su calidad con datos de entrada reales lo decide todo, y debería conocerse en la semana 2.

## Lo que una primera versión no puede hacer

Muestra si algunas personas pagan. No muestra qué tamaño tiene el mercado, y no trae a los clientes. Encontrar a los primeros 10 usuarios es un trabajo aparte, y empieza antes de la semana 1.

No está construida para 100,000 usuarios. Algunas partes se reescribirán cuando el producto crezca, y eso es señal de éxito, no de mala ingeniería.

![Grabado de un único puesto de mercado con un toldo a rayas y unas pocas cajas](./4.webp)

Algunos productos no se dejan recortar tanto. Un marketplace tiene por naturaleza dos tipos de usuario. Un producto de salud o de finanzas carga con trabajo de cumplimiento normativo además del desarrollo, y necesita asesoramiento profesional antes de fijar el alcance. Todo lo que lleva hardware sigue su propio calendario.

Una función de IA, además, nunca está terminada en el lanzamiento. Sus respuestas hay que revisarlas con casos reales mientras el producto viva.

## Una regla de decisión

- **Construya** cuando pueda escribir la frase de alcance y nombrar a 10 personas que tienen el problema, y haya hablado con al menos 5 de ellas.
- **Pruebe primero de forma más barata** cuando la tarea se pueda hacer a mano detrás de un formulario, una hoja de cálculo y una herramienta de automatización. Un mes así enseña más que un mes de desarrollo. Mi comparación de [n8n, Make y Zapier](/es/blog/n8n-vs-make-vs-zapier) repasa las herramientas.
- **No construya todavía** cuando no pueda elegir entre dos usuarios o dos tareas. Una hora dedicada a esa elección es más barata que cualquier código.

## Preguntas frecuentes

### ¿Cuánto se tarda en construir un MVP?

Para un producto con un usuario, una tarea y un camino hasta el pago, de 6 a 12 semanas es realista, y ese es el rango de mi propio servicio de desarrollo. Cuando una primera versión tarda mucho más, la causa suele ser el alcance añadido, no una programación lenta.

### ¿Cuánto cuesta un MVP?

Mi servicio Desarrollo de productos de IA empieza en $9,000, y el precio se fija antes de empezar el trabajo. Las ofertas de otros varían mucho, así que compare qué incluyen: quién es dueño del código y de las cuentas después del último pago, y si el pago, la analítica y una página de administración forman parte del alcance.

### ¿Qué funciones debe tener un MVP?

Cinco: la función principal que hace la única tarea, el inicio de sesión, el pago, una analítica básica y una página de administración sencilla. Todo lo demás espera hasta que lo pidan usuarios que pagan.

### ¿Conviene construir un MVP con herramientas no-code o con código a medida?

Las herramientas no-code son una buena forma de probar la demanda cuando la tarea se puede entregar a mano detrás de un formulario y una automatización. El código a medida es la elección correcta cuando el software mismo es el producto: cuando necesita una función de IA propia, velocidad o acceso al dispositivo.

## El siguiente paso

El alcance, las etapas y los precios del servicio Desarrollo de productos de IA están en la [página de servicios](/es/services).

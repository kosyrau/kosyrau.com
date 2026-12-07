---
title: "Por qué este sitio funciona con un CRM que construí yo mismo"
description: "Diario de construcción del pequeño CRM de kosyrau.com: qué hace, por qué lo construí, qué hacen mejor los CRM alquilados y una regla para su propia decisión."
date: 2026-11-14
tags: [Desarrollo, Operaciones]
keywords: ["crear un CRM propio", "CRM a medida", "CRM a medida o CRM SaaS", "CRM sencillo para pequeñas empresas", "CRM con SQLite"]
cover: ./cover.webp
coverAlt: "Grabado de un taller de ebanista con un mueble de cajones pequeños a medio construir"
---

Cada consulta y cada pago de este sitio llega a un CRM que construí yo, no a uno que alquilo. Para la mayoría de las pequeñas empresas esa sería la decisión equivocada. Este es un diario de construcción: qué hace el sistema, por qué tuvo sentido aquí, qué sigue haciendo mejor un CRM alquilado y una regla que usted puede aplicar a su propio caso.

## Qué hace el CRM

Un CRM, sigla en inglés de “gestión de relaciones con los clientes”, es el lugar donde cada consulta queda anotada junto con su estado y su siguiente paso. Sin él, el embudo vive en una bandeja de entrada y en la memoria de alguien.

El mío es pequeño. Un embudo es la fila de etapas por las que pasa una oportunidad, desde el primer mensaje hasta pagada o perdida, y el sistema está construido en torno a esa única idea. La lista completa de funciones cabe en una tabla.

| Parte | Qué hace | Por qué está |
| --- | --- | --- |
| Tablero del embudo | Muestra cada oportunidad como una tarjeta en la columna de su etapa | De un vistazo sé qué está esperando |
| Tarjeta de la oportunidad con cronología | Guarda en orden cronológico todo lo que pasó con una oportunidad | No hay que rebuscar en el correo para tener el contexto |
| Tareas | Asocian un siguiente paso a una oportunidad | Una oportunidad sin siguiente paso se enfría |
| Regla de etapa | Crea una tarea cuando una oportunidad entra en una etapa | El seguimiento no depende de mi memoria |
| Estadísticas | Resumen el embudo en números | Veo dónde se estancan las oportunidades |
| Exportación a CSV | Guarda los datos como un archivo de tabla simple | Los datos pueden salir cuando yo quiera |
| Webhook saliente | Envía un mensaje a otro sistema cuando ocurre algo | Otras herramientas pueden reaccionar sin mí |

Los leads llegan de dos lugares: el formulario del sitio y los pagos de PayPal, porque los servicios a precio fijo se pueden comprar en línea. Los datos están en SQLite, una base de datos que se guarda en un solo archivo.

El tablero es una idea antigua. El casillero de un escribiente en una oficina del siglo XIX funcionaba igual: una casilla por etapa, y cada papel en una casilla y solo en una.

## Las razones para construirlo

La primera razón es la forma en que entran los leads. Las dos fuentes, el formulario y el pago, ya son código de este sitio. Escribir una oportunidad directamente en la base de datos del propio sitio lleva unas pocas líneas. Enviarla a un CRM externo requiere una cuenta, una clave de API, un conector y algo que vigile el conector.

Cada conector es un lugar donde un lead puede perderse sin que nadie lo note. Describo esa cadena en [el camino de un lead desde el clic en el anuncio hasta la oportunidad en el CRM](/es/blog/lead-path-click-to-crm). Aquí la cadena es corta a propósito: el visitante envía el formulario o paga, y la oportunidad existe.

![Grabado de un casillero de madera con papeles doblados en varias casillas](./1.webp)

La segunda razón es el tamaño del proceso. Vendo una lista corta de servicios a precio fijo. Eso necesita un tablero, una tarjeta, tareas y una regla. Un CRM comercial me daría eso más unos cientos de cosas que nunca abriría, y pagaría la licencia de usuario todos los meses.

La tercera razón es el control sobre los datos. Un archivo en un servidor que administro yo es fácil de respaldar, fácil de mover y fácil de leer. El propio sitio está [alojado en un servidor propio con Coolify](/es/blog/self-hosting-with-coolify), así que el CRM no añadió un lugar nuevo que cuidar.

La cuarta razón es la sincera. Soy desarrollador, y construir sistemas pequeños para empresas es lo que vendo. La objeción habitual al software a medida, que después hace falta un desarrollador disponible, no se aplica a mí. Probablemente sí se aplica a usted, y por eso la regla del final es más estricta que mi propia elección.

## Lo que hizo falta

No voy a dar horas, porque las mías le dirían poco sobre las suyas. Es más útil la lista de piezas. Un CRM pequeño son siete, en el orden en que yo las construiría.

1. **El modelo de datos.** Cuatro tipos de registro: oportunidades, etapas, tareas y entradas de la cronología. Si esto está bien, todo lo demás son pantallas.
2. **La entrada.** El código que procesa el formulario y el que procesa el pago crean cada uno una oportunidad, así que un pedido pagado y una simple pregunta llegan al mismo embudo.
3. **El tablero.** Columnas para las etapas y tarjetas que se mueven entre ellas. Es la pantalla que se usa todos los días, así que tiene que ser rápida y sencilla.
4. **La tarjeta de la oportunidad.** El contacto y la cronología, que es un registro continuo de lo que pasó con la oportunidad. Abra la tarjeta y conocerá toda la historia sin preguntar a nadie.
5. **Las tareas y la regla.** Cuando una oportunidad entra en una etapa, aparece una tarea. Una sola regla suena modesta, pero es la diferencia entre una lista de nombres y un proceso.
6. **Las estadísticas.** Unos pocos números sobre el embudo. Los suficientes para ver dónde se acumulan las oportunidades.
7. **Las salidas.** La exportación a CSV y un webhook saliente. Un webhook es un mensaje que el sistema envía a una dirección que usted elige cuando ocurre un evento, para que otra herramienta pueda actuar.

La séptima pieza no es un añadido de última hora. Construyo la salida antes de necesitarla. Si el negocio supera a este sistema, la exportación lleva el historial a lo que venga después, y mientras tanto el webhook permite que otras herramientas escuchen.

![Grabado de un reloj de bolsillo con cadena sobre un cuaderno cerrado](./2.webp)

Después está la parte que nadie anota como función. Cualquier CRM en un sitio web público necesita una puerta con llave, copias de seguridad que salgan del servidor y una forma de publicar cambios sin romper lo que está guardado. Ese trabajo es invisible cuando está bien hecho, y es una buena parte del total.

## Lo que un CRM alquilado sigue haciendo mejor

Productos como HubSpot, Pipedrive y Zoho CRM tienen detrás muchos años y muchos ingenieros. Un sistema construido para un solo sitio no compite con eso, y no voy a fingir lo contrario.

Un CRM alquilado y maduro va por delante en estas áreas:

- **Correo y calendario.** Los mensajes y las reuniones se asocian solos al contacto correcto. En un sistema pequeño a medida, eso es un proyecto aparte.
- **Teléfonos.** Una aplicación móvil, registro de llamadas y, a menudo, telefonía. Un vendedor que está en la calle lo necesita desde el primer día.
- **Equipos.** Roles, permisos, territorios y un registro de quién cambió qué.
- **Integraciones.** Conexiones listas con contabilidad, publicidad, atención al cliente y cientos de otras herramientas.
- **Informes.** Previsiones, embudos de conversión y paneles que un jefe de ventas ya sabe leer.
- **Mantenimiento.** Las correcciones de seguridad, las funciones nuevas y el soporte llegan sin que usted los pida.
- **Contratación.** Puede que un empleado nuevo ya conozca la herramienta.

Si necesita tres o más puntos de esta lista, la decisión ya está tomada. Alquile.

## Un ejemplo con números inventados

Tome una empresa con 4 vendedores. Un CRM alquilado les cuesta $40 por usuario al mes, es decir, 4 × $40 = $160 al mes. Un CRM a medida cuesta $7,000 de desarrollo y necesita 2 horas de un desarrollador cada mes a $70 la hora, es decir, $140 al mes.

Si se mira solo la suscripción, construir ahorra $160 − $140 = $20 al mes. El plazo de recuperación es $7,000 ÷ $20 = 350 meses, o unos 29 años. Nadie debería construir un CRM para ahorrarse la suscripción.

Ahora añada el encaje. Suponga que el CRM alquilado no recibe los pedidos de la tienda de la propia empresa, así que cada vendedor dedica 2 horas a la semana a copiarlos, a un costo de $30 la hora. Suponga que el 70% de ese copiado desaparecería en un sistema construido en torno a la tienda. Con la fórmula de [cómo calcular el retorno de la automatización](/es/blog/automation-payback):

- Horas ahorradas: 4 × 2 × 4.33 × 0.7 = 24.248 horas al mes.
- Dinero ahorrado: 24.248 × $30 = $727 al mes.
- Ganancia total por construir: $727 + $20 = $747 al mes.
- Plazo de recuperación: $7,000 ÷ $747 = 9.4 meses.

Menos de un año, así que parece un buen candidato. Pero hay una tercera opción. Un conector entre la tienda y el CRM alquilado podría costar $1,500 de configuración y ahorraría los mismos $727 al mes. Su plazo de recuperación es $1,500 ÷ $727 = 2.1 meses.

![Grabado de un cabriolé de alquiler que espera junto a la acera con el farol encendido](./3.webp)

Esa es la comparación que importa. El rival justo de un CRM a medida es un CRM alquilado más la automatización que cubre sus huecos. Construir gana solo cuando el hueco no se puede cubrir así, o cuando cubrirlo cuesta más que construir.

## Lo que los números no incluyen

El ejemplo trata el mantenimiento como 2 horas tranquilas al mes. El mantenimiento real llega a golpes: nada durante un trimestre, y después una semana cuando un proveedor de pagos cambia su interfaz.

También trata el precio del desarrollo como definitivo. Una primera versión a precio fijo es honesta solo sobre la primera versión, y es en el segundo año cuando llegan las peticiones.

Deja fuera el conocimiento concentrado en una sola persona. Si una persona construyó el sistema y esa persona no está disponible, el negocio se queda con un software que nadie más entiende. La documentación y un traspaso ordenado reducen este riesgo, pero no lo eliminan.

Deja fuera las funciones que usted querrá más adelante. Cada una es barata por separado. Juntas son la forma en que una herramienta pequeña se convierte en un segundo producto que usted mantiene sin venderlo nunca.

Del otro lado, deja fuera lo que cuesta alquilar más allá de la factura. Los precios cambian, los planes se reorganizan, y sacar años de historial del sistema de un proveedor rara vez es tan fácil como meterlos. Lea las opciones de exportación antes de firmar y revise la lista de precios vigente.

## Una regla para construir el suyo

Trato esto como un caso particular de la pregunta más amplia de [construir o comprar: software a medida frente a otra suscripción](/es/blog/build-or-buy-software). Para un CRM, la regla es estricta.

Construya el suyo solo cuando se cumplan las cinco condiciones:

- la lista de funciones cabe en una página y lleva un año estable;
- sus leads llegan de sistemas que ya son suyos, como su propio sitio o su tienda;
- lo usarán 5 personas o menos;
- lo mantendrá un desarrollador de su confianza, y el código y las cuentas le pertenecen a usted;
- la exportación existe desde la primera versión.

Alquile cuando se cumpla cualquiera de estas: el equipo de ventas vive en el correo y en el teléfono, el proceso todavía cambia cada mes, usted necesita informes para un consejo o un inversor, o no hay ningún desarrollador a mano.

![Grabado de un maniquí de sastre con una chaqueta a medio coser y una cinta métrica](./4.webp)

La mayoría de las pequeñas empresas cae en el segundo grupo, y no pasa nada. Un CRM alquilado con dos o tres automatizaciones bien hechas alrededor cubre mucho terreno. Herramientas como n8n, Make y Zapier existen justamente para eso.

## Preguntas frecuentes

### ¿Es más barato construir un CRM propio que pagar uno?

Rara vez, si cuenta solo la suscripción. Un desarrollo cuesta miles de dólares por adelantado y aun así necesita atención cada mes. Recupera su costo cuando elimina trabajo manual que un CRM alquilado no puede eliminar, así que haga ese cálculo antes que nada.

### ¿SQLite es suficiente para un CRM?

Para uno pequeño, sí. La propia guía del proyecto SQLite sobre [usos apropiados](https://www.sqlite.org/whentouse.html) dice que funciona bien para la mayoría de los sitios web de tráfico bajo o medio, y recomienda una base de datos cliente/servidor cuando muchos procesos deben escribir en el mismo instante. Un puñado de personas que mueven tarjetas está lejos de eso.

### ¿Puedo pasar más adelante de un CRM a medida a uno alquilado?

Sí, si el CRM a medida puede exportar. Un archivo CSV con oportunidades, contactos y fechas se importa en casi cualquier CRM comercial. La cronología de notas es más difícil de trasladar, así que decida pronto cuánto historial necesita conservar.

### ¿Qué es lo mínimo que necesita un CRM pequeño?

Un embudo con etapas, una tarjeta por cada oportunidad, un siguiente paso con fecha y un recordatorio automático. Añada la exportación para no quedar nunca atrapado. Todo lo demás debería esperar hasta que alguien lo pida dos veces.

Si usted está sopesando la misma decisión, la [página de contacto](/es/contact) es el lugar para enviarme el proceso y sus números.

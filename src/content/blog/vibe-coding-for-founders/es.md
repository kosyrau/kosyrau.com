---
title: "Vibe coding para fundadores: qué entrega la IA y dónde falla"
description: "Qué pueden construir las herramientas de programación con IA para un fundador no técnico, dónde se rompe el resultado y qué revisar antes de abrirlo a clientes."
date: 2026-02-01
tags: [Desarrollo, IA]
keywords: ["vibe coding", "crear una app con IA", "programar con IA sin saber programar", "riesgos de seguridad del vibe coding", "MVP hecho con IA", "fundador no técnico"]
cover: ./cover.webp
coverAlt: "Grabado de la grada de un astillero con un casco a medio entablar y un pequeño bote de remos terminado"
---

Hoy puede describir una aplicación con palabras corrientes y tener software que funciona esa misma tarde. Para un fundador no técnico, eso cambia lo que se puede probar antes de contratar a nadie, y añade una forma nueva de salir malparado. Este artículo ordena para qué sirve el software hecho con IA, dónde se rompe y qué revisar antes de que un cliente lo toque.

## Qué significa el término

La expresión viene de una publicación del investigador de IA Andrej Karpathy, de febrero de 2025. Describió [una nueva forma de programar](https://x.com/karpathy/status/1886192184808149383) en la que usted le dice a la IA lo que quiere, acepta lo que escribe y deja de leer el código. En noviembre, el Collins Dictionary ya había elegido “vibe coding” como su [palabra del año 2025](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/).

Desde entonces el término se ha estirado, y hoy se usa para 2 cosas distintas.

- El sentido original: construir software sin leer el código.
- El sentido amplio: cualquier desarrollo con mucha ayuda de IA, incluido el de ingenieros que revisan cada línea.

La diferencia importa aquí. El riesgo que describo viene de que nadie lee el código. No viene de que lo haya escrito una IA.

Las herramientas se dividen en 2 familias. Los generadores de aplicaciones funcionan en el navegador: usted escribe una descripción, y ellos generan una aplicación que funciona, la alojan y se la muestran. Los asistentes de programación viven dentro del editor de un programador y escriben o cambian código a petición. Un fundador sin formación técnica suele empezar por la primera familia.

## Lo que entrega bien

Cuatro tipos de cosas salen bien.

**Prototipos.** Una versión de su idea que un cliente puede recorrer con clics. Responde la pregunta que una presentación no puede responder: si la gente entiende el producto y lo quiere.

**Herramientas internas.** Un panel sobre una hoja de cálculo, una calculadora de presupuestos, un formulario que genera un informe. Tiene 5 usuarios, conocen sus manías y, si se rompe, se lo dicen en el almuerzo.

**Páginas de aterrizaje.** Una página que explica una oferta y recoge una dirección de correo. Los sitios más grandes son otro presupuesto, y de eso hablé en [cuánto cuesta el sitio web de una pequeña empresa en 2026](/es/blog/website-cost-2026).

**Scripts de un solo uso.** Limpiar una lista de clientes, unir 2 exportaciones, renombrar 400 archivos. El script se ejecuta una vez y se tira.

Los 4 comparten un perfil. La cosa es pequeña, tiene pocos usuarios, no guarda dinero ni datos personales de nadie más, y usted podría borrarla mañana sin daño.

Un prototipo vale más cuando se construye para responder una sola pregunta. Decida primero la pregunta, por ejemplo si los clientes pagarán un depósito en línea. Construya solo lo que la pone a prueba y póngalo delante de 10 clientes reales.

Una comparación que me resulta útil es la de un cobertizo de jardín y una casa. Un cobertizo se monta con un kit en un fin de semana, y cumple su función. Una casa parece un cobertizo más grande, pero tiene cimientos, instalación eléctrica y fontanería que un profesional habilitado ha aprobado con su firma. La diferencia está en lo que no se ve desde la calle.

![Grabado de un pequeño cobertizo de jardín de madera con la puerta entreabierta y una carretilla](./1.webp)

Una comprobación antes de construir incluso una herramienta interna: puede que una plataforma existente ya haga ese trabajo. Mover datos entre 2 aplicaciones es trabajo para una herramienta de automatización, y comparé 3 de ellas en [n8n, Make o Zapier](/es/blog/n8n-vs-make-vs-zapier).

## Los cinco puntos donde se rompe

**Seguridad.** El código puede funcionar y ser inseguro al mismo tiempo, y una demo solo prueba lo primero. Veracode probó código escrito por más de 100 modelos de lenguaje y encontró un fallo de seguridad de riesgo en el 45% de las pruebas. Los modelos más nuevos y más grandes no lo hicieron mejor ([informe de Veracode sobre la seguridad del código generado por IA](https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/)).

Los casos típicos son sencillos. Una clave secreta está en código que el navegador de cada visitante descarga. Una página comprueba el inicio de sesión solo del lado del visitante, donde se puede saltar. Una tabla de la base de datos la puede leer cualquiera.

Ese último caso tiene una causa conocida. En las plataformas donde el navegador habla directamente con la base de datos, cada tabla necesita sus propias reglas de acceso, y la documentación de Supabase [lo dice en un recuadro de advertencia](https://supabase.com/docs/guides/database/postgres/row-level-security).

![Grabado de un pesado candado de hierro que cuelga abierto del pasador de una puerta](./2.webp)

**Pagos.** El código generado nunca debe ver un número de tarjeta: use la página de pago alojada del proveedor de pagos, para que los datos de la tarjeta se queden en los servidores del proveedor. La [guía de Stripe sobre el cumplimiento de PCI](https://stripe.com/guides/pci-compliance) explica por qué eso le deja con la forma más ligera del papeleo de cumplimiento. Después pruebe lo que una demo se salta: una tarjeta rechazada, un reembolso, una suscripción cancelada, un pago confirmado dos veces.

**Datos.** La base de datos de una aplicación cambia de forma a medida que se añaden funciones. Una IA a la que se le pide “arreglar el error” puede reconstruir una tabla y perder lo que había en ella. Sin copias de seguridad, y sin una forma probada de restaurarlas, la pérdida es definitiva.

**Mantenimiento.** Nadie ha leído el código, así que nadie sabe por qué funciona. Cada petición nueva puede romper una función anterior, y sin pruebas automáticas usted se entera por un cliente. El mes 2 es más difícil que el día 1.

**Escala.** Una aplicación que va rápida con 10 usuarios puede atascarse con 1,000, porque carga todo de una vez o repite la misma petición costosa. Donde el hosting o los servicios de IA se cobran por uso, el costo sube junto con la lentitud.

La tabla pone los 5 uno al lado del otro.

| Área | Lo que muestra la demo | Lo que necesita producción |
| --- | --- | --- |
| Seguridad | El inicio de sesión le funciona a usted | Cada página y cada petición comprueba quién pregunta, en el servidor |
| Pagos | Un pago de prueba pasa | Pago alojado, con los fallos y los reembolsos resueltos |
| Datos | Los registros se guardan y se cargan | Copias de seguridad, una restauración probada, cambios de estructura seguros |
| Mantenimiento | Las funciones de hoy funcionan | Pruebas que detectan lo que rompe el siguiente cambio |
| Escala | Rápida para 1 usuario | Rápida y asequible para 1,000 |

## La lista antes de que la toquen los clientes

Recorra esta lista antes de que se registre el primer cliente real. Lleva una tarde.

![Grabado de una lámpara de seguridad de minero, de latón, con una malla metálica alrededor de la llama](./3.webp)

Cada punto es algo que un fundador puede comprobar, o preguntar, sin leer código.

1. **Secretos.** Ninguna clave ni contraseña en código que el navegador pueda descargar, y ninguna en el repositorio de código. Cambie cualquier clave que alguna vez se haya pegado en un prompt.
2. **Acceso.** Inicie sesión como un usuario e intente abrir la página de otro usuario cambiando la dirección. Si se abre, pare.
3. **Reglas de la base de datos.** Las tablas están cerradas por defecto, y cada una tiene una regla sobre quién puede leer y quién puede escribir.
4. **Pagos.** Solo pago alojado. Pruebe una tarjeta rechazada y un reembolso antes del lanzamiento.
5. **Copias de seguridad.** Se hacen solas todos los días, y usted ha restaurado una al menos una vez.
6. **Límites.** Todo lo que cuesta dinero por uso, como las llamadas a la IA, los correos y los SMS, tiene un tope por usuario y por día.
7. **Errores.** Los fallos le llegan a usted, con detalle suficiente para encontrar la causa.
8. **Propiedad.** El código está en un repositorio que es suyo, y usted puede volver a la versión de ayer.
9. **Páginas legales.** Una política de privacidad y unas condiciones que correspondan a lo que hace la aplicación. Los pagos y los datos personales están regulados, así que revise las normas vigentes o pregunte a un profesional.
10. **Un segundo par de ojos.** Un ingeniero dedica unas horas a leer las partes que manejan los inicios de sesión, los pagos y los datos.

Los puntos 2 y 5 llevan unos 10 minutos cada uno y no requieren conocimientos técnicos. Empiece por ahí.

## Un ejemplo con números inventados

Una fundadora quiere una herramienta de reservas para peluqueros caninos. Valora su propio tiempo en $50 la hora. Compare 3 rutas.

**Ruta 1: contratar primero.** Un desarrollador construye la primera versión por $12,000 en 8 semanas. El primer peluquero la ve en la semana 8.

**Ruta 2: prototipo y después reconstrucción.** Ella misma construye un prototipo en 30 horas a lo largo de 2 semanas, con $100 en suscripciones de herramientas. Después lo prueban 15 peluqueros. Ignoran los puntos de fidelidad y piden depósitos y recordatorios por SMS. Un ingeniero reconstruye la herramienta con ese alcance más estrecho por $9,000 en 6 semanas.

- Costo: 30 × $50 = $1,500, más $100, más $9,000 = $10,600.
- Primeras opiniones en la semana 2, lanzamiento en la semana 8.

**Ruta 3: prototipo y después refuerzo.** El mismo prototipo, lanzado por ahora sin depósitos. La herramienta no cobra pagos y solo guarda nombres y horas de cita, así que un ingeniero revisa y corrige el código existente: 30 horas a $90 = $2,700, en 2 semanas.

- Costo: $1,500 + $100 + $2,700 = $4,300.
- Primeras opiniones en la semana 2, lanzamiento en la semana 4.

Las rutas 2 y 3 cuestan menos que la ruta 1, pero el dinero no es la ganancia principal. La ganancia principal son 6 semanas: los clientes reaccionaron en la semana 2, antes de que empezara el trabajo caro. El prototipo cumplió su función como pregunta, incluso en la ruta en la que no sobrevivió nada de su código.

La ruta 3 deja de ser suficiente el día en que se añaden los depósitos. Con pagos dentro de la aplicación, yo tomaría la ruta 2.

## Lo que la lista no puede hacer

Una lista de comprobación no es una auditoría de seguridad. Una aplicación puede pasar los 10 puntos y aun así tener un agujero que solo encontraría un especialista.

![Grabado de una escafandra de buzo de latón con una manguera de aire enrollada a su lado](./4.webp)

La cifra de Veracode es una medición sobre tareas de prueba. No es un pronóstico para su aplicación, que puede ser mejor o peor.

Las herramientas mejoran rápido, y una debilidad que nombro aquí puede estar corregida cuando usted lea esto. Las categorías seguirán, porque tratan de responsabilidad. Alguien tiene que responder por el dinero y los datos de un cliente, y un prompt no puede.

En sectores regulados, como la salud, las finanzas o cualquier cosa dirigida a niños, este artículo no basta. Empiece por un profesional.

## La regla de decisión

La línea pasa entre el software que usted puede permitirse perder y el software del que dependen otras personas.

| Situación | Quién construye | Por qué |
| --- | --- | --- |
| Un prototipo para enseñar a clientes | Usted, con IA | Todavía no depende nada de él |
| Una herramienta interna sin datos sensibles | Usted, con IA | Pocos usuarios, y pueden localizarle |
| Una página de aterrizaje o un script de un solo uso | Usted, con IA | Fácil de reemplazar |
| Cobra pagos o guarda datos personales de clientes | Un ingeniero lo revisa antes del lanzamiento | Alguien debe responder por el dinero y los datos |
| Guarda los datos de varias empresas en una sola aplicación | Un ingeniero construye el núcleo | Un error le muestra a un cliente los registros de otro |
| Escribe en sistemas de contabilidad, CRM o inventario | Un ingeniero lo revisa antes del lanzamiento | Los datos erróneos se extienden a sistemas en los que usted confía |

Cuando incorpore a un ingeniero, pida una revisión antes que una reescritura: una lista de hallazgos ordenada por riesgo, con una estimación para cada uno. Conserve el prototipo en cualquier caso. Es la especificación más clara que entregará jamás.

Las partes que necesitan a un ingeniero suelen ser las que nadie ve. [Dotwatt](/es/work/dotwatt), mi aplicación para macOS, incluye licencias, actualizaciones y pagos, y ninguna de las 3 aparece en una captura de pantalla. Esas son las partes que yo nunca publicaría sin leer.

## Preguntas frecuentes

### ¿Puede un fundador no técnico crear una aplicación con IA?

Sí, si es un prototipo o una herramienta interna. Las herramientas producen una aplicación que funciona a partir de una descripción. Lo que no producen es una persona que entienda el resultado, y eso importa en cuanto los clientes dependen de él.

### ¿Es seguro lanzar software hecho con vibe coding?

Depende de lo que toque el software. Una página de aterrizaje o una calculadora son de bajo riesgo. Una aplicación con inicios de sesión, pagos o datos personales necesita la lista de arriba y la revisión de un ingeniero, porque el código que funciona puede ser inseguro igualmente.

### ¿Cuánto cuesta convertir un prototipo de IA en un producto real?

Depende de si el código se revisa o se reconstruye. En el ejemplo inventado de arriba, una revisión con correcciones salió por $2,700 y una reconstrucción por $9,000. Las cifras reales dependen del alcance, así que pida un presupuesto cerrado sobre una lista de funciones por escrito.

### ¿Reemplazará la IA a los desarrolladores en las startups?

Ya se encarga de buena parte del tecleo. Alguien tiene que seguir decidiendo cómo se arma el sistema y responder por él cuando falla. Para un fundador, el cambio práctico es que el ingeniero hace falta más tarde y durante menos horas.

Si tiene un prototipo y no está seguro de qué lado de la línea queda, [escríbame](/es/contact) y dígame quién lo usará y qué datos guarda.

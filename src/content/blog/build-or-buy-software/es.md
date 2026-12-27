---
title: "Construir o comprar: software a medida frente a otra suscripción"
description: "Decida entre una suscripción SaaS y una herramienta a medida: seis preguntas, una tabla de puntos y una cuenta a tres años para rehacer con sus números."
date: 2026-04-04
tags: [Desarrollo, ROI]
keywords: ["desarrollar o comprar software", "software a medida o SaaS", "costo total de propiedad del software", "cuándo desarrollar software a medida", "costo de las suscripciones SaaS"]
cover: ./cover.webp
coverAlt: "Grabado de un astillero con un casco en la grada y un vapor en el muelle"
---

Todo proceso de una empresa llega a la misma bifurcación: pagar otra suscripción o encargar una herramienta que haga exactamente lo que usted necesita. Las dos respuestas son correctas para unos procesos y caras para otros. Este artículo le da seis preguntas, una tabla de puntos y una cuenta a tres años para distinguir un caso del otro.

## La respuesta por defecto

Por defecto, se compra. El correo, la contabilidad, los pagos, las videollamadas y la nómina funcionan igual en todas las empresas, y miles de clientes comparten el costo del software que hay detrás. Construir su propia versión de algo común significa pagar solo lo que otros reparten.

Yo mismo sigo esa regla. Este sitio cobra a través de PayPal, y trabajo con n8n, Make y Zapier cuando un conector ya hecho resuelve la tarea.

También estoy al otro lado de la mesa. Este sitio funciona con un CRM que construí para él, y uno de mis propios productos, [Vernu](/es/work/vernu), es un servicio por suscripción en desarrollo. Así que no tengo motivos para decirle que una de las respuestas es siempre la correcta.

Una suscripción es el comienzo correcto. Seis preguntas deciden cuándo deja de ser la respuesta correcta: encaje, costo, datos, integración, rapidez y riesgo del proveedor.

## El encaje con su proceso

El software que se compra fue diseñado para el cliente medio. La pregunta es cuánto se aleja su proceso de la media.

Escriba el proceso paso a paso y marque cada paso: la herramienta lo hace, la herramienta lo hace con dificultad o la herramienta no lo hace. Los pasos del tercer grupo no desaparecen. Se mudan a una hoja de cálculo al lado de la herramienta, al copiar y pegar o a la memoria de alguien.

Ese trabajo paralelo es el costo real de un mal encaje, y nunca aparece en la factura. [Cómo medir un proceso antes de automatizarlo](/es/blog/measure-process-before-automation) muestra cómo contar esas horas.

![Grabado de una horma de madera de zapatero junto a una bota de cuero terminada](./1.webp)

Una regla práctica que uso: si la herramienta cubre el proceso con pequeños rodeos, compre. Si un paso en medio necesita que una persona traslade datos a mano todos los días, el encaje es malo, por buena que sea la herramienta.

## El costo a tres años

Compare a tres años, no a un mes. Una suscripción parece barata al mes y un desarrollo parece caro en la factura, y las dos impresiones engañan. Tres años son suficientes para que se noten el crecimiento del equipo y una subida de precio, y lo bastante pocos para que usted todavía pueda estimar su personal.

El lado de la suscripción en la cuenta:

- usuarios × precio por usuario × 36 meses, con el personal que espera tener, no el que tiene;
- el plan que va a necesitar, no el plan con el que empieza, porque el acceso a la API, los informes o los permisos suelen estar en un plan superior;
- los complementos y las herramientas conectoras que hacen que hable con sus otros sistemas;
- las horas de trabajo paralelo de la pregunta sobre el encaje, al precio de lo que cuestan esas personas.

El lado del desarrollo:

- el precio del desarrollo;
- el mantenimiento, para el que calculo entre un 15 y un 20% del precio del desarrollo al año (un supuesto de planificación, no una ley);
- el hosting y, si la herramienta usa IA, las tarifas de uso;
- el traslado: importar los datos y formar al equipo.

El precio por usuario es lo que hace que las dos líneas se crucen. El costo de una suscripción crece con cada contratación. Una herramienta a medida cuesta lo mismo para 5 usuarios que para 50. Una tarifa por uso también las cruza: [el soporte con IA, que se vende por consulta resuelta](/es/blog/ai-customer-support-cost), es el ejemplo más claro.

## Datos, integración, rapidez y riesgo del proveedor

**Datos.** Con una suscripción, sus datos viven en el sistema del proveedor y en el formato del proveedor. Compruebe qué puede exportar, en qué forma, y si la exportación incluye el historial y los archivos adjuntos. Con una herramienta a medida, la base de datos es suya. Cuando construyo para un cliente, el código, las cuentas y la documentación pertenecen al cliente después del pago final, y yo esperaría la misma cláusula de cualquier desarrollador.

**Integración.** Una herramienta que no puede intercambiar datos con sus otros sistemas genera copiar y pegar. Compruebe que la suscripción tiene una API, una puerta por la que otros programas pueden leer y escribir sus datos, y qué plan la incluye. Las herramientas conectoras pueden salvar muchas brechas, y comparo tres de ellas en [n8n, Make o Zapier: cómo elijo para cada tarea](/es/blog/n8n-vs-make-vs-zapier).

![Grabado de una caja fuerte de hierro con la tapa abierta y una llave grande en la cerradura](./2.webp)

**Rapidez.** Una suscripción funciona esta semana. Un desarrollo lleva semanas o meses, y el equipo espera. Si el problema está costando dinero ahora, compre ahora y decida más adelante si construye, con datos reales de uso en la mano.

**Riesgo del proveedor.** Un proveedor puede subir el precio, pasar a un plan superior una función de la que usted depende, ser comprado o cerrar. Usted no controla nada de eso. El software a medida tiene el riesgo contrario: depende de quien lo construyó. Redúzcalo con documentación, tecnología común y código que sea de su propiedad.

## Cómo las herramientas de programación con IA movieron la línea

Construir se ha abaratado, y la razón son las herramientas de programación con IA. En la [encuesta de desarrolladores de 2025](https://survey.stackoverflow.co/2025/ai) de Stack Overflow, el 84% de los encuestados dijo que usa o piensa usar herramientas de IA en su trabajo.

Lo que se abarató es la primera versión: pantallas, formularios, lógica estándar. Una herramienta interna pequeña que hace unos años era demasiado cara para justificarse hoy puede valer la pena. Cómo se ve eso en la práctica lo describo en [Vibe coding para fundadores: qué puede entregar la IA y dónde se rompe](/es/blog/vibe-coding-for-founders).

Lo que no se abarató es todo lo que rodea al código. Alguien todavía tiene que especificar qué debe hacer la herramienta, comprobar que lo hace, protegerla y mantenerla en marcha. La misma encuesta encontró que son más los desarrolladores que desconfían de la precisión de las herramientas de IA (46%) que los que confían en ella (33%).

La mejora tampoco es pareja. En un [estudio de METR de 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), 16 desarrolladores con experiencia que trabajaban en sus propios proyectos grandes tardaron un 19% más con herramientas de IA que sin ellas, y creían haber ido más rápido.

![Grabado de un compás de puntas de latón y un metro plegable sobre una hoja de dibujo en blanco](./3.webp)

Así que la línea se movió, pero solo para un tipo de herramienta: una herramienta interna pequeña con una especificación clara. Para ese tipo, construir merece una segunda mirada allí donde antes la respuesta era comprar sin pensarlo.

## Una tabla de puntos

Puntúe cada fila con 0, 1 o 2 y después sume.

| Pregunta | 0 puntos | 1 punto | 2 puntos |
|---|---|---|---|
| Encaje | La herramienta cubre el proceso | Pequeños rodeos | Trabajo paralelo a mano todos los días |
| Costo a tres años | La suscripción es claramente más barata | Menos de un 20% de diferencia | El desarrollo es claramente más barato |
| Datos | La exportación es completa y fácil | Exportación parcial | Es difícil sacar los datos |
| Integración | Se conecta con todo lo que usted usa | Necesita una herramienta conectora | No llega a un sistema del que usted depende |
| Rapidez | Se necesita este mes | Se necesita este trimestre | Puede esperar a un desarrollo |
| Riesgo del proveedor | Fácil de reemplazar | Doloroso de reemplazar | El negocio se detiene sin él |

De 0 a 4, compre. De 5 a 8, compre y construya una capa fina alrededor: una integración o una herramienta pequeña para el único paso que no encaja. De 9 a 12, pida una cotización de desarrollo y haga la cuenta a tres años.

No se salte la respuesta del medio. Una suscripción más una pieza pequeña a medida a menudo consigue el encaje de un desarrollo por una fracción del precio.

## Un ejemplo a tres años con números inventados

Tome una empresa de servicio técnico a domicilio con 12 personas y una suscripción de planificación de trabajos a $60 por usuario al mes. Espera tener 15 personas el año que viene y 18 el siguiente.

**Comprar**

- Usuarios: año 1, 12 × $60 × 12 = $8,640. Año 2, 15 × $60 × 12 = $10,800. Año 3, 18 × $60 × 12 = $12,960. En total, $32,400.
- El plan superior para el acceso a la API: $150 al mes × 36 = $5,400.
- Trabajo paralelo: la herramienta no resuelve un paso, así que un coordinador lleva una hoja de cálculo al lado durante 4 horas a la semana. 4 × 4.33 × $30 la hora = $519.60 al mes, o $18,706 en 36 meses.
- Total: $32,400 + $5,400 + $18,706 = $56,506.

**Construir**

- Una herramienta de planificación a medida: $18,000.
- Mantenimiento al 18% anual: $3,240 × 3 = $9,720.
- Hosting y uso: $80 al mes × 36 = $2,880.
- El traslado: 40 horas de importación y capacitación a $30 la hora = $1,200.
- Total: $18,000 + $9,720 + $2,880 + $1,200 = $31,800.

Con estos números, el desarrollo sale $24,706 más barato en tres años.

No es más barato desde el primer día. El desarrollo empieza $19,200 por detrás, el precio más el traslado. Recorta unos $1,040 al mes en el año 1 y $1,220 al mes en el año 2, y adelanta a la suscripción en el mes 18.

![Grabado de un reloj de arena junto a tres pilas de monedas de altura creciente](./4.webp)

Ahora quite el trabajo paralelo. Si la suscripción encajara con el proceso, el total de comprar sería de $37,800 frente a $31,800. Una diferencia de $6,000 en tres años no compensa el riesgo de tener software propio, y yo compraría.

Después achique la empresa. Con 5 usuarios, sin crecimiento y sin trabajo paralelo, la suscripción cuesta 5 × $60 × 36 + $5,400 = $16,200, cerca de la mitad que el desarrollo.

El precio de la suscripción nunca fue la cifra grande de este ejemplo. Lo fue la hoja de cálculo de al lado.

## Lo que la cuenta no incluye

La cuenta pone precio al dinero y a las horas. No pone precio a su atención. Una herramienta a medida necesita un responsable dentro de la empresa que decida qué debe hacer a continuación, y para un fundador ocupado eso puede ser lo más escaso.

No tiene en cuenta lo que el proveedor va a lanzar. Una buena suscripción mejora cada año sin que usted intervenga. Una herramienta a medida mejora solo cuando usted paga por ello.

Da por bueno el precio del desarrollo. Las estimaciones de software suelen quedarse cortas, así que pida un precio fijo y un alcance por escrito, y añada un margen por su cuenta. [Un MVP en seis a doce semanas](/es/blog/mvp-in-twelve-weeks) explica qué entra en una primera versión y qué se recorta.

También da por incluidos la seguridad y el cumplimiento normativo. Con una suscripción, el proveedor carga con la mayor parte de ese trabajo. Con su propia herramienta, carga usted. Para todo lo que tenga que ver con pagos, nóminas o registros regulados, consulte las normas vigentes o pregunte a un profesional antes de construir.

## La regla de decisión

Compre cuando el proceso es común, la herramienta encaja con pequeños rodeos y usted podría reemplazar al proveedor sin detener el negocio.

Construya cuando el proceso es parte de cómo usted gana dinero, el mal encaje cuesta horas cada semana y el total del desarrollo a tres años queda claramente por debajo del total de la suscripción a tres años, con el trabajo paralelo incluido.

En los casos intermedios, compre la suscripción y construya solo la pieza que falta.

Sea cual sea la puntuación, yo no haría que una empresa construyera para uso interno su propio libro contable, sistema de pagos, envío de correo o nómina. Las normas que hay detrás cambian todo el tiempo, un error sale caro, y ese trabajo le corresponde a una empresa de producto.

## Preguntas frecuentes

### ¿Es más barato desarrollar su propio software o pagar un SaaS?

Para pocos usuarios y un proceso común, la suscripción casi siempre es más barata. Construir gana cuando las tarifas por usuario crecen con el equipo, cuando un mal encaje genera horas de trabajo manual paralelo o cuando usted necesita varias suscripciones para cubrir un solo proceso. Compare los totales a tres años, no los precios mensuales.

### ¿Cuánto cuesta mantener un software a medida?

Calculo entre un 15 y un 20% del precio del desarrollo al año, que cubre actualizaciones, pequeños arreglos y cambios en los servicios con los que se conecta la herramienta. Una herramienta con muchas conexiones externas está en la parte alta. Pregunte al desarrollador qué está incluido antes de firmar.

### ¿Puedo crear una herramienta interna con IA y sin desarrollador?

Para una herramienta sencilla que solo usa usted, a menudo sí. Para todo lo que guarde datos de clientes, maneje dinero o deba funcionar todos los días para un equipo, pida a un desarrollador que lo revise. Las herramientas de IA producen código que parece terminado antes de ser seguro.

### ¿Qué pasa con mis datos si un proveedor de SaaS cierra?

Lo normal es que reciba un plazo de aviso y una exportación, pero la exportación puede no incluir todo o no llegar en una forma que otro sistema pueda leer. Pruebe la exportación mientras el proveedor goza de buena salud. Si la prueba falla, cuéntelo como un punto a favor de construir o de otro proveedor.

## El siguiente paso

La cuenta a tres años es la fórmula de retorno con un horizonte más largo. Puede hacer la versión corta con sus propios números en la [calculadora de retorno](/es/lab#roi).

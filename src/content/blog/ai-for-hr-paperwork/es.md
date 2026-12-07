---
title: "IA y papeleo de recursos humanos: qué debe revisar una persona"
description: "Reparta los documentos de RR. HH. entre la IA y las personas: qué redacta y calcula un sistema, qué tres cosas revisa una persona y cómo integrar la revisión."
date: 2026-10-06
tags: [Documentos, Automatización]
keywords: ["IA para recursos humanos", "automatización de documentos de RRHH", "asistente de IA para RRHH", "generador de contratos de trabajo", "IA para derecho laboral"]
cover: ./cover.webp
coverAlt: "Grabado de una oficina de registro con altas estanterías de casilleros, una escalera y un escribiente"
---

El papeleo de recursos humanos es repetitivo y está regulado a la vez: los mismos contratos, órdenes y notificaciones, cada uno con una fecha o una cláusula en la que equivocarse sale caro. La IA puede preparar la mayor parte, y una persona aún tiene que revisar tres cosas. Este artículo muestra cuáles son esas tres y cómo integrar la revisión en el proceso para que no dependa de la memoria de nadie.

## Un buen candidato, con riesgo legal

La mayoría de los documentos de recursos humanos se construyen igual. Hay una plantilla, un conjunto de datos sobre una persona y una regla del código laboral o de una política interna. Un contrato de trabajo, una orden de concesión de vacaciones, una notificación de cambio de las condiciones de trabajo: cada uno es un formulario que se llena con nombres, fechas, importes y una o dos cláusulas elegidas según una regla.

Eso convierte este trabajo en un buen candidato para la automatización. Es frecuente, sigue reglas y los datos de entrada ya están en un sistema de recursos humanos o en una hoja de cálculo.

También es arriesgado, por dos razones. Los documentos tienen fuerza legal, así que una fecha equivocada o una cláusula que falta pueden acabar en un conflicto o en una multa. Y la ley cambia, así que un documento que era correcto en primavera puede ser incorrecto en otoño.

La salida es repartir el trabajo. La máquina prepara, y una persona revisa y firma.

## Tres trabajos que la IA hace bien

**Borradores a partir de una plantilla y de datos.** Con una plantilla y los datos del caso, un sistema de IA llena el documento, elige la cláusula que corresponde y mantiene la misma redacción en cientos de archivos. Hace el copiado que de otro modo haría una persona a mano, y no se salta un campo un viernes por la tarde.

**Respuestas con cita.** Un especialista de recursos humanos hace una pregunta con palabras sencillas: con cuánta antelación hay que avisar de un cambio de horario, o si corresponde cierto complemento. Un asistente bien construido primero busca en una biblioteca de normativa los pasajes que encajan, luego escribe la respuesta a partir de esos pasajes y muestra qué artículo usó. Este enfoque se llama RAG, generación aumentada por recuperación, y lo comparé con las alternativas en [RAG, fine-tuning o un prompt largo](/es/blog/rag-vs-fine-tuning).

La cita es lo importante. Una respuesta sin fuente hay que investigarla otra vez desde el principio. Una respuesta con fuente solo hay que abrirla y leerla.

![Grabado de una prensa de hierro para copiar cartas con manivela de tornillo y una pila de papel](./1.webp)

**Calculadoras.** Los días de vacaciones, los plazos de preaviso, la antigüedad y los vencimientos son aritmética con reglas fijas. Deben ser código corriente, igual todas las veces, y el modelo de lenguaje no debe hacer la cuenta. Un modelo al que se le pide contar días hábiles siempre dará un número con mucha seguridad, y la seguridad no es un calendario. Su parte es recoger los datos de entrada en lenguaje llano y explicar el resultado.

Estos tres trabajos son el núcleo de [КадроВед AI](/es/work/kadroved), un asistente de recursos humanos que construí para el derecho laboral y la administración de personal en Bielorrusia. Responde a partir de la normativa, tiene calculadoras y genera documentos, con un bot de Telegram por delante y un panel de administración por detrás.

Fíjese en lo que los tres trabajos tienen en común. El sistema prepara algo, y una persona lo lee antes de que cuente. Ninguno de los tres es una decisión.

## Tres cosas que una persona aún debe revisar

**Los hechos del caso.** El sistema solo sabe lo que le dijeron. Si la solicitud dice “contrato a plazo fijo” y el acuerdo real es otra cosa, el borrador será un documento correcto para la situación equivocada. La primera pregunta de quien revisa es si el documento describe lo que pasó de verdad. Que el texto se lea bien viene después.

**Las fechas.** Las fechas cargan con la mayor parte del peso legal en recursos humanos: el día en que empieza un contrato, el día en que se entregó una notificación, el día en que vence un plazo. Una fecha mal tecleada al principio pasa a todos los documentos que vienen después. Compruebe cada una con su fuente, que es la solicitud, la notificación firmada o el registro de horas.

**La versión vigente de la ley.** Una biblioteca de normativa es una foto fija. Alguien tiene que mantenerla al día, y quien revisa tiene que ver de qué versión salió una respuesta. Si la cita muestra el artículo y la fecha de su redacción, la comprobación lleva un momento. Si no muestra nada, quien revisa vuelve a buscar a mano.

![Grabado de un reloj de arena junto a un manojo de plumas de ave atadas con una cinta](./2.webp)

Ninguna de las tres tiene que ver con el estilo. Los borradores de la IA suelen leerse bien, y esa es la trampa: un documento fluido con una fecha equivocada parece terminado. Una persona que revisa y ve un texto limpio tiende a fiarse, así que la revisión tiene que apuntar a campos concretos.

## La revisión como un paso del proceso

Una revisión que depende de que alguien se acuerde se saltará en una semana de mucho trabajo. Intégrela en el flujo, de modo que un documento no pueda ser definitivo sin pasarla.

1. **Ordene los documentos por riesgo.** Un certificado de trabajo y una orden de despido no necesitan la misma atención. Dé a cada tipo de documento un nivel de revisión, como en la tabla de abajo.
2. **Muestre las fuentes junto al borrador.** Quien revisa ve los datos que se usaron, la plantilla y el artículo citado con su fecha, todo en una sola pantalla.
3. **Escriba una lista de comprobación corta para cada tipo de documento.** De tres a cinco líneas que nombren los campos que hay que comparar, como la fecha de inicio con la solicitud.
4. **Registre la aprobación.** Un nombre y una hora en cada documento. Un borrador sin ellos sigue siendo un borrador.
5. **Guarde las correcciones.** Cada cambio que hace quien revisa es una señal de que hay que arreglar la plantilla, la fuente de datos o la biblioteca.
6. **Nombre a un responsable de la biblioteca de normativa.** Una persona, con un calendario de actualizaciones y una nota de lo que cambió.

| Documento | Qué prepara la IA | Qué revisa una persona | Nivel de revisión |
|---|---|---|---|
| Certificado de trabajo | El texto completo a partir de los datos de recursos humanos | Nombre, puesto, fechas | Vistazo rápido |
| Orden de vacaciones | La orden, con el número de días que da la calculadora | Las fechas con la solicitud, los días que quedan | Vistazo rápido |
| Contrato de trabajo | Un borrador a partir de la plantilla, con las cláusulas que corresponden | Tipo de contrato, salario, fecha de inicio, condiciones especiales | Lectura completa |
| Notificación de cambio de condiciones | Un borrador con el plazo de preaviso calculado | El motivo, la fecha de entrega, el plazo | Lectura completa |
| Orden de despido o disciplinaria | Un borrador y los artículos citados | Todo, con un abogado si el caso está en disputa | Lectura completa y una segunda persona |

La tabla es una ilustración, y los niveles adecuados dependen de su país y de su empresa. El principio vale en todas partes: cuanto más cuesta un error, más parte del documento lee una persona.

![Grabado de un sello de latón y una barra de lacre junto a una carta sellada](./3.webp)

Es el mismo reparto que describí en [la regla del 60-80%](/es/blog/human-in-the-loop). El sistema se queda con la parte basada en reglas, y la revisión y las excepciones quedan en manos de personas.

Ponga la revisión donde el equipo de recursos humanos ya trabaja. Si los borradores llegan a una herramienta aparte que nadie abre, la revisión se convierte en un segundo trabajo y se pospone. Un borrador que aparece en el sistema de recursos humanos o en el chat del equipo, con las fuentes y un botón de aprobar al lado, sí se revisa.

## Un ejemplo con números inventados

Tome una empresa con 2 especialistas de recursos humanos. Cada uno dedica 10 horas a la semana a documentos rutinarios, su tiempo cuesta $30 la hora, y una prueba con documentos reales muestra que un sistema puede preparar el 60% del trabajo. La fórmula es la de [cómo calcular el retorno de la automatización](/es/blog/automation-payback).

- Horas ahorradas: 2 × 10 × 4.33 × 0.6 = 51.96 horas al mes.
- Dinero ahorrado: 51.96 × $30 = $1,559 al mes.
- Costos de funcionamiento por uso de IA, hosting y actualizaciones de la biblioteca: $150 al mes, con lo que quedan $1,409.
- Un sistema de $6,000 recupera su costo en $6,000 ÷ $1,409 = 4.3 meses.

Ahora la revisión. Digamos que el equipo produce 120 documentos al mes: 90 con un vistazo rápido de 2 minutos y 30 con una lectura completa de 10 minutos. Son 90 × 2 + 30 × 10 = 480 minutos, es decir, 8 horas al mes.

Esas 8 horas ya están dentro de la parte que queda en manos de personas. El 40% que no se automatizó son 2 × 10 × 4.33 × 0.4 = 35 horas al mes, así que la revisión se lleva más o menos una cuarta parte. El resto va a los casos poco habituales, las firmas y las conversaciones con los empleados.

Lo que muestra el segundo cálculo es que la revisión tiene un precio, y conviene contarlo antes del desarrollo. Si la revisión llevara 30 horas al mes, el ahorro se reduciría y el plazo de recuperación se alargaría.

## Lo que la IA no puede hacer aquí

No es un abogado, y lo que produce no es asesoramiento legal. Este artículo tampoco. El derecho laboral cambia de un país a otro y cambia a menudo, así que compruebe las normas vigentes o consulte a un profesional antes de fiarse de cualquier documento.

No puede saber lo que nadie le dijo. Un acuerdo verbal, un conflicto detrás de un despido, una promesa hecha en una entrevista: nada de eso está en los datos, y todo puede importar.

Se ocupa del camino habitual. Las plantillas cubren los casos que se repiten. Una disputa, un contrato poco habitual o una situación que la política nunca previó corresponden a una persona desde el primer paso, como argumenté en [procesos que yo no automatizaría](/es/blog/processes-not-to-automate).

![Grabado de una lupa de latón sobre una pila de carpetas encuadernadas y cerradas](./4.webp)

Debe preparar documentos y dejar las decisiones sobre personas a quienes dirigen. Redactar una orden es preparación. Decidir a quién contratar, ascender o despedir es otra cosa, y el Reglamento de IA de la UE incluye la IA usada para la selección de personal y para las decisiones de ascenso o despido entre sus [usos de alto riesgo](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689). Mantenga la herramienta del lado del papeleo de esa línea.

No puede mantenerse al día sola. Una biblioteca de normativa cambia solo cuando alguien carga el texto nuevo, y una plantilla cambia solo cuando alguien la edita. Reserve tiempo para ese mantenimiento cada mes, o el sistema se irá quedando desactualizado sin que nadie lo note.

También trabaja con datos personales. Los expedientes de los empleados son sensibles, y la mayoría de los países regula dónde y cómo se tratan. Antes de conectar un sistema de recursos humanos a cualquier servicio de IA, averigüe adónde van los datos, quién puede verlos y qué exigen sus normas locales.

## Una regla de decisión

Automatice el papeleo de recursos humanos cuando se cumpla todo esto:

- Los mismos tipos de documento aparecen cada semana.
- Existen plantillas aprobadas, y alguien es responsable de ellas.
- El trabajo está sujeto a la ley de un solo país.
- Una persona cualificada tiene tiempo para revisar, y su nombre figura en la aprobación.
- El plazo de recuperación según la fórmula es inferior a un año, contando el tiempo de revisión y los costos de funcionamiento.

Espere cuando el volumen sea un puñado de documentos al mes, cuando todavía no haya plantillas o cuando la mayor parte del trabajo sean disputas y excepciones. En el segundo caso, arregle primero las plantillas. Solo eso ya evita errores, sin ninguna IA.

Cuando empiece, hágalo por el nivel de revisión más bajo: certificados y órdenes de vacaciones. Son frecuentes, el riesgo es pequeño y el equipo aprende cómo es el paso de revisión antes de que pase por él un contrato.

## Preguntas frecuentes

### ¿Puede la IA redactar un contrato de trabajo?

Puede redactar un borrador a partir de su plantilla y de los datos que usted le dé, y el borrador suele salir limpio. Una persona cualificada aún tiene que confirmar el tipo de contrato, el salario, las fechas y cualquier condición especial antes de que nadie firme. Trate el borrador como preparación, no como asesoramiento legal.

### ¿Puede la IA reemplazar a un especialista de recursos humanos?

No. Se queda con el copiado y el primer borrador. El especialista conserva el criterio: los hechos, las excepciones, la conversación con el empleado y la firma.

### ¿Cómo sé que la respuesta se basa en la ley vigente?

Pida al sistema que muestre el artículo y la fecha de su redacción en cada respuesta. Después designe a una persona responsable de actualizar la biblioteca de normativa según un calendario. Trate una respuesta que no puede mostrar su fuente como una pista para seguir investigando.

### ¿Es seguro dar datos de los empleados a una herramienta de IA?

Depende de adónde van los datos y de quién puede verlos. Lea las condiciones del proveedor, averigüe dónde se almacenan los datos y pase solo los campos que un documento necesita. Si no está seguro de lo que exigen las normas de su país, consulte a un profesional.

Para ver si vale la pena automatizar su propio papeleo de recursos humanos, ponga sus horas en la [calculadora de retorno](/es/lab#roi).

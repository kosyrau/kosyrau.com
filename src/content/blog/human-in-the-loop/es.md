---
title: "La regla del 60-80%: qué les queda a las personas al automatizar"
description: "Planifique la parte humana de una automatización: quién revisa, cómo es el traspaso, cuántas horas quedan y por qué apuntar al 100% cuesta más de lo que ahorra."
date: 2026-04-19
tags: [Automatización, Agentes de IA]
keywords: ["human in the loop", "supervisión humana en la automatización", "qué parte de un proceso se puede automatizar", "revisión humana de la IA", "umbral de confianza", "excepciones en la automatización"]
cover: ./cover.webp
coverAlt: "Grabado de un molino de agua junto a un arroyo, con el molinero examinando la harina en la puerta"
---

Una automatización realista asume entre el 60 y el 80% de una tarea basada en reglas. El resto queda en manos de personas, como revisión y excepciones, y la mayoría de los planes olvida diseñar esa parte. Este artículo muestra de dónde sale el número, cómo construir el traspaso y cómo contar las horas que quedan.

## De dónde sale el 60-80%

Cualquier tarea rutinaria es una mezcla de casos. La mayoría son limpios: el documento tiene todos los campos, el cliente es conocido, los importes cuadran. Una minoría no lo es: falta una página, el proveedor cambió su plantilla, dos reglas se contradicen.

Los casos limpios son baratos de automatizar, porque una regla cubre miles de ellos. Los casos desordenados son caros, porque cada tipo necesita su propia regla, y hay muchos tipos, cada uno poco frecuente.

Un ejemplo inventado: de 1,000 facturas de proveedores, 700 vienen de 20 proveedores habituales cuyos formatos nunca cambian. Las otras 300 vienen de 150 proveedores que envían 2 cada uno. El primer grupo necesita 20 reglas. El segundo necesitaría 150.

Por eso uso del 60 al 80% como parte automatizable para el trabajo basado en reglas con documentos y carga de datos en [la fórmula del retorno](/es/blog/automation-payback). Es un rango para planificar, no una promesa. [Medir el proceso primero](/es/blog/measure-process-before-automation) le dice en qué punto del rango está usted.

## Lo que queda en manos de las personas

Imagine un tamiz. Vierta en él el trabajo de un mes, y los granos finos y regulares caen hasta la máquina. Lo que queda arriba es grueso y distinto cada vez. Puede agrandar los agujeros, pero entonces entran piedras en la harina.

![Grabado de un tamiz redondo de madera que retiene granos gruesos sobre un montón de harina fina](./1.webp)

Arriba quedan cuatro tipos de trabajo, y son trabajos distintos entre sí.

| Lo que queda | Qué es | Ejemplo |
|---|---|---|
| Revisión | Comprobar un resultado del que el sistema no está seguro | Un total que no coincide con las líneas de la factura |
| Excepciones | Casos que el sistema no acepta | Un tipo de documento que nunca ha visto |
| Decisiones con consecuencias | Pasos en los que un error cuesta dinero, confianza o un problema legal | Aprobar un reembolso, firmar una declaración |
| Hacerse cargo del sistema | Vigilar los números y actualizar las reglas | Un proveedor cambia la plantilla de su factura |

La cuarta fila es la que la mayoría de los planes pasa por alto. Una automatización es una máquina pequeña que alguien tiene que cuidar. Sin un responsable, se va desajustando respecto al negocio que la rodea.

Dirijo un centro de certificación, [Belcert BY](/es/work/belcert). Allí la IA prepara los documentos, y yo mismo la uso. Para un trabajo de ese tipo mi regla es simple: la máquina prepara y una persona responde por el resultado.

## Umbrales de confianza

El traspaso empieza con una decisión que el sistema toma en cada caso: dejarlo pasar o enviarlo a una persona. Un umbral es la línea entre las dos opciones.

Muchas herramientas de IA devuelven una puntuación de confianza, un número que indica lo seguro que dice estar el modelo. No se fíe solo de ella. Construya el umbral con comprobaciones que usted pueda verificar:

- están todos los campos obligatorios;
- los números cuadran: las líneas suman el total, las fechas están en orden;
- el registro coincide con algo que usted ya conoce, como un cliente, un pedido o un contrato;
- el caso es de un tipo que el sistema ya ha tratado antes.

Un caso que supera todas las comprobaciones pasa. Un caso que falla en cualquiera de ellas va a revisión, con el nombre de la comprobación fallida.

![Grabado de un manómetro redondo de latón con la esfera sin marcas, sobre una válvula manual](./2.webp)

Empiece estricto. En las primeras semanas, envíe a revisión más de lo que parece necesario. Afloje el umbral comprobación por comprobación, y solo cuando el registro de revisiones muestre que una comprobación nunca detecta nada.

## La cola de revisión

Una cola de revisión es la lista de casos que esperan a una persona. Su diseño decide si una revisión lleva 30 segundos o 10 minutos.

Muestre el original y el resultado uno al lado del otro: la factura escaneada a la izquierda, los campos extraídos a la derecha, el campo dudoso resaltado. El revisor debe confirmar o corregir, no rehacer. [Procesar documentos con IA: de PDF y escaneos a datos limpios](/es/blog/ai-document-processing) sigue todo el recorrido, del escaneo al asiento contable.

Registre cada corrección y su motivo. Después de las horas ahorradas, ese registro es lo más valioso que produce la automatización. Le dice qué regla añadir a continuación y qué umbral mover.

Póngale a la cola un responsable y un plazo. “Revisado en 4 horas hábiles” es una regla. “Alguien lo mirará” es la forma en que las facturas se pagan tarde.

Revise por lotes cuando el plazo lo permita. Despachar 20 casos de una sentada, dos veces al día, cuesta menos atención que 40 interrupciones sueltas.

## Muestreo

Los casos que pasan automáticamente también necesitan una mirada, porque un sistema puede estar muy seguro y equivocado. Muestreo significa que una persona comprueba unos pocos casos, elegidos al azar, de los que nadie marcó.

Una muestra pequeña dice mucho. Suponga que la tasa real de error fuera del 1%. La probabilidad de sacar 300 casos seguidos que pasaron, sin ningún error, sería entonces 0.99 multiplicado por sí mismo 300 veces, que es alrededor del 5%. Así que 300 muestras limpias son una buena prueba de que la tasa de error está por debajo del 1%.

Muestree más al principio y después de cada cambio: un tipo de documento nuevo, un proveedor nuevo, una actualización del modelo. Muestree menos cuando los números sean estables, pero no deje de hacerlo nunca.

![Grabado de una lupa de joyero y unas pinzas junto a una bandejita con engranajes de reloj](./3.webp)

El muestreo tiene un segundo uso. Las personas que solo ven los casos difíciles pierden la mano con los corrientes. Lisanne Bainbridge lo describió en 1983 en un artículo titulado [Ironies of automation](https://doi.org/10.1016/0005-1098%2883%2990046-8): al operador le quedan las tareas que el diseñador no pudo automatizar, y practica menos las habilidades que esas tareas exigen. El muestreo regular mantiene al revisor en forma.

## Escalamiento

El escalamiento es lo que pasa cuando el revisor tampoco está seguro. Necesita tres cosas escritas de antemano: una persona con nombre para cada tipo de problema, un plazo y qué pasa con el caso mientras espera.

Insista en la tercera. Mientras un caso espera, el sistema lo retiene. No adivina, y no le envía al cliente un resultado a medias para que los números se vean bien.

Si un cliente está esperando, dígale que una persona está viendo el caso y cuándo tendrá noticias. Un retraso anunciado se perdona más fácilmente que el silencio.

## El trabajo humano en la cuenta del retorno

El error habitual es contar la parte automatizada como si el resto no costara nada adicional. Aquí va un ejemplo con números inventados que cuenta los dos lados.

3 personas dedican 10 horas a la semana cada una a cargar documentos de proveedores: 3 × 10 × 4.33 = 129.9, digamos 130 horas al mes. A 10 minutos por documento, eso son 780 documentos. Su tiempo cuesta $25 la hora.

Después de la automatización, los 780 documentos se reparten de 3 maneras:

- **El 60% pasa automáticamente: 468 documentos.** Se comprueba una muestra del 10% a 2 minutos cada uno: 47 × 2 = 94 minutos, o 1.6 horas.
- **El 30% va a revisión: 234 documentos.** A 4 minutos cada uno, con el original y el resultado uno al lado del otro, son 936 minutos, o 15.6 horas.
- **El 10% son excepciones hechas a mano: 78 documentos.** Estos son los difíciles, a 12 minutos cada uno: 936 minutos, o 15.6 horas.

Sume 4 horas al mes para el responsable que lee los registros y actualiza las reglas.

Trabajo humano después de la automatización: 1.6 + 15.6 + 15.6 + 4 = 36.8 horas al mes. Horas ahorradas: 130 − 36.8 = 93.2, que es el 72% del original. Fíjese en que el 60% de los casos que pasan automáticamente y el 72% de las horas ahorradas son dos números distintos. La fórmula necesita el segundo.

En dinero, 93.2 × $25 = $2,330 al mes. Digamos que el sistema cuesta $8,000 de desarrollo y $150 al mes de funcionamiento. El ahorro neto es de $2,180 al mes, y el plazo de recuperación es $8,000 ÷ $2,180 = 3.7 meses.

Un plan que hubiera supuesto el 100% habría prometido $3,250 al mes y un plazo de recuperación de 2.5 meses. Tampoco habría asignado a nadie a las 36.8 horas, unas 8.5 horas a la semana, que siguen necesitando a una persona.

## El precio de apuntar al 100%

Apuntar a la automatización total crea cuatro problemas.

El desarrollo nunca termina. El primer 70% de los casos pidió unas pocas reglas. Cada punto porcentual adicional pide una regla nueva para un caso más raro, así que el costo por caso sube mientras el ahorro por caso sigue igual.

![Grabado de una escalera de madera apoyada en un muro de ladrillo, que termina antes de llegar arriba](./4.webp)

El sistema empieza a adivinar. Sin una vía hacia una persona, un caso que no encaja en ninguna regla tiene que ir a algún lado de todos modos, así que se lo mete a la fuerza en la más cercana. Estos errores son silenciosos. Pueden salir a la luz semanas después como la queja de un cliente o un pago equivocado.

La gente deja de mirar. Cuando un sistema acierta la mayor parte del tiempo, los revisores empiezan a aprobar sin leer. El efecto es lo bastante conocido como para que la Ley de IA de la UE lo nombre: [el artículo 14](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14) pide que las personas que supervisan sistemas de IA de alto riesgo sigan siendo conscientes del “sesgo de automatización”, la tendencia a confiar demasiado en el resultado.

Nadie se hace cargo de las sobras. Las excepciones siguen ocurriendo, pero como el plan decía que no habría ninguna, le caen a quien esté más cerca, en el peor momento.

Un sistema diseñado para el 70% con un buen traspaso le gana a un sistema diseñado para el 100% sin ninguno.

## Lo que la regla no puede decirle

El rango es para el trabajo basado en reglas con documentos y carga de datos. Otros trabajos caen en otro sitio. Una tarea totalmente estructurada, como copiar pedidos de la web a un sistema contable, puede quedar muy por encima del rango. Una tarea basada en el criterio puede quedar muy por debajo y puede que no valga la pena automatizarla en absoluto, como sostengo en [Procesos que yo no automatizaría](/es/blog/processes-not-to-automate).

La proporción tampoco es fija. Un sistema que empieza en el 60% puede subir a medida que el registro de revisiones muestra qué reglas añadir. Planifique con el número inicial y trate el resto como un extra.

La regla no dice nada sobre la ley. En algunos sectores una persona debe tomar o confirmar la decisión, por mucho que pueda hacer el sistema. Consulte las normas vigentes de su sector o pregunte a un profesional.

Y es una regla sobre tareas, no sobre puestos. Quitar el 70% de las horas de una tarea no elimina el 70% de una persona. Cambia lo que esa persona hace el martes por la tarde.

## La regla de decisión

Automatice una tarea cuando pueda escribir tres cosas en una página: quién revisa, cuánto puede esperar un caso y qué hace el sistema cuando no está seguro.

Si no puede nombrar al revisor, usted no está listo, por buena que sea la tecnología.

Suba la parte automatizada solo con pruebas: una comprobación que no detectó nada en un mes, o 300 muestras limpias seguidas. Nunca la suba porque la cola resulta molesta.

## Preguntas frecuentes

### ¿Qué significa human in the loop?

Significa que una persona comprueba, corrige o aprueba el trabajo de un sistema automatizado en puntos definidos, en lugar de que el sistema funcione completamente solo. En la práctica es una cola de revisión para los casos dudosos, comprobaciones al azar del resto y una persona con nombre para los problemas.

### ¿Qué parte de un puesto de trabajo puede automatizar la IA?

Cuente tareas, no puestos. Para tareas basadas en reglas con documentos y carga de datos, planifique entre el 60 y el 80% de las horas, y el resto queda como revisión y excepciones. Mida su propio proceso antes de fiarse de cualquier cifra general. La misma cuenta ayuda antes de publicar una oferta: [empleado de IA o contratar](/es/blog/ai-employee-or-new-hire).

### ¿La revisión humana anula el ahorro de la automatización?

No, si la revisión está bien diseñada. Confirmar un resultado preparado lleva una fracción del tiempo de hacer el trabajo desde cero, así que la mayor parte de las horas se ahorra igual, incluso cuando se revisa un tercio de los casos. El ahorro desaparece solo cuando los revisores tienen que rehacer el trabajo.

### ¿Cuándo puedo quitar el paso de revisión?

Aflójelo comprobación por comprobación, cuando el registro muestre que una comprobación ha dejado de detectar errores. Mantenga el muestreo al azar de forma permanente, aunque sea con una tasa baja. Es su única ventana a los casos que nadie marcó.

## El siguiente paso

Cuando haga la cuenta con sus propios números en la [calculadora de retorno](/es/lab#roi), ponga la parte automatizable en 70%, no en 100%.

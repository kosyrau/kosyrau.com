---
title: "Procesos que yo no automatizaría"
description: "Siete pruebas y una tabla de puntuación para detectar los procesos que conviene simplificar, eliminar o dejar a las personas en lugar de automatizarlos."
date: 2026-03-04
tags: [Automatización, ROI]
keywords: ["qué no automatizar", "cuándo no automatizar un proceso", "errores al automatizar procesos", "qué procesos automatizar", "criterios para automatizar procesos"]
cover: ./cover.webp
coverAlt: "Grabado de una balsa guiada por una cuerda que lleva un solo carro por un río tranquilo"
---

La cuenta del retorno muestra qué procesos vale la pena automatizar. También muestra cuáles no, y a esos se les presta mucha menos atención. Este artículo enumera 7 tipos de proceso que yo dejaría en paz, con una prueba para cada uno y algo más barato que hacer en su lugar.

## El otro lado de la cuenta del retorno

La [fórmula de retorno](/es/blog/automation-payback) tiene tres partes móviles: las horas que ahorra un sistema, el costo de esas horas y el costo del desarrollo. Un proceso no pasa la cuenta por una de tres razones. Las horas son muy pocas. El desarrollo cuesta demasiado, casi siempre porque el proceso no deja de cambiar. O un solo error cuesta más que todas las horas ahorradas, y eso la fórmula no lo cuenta en absoluto.

Randall Munroe dibujó la primera de ellas como un gráfico en la tira de xkcd [“Is It Worth the Time?”](https://xkcd.com/1205/). Muestra cuánto tiempo puede trabajar en hacer más eficiente una tarea rutinaria antes de gastar más tiempo del que ahorra en cinco años. Quitarle 5 minutos a una tarea diaria vale hasta 6 días de trabajo. Quitarle 5 minutos a una tarea anual vale 25 minutos.

La tira lo explica con un solo dibujo, que es más de lo que puedo decir de este artículo. Las otras dos formas de fallar necesitan pruebas propias, y lo mismo ocurre con algunos casos que la cuenta nunca ve.

## Siete tipos de proceso

### 1. Demasiado poco frecuente

Una tarea que se hace 4 veces al año no puede ahorrar muchas horas, por penosa que resulte cada vez. Penosa y poco frecuente es la combinación que se automatiza por emoción.

**La prueba:** multiplique las veces al año por las horas de cada vez. Por debajo de unas 20 horas al año, un desarrollo no se recupera a ningún precio sensato.

**En su lugar:** escriba una lista de comprobación de una página al día siguiente de la próxima vez que haga la tarea, mientras los pasos están frescos. Casi todo lo penoso de una tarea poco frecuente es recordar cómo se hace.

### 2. Demasiado cambiante

Un servicio nuevo, un experimento de precios, una rutina que el equipo reordena cada mes. La automatización fija los pasos en software, y cada cambio posterior es un cambio que se paga.

**La prueba:** cuente cuántas veces cambiaron los pasos en los últimos 6 meses. Más de dos veces significa que hay que esperar.

![Grabado de una veleta en forma de flecha que gira sobre la cumbrera de un tejado de pizarra](./1.webp)

**En su lugar:** hágalo a mano y tome notas. Un proceso que lleva 3 meses funcionando igual se ha ganado su automatización.

### 3. Demasiado dependiente del criterio

Poner precio a un trabajo fuera de lo común, elegir entre dos candidatos, decidir si a un cliente que paga tarde se le da más plazo. El trabajo parece una serie de pasos, y en realidad es una decisión tomada desde la experiencia.

**La prueba:** pida a dos personas con experiencia que escriban la regla. Si escriben reglas distintas, o la respuesta honesta es “depende”, no hay regla que automatizar.

**En su lugar:** automatice la preparación. Un sistema puede reunir el historial, los números y los documentos en una página, para que la persona decida en 2 minutos en vez de 20. La decisión sigue siendo de la persona.

También hay un lado legal. En la UE, el artículo 22 del [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj), el reglamento de protección de datos, da a las personas el derecho a no ser objeto de una decisión basada únicamente en el tratamiento automatizado cuando esa decisión tiene efectos jurídicos sobre ellas o las afecta de forma igualmente significativa. Revise las normas vigentes o consulte a un abogado antes de que un sistema decida algo sobre una persona.

### 4. Demasiado caro cuando sale mal

Pagar a proveedores, enviar un correo a toda la lista de clientes, borrar registros, presentar algo ante una autoridad. Una persona comete este tipo de error una vez. Un sistema lo repite en cada registro del lote.

**La prueba:** pregunte cuánto cuesta una ejecución equivocada y si se puede deshacer. Si las respuestas son “mucho” y “no”, la automatización completa no es la forma adecuada.

**En su lugar:** automatice hasta el último paso. El sistema prepara el lote de pagos o el borrador, y una persona lo mira y presiona el botón. Añada también límites: un importe máximo, un número máximo de destinatarios.

### 5. Ya está roto

Si un proceso produce errores, retrabajo y discusiones cuando lo llevan personas, el software producirá los mismos errores antes. Automatizar un desorden da un desorden más rápido.

**La prueba:** pida a 3 personas que hacen el trabajo que describan los pasos, por separado. Tres descripciones distintas significan que todavía no hay proceso, solo costumbres.

![Grabado de un montón enredado de cabos de barco sobre un muelle de piedra](./2.webp)

**En su lugar:** acuerden una sola forma, háganlo a mano durante un mes y después cuenten las horas. Cómo contarlas lo describo en [cómo medir un proceso antes de automatizarlo](/es/blog/measure-process-before-automation).

### 6. No hace falta

El informe semanal que nadie abre. La aprobación que siempre se concede. La segunda carga de los mismos datos en una hoja de cálculo, heredada de cuando no se confiaba en el sistema principal.

**La prueba:** pregunte quién usa el resultado y qué haría sin él. Si nadie sabe decirlo, pause el paso durante 2 semanas, con el visto bueno de su responsable, y vea quién pregunta.

**En su lugar:** elimínelo. Cero horas es mejor que el 70% de las horas.

### 7. Demasiado personal

La queja de un cliente de muchos años. Una mala noticia sobre un retraso. El agradecimiento después de un pedido grande. Esos momentos sostienen la relación, y el cliente nota quién escribió.

**La prueba:** pregunte si al cliente le molestaría saber que no intervino ninguna persona. Si la respuesta es sí, lo hace una persona.

**En su lugar:** automatice el recordatorio y deje el mensaje a la persona. El sistema detecta el momento y le pone una tarea delante a la persona adecuada.

La primera respuesta a una consulta nueva es el caso contrario. Ahí una confirmación automática inmediata ayuda, como explico en el artículo sobre [la velocidad de respuesta a un lead](/es/blog/speed-to-lead), porque el cliente quiere saber que el formulario funcionó.

## Qué hacer en su lugar

Hay tres herramientas más baratas que un desarrollo, y funcionan en un orden fijo.

1. **Eliminar.** Quite los pasos que nadie necesita.
2. **Simplificar.** Menos pasos, menos traspasos, un solo lugar para los datos.
3. **Usar plantillas.** Una lista de comprobación, una respuesta guardada, un documento con los huecos marcados, una hoja de cálculo con las fórmulas ya puestas.

Cada paso abarata el siguiente. Un proceso de 12 pasos se queda en 7, los 7 reciben una lista de comprobación, y lo que queda por automatizar es más pequeño y más claro que aquello con lo que empezó. A veces no queda nada, y ese también es un buen resultado.

| Tipo | La prueba | En su lugar |
| --- | --- | --- |
| Poco frecuente | Menos de unas 20 horas al año | Lista de comprobación |
| Cambiante | Los pasos cambiaron más de dos veces en 6 meses | A mano, con notas |
| Criterio | Dos personas escriben reglas distintas | Automatizar la preparación |
| Errores caros | Una ejecución equivocada no se puede deshacer | Borrador del sistema, aprobación de una persona |
| Roto | Tres personas describen tres procesos | Acordar, hacer, medir |
| No hace falta | Nadie sabe nombrar a quien usa el resultado | Eliminar |
| Personal | Al cliente le molestaría | Recordatorio a una persona |

Si todavía está buscando candidatos, la lista de comprobación “Adónde se van las horas”, en el [Lab](/es/lab), enumera diez lugares donde los equipos pequeños pierden tiempo en trabajo manual.

## La tabla de puntuación

Para un veredicto rápido, puntúo un proceso con 5 preguntas, de 0 a 2 cada una.

| Pregunta | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Frecuencia: ¿cada cuánto se hace? | Unas pocas veces al año | Cada mes | Cada semana o cada día |
| Estabilidad: ¿cambiaron los pasos en 6 meses? | Más de dos veces | Una o dos veces | No |
| Reglas: ¿escribirían dos personas la misma regla? | No | En la mayoría de los casos | Sí |
| Errores: ¿se puede deshacer una ejecución equivocada? | No, y sale caro | Con esfuerzo | Fácilmente |
| Estado: ¿funciona cuando se hace a mano? | No | En general | Sí |

El total es sobre 10. De 8 a 10, haga la cuenta del retorno y pase al desarrollo. De 5 a 7, arregle primero la fila débil o automatice solo la parte basada en reglas. Con 4 o menos, elimine, simplifique o use plantillas.

![Grabado de una diana de paja para tiro con arco sobre un soporte, con tres flechas clavadas](./3.webp)

Una fila tiene veto. Un 0 en errores significa que una persona se queda en el último paso, diga lo que diga el total.

## Un ejemplo con números inventados

Tome una empresa con 3 candidatos y puntúe cada uno.

**Actualización anual de la lista de precios.** 2 personas dedican 16 horas cada una, una vez al año. Son 32 horas al año, o 32 ÷ 12 = 2.67 horas al mes. A $30 la hora, el ahorro es 2.67 × $30 = $80 al mes. Un desarrollo de $3,500 se recupera en 3,500 ÷ 80 = 44 meses.

**Carga de pedidos del correo al CRM.** Es el ejemplo del artículo sobre el retorno: 3 × 10 × 4.33 × 0.7 = 90.9 horas al mes, $2,273 a $25 la hora, y un sistema de $6,000 recuperado en 2.6 meses.

**Aprobación de descuentos.** 1 gerente dedica 3 horas a la semana, y como mucho el 30% es rutina: 1 × 3 × 4.33 × 0.3 = 3.9 horas al mes. A $50 la hora son $195 al mes. Un desarrollo de $4,000 se recupera en 4,000 ÷ 195 = 20.5 meses.

| Proceso | Frecuencia | Estabilidad | Reglas | Errores | Estado | Puntuación | Recuperación | Veredicto |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lista de precios | 0 | 2 | 2 | 1 | 2 | 7 | 44 meses | Lista de comprobación |
| Carga de pedidos | 2 | 2 | 2 | 2 | 1 | 9 | 2.6 meses | Automatizar |
| Descuentos | 2 | 1 | 0 | 1 | 2 | 6 | 20.5 meses | Preparar los datos, decide una persona |

La lista de precios saca un 7 y aun así no pasa, porque las horas no están. Los descuentos se hacen cada semana y fallan en las reglas. Ni la puntuación ni la cuenta bastan por sí solas.

## Lo que esta lista deja fuera

Los umbrales son mis reglas prácticas. Veinte horas al año y dos cambios en 6 meses son puntos desde los que empezar a hacer preguntas, y sus números pueden quedar un poco a un lado o al otro.

Los procesos también cambian de tipo. Una rutina cambiante se asienta, una tarea poco frecuente pasa a ser semanal cuando la empresa crece. Yo volvería a puntuar la misma lista cada 6 meses.

![Grabado de un reloj de sol de piedra sobre un pedestal, con hiedra que trepa por su base](./4.webp)

La IA ha movido la línea en un tipo de trabajo. Leer texto libre, como clasificar el correo entrante o sacar valores de las facturas, antes necesitaba a una persona y ahora se puede automatizar con un paso de revisión, como en [el procesamiento de documentos con IA](/es/blog/ai-document-processing). La decisión del final no se ha movido. Si dos personas no logran ponerse de acuerdo en la regla, un modelo tampoco puede seguirla.

La cuenta usa el volumen de hoy y solo cuenta horas. Un plan que va a triplicar los pedidos el año que viene, o la obligación de guardar un registro de cada paso, pueden justificar un desarrollo que los números solos rechazarían.

## Una regla de decisión

Automatice cuando se cumplan tres cosas a la vez: el plazo de recuperación es inferior a un año, la puntuación es 8 o más y no hay veto.

Si el plazo de recuperación supera los dos años o la puntuación es 4 o menos, haga lo barato y vuelva a puntuar el proceso en 6 meses. En el medio, automatice la parte basada en reglas y deje el resto a una persona.

## Preguntas frecuentes

### ¿Qué procesos no conviene automatizar?

Los que son demasiado poco frecuentes para ahorrar horas, los que siguen cambiando, los que dependen del criterio, los que salen caros si fallan, los que ya están rotos, los innecesarios y los personales. Cada uno tiene una prueba sencilla, y la mayoría tiene un arreglo más barato que el software: una lista de comprobación, un proceso más simple o eliminarlo.

### ¿Vale la pena automatizar una tarea que hago una vez al mes?

Normalmente no con un desarrollo a medida. Una tarea mensual de 2 horas son 24 horas al año. A $30 la hora son $720, así que un sistema de $3,500 necesitaría casi 5 años para recuperarse. Una plantilla o una lista de comprobación se hace en una hora y quita la mayor parte del esfuerzo.

### ¿Debo arreglar un proceso antes de automatizarlo?

Sí. El software repite los pasos que usted le da, incluidos los equivocados. Acuerde una sola forma de hacer el trabajo, hágalo a mano el tiempo suficiente para confiar en ella y solo entonces automatice.

### ¿Puede la IA automatizar decisiones que requieren criterio?

Puede prepararlas bien: reunir los hechos, resumir el historial y sugerir una opción. Yo dejaría la decisión a una persona siempre que afecte a un cliente, a un empleado o a una suma grande, y donde la ley exija intervención humana.

## El siguiente paso

Ponga los números de su propio candidato en la [calculadora de retorno](/es/lab#roi) y después puntúelo con la tabla de arriba antes de fiarse del resultado.

---
title: "Medir la automatización tras el lanzamiento: qué números mirar"
description: "Compruebe si una automatización en marcha se paga: una línea de base, seis números, un informe mensual de una página y la decisión de corregir, ampliar o parar."
date: 2026-08-29
tags: [Automatización, ROI]
keywords: ["medir el ROI de la automatización", "KPI de automatización", "métricas de automatización", "informe de resultados de una automatización", "línea de base de un proceso"]
cover: ./cover.webp
coverAlt: "Grabado de un velero en el mar mientras un marinero suelta el cordel de la corredera"
---

Una automatización que funciona todavía no es una automatización que se paga. El retorno que usted calculó antes del desarrollo era una estimación, y la única forma de convertirlo en un hecho es medir después del lanzamiento. Este artículo da los seis números que hay que vigilar, la línea de base con la que se comparan y un informe de una página que cada mes termina en una decisión.

## El paso después del lanzamiento

Mi framework tiene seis pasos: Discover, Identify, Design, Build, Optimize y Scale. Casi toda la atención se la lleva Build. Optimize es el paso en el que se mide el sistema y se arregla lo que no rinde, y es ahí donde el dinero prometido en Design aparece o no aparece.

La razón es simple. Antes del desarrollo usted tuvo que suponer qué parte de la tarea asumiría el sistema y cómo trabajaría la gente con él. [La fórmula de retorno](/es/blog/automation-payback) lo dice abiertamente: pide una parte automatizable, y para tareas basadas en reglas, con documentos y carga de datos, sugiere un 60-80%. Después del lanzamiento ya no necesita la suposición. Puede contar.

Un constructor de barcos trabaja igual. Nadie conoce la velocidad real de un barco el día en que se desliza al agua. Se mide en el mar, con un cordel y un reloj, y se anota en el cuaderno de bitácora cada día a partir de entonces.

## La línea de base antes del lanzamiento

Una línea de base es el mismo conjunto de números, medido en el proceso antiguo, el manual. Sin ella, toda cifra posterior queda en el aire: 50 horas al mes dedicadas a revisión no significan nada hasta que usted sabe que la tarea antes llevaba 130.

Mídala durante 2 semanas antes de que empiece el desarrollo y anote 5 cosas:

1. Cuántas tareas llegan por semana: pedidos, facturas, consultas.
2. Cuántos minutos dedica una persona a una tarea.
3. Cuánto espera una tarea desde que llega hasta que queda hecha.
4. Cuántas tareas contienen un error que se descubre más tarde.
5. Cuánto cuesta una hora del tiempo de esa persona, con impuestos y gastos generales.

Los detalles están en mi artículo sobre [cómo medir un proceso antes de automatizarlo](/es/blog/measure-process-before-automation).

![Grabado de un reloj de bolsillo de latón abierto junto a un reloj de arena sobre una mesa](./1.webp)

Si el sistema ya está en marcha y nadie midió, reconstruya la línea de base. Los registros antiguos le dan el volumen y el tiempo de espera. Para los minutos por tarea, pida a una persona que haga 20 tareas a la antigua y cronométrelas. Una línea de base aproximada es mucho mejor que ninguna.

## Los seis números

Cada número responde a una pregunta sobre el sistema. Juntos caben en una tabla.

| Número | Cómo se obtiene | Qué le dice |
|---|---|---|
| Horas realmente ahorradas | Horas de la línea de base menos las horas que la gente sigue dedicando | Si el ahorro es real |
| Parte resuelta sin una persona | Tareas terminadas sin intervención humana ÷ tareas que recibió el sistema | Cuánta revisión queda |
| Tasa de error y de corrección | Resultados erróneos en una muestra auditada, y tareas revisadas que una persona cambió | Si la calidad se mantuvo |
| Tiempo hasta completar | Desde la llegada hasta que queda hecha, el típico y el más lento | Lo que nota el cliente |
| Costo de funcionamiento por tarea | Facturas mensuales ÷ tareas | Si el ahorro sobrevive a las facturas |
| Adopción | Tareas enviadas por el sistema ÷ todas las tareas | Si el equipo lo usa |

**Horas realmente ahorradas.** Cuente las horas que la gente sigue dedicando: a revisar lo que el sistema marca, a corregir sus errores y a hacer tareas a la antigua. Réstelas de la línea de base. No tome el ahorro de un panel que multiplica “tareas procesadas” por un número supuesto de minutos. Eso es otra vez la estimación, con otro disfraz.

**Parte resuelta sin una persona.** Algunas tareas pasan directamente. Otras van a una persona porque el sistema no está seguro o porque las reglas exigen una comprobación. Es la parte automatizable de la fórmula, ahora medida. Expliqué en [la regla del 60-80%](/es/blog/human-in-the-loop) por qué rara vez llega al 100% y por qué no conviene empujarla hasta ahí.

**Tasa de error y de corrección.** Son dos números. La tasa de corrección es la parte de las tareas revisadas que una persona cambió. La tasa de error es la parte de las tareas no revisadas que estaban mal, y la única forma de conocerla es auditar cada mes una muestra al azar. Un error que nadie buscó no se cuenta, así que un sistema sin auditoría siempre muestra cero.

![Grabado de un estuche de caoba con seis indicadores de esfera de latón y las agujas en ángulos distintos](./2.webp)

**Tiempo hasta completar.** Mida el tiempo transcurrido desde la llegada hasta que la tarea queda hecha, no el tiempo de trabajo. Mire la tarea típica y la más lenta de cada 10, porque las lentas son las que producen las quejas.

**Costo de funcionamiento por tarea.** Sume las facturas mensuales de uso de IA, software y hosting, más cualquier mantenimiento de pago, y divida entre el número de tareas. Desglosé estas facturas en [el costo real de automatizar con IA](/es/blog/ai-automation-costs).

**Adopción.** Es la parte de todas las tareas que llega a pasar por el sistema. La gente esquiva las herramientas en las que no confía, y una tarea hecha a la antigua no ahorra nada. Una adopción baja parece en los totales un fallo técnico, y suele ser uno humano.

## De dónde salen los números

Hay tres fuentes, y la primera es el registro del propio sistema. Debería tener una fila por tarea: cuándo llegó, cuándo terminó, si se hizo automáticamente, se envió a una persona o falló, y si la persona cambió el resultado. Pida este registro cuando se construya el sistema. Añadirlo después cuesta más, y sin él la mayoría de los seis números no se pueden contar.

La segunda fuente son las facturas, que dan el costo de funcionamiento. La tercera es una muestra corta de tiempos: durante unos días al mes, la gente anota los minutos que dedica a la revisión y a las tareas hechas a mano. Nadie lleva una hoja de horas durante un año entero, y nadie tiene por qué.

## Un ejemplo con números inventados

Tome la empresa del artículo sobre el retorno. Sus 3 ejecutivos dedican 10 horas a la semana cada uno a copiar pedidos del correo a un CRM, a $25 la hora. El plan suponía una parte automatizable del 70%: 91 horas y $2,273 ahorrados al mes, y un desarrollo de $6,000 recuperado en 2.6 meses.

La línea de base es 3 × 10 × 4.33 = 129.9 horas al mes para 1,300 pedidos, o unos 6 minutos por pedido. Este es el mes 2 después del lanzamiento:

- Llegaron 1,300 pedidos y 1,100 pasaron por el sistema. Adopción: 1,100 ÷ 1,300 = 85%.
- 660 se terminaron sin una persona. Parte: 660 ÷ 1,100 = 60%.
- 440 se enviaron a revisión, a 4 minutos cada uno: 1,760 minutos.
- 200 se cargaron a la antigua, a 6 minutos cada uno: 1,200 minutos.
- Una auditoría de 30 pedidos automáticos llevó 60 minutos y encontró 1 error.
- Las facturas de uso de IA, software y hosting sumaron $210.

La gente dedica ahora 1,760 + 1,200 + 60 = 3,020 minutos, que son 50.3 horas. Las horas realmente ahorradas son 129.9 − 50.3 = 79.6, que valen 79.6 × $25 = $1,990. Después de las facturas, el ahorro neto es de $1,780 al mes.

El plazo de recuperación real es $6,000 ÷ $1,780 = 3.4 meses, frente a los 2.6 del plan. El costo de funcionamiento por tarea es $210 ÷ 1,100 = $0.19, frente a $2.50 por 6 minutos del tiempo de un ejecutivo.

![Grabado de un haz de palos de cuenta con muescas, atados con un cordel, junto a un cuchillo pequeño](./3.webp)

Así que el sistema se paga, un poco más despacio de lo previsto, y el informe muestra dónde está la diferencia. Los 200 pedidos que no pasan por el sistema cuestan 20 horas al mes, o $500. De los 440 pedidos revisados, la gente cambió 132 y aprobó 308 tal como estaban, así que la regla de revisión es demasiado cautelosa. Pasar la mitad de esos 308 a automático ahorraría 154 × 4 = 616 minutos, unas 10 horas.

La auditoría pide cuidado. 1 error en 30 es el 3.3%, pero una muestra de 30 es demasiado pequeña para distinguir un 3% de un 1%. El mes que viene deberían ser 100 pedidos.

Eso le deja al mes que viene dos trabajos, en este orden: averiguar por qué 200 pedidos esquivan el sistema, y después aflojar la regla de revisión y vigilar la tasa de error mientras se hace.

## El informe mensual de una página

El informe es una página con la misma distribución todos los meses:

- Una tabla con los seis números en filas y cuatro columnas: línea de base, plan, mes pasado, este mes.
- El ahorro neto en dinero: horas ahorradas × costo por hora, menos las facturas.
- Tres líneas de texto: qué cambió, qué se rompió, qué decidió usted.

Llenarlo debería llevar menos de una hora. Si lleva más, al registro le falta algo. La última línea es la que más importa, porque un informe sin decisión no cambia nada.

Envíelo al dueño y a la persona que lleva el proceso. Manténgalo mensual durante los primeros 6 meses, y pase a trimestral cuando los números dejen de moverse.

## Lo que los números no incluyen

Las horas ahorradas no son dinero en el banco. En el ejemplo, a nadie le bajó el sueldo en $1,990. El ahorro se vuelve real solo cuando las horas liberadas van a trabajo que no se estaba haciendo, así que pregunte qué hacen ahora los ejecutivos con ellas.

El primer mes tiene mucho ruido. La gente está aprendiendo, las reglas se están ajustando y se corrigen fallos pequeños. Juzgue el sistema por los meses 2 y 3.

Un número que se convierte en objetivo se tuerce. Si al equipo se le elogia por una parte alta resuelta sin una persona, los casos dudosos dejan de ir a revisión y lo paga la tasa de error. Lea los seis juntos, nunca uno solo.

A los números también se les escapa lo que nunca ocurrió: el cliente que no se fue, el error que no se cometió. Trate el resultado como un mínimo.

## La decisión: corregir, ampliar o apagar

Todo informe termina en una de tres decisiones.

| Lo que muestra el informe | Decisión |
|---|---|
| Ahorro neto según el plan, errores iguales o inferiores a la línea de base, adopción por encima del 80% | Ampliar: pase al siguiente proceso |
| Ahorro por debajo del plan, con la causa visible en un número | Corregir: un cambio al mes, y después medir de nuevo |
| Tasa de error por encima de la línea de base 2 meses seguidos | Corregir primero: envíe más tareas a revisión hasta que baje |
| Ahorro neto todavía negativo después de 3 meses de correcciones | Apagar y volver al proceso manual |

Ampliar es el paso Scale del framework: lo que funciona pasa al siguiente proceso. Corregir se hace de cambio en cambio. Con dos cambios en el mismo mes usted no sabrá cuál movió el número.

![Grabado de una palanca de hierro de cambio de agujas de tres vías montada en un bastidor de madera](./4.webp)

Apagar es la decisión difícil, porque el desarrollo ya está pagado. Ese dinero está gastado en cualquier caso. La única pregunta que el informe puede responder es si el mes que viene es mejor con el sistema o sin él. Los volúmenes caen, un proveedor cambia un formato, un proceso desaparece, y enumeré más causas habituales en [por qué se estancan los proyectos de IA](/es/blog/why-ai-projects-stall).

## Preguntas frecuentes

### ¿Cómo se mide el ROI de una automatización una vez en marcha?

Compare las horas que la gente dedica ahora a la tarea con la línea de base, multiplique la diferencia por el costo por hora y reste las facturas mensuales. Divida el costo de desarrollo entre ese ahorro neto mensual y tendrá el plazo de recuperación real.

### ¿Qué porcentaje de tareas resueltas sin una persona es bueno?

En tareas basadas en reglas, con documentos y carga de datos, un 60-80% es un rango realista. Una parte más alta solo es buena noticia si la tasa de error auditada se mantiene igual o por debajo de la que tenía la gente a mano.

### ¿Cuánto debo esperar después del lanzamiento para juzgar una automatización?

De 2 a 3 meses completos. En el primer mes se mezclan la capacitación, los cambios de reglas y los fallos iniciales, así que dice más del lanzamiento que del sistema.

### ¿Y si nadie midió el proceso antes del lanzamiento?

Reconstruya la línea de base con registros antiguos y una muestra cronometrada de 20 tareas hechas a mano. Será aproximada, y aproximada basta para ver si el ahorro está más cerca de 80 horas al mes o de 20.

El plan era una estimación, y el informe es la respuesta. Para ver qué le hacen sus números medidos al retorno, póngalos en la [calculadora de retorno](/es/lab#roi).

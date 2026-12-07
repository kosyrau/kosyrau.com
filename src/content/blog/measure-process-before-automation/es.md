---
title: "Cómo medir un proceso antes de automatizarlo"
description: "Registre los tiempos durante una semana, calcule el costo completo por hora y estime la parte automatizable: su retorno se apoyará en datos, no en suposiciones."
date: 2026-01-09
tags: [Automatización, ROI]
keywords: ["medir un proceso antes de automatizar", "estudio de tiempos de un proceso", "costo por hora de un empleado", "calcular el ROI de la automatización", "qué proceso automatizar primero", "justificar una automatización"]
cover: ./cover.webp
coverAlt: "Grabado de un carro cargado de heno sobre una báscula puente junto a una pequeña caseta de ladrillo"
---

La fórmula de retorno de la automatización necesita 4 números, y la mayoría de la gente pone los 4 a ojo. Un dato puesto a ojo da un retorno a ojo. Este artículo muestra cómo medir cada número en más o menos una semana, con un registro de tiempos, un recibo de nómina y una muestra de casos reales.

## Los cuatro números y de dónde salen

La [fórmula de retorno](/es/blog/automation-payback) es corta.

- Horas ahorradas al mes = personas × horas por semana × 4.33 × parte automatizable.
- Dinero ahorrado al mes = horas ahorradas × costo por hora.
- Plazo de recuperación = costo de desarrollo ÷ dinero ahorrado al mes.

El 4.33 es el número de semanas de un mes promedio: 52 semanas divididas entre 12.

Cada dato tiene una suposición habitual y una fuente mejor.

| Número | La suposición habitual | Una fuente mejor | Esfuerzo |
| --- | --- | --- | --- |
| Personas | “Todo el equipo” | Los nombres de quienes tocaron la tarea esta semana | 10 minutos |
| Horas por semana | “Unas 10 cada uno” | Un registro de una semana, o un recuento de casos × una muestra cronometrada | 1 semana, unos minutos al día |
| Costo por hora | El salario del contrato | Salario más impuestos, prestaciones y gastos generales, dividido entre las horas trabajadas | 1 hora con su contador |
| Parte automatizable | “La mayor parte” | Una muestra de 50 casos reales, separados en estándar y excepción | 2 horas |

Yo parto de que cualquier número redondo es una suposición hasta que se ha registrado. “Unas 10 horas” y “alrededor del 70%” son la forma en que la gente describe una sensación. Esa sensación le ayuda a elegir qué proceso mirar. No puede decirle cuánto gastar en él.

## El registro de tiempos de una semana

Una semana es el periodo más corto que cubre un ciclo normal: lo acumulado el lunes, la calma de mitad de semana, los informes del viernes. Si la tarea tiene un pico de fin de mes, registre también esa semana y mantenga separados los 2 juegos de números.

Hay 2 formas de registrar, y la segunda suele ser la mejor.

**El diario.** Cada persona que toca la tarea anota una hora de inicio y una de fin, cada vez que la hace. Basta una hoja de papel sobre el escritorio. Esto sirve para tareas sin una unidad que se pueda contar, como responder preguntas de proveedores.

**El recuento y la muestra.** La mayoría de las tareas de oficina tienen una unidad: un pedido, una factura, una solicitud. Su sistema ya sabe cuántas se tramitaron esta semana, así que mida una muestra con un cronómetro, saque el promedio y multiplique. Esto carga menos al equipo, y nadie tiene que reconstruir el día de memoria.

![Grabado de un reloj de arena sobre un libro de cuentas cerrado con una pluma atravesada encima](./1.webp)

Unas pocas reglas mantienen honesto el registro.

1. Registre en el momento. Una anotación escrita a las 5 de la tarde es una suposición con marca de hora.
2. Incluya el trabajo que se rehace: las correcciones, los mensajes de “qué cliente es este”, la segunda mirada.
3. Dígale al equipo qué se está midiendo. Es el proceso, y las hojas pueden ser anónimas si eso ayuda.
4. Elija una semana corriente. Evite la semana de una auditoría, de un día festivo o del lanzamiento de un producto.
5. Para cada caso, anote 2 cosas más: si siguió el camino estándar, y cuándo llegó y cuándo se terminó.

La regla 5 cuesta unos segundos por caso. Más adelante le da la parte automatizable y el tiempo de espera, sin una segunda ronda de mediciones.

Si aún no ha decidido qué proceso registrar, la lista de comprobación “Adónde se van las horas”, en [el Lab](/es/lab), enumera 10 lugares donde los equipos pequeños pierden tiempo en trabajo manual.

## El costo completo por hora

El salario del contrato no es lo que le cuesta a usted una hora. Encima van los impuestos del empleador, las prestaciones y el tiempo libre pagado. Después vienen los gastos generales que carga cada persona: licencias de software, equipo, un escritorio, una parte de la dirección.

Para hacerse una idea de la escala, el Bureau of Labor Statistics de Estados Unidos informó que en junio de 2025 los empleadores privados pagaron un promedio de $45.65 por hora trabajada. Los sueldos y salarios fueron el 70.2% de esa cifra, y las prestaciones el otro 29.8% ([Employer Costs for Employee Compensation](https://www.bls.gov/news.release/archives/ecec_09122025.htm)). Con esos promedios, una hora cuesta alrededor de 1.4 veces el salario, antes de cualquier gasto general.

Su país y su empresa serán distintos. Tome las cifras reales de su contador, que es también la persona a quien preguntar por los impuestos sobre la nómina.

El cálculo cabe en una línea.

Costo completo por hora = (salario anual + impuestos del empleador y prestaciones + gastos generales por persona) ÷ horas realmente trabajadas en un año.

Las palabras “realmente trabajadas” importan. Un año a tiempo completo son 52 × 40 = 2,080 horas. Reste las vacaciones y los permisos. Con 5 semanas libres quedan 1,880 horas, y el mismo costo anual se reparte entre menos horas.

![Grabado de un juego de pesas de latón encajadas unas en otras, colocadas en un bloque de madera](./2.webp)

Una advertencia en el sentido contrario. El costo completo supone que una hora liberada vale lo que cuesta. Eso se cumple cuando la persona pasa a otro trabajo útil, o cuando usted evita una contratación. Si las horas liberadas se van a diluir en el día, sea honesto y use una cifra más baja.

## La parte automatizable

La parte que un sistema puede asumir es el número que más veces se estima por lo alto. Estímela a partir de casos, no de una descripción del proceso.

Tome 50 casos recientes. Para cada uno, haga una sola pregunta: ¿se podría haber completado siguiendo reglas escritas, sin ninguna decisión de una persona? Separe los casos en 2 montones, estándar y excepción.

Después pese los montones por tiempo, no por cantidad. Las excepciones llevan más tiempo que los casos estándar, así que el 70% de los casos suele ser menos del 70% de las horas.

Tres condiciones impiden que la estimación se vaya hacia arriba. Un caso cuenta como estándar solo si se cumplen las 3.

- **La entrada** llega en un formato digital uniforme. Un formulario web es fácil. Una foto de una nota escrita a mano no lo es.
- **Las reglas** están escritas, o la persona que hace el trabajo puede escribirlas en una página. Una regla que vive en una sola cabeza todavía no es una regla.
- **El destino** acepta datos enviados por software. Para eso hace falta una API, que es una puerta que permite a un programa enviar datos a otro, o al menos una importación de archivos.

En tareas basadas en reglas, con documentos y carga de datos, un 60-80% es una parte realista. El resto queda en manos de personas, como revisión y excepciones. Si su estimación sale por encima del 80%, vuelva a contar las excepciones.

El trabajo que consiste en leer texto libre y decidir qué hacer con él es más difícil de clasificar. Un [agente de IA](/es/blog/ai-agents-for-small-business) puede asumir una parte, y el mismo método de muestreo le dice cuánta.

## Errores y tiempo de espera

Dos mediciones más quedan fuera de la fórmula. Las dos suelen importarle más al cliente que las horas.

**Errores.** Durante la semana de registro, cuente cada caso que hubo que corregir. Anote cuánto llevó cada corrección y, cuando pueda, lo que cuesta un error que se escapa: un reembolso, una segunda entrega, una llamada de disculpa. La tasa de error es casos corregidos ÷ todos los casos.

**Espera.** El tiempo de trabajo y el tiempo transcurrido son cosas distintas. Un pedido que se carga en 4 minutos puede pasar antes 3 horas en una bandeja de entrada. Con las horas de llegada y de fin de su registro, calcule el tiempo transcurrido promedio por caso.

![Grabado de una barcaza de canal que espera bajo la compuerta de madera cerrada de una esclusa](./3.webp)

La automatización suele quitar más espera que trabajo. Un sistema no tiene pausa para comer ni otras tareas en la cola, así que un caso se atiende en el momento en que llega.

Mantenga estas 2 cifras al lado del número de retorno, no dentro de él. Son las que desempatan cuando el retorno no es ni claramente bueno ni claramente malo.

## Un ejemplo con números inventados

Tome una empresa mayorista donde 3 ejecutivos copian pedidos del correo al CRM. Cuando se les pregunta cuánto tiempo les lleva, dicen que unas 10 horas a la semana cada uno. El salario es de $25 la hora, y todos coinciden en que alrededor del 70% se podría automatizar.

Con los números supuestos, la fórmula da esto.

- Horas ahorradas: 3 × 10 × 4.33 × 0.7 = 90.93 horas al mes.
- Dinero ahorrado: 90.93 × $25 = $2,273 al mes.
- Un sistema de $6,000 recupera su costo en 2.6 meses.

Después miden durante una semana.

**Horas.** El CRM muestra 300 pedidos cargados. Una muestra cronometrada de 50 contiene 36 pedidos estándar a 2.5 minutos cada uno y 14 excepciones a 6 minutos cada una.

- La muestra: 90 + 84 = 174 minutos para 50 pedidos, o 3.48 minutos de promedio.
- La semana: 300 × 3.48 = 1,044 minutos, que son 17.4 horas para el equipo y 5.8 horas por persona.

**Costo por hora.** El salario anual es $25 × 2,080 = $52,000. Los impuestos del empleador y las prestaciones suman $15,600, y los gastos generales por persona, $4,400. El total es $72,000, y dividido entre 1,880 horas trabajadas da $38.30 la hora.

**Parte.** De los 50 pedidos, 36 son estándar, es decir, el 72% por cantidad. Por tiempo, el montón estándar son 90 de 174 minutos, es decir, el 52%.

![Grabado de un cedazo redondo para grano que retiene los granos gruesos sobre un montón de grano fino](./4.webp)

Ahora la fórmula otra vez, con datos medidos.

- Horas ahorradas: 3 × 5.8 × 4.33 × 0.52 = 39.2 horas al mes.
- Dinero ahorrado: 39.2 × $38.30 = $1,501 al mes.
- El mismo sistema de $6,000 recupera su costo en $6,000 ÷ $1,501 = 4.0 meses.

El proyecto sigue siendo un buen candidato. Pero el plazo de recuperación es de 4.0 meses, no de 2.6, y las razones ya están sobre la mesa.

La tarea le lleva a cada ejecutivo 5.8 horas a la semana, no 10. La hora cuesta $38.30, no $25. Y solo alrededor de la mitad del tiempo consiste en seguir reglas.

La distancia entre 5.8 y 10 no es descuido de nadie. Una tarea que interrumpe el día 20 veces parece mucho más grande que sus minutos.

El registro mostró 2 cosas más que la fórmula ignora. Hubo que corregir 15 pedidos, a 12 minutos cada uno, lo que suma otras 3 horas a la semana. Y el pedido promedio esperó 3 horas y 20 minutos antes de que alguien lo abriera.

## Lo que la medición no incluye

Una semana es una muestra. Un negocio estacional debería repetirla en un mes de mucho trabajo y en uno flojo.

La gente puede trabajar un poco distinto cuando sabe que la están cronometrando. Un recuento del sistema y una muestra con cronómetro están menos expuestos a esto que un diario.

La medición no dice nada de los costos de funcionamiento. El hosting y el uso de IA se restan del ahorro mensual cuando son significativos.

También trata todas las horas como iguales. Una hora ahorrada a la persona que es su cuello de botella vale más de lo que dice el costo completo. La fórmula da un mínimo, no un máximo.

## La regla de decisión

Después de la semana usted tiene números reales. Así los leo yo.

- Plazo de recuperación inferior a un año: un buen candidato. Pase al diseño.
- Plazo de recuperación superior a 2 años: automatice primero otra cosa.
- Entre 1 y 2 años: mire los errores y la espera. Si los clientes los notan, eso puede inclinar la decisión.
- Tiempo total de la tarea inferior a 5 horas a la semana: un desarrollo a medida rara vez se paga. Pruebe una herramienta ya hecha, o deje la tarea como está.
- Parte automatizable inferior al 40% por tiempo: estandarice primero la entrada y después vuelva a medir.
- No hay 2 casos iguales: el proceso no está listo. Escriba las reglas antes de comprar ningún software.

Medir primero es la parte barata de un proyecto. En mi propio framework, los 3 primeros pasos, Discover, Identify y Design, ocurren antes de escribir una sola línea de código, y una semana de registro cubre la mayor parte de los 2 primeros. La auditoría de mi [página de servicios](/es/services) es el mismo ejercicio a escala de empresa: un mapa de procesos con las fugas marcadas, y un costo y un plazo de recuperación estimados para cada paso.

## Preguntas frecuentes

### ¿Cuánto tiempo debo registrar las horas antes de automatizar un proceso?

Una semana corriente es suficiente para un proceso que se repite cada semana. Añada una segunda semana si la tarea tiene un pico de fin de mes o una temporada marcada.

### ¿Qué es el costo completo por hora?

Es lo que le cuesta a la empresa una hora de trabajo de alguien: salario más impuestos del empleador, prestaciones y gastos generales, dividido entre las horas realmente trabajadas. Con los promedios de Estados Unidos de arriba, los salarios son alrededor del 70% de la suma de salario y prestaciones, así que el costo completo queda muy por encima de la tarifa del contrato.

### ¿Qué porcentaje de un proceso se puede automatizar?

En tareas basadas en reglas, con documentos y carga de datos, un 60-80% es realista. Mídalo por tiempo en una muestra de casos reales, porque las excepciones llevan más tiempo que los casos estándar. En el ejemplo de arriba, el 72% de los pedidos era solo el 52% del tiempo.

### ¿Necesito un software de control de tiempo para medir un proceso?

No. Un recuento del sistema que ya usa, un cronómetro y una hoja de papel bastan para una semana. El software solo se gana su lugar si piensa seguir midiendo cuando la automatización ya esté en marcha.

Con los 4 números medidos, la aritmética lleva un minuto. Póngalos en la [calculadora de retorno](/es/lab#roi) y vea de qué lado del año queda.

---
title: "¿Su empresa superó las hojas de cálculo? Señales y a dónde pasar"
description: "Siete señales de que una empresa superó sus hojas de cálculo, cuatro salidas, de una hoja ordenada a una aplicación propia, y cómo migrar sin perder datos."
date: 2026-12-13
tags: [Operaciones, Desarrollo]
keywords: ["superar las hojas de cálculo", "reemplazar Excel por una base de datos", "alternativa a Excel para pequeñas empresas", "convertir una hoja de cálculo en aplicación", "pasar de Excel a un CRM", "cuándo dejar de usar Excel"]
cover: ./cover.webp
coverAlt: "Grabado de un oficinista en un taburete alto ante un pupitre cubierto de libros contables abiertos, con pilas de libros inclinadas y papeles cayendo al suelo"
---

Casi todos los sistemas que he construido empezaron como la hoja de cálculo de alguien. Es un elogio a la hoja de cálculo. Permitió a una empresa llevar un proceso antes de que nadie supiera bien en qué consistía. El problema llega después, cuando la hoja se ha convertido en el sistema sin que nadie lo decidiera.

Este artículo recoge las señales, las cuatro salidas y una forma de migrar sin perder datos ni la confianza del equipo.

## Por qué las hojas de cálculo ganan al principio

Cualquiera puede abrir una, añadir una columna en un segundo y armar un informe en una tarde. No hay proveedor, ni formación, ni contrato. Para una persona que lleva el control de una cosa, una hoja de cálculo es la herramienta correcta, y así se lo digo a los clientes.

Los límites no están donde la mayoría los busca. Una hoja de Excel admite [1,048,576 filas por 16,384 columnas](https://support.microsoft.com/es-es/excel/excel-specifications-and-limits). Google Sheets [duplicó su límite](https://workspaceupdates.googleblog.com/2026/09/doubled-cell-limits-in-google-sheets-now-generally-available.html) en septiembre de 2026, hasta 20 millones de celdas por archivo. Muy pocas empresas pequeñas se acercan a esas cifras. Chocan en cambio con los límites de las personas: varias editan un mismo archivo, copian entre archivos y confían en fórmulas que solo una de ellas entiende.

## Siete señales de que la superó

1. **Nadie está seguro de qué archivo es el bueno.** “Clientes_final_v3” está en un adjunto de correo, y alguien actualizó “Clientes_final_v2” la semana pasada.
2. **Una sola persona entiende las fórmulas.** Cuando está de vacaciones nadie toca la hoja, o alguien la toca y la rompe.
3. **Los mismos datos se escriben dos veces.** Un pedido nuevo entra en la pestaña de pedidos, luego en la de facturas y luego en el calendario de entregas.
4. **A la hoja se le pide lo que no puede hacer.** Recordatorios, estados con varios pasos, “avísame cuando esto cambie”, permisos distintos para filas distintas.
5. **La gente se pisa los cambios.** El historial de versiones existe, pero nadie lo abre hasta que hay una discusión.
6. **Hay datos sensibles en un archivo que cualquiera puede reenviar.** Sueldos, direcciones de clientes o números de documento en una pestaña, y todo el archivo a una descarga de distancia.
7. **El informe semanal es trabajo manual.** Alguien pasa la mañana del lunes copiando rangos a un resumen.

Una señal es una molestia. Con tres o más, la hoja probablemente le cuesta más de lo que le costaría un sistema.

![Grabado de una alta pila de libros contables encuadernados inclinada hacia un lado](./1.webp)

## El costo que no se ve: los errores

Los errores en las hojas de cálculo son silenciosos. Una fórmula que apunta a la fila equivocada sigue devolviendo un número, y el número parece razonable.

Raymond Panko, de la Universidad de Hawái, reunió auditorías de hojas de cálculo reales. En las auditorías de 1997 en adelante, [49 de 54 hojas](https://arxiv.org/pdf/0802.3457.pdf), es decir el 91%, tenían errores. En los experimentos de laboratorio que revisó, las personas se equivocaban en al menos el 1% al 2% de las celdas que creaban. Con esa tasa, un libro con 1,000 fórmulas tiene diez o más incorrectas.

El caso más conocido fue un formato de archivo, no una fórmula. En otoño de 2020, Public Health England dejó fuera de sus cifras [15,841 casos positivos de COVID](https://www.itnews.com.au/news/file-format-fail-behind-englands-covid-case-underreporting-554318) entre el 25 de septiembre y el 2 de octubre. Los resultados se cargaban en el antiguo formato .XLS, que se detiene en 65,536 filas, y los casos que pasaban del límite se ignoraron.

Su hoja nunca contendrá una epidemia nacional. Contendrá una factura que nunca se envió porque un filtro ocultó su fila.

![Grabado de una pluma de ave y un tintero junto a una mancha de tinta sobre una hoja pautada](./2.webp)

## Cuatro salidas

| Salida | Sirve cuando | Costo de funcionamiento | A qué renuncia |
| --- | --- | --- | --- |
| Una hoja más ordenada | De 1 a 3 personas, un proceso, el problema es la estructura | Nada nuevo | Sigue sin recordatorios, sin permisos por fila y sin un historial confiable |
| Una base de datos sin código | Hasta unas 15 personas, un proceso que aún cambia, necesidad de formularios y vistas | Un precio por usuario al mes | Límites de registros por plan, una factura que crece con el equipo |
| Software listo para la tarea | El proceso es estándar: ventas, contabilidad, inventario | Un precio por usuario al mes | Su proceso se adapta a la herramienta |
| Una aplicación propia | El proceso es su ventaja, o ninguna herramienta encaja sin una hoja al lado | Alojamiento y mantenimiento | Paga la construcción y necesita a alguien que la mantenga |

### Una hoja más ordenada

A menudo la solución más barata es la estructura. Una tabla por cada tipo de cosa (clientes, pedidos, pagos), una fila por registro, un ID en la primera columna, listas desplegables en lugar de texto libre, columnas de fórmulas protegidas y un único responsable. Muchas hojas que veo aguantan otro año después de un día así.

### Una base de datos sin código

Herramientas como Airtable parecen una hoja de cálculo pero guardan los registros de verdad: vínculos entre tablas, formularios de entrada, una vista para cada rol, un historial por registro y automatizaciones sencillas. Encajan con un proceso que todavía cambia. Revise el límite de registros del plan y el precio por puesto a medida que crece el equipo. Ambos deciden la factura del segundo año.

### Software listo

Si en su hoja vive un embudo de ventas, compre un CRM. Si viven facturas, use un programa de contabilidad. La pregunta es cuánto de su proceso cubre la herramienta. Mi método para responderla está en [construir o comprar](/es/blog/build-or-buy-software): cada paso que la herramienta no resuelve vuelve a una hoja de cálculo junto a ella.

### Una aplicación propia

Una pequeña base de datos con formularios, roles e informes, construida alrededor de su proceso. Antes era la opción cara. Con herramientas de programación con IA, una primera versión para un proceso interno lleva semanas, no meses, siempre que alguien con experiencia revise el código (vea [vibe coding para fundadores](/es/blog/vibe-coding-for-founders)). Yo elegí este camino para mi propio negocio, y las razones están en [por qué este sitio funciona con un CRM que construí yo mismo](/es/blog/building-my-own-crm).

Las oficinas de finales del siglo XIX hicieron el mismo cambio. Los libros contables encuadernados dieron paso a los ficheros y los archivadores, donde un registro podía sacarse, corregirse y volver a su sitio sin copiar el libro entero. Una base de datos es el fichero. La hoja de cálculo sigue siendo el libro.

![Grabado de un fichero de madera con un cajón abierto](./3.webp)

## Cómo elegir

Cinco preguntas ordenan la mayoría de los casos:

1. **¿Cuántas personas editan los datos cada semana?** De una a tres: ordene la hoja. Más: migre.
2. **¿El proceso es estándar?** Un embudo de ventas, la contabilidad o un listado de inventario: compre. Su propia forma de presupuestar o de planificar: una base sin código o una aplicación propia.
3. **¿Tiene que hablar con otros sistemas?** El formulario del sitio, el correo, la contabilidad, un mensajero. Revise las integraciones antes que nada.
4. **¿Cuánto cuesta un error?** Una errata en una lista interna cuesta poco. Un precio equivocado en una factura puede costar un cliente. Cuanto más caro el error, más necesita validaciones y permisos.
5. **¿Quién será el responsable?** Todo sistema necesita una persona de su lado que decida qué cambia.

## Migrar sin perder datos

1. **Congele la estructura.** Durante las semanas de la migración nadie añade columnas.
2. **Limpie una copia.** Quite duplicados, ponga fechas y teléfonos en un solo formato y separe las celdas que guardan dos cosas, como “Juan, 555-0100”.
3. **Asigne columnas a campos.** Una línea por columna: a dónde va, de qué tipo es y quién la rellena. Las columnas que nadie sabe explicar suelen estar muertas.
4. **Importe y compare.** Cargue la copia y compare recuentos y totales con la hoja: el número de clientes, la suma de facturas pendientes.
5. **Mantenga ambos dos semanas.** Los registros nuevos entran en el sistema nuevo, y la hoja queda abierta para consulta. Compare el informe semanal de los dos.
6. **Desactive la edición.** Deje la hoja en solo lectura y guárdela como archivo. Una hoja que todavía se puede editar se editará.

La mayoría de las migraciones fallan en el paso 6, no en el 4.

![Grabado de tres llaves antiguas en un aro de hierro](./4.webp)

## Un ejemplo con números inventados

Una empresa de instalaciones de 9 personas lleva sus trabajos en una hoja compartida de Google Sheets. Tres coordinadores dedican 5 horas a la semana cada uno a copiar los datos de los trabajos entre la pestaña de trabajos, la de facturas y el calendario de cuadrillas, y a revisar los cambios de los demás. Unas dos veces al mes un trabajo se pierde o se factura tarde, y el dueño calcula que cada caso cuesta $300.

El costo actual: 3 × 5 × 4.33 = 64.95 horas al mes. A $30 la hora son $1,948.50. Los errores suman 2 × $300 = $600. En total: $2,548.50 al mes.

**Opción uno: una base de datos sin código** a un precio supuesto de $25 por usuario al mes para 9 usuarios, $225 al mes, más 40 horas de configuración por parte de un coordinador. Elimina la copia pero no toda la revisión: digamos el 60% de las horas y la mitad de los errores. El ahorro es de 64.95 × 0.6 × $30 = $1,169.10, más $300 en errores, menos $225: $1,244.10 al mes. Las 40 horas de configuración cuestan 40 × $30 = $1,200 y se recuperan en el primer mes.

**Opción dos: una aplicación propia** por $9,000, con $100 al mes de alojamiento y mantenimiento. Elimina la copia, envía las facturas al programa de contabilidad y avisa de choques en el calendario: digamos el 80% de las horas y el 90% de los errores. El ahorro es de 64.95 × 0.8 × $30 = $1,558.80, más $540 en errores, menos $100: $1,998.80 al mes. El retorno llega en 9,000 ÷ 1,998.80 = 4.5 meses.

En tres años la opción uno ahorra 36 × $1,244.10 − $1,200 = $43,587.60, y la opción dos, 36 × $1,998.80 − $9,000 = $62,956.80.

La diferencia viene de la parte del trabajo que elimina cada opción, y esa parte es una estimación en los dos casos. Antes de elegir, averigüe qué parte de las 65 horas es copia y qué parte es revisión. El método está en [cómo medir un proceso antes de automatizarlo](/es/blog/measure-process-before-automation).

## Lo que un sistema nuevo no arregla

- **Un proceso que nadie acordó.** Pase un desorden a una base de datos y tendrá un desorden estructurado.
- **La falta de disciplina.** Si los coordinadores no actualizaban la hoja, tampoco actualizarán la aplicación.
- **La hoja de al lado.** Si al sistema nuevo le falta un campo que la gente necesita, en un mes aparecerá una hoja junto a él. Pida ver esa hoja y añada el campo.

## Una regla para migrar

Migre cuando se cumplan al menos tres de las siete señales y más de dos personas editen los datos cada semana. Si solo se cumplen una o dos, ordene primero la hoja. Déjela como está si es la herramienta de una sola persona y nada de lo que contiene mueve dinero ni clientes.

## Preguntas frecuentes

### ¿Cuándo debería una pequeña empresa dejar de usar Excel?

Cuando varias personas comparten la hoja y de ella dependen dinero o clientes: facturas, reservas, inventario. El límite de filas rara vez es la razón. Las versiones, la copia y los errores sí lo son.

### ¿Cuál es la mejor alternativa a las hojas de cálculo para una pequeña empresa?

Para un proceso estándar, software hecho para él, como un CRM o un programa de contabilidad. Para un proceso que todavía cambia, una base de datos sin código. Para un proceso que es su ventaja, una aplicación propia. Una hoja más ordenada es la respuesta correcta más a menudo de lo que admiten los proveedores.

### ¿Puedo convertir mi hoja de cálculo en una aplicación?

Sí. Una hoja es una buena especificación: sus columnas son los campos, sus pestañas son las tablas y sus colores suelen ser los estados. Una primera versión de una aplicación interna para un proceso lleva semanas. Deje la hoja en solo lectura durante la migración para que las dos no se separen.

### ¿Cuánto tarda pasar de hojas de cálculo a una base de datos?

Para un proceso con unos miles de filas, calcule una semana para limpiar y asignar los datos, unos días para importar y dos semanas con ambos en marcha. La importación es rápida. Lo que lleva tiempo es acordar qué significa cada columna.

## El siguiente paso

La [calculadora de retorno](/es/lab#roi) del Lab convierte “tres personas, cinco horas a la semana” en dinero en un minuto. Si la hoja es una fuga entre varias, la [Auditoría Hours-Back](/es/audit) las ubica todas y pone precio a cada solución.

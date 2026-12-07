---
title: "Documentos firmados: cómo dejar de perseguir papeles"
description: "Monte un registro de los documentos enviados a firma, con plazos, recordatorios automáticos, cotejo de escaneos y un informe semanal de quién va con retraso."
date: 2026-08-13
tags: [Documentos, Operaciones]
keywords: ["control de documentos firmados", "seguimiento de documentos enviados a firma", "reclamar documentos firmados", "recordatorios automáticos a clientes y proveedores", "control documental en contabilidad"]
cover: ./cover.webp
coverAlt: "Grabado de un pastor que cuenta ovejas a través de la puerta de un redil de piedra"
---

Las facturas, las actas y los contratos salen a firma, y una parte nunca vuelve. Nadie lo nota hasta el cierre del periodo, y entonces un contador pasa días al teléfono. Este artículo describe un sistema que sustituye la mayoría de esas llamadas: un registro, plazos, recordatorios, cotejo y un informe.

## Dónde se pierden los documentos firmados

El recorrido es siempre el mismo. Un documento se crea en el sistema contable y se envía a un cliente o proveedor por correo electrónico, por correo postal o por mensajero. La otra parte ya recibió la mercancía o el servicio, así que no tiene motivo para darse prisa. La copia firmada espera en una bandeja de entrada o sobre un escritorio.

De su lado, nadie se hace cargo de la pregunta “qué sigue pendiente”. El sistema contable sabe que el documento se emitió. No sabe si volvió una copia firmada. Ese dato está repartido entre una carpeta de papel, un buzón de correo y la memoria de un contador.

Hablo de los documentos que deben firmar las dos partes: contratos y sus anexos, notas de entrega, conciliaciones de saldos y actas. Un acta es un documento breve que firman ambas partes para confirmar que el trabajo se hizo. Es habitual en Bielorrusia y los países vecinos.

Este es el problema que hay detrás de [Vernu](/es/work/vernu), mi producto B2B para empresas de Bielorrusia, que está en desarrollo. Controla la devolución de los documentos contables firmados con plazos, recordatorios automáticos a las contrapartes, procesamiento de escaneos y cotejo de documentos. El método que sigue no depende de ningún producto, y puede empezarlo en una hoja de cálculo.

## El registro de lo pendiente

El centro del sistema es una sola lista con una fila por cada documento enviado a firma. Todo lo demás lee de esa lista o escribe en ella.

| Campo | Qué contiene | Para qué está |
|---|---|---|
| Contraparte | Nombre de la empresa y un correo de contacto | Quién recibe el recordatorio |
| Documento | Tipo, número, fecha e importe | Contra qué se coteja el escaneo devuelto |
| Enviado | Fecha y canal: correo electrónico, correo postal o mensajero | Cuándo empieza a correr el plazo |
| Fecha límite | Fecha de envío más el número de días acordado | Cuándo el documento pasa a estar atrasado |
| Estado | Enviado, recordado, escaneo recibido, original recibido, problema | En qué punto está hoy |
| Responsable | La persona encargada de su lado | Quién actúa cuando la máquina no puede |
| Último contacto | Fecha y tipo del último recordatorio | Para que nadie reclame dos veces el mismo día |

Tres reglas mantienen el registro honesto. La fila se crea en el momento del envío, y lo mejor es que se cree sola desde el sistema contable, porque una fila que se escribe después es una fila que a veces no se escribe.

Una fila solo la cierra un documento devuelto. “Prometieron enviarlo el viernes” es una nota en la fila y no un estado nuevo.

![Grabado de un casillero de madera en la pared, con unos huecos ocupados por papeles enrollados y otros vacíos](./1.webp)

Y la lista de estados se mantiene corta. Con cinco basta. Si necesita el original en papel además del escaneo, los dos estados de “recibido” muestran cuál de ellos ha llegado.

## Plazos y recordatorios

Un documento sin fecha límite nunca está atrasado, así que cada fila lleva una. Elija un plazo estándar para cada tipo de documento, por ejemplo 10 días para un acta enviada por correo electrónico y 20 días para los originales enviados por correo postal. Ayuda escribir el plazo en sus contratos, para que el recordatorio se refiera a algo que las dos partes acordaron.

Después fije una escalera de recordatorios. Yo empezaría con esta:

1. **En la fecha límite:** un recordatorio breve por correo al contacto que recibió el documento.
2. **7 días de retraso:** un segundo recordatorio, con copia al contador de la contraparte si conoce su dirección.
3. **14 días de retraso:** el caso pasa a una persona concreta de su lado, que llama por teléfono.
4. **30 días de retraso:** el caso pasa a un directivo, que decide qué se hace con ese cliente o proveedor.

Los dos primeros pasos son trabajo para una máquina. Los dos últimos son trabajo para personas, porque una llamada y una decisión comercial requieren criterio. Ese reparto sigue la regla general sobre [lo que queda en manos de personas después de automatizar](/es/blog/human-in-the-loop).

![Grabado de un reloj de arena en un armazón de madera torneada, con la mitad de la arena ya caída](./2.webp)

Unos pocos detalles deciden si los recordatorios ayudan o molestan:

- Envíe un solo mensaje por contraparte, con todos los documentos pendientes en una tabla. Un cliente con 12 documentos pendientes debe recibir 1 correo, no 12.
- Adjunte otra vez el documento y diga exactamente qué hay que hacer: firmar, escanear, responder a este correo, enviar el original por correo postal a esta dirección.
- Envíe desde una dirección que una persona o el sistema lean de verdad.
- Pare en cuanto llegue el documento. Pocas cosas irritan más a un cliente que un recordatorio sobre un documento que devolvió ayer.
- Sáltese los fines de semana y los festivos.

Los recordatorios funcionan porque son regulares y nadie tiene que acordarse de ellos. Una persona reclama cuando tiene tiempo. Un calendario reclama cada semana, con educación, con las mismas palabras.

## Escaneos devueltos y cotejo

Los documentos firmados vuelven sobre todo como escaneos: un PDF o una foto tomada con el teléfono, a menudo varios documentos en un solo archivo, a menudo con un nombre como “scan0043”. Procesarlos a mano significa abrir cada uno, averiguar qué es, encontrar su fila y marcarla. Aquí se va la mayor parte de los minutos.

La versión automatizada tiene cinco pasos.

1. **Reunir.** Todos los escaneos devueltos llegan a un solo lugar: un buzón dedicado o un enlace de carga. Las respuestas a los recordatorios también caen ahí.
2. **Leer.** La IA lee cada página y devuelve el tipo de documento, su número, su fecha, la contraparte y el importe. También indica si la zona de la firma está llena. Describí la técnica en [procesamiento de documentos con IA](/es/blog/ai-document-processing).
3. **Cotejar.** El sistema busca la fila con el mismo número, fecha y contraparte, y usa el importe como comprobación.
4. **Cerrar o escalar.** Si todo coincide, la fila se cierra y el escaneo queda adjunto a ella. Si algo no cuadra, el escaneo pasa a una persona con una nota que dice qué no cuadra.
5. **Guardar.** El archivo recibe un nombre según una regla y queda enlazado a la fila, así que “enséñeme el acta firmada” lleva segundos.

La idea de cotejar dos mitades es muy antigua. Durante siglos, el Tesoro inglés anotó cada deuda en una vara con muescas, la partió en dos y dio una mitad a cada parte. Como dice la [descripción del Science Museum](https://collection.sciencemuseumgroup.org.uk/objects/co60506/tally-sticks-medieval-exchequer-tallies), la deuda quedaba saldada cuando las mitades “coincidían”. La fila del registro y el escaneo devuelto son esas mismas dos mitades.

![Grabado de una vara de madera con muescas partida a lo largo en dos mitades que encajan](./3.webp)

La lista de excepciones debe ser explícita. Un escaneo pasa a una persona cuando ninguna fila coincide, cuando coinciden dos filas, cuando el importe es distinto, cuando falta una página, cuando la zona de la firma está vacía o cuando alguien corrigió el documento a mano. Un documento con un importe tachado nunca debe cerrar una fila por sí solo.

Si además necesita los originales en papel, el escaneo pasa la fila a “escaneo recibido”. El sobre que llega más tarde la pasa a “original recibido”, y eso lo marca una persona al recibirlo.

## El informe de quién va con retraso

El registro produce un solo informe, una vez por semana, en una página. Está ordenado por contraparte y muestra:

- cuántos documentos han pasado su fecha límite;
- la antigüedad del más viejo, en días;
- el importe total de esos documentos;
- el responsable de su lado.

Agrupe el retraso en tres tramos: hasta 14 días, de 15 a 30 días y más de 30. El primer tramo es asunto de la máquina. El tercero es una lista para un directivo.

El informe tiene más lectores que el equipo de contabilidad. Un responsable de cuenta puede mirarlo antes de una reunión con un cliente. Un director puede mirar las cinco peores líneas antes del cierre del periodo, cuando todavía hay tiempo de actuar.

También muestra patrones. Si una contraparte se retrasa todos los meses, más recordatorios no lo arreglarán, y la solución es otro acuerdo con esa empresa, por ejemplo firmar en la entrega. Y dos cifras del informe le dicen si el sistema funciona realmente: la proporción de documentos devueltos a tiempo y el promedio de días que tardan en volver.

## Un ejemplo con números inventados

Tome una empresa de servicios que envía 500 documentos al mes a firma. Dos contadores se ocupan de las devoluciones.

- El 35% no ha vuelto en la fecha límite: 500 × 0.35 = 175 documentos. Cada uno necesita al menos un recordatorio a mano, a 4 minutos: 175 × 4 = 700 minutos.
- Cada escaneo devuelto se abre, se identifica y se marca, a 2 minutos: 500 × 2 = 1,000 minutos.
- El registro se actualiza a mano, a 45 segundos por documento: 500 × 0.75 = 375 minutos.

Son 2,075 minutos, o 34.6 horas al mes. Dividido entre 4.33 semanas, son 8 horas a la semana, o 4 horas por contador.

Ahora la [fórmula de retorno](/es/blog/automation-payback). Suponga que un sistema asume el 70%: los recordatorios, las coincidencias limpias y las entradas del registro. Las llamadas, los escaneos que no cuadran y las disputas quedan en manos de personas.

- Horas ahorradas: 2 × 4 × 4.33 × 0.7 = 24.25 horas al mes.
- Dinero ahorrado a $25 la hora: 24.25 × $25 = $606 al mes.
- Un sistema de $4,000 recupera su costo en 4,000 ÷ 606 = 6.6 meses.

La fórmula no incluye los costos de funcionamiento, así que réstelos. Con $60 al mes de hosting y lectura con IA, el ahorro es de $546 y el plazo de recuperación es 4,000 ÷ 546 = 7.3 meses.

![Grabado de un pinchapapeles de latón sobre una base redonda, con una pila de notas ensartadas](./4.webp)

Las horas son la parte que se puede contar. El ejemplo deja fuera los documentos que se habrían quedado perdidos, y lo que cuesta una firma que falta cuando alguien la pide.

## Lo que un sistema de seguimiento no puede hacer

No puede obligar a una contraparte a firmar. Hace visible el retraso y regulares los recordatorios. La presión en sí es comercial: quién llama, y qué está dispuesta a retener su empresa.

No decide qué es suficiente ante la ley. Si basta un escaneo, si hace falta un sello y quién puede firmar depende del país, del tipo de documento y de su contrato. Consulte las normas vigentes con su contador o su abogado, y anote la respuesta en el registro como una regla.

No puede leerlo todo. Los escaneos borrosos, la letra manuscrita y las fotos de páginas arrugadas pasan a una persona. Puede ver que hay una firma, pero no puede decirle si la firma es auténtica.

No elimina el papel. Los originales siguen viajando por correo postal y siguen necesitando una carpeta.

Y donde las dos partes pueden usar el intercambio electrónico de documentos con una firma electrónica reconocida por la ley, esa es la mejor solución, porque el viaje de vuelta desaparece. El seguimiento es para los documentos y las contrapartes que siguen en papel y escaneos. Para el panorama más amplio del trabajo contable, vea [la IA en la contabilidad](/es/blog/ai-in-bookkeeping).

## Una regla de decisión

- **Menos de 50 documentos al mes, una persona:** una hoja de cálculo con los siete campos y una revisión de 20 minutos cada semana. Sin automatización.
- **De 50 a 200 al mes:** mantenga la hoja de cálculo como registro y automatice los recordatorios. Son la parte más barata de construir y la más útil.
- **Más de 200 al mes, o más de una persona reclamando:** un sistema completo con entradas automáticas en el registro, recordatorios y cotejo de escaneos. Compruébelo primero con la fórmula de retorno. Si se recupera en menos de un año, es un buen candidato.
- **Si los documentos que faltan solo aparecen en el cierre del periodo:** empiece por el registro, con cualquier volumen. No se puede arreglar lo que no se puede listar.

## Preguntas frecuentes

### ¿Cómo llevo el control de los documentos enviados a firma?

Lleve un solo registro con una fila por documento: contraparte, número, fecha, importe, fecha de envío, fecha límite y estado. Cree la fila cuando el documento sale, y ciérrela solo cuando la copia firmada haya vuelto. Revise una vez por semana todo lo que haya pasado su fecha límite.

### ¿Cada cuánto debo recordar a un cliente que devuelva los documentos firmados?

Una escalera que funciona es un recordatorio en la fecha límite, un segundo 7 días después, una llamada de una persona concreta a los 14 días y la decisión de un directivo a los 30. Envíe un solo mensaje por cliente con la lista de todos los documentos pendientes.

### ¿Puede la IA comprobar si un documento escaneado está firmado?

Puede leer el número, la fecha y el importe y ver si la zona de la firma está llena. Eso basta para cotejar con el registro la mayoría de los escaneos limpios. No puede confirmar que la firma sea auténtica ni que quien firmó tuviera poderes, así que todo lo dudoso pasa a una persona.

### ¿Basta con un escaneo de un documento firmado?

Depende del país, del tipo de documento y de lo que diga su contrato. A veces se acepta un escaneo, y a veces necesita el original en papel o una firma electrónica de un tipo concreto. Pregunte a su contador o a su abogado.

Cuente durante una semana sus propias horas dedicadas a las devoluciones y luego póngalas en la [calculadora de retorno](/es/lab#roi).

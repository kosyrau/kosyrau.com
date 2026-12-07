---
title: "IA en contabilidad: qué delegar y qué conservar"
description: "Qué tareas contables puede asumir la IA, cuáles siguen en manos de una persona, cómo funciona una cola de revisión y qué comprobar antes de fiarse de un producto."
date: 2026-06-28
tags: [Documentos, Automatización]
keywords: ["IA en contabilidad", "contabilidad con inteligencia artificial", "contabilidad automatizada", "procesamiento de facturas con IA", "conciliación bancaria automática", "automatización contable"]
cover: ./cover.webp
coverAlt: "Grabado de una oficina contable con una fila de escritorios altos y una caja fuerte de hierro"
---

Llevar los libros es sobre todo cuestión de reglas, lo que lo convierte en un buen candidato para la IA, y en parte de criterio, lo que lo convierte en uno arriesgado. Este artículo traza la línea entre las 2 cosas: qué delegar, qué conservar, cómo se supervisa el traspaso y qué comprobar en un producto antes de confiarle sus libros. No es asesoramiento contable. Las normas cambian de un país a otro, así que confirme los detalles con su contador.

## Dos tipos de trabajo en un solo puesto

La semana de un auxiliar contable contiene 2 tipos de trabajo muy distintos.

El primero es la transcripción. Llega la factura de un proveedor, y alguien copia el proveedor, la fecha, los importes y el impuesto en el sistema contable. Aparece un pago en el extracto bancario, y alguien busca la factura que ese pago salda. La respuesta ya está en la página, y el trabajo consiste en trasladarla.

El segundo es el criterio: si un portátil es un gasto o un activo, si un pago corresponde a este año, si un costo se puede deducir siquiera. Aquí la respuesta no está en la página. Sale de las normas, de la experiencia y, al final, de una persona que firma.

Una oficina contable del siglo XIX tenía el mismo reparto. Los escribientes copiaban asientos todo el día, y un jefe de contabilidad respondía por los libros. La IA cambia quién hace el copiado. No cambia quién responde.

Estoy construyendo [Accountant AI](/es/work/accountant-ai), una plataforma que automatiza la contabilidad de empresas en Bielorrusia: documentos fuente, movimientos bancarios, informes e impuestos. Está en desarrollo, así que lo que sigue es cómo pienso el problema, no un informe de resultados.

## Qué delegar

Cinco tareas se basan en reglas lo suficiente como para delegarlas en un sistema, cada una con una comprobación que sigue siendo humana.

| Tarea | Qué hace el sistema | Qué sigue revisando una persona |
|---|---|---|
| Leer documentos fuente | Extrae proveedor, fecha, importes, impuesto y líneas de detalle de PDF y escaneos | Los campos que el sistema marcó como dudosos |
| Conciliar movimientos bancarios | Empareja cada pago con su factura o con un costo recurrente conocido | Los pagos sin coincidencia o con varios candidatos |
| Codificar asientos | Propone la cuenta y el tratamiento fiscal a partir de asientos anteriores y de reglas | Proveedores nuevos, compras poco habituales |
| Recordatorios | Reclama según un calendario los documentos que faltan y las facturas vencidas | El tono con los clientes importantes |
| Borradores de informes | Prepara las cifras del periodo y señala los movimientos extraños | Cada número antes de que salga de la empresa |

Leer documentos es la más madura de las 5. Un modelo convierte un PDF o una foto en campos, y uno bueno le dice hasta qué punto está seguro de cada campo. Explico la técnica en [procesamiento de documentos con IA](/es/blog/ai-document-processing).

La conciliación es aritmética más paciencia. El importe, la fecha, la referencia y la contraparte cuadran o no cuadran. Muchos programas de contabilidad ya hacen una parte con reglas fijas: QuickBooks Online, por ejemplo, tiene [reglas bancarias](https://quickbooks.intuit.com/learn-support/en-us/banking/how-to-set-and-use-banking-rules-for-downloaded-transactions/00/262188) que categorizan las transacciones recurrentes. La IA extiende la misma idea a los casos que una regla fija no cubre, como un pago que salda 3 facturas.

![Grabado de una prensa de copiar de hierro fundido con manivela de tornillo y un libro encuadernado](./1.webp)

Codificar significa elegir la cuenta y el tratamiento fiscal de cada asiento. La mayoría de los asientos de una empresa se repiten: los mismos proveedores, los mismos tipos de compra. Un sistema que propone el código a partir del historial acertará en los que se repiten, y debe decirlo cuando se encuentre con algo nuevo.

Los recordatorios y los borradores de informes son los que menos inteligencia necesitan, y aun así ahorran tiempo de verdad. Otro producto mío, [Vernu](/es/work/vernu), está construido en torno a una tarea así de estrecha: seguir si los documentos contables firmados han vuelto, y recordárselo a las contrapartes cuando no. También está en desarrollo.

Un borrador de informe es útil porque es un borrador. Está listo en cuanto entran los asientos del periodo, y una persona puede dedicar su tiempo a cuestionar las cifras extrañas en lugar de reunir las corrientes.

## Qué conservar

Cuatro cosas siguen en manos de una persona, y ningún producto debería afirmar lo contrario.

**El criterio ante situaciones nuevas.** La primera vez que aparece un tipo de operación, alguien tiene que decidir cómo se trata. Después el sistema puede repetir la decisión.

**Las posiciones fiscales.** Si un costo es deducible, qué régimen se aplica, cómo tratar un servicio transfronterizo: estas decisiones tienen consecuencias legales, y las normas cambian. Un sistema puede mostrar la norma aplicable. La posición la toma una persona cualificada.

**La firma.** Cerrar un periodo y presentar un informe es declarar que las cifras son correctas. Esa declaración necesita un nombre.

**La responsabilidad.** Si las cifras están mal, las consecuencias recaen en la empresa y en las personas que la ley nombra, no en el software. Haga lo que haga un producto, el deber de llevar los libros correctamente sigue donde la ley lo pone.

![Grabado de un sello para lacre y una barra de lacre junto a un documento doblado y atado con cinta](./2.webp)

Una prueba útil para cualquier tarea suelta: pregúntese si un error podría encontrarse comparando el asiento con un documento. Si es así, la tarea se puede delegar bajo revisión. Si encontrar el error exige conocer la ley o el negocio, consérvela.

## Cómo funciona una cola de revisión

El traspaso es seguro solo si los elementos dudosos llegan a una persona. El mecanismo se llama cola de revisión, y es sencillo.

1. El sistema procesa cada documento y da a cada campo una puntuación de confianza, un número que dice hasta qué punto está seguro.
2. Los elementos que superan un umbral que usted fija pasan directamente como borradores.
3. Los que quedan por debajo, y todo lo que incumple una regla, esperan en una cola con el motivo a la vista: proveedor nuevo, total distinto de la suma de las líneas, posible duplicado.
4. Una persona abre cada elemento de la cola con el documento original junto a los campos, lo corrige o lo aprueba, y pasa al siguiente.
5. Las correcciones se recuerdan, de modo que el mismo proveedor no vuelve a caer en la cola al mes siguiente.
6. También se revisa una muestra de los elementos que pasaron directamente, para atrapar los errores cometidos con plena confianza.

El paso 6 es el que la gente se salta. Un sistema puede estar equivocado y seguro al mismo tiempo, y solo el muestreo lo descubre.

El umbral es un regulador, no un hecho. Fíjelo estricto al principio, para que se revise la mayoría de los elementos, y aflójelo a medida que el número de errores en la muestra se mantenga bajo. El principio más amplio, que se automatiza una parte realista del trabajo basado en reglas y el resto queda en manos de personas, está en [la regla del 60-80%](/es/blog/human-in-the-loop).

## Qué comprobar en un producto antes de fiarse de él

Una demo muestra el producto en su mejor día. Estos 8 puntos muestran cómo se comporta en el suyo.

- Muestra el documento original junto a cada campo extraído.
- Dice por qué un elemento está en la cola, y hasta qué punto está seguro del resto.
- Cada cambio queda registrado: quién o qué cambió qué asiento, y cuándo.
- Los periodos cerrados están bloqueados, y el sistema no puede contabilizar en ellos.
- Maneja las normas, el plan de cuentas y los formatos de informe de su país. Un producto hecho para un sistema fiscal no se traslada a otro.
- Usted puede exportar todos sus datos en un formato utilizable.
- Usted sabe dónde se almacenan los datos, quién puede leerlos y si se usan para entrenar modelos.
- Se puede probar con un mes pasado de sus propios documentos antes de comprometerse.

El último punto es la verdadera prueba.

![Grabado de dos cestas de mimbre una junto a la otra, una llena de papeles enrollados](./3.webp)

Pase un mes cerrado por el producto y compare sus asientos con los que hizo su auxiliar contable. Cuente 3 cosas: cuántos elementos pasaron directamente, cuántos de esos estaban mal y cuánto tiempo llevó vaciar la cola.

## Unos primeros 3 meses con cuidado

La confianza se construye por etapas, y un trimestre es una duración razonable para ello.

1. **Mes 1: en paralelo.** El sistema procesa cada documento mientras el auxiliar contable trabaja como antes. Al cierre del mes, compare los 2 conjuntos de asientos línea por línea.
2. **Mes 2: borradores.** Los asientos del sistema pasan a ser el punto de partida, y una persona revisa cada uno de ellos.
3. **Mes 3: muestreo.** Los elementos que superan el umbral pasan con una muestra del 10%, y solo la cola recibe atención completa.

Dígale pronto al auxiliar contable qué cambia en su trabajo. La persona que antes tecleaba ahora revisa, y sabe mejor que nadie dónde escondía sus excepciones el proceso antiguo. De sus correcciones aprende el sistema.

Una advertencia: no cambie de sistema contable y añada IA en el mismo trimestre. Si los números no coinciden, no sabrá qué cambio lo causó.

## Un ejemplo con números inventados

Tome una empresa mayorista inventada con 400 facturas de proveedores al mes y un auxiliar contable que dedica 20 horas a la semana al registro y a la conciliación.

Primero la cola. Digamos que el sistema está seguro del 85% de las facturas: 400 × 0.85 = 340 pasan directamente y 60 esperan revisión. A 2 minutos cada una, la cola lleva 60 × 2 = 120 minutos.

Una muestra del 10% del resto son 34 facturas a 1 minuto cada una, es decir, 34 minutos. La revisión suma 154 minutos al mes, algo más de 2.5 horas.

A mano, a 4 minutos por factura, las mismas 400 llevan 1,600 minutos, unas 27 horas.

Ahora el retorno, con la fórmula de [cómo calcular el retorno de la automatización](/es/blog/automation-payback). Suponga que el tiempo del auxiliar contable cuesta $30 la hora y que el 70% del trabajo de registro y conciliación se puede automatizar.

- Horas ahorradas: 1 × 20 × 4.33 × 0.7 = 60.6 horas al mes.
- Dinero ahorrado: 60.6 × $30 = $1,818 al mes.
- Menos un costo de funcionamiento de $250 al mes: $1,568.
- Un costo único de configuración de $3,000 se recupera en $3,000 ÷ $1,568 = 1.9 meses.

El auxiliar contable no desaparece en este ejemplo. Unas 60 horas al mes pasan de teclear a comprobar, reclamar y hacer el trabajo de cierre de mes.

## Lo que la IA no puede hacer aquí

No puede procesar un documento que nunca recibió. Los papeles que faltan son un hueco que ningún modelo puede rellenar.

No puede saber lo que no le dijeron. Un acuerdo verbal, un contrato que cambia a mitad de año, una compra privada del dueño con la tarjeta de la empresa: eso requiere una persona que conozca el negocio.

![Grabado de una pesada caja de caudales de hierro con una llave en la cerradura](./4.webp)

Puede estar equivocada y segura a la vez. Un modelo de lenguaje a veces produce un valor verosímil que no está en la página, y por eso cada cifra debe poder rastrearse hasta un documento fuente.

Y no puede seguir por sí sola los cambios de normas. Alguien tiene que hacerse cargo de actualizar reglas, tasas y formularios de informe cuando cambia la ley.

## Una regla de decisión

Delegue una tarea cuando tenga mucho volumen, se repita de un mes a otro y cada resultado se pueda comprobar con un documento fuente. Empiece por la lectura de documentos y la conciliación bancaria, y mantenga estricto el umbral de la cola durante los primeros 3 meses.

Conserve una tarea cuando fije una posición fiscal, cierre un periodo o suceda por primera vez.

Si un producto no puede mostrar la fuente junto a la cifra, o no se puede probar con un mes pasado de los suyos, no le delegue nada.

## Preguntas frecuentes

### ¿Puede la IA reemplazar a un auxiliar contable o a un contador?

No. Puede asumir la mayor parte del tecleo y de la conciliación, lo que cambia el trabajo de introducir datos a comprobarlos. El criterio, las posiciones fiscales y la firma siguen en manos de una persona cualificada, y también la responsabilidad legal.

### ¿Es la contabilidad con IA lo bastante precisa como para fiarse?

Con documentos limpios y repetitivos puede ser muy precisa, y con los poco habituales cometerá errores. La precisión con sus propios documentos es la única cifra que importa, así que pruebe con un mes pasado y cuente los errores. La confianza viene de la cola de revisión y del muestreo, no del modelo por sí solo.

### ¿Qué tareas contables conviene automatizar primero?

La lectura de facturas de proveedores y la conciliación de movimientos bancarios. Las dos tienen mucho volumen y son fáciles de verificar con el original. Los recordatorios de documentos que faltan son una tercera opción barata.

### ¿Es seguro dar documentos financieros a un sistema de IA?

Depende del producto y de sus obligaciones. Pregunte dónde se almacenan los datos, quién puede acceder a ellos, si se usan para entrenar modelos y cómo se eliminan. Si maneja datos de otras personas, compruebe primero qué exigen sus normas locales de privacidad.

Puede probar usted mismo la lectura de documentos en la demo de lectura de documentos del [Lab](/es/lab).

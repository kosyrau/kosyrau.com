---
title: "Cómo elegir un modelo de IA: costo, velocidad y calidad"
description: "Elija un modelo de IA con un conjunto de prueba de sus propios casos: mida calidad, velocidad y costo por tarea, y vea cuándo basta un modelo más pequeño."
date: 2026-08-05
tags: [IA, Herramientas]
keywords: ["cómo elegir un modelo de IA", "qué IA elegir para mi empresa", "comparativa de modelos de IA", "mejor modelo de IA para empresas", "costo y calidad de los modelos de IA", "evaluación de modelos de IA"]
cover: ./cover.webp
coverAlt: "Grabado del patio de una cuadra con un caballo de tiro y un poni pequeño junto a dos carros"
---

Varias veces al año salen modelos de IA nuevos, y cada uno encabeza alguna clasificación. Una clasificación no le dice qué modelo lee bien sus facturas a un precio razonable. Este artículo da un método que sí lo dice: un pequeño conjunto de prueba con sus propios casos y tres números por cada modelo.

## Tokens y contexto en palabras sencillas

Hay dos términos que aparecen en todas las listas de precios, así que van primero.

Un token es la unidad que un modelo lee y escribe. Es un trozo de palabra: la regla práctica de OpenAI es que [un token equivale a unos 4 caracteres](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), o a tres cuartas partes de una palabra en inglés. Una carta de una página son unos cientos de tokens.

Los proveedores cobran por millón de tokens, con un precio para lo que el modelo lee (la entrada) y otro más alto para lo que escribe (la salida). Las listas de precios de [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) y [Google](https://ai.google.dev/gemini-api/docs/pricing) tienen todas esa estructura. En el momento de escribir esto, el modelo más grande de la gama de un proveedor a menudo cuesta 10 veces más por token que el más pequeño, y a veces mucho más.

El contexto, o ventana de contexto, es cuánto texto puede tener el modelo a la vista a la vez: las instrucciones que usted le da, el documento, la conversación hasta ese momento y la respuesta del propio modelo.

Piense en un escritorio. En un escritorio más grande caben más papeles. Pero el escritorio se despeja después de cada petición, así que para la siguiente hay que volver a ponerlo todo encima, y usted paga cada página cada vez.

De ahí salen dos consecuencias. Una entrada larga cuesta dinero en cada llamada, aunque la respuesta sea una sola palabra. Y un modelo no recuerda sus peticiones anteriores, a menos que su software se las vuelva a enviar.

## La tarea y el conjunto de prueba

Las clasificaciones ordenan los modelos con pruebas generales: preguntas de examen, problemas de programación, acertijos. Muestran qué modelo es fuerte en general. No muestran qué modelo es capaz de leer un escaneo torcido de la factura de su proveedor, y para eso necesita una prueba propia.

Empiece por la tarea, escrita en una frase con su entrada y su salida. “A partir de una factura de proveedor en PDF, devolver el nombre del proveedor, el número de factura, la fecha, el total y el importe del impuesto.” O bien: “A partir de un correo de un cliente, devolver una de 6 categorías y el número de pedido, si lo hay.” Si usted no puede escribir esa frase, ningún modelo la escribirá por usted.

Después reúna de 20 a 50 casos reales. Reales quiere decir tomados del trabajo del mes pasado y no escritos para la prueba. Incluya los feos en su proporción real: el escaneo torcido, el correo que es respuesta a una respuesta, el documento en un segundo idioma.

![Grabado de un juego de pesas de latón graduadas en una caja de madera hecha a medida](./1.webp)

Para cada caso, anote la respuesta correcta. Es la parte aburrida y la parte valiosa, y tiene que hacerla alguien que conozca el trabajo. El resultado es lo que los ingenieros llaman un conjunto de evaluación, y va a durar más que cualquier modelo que usted elija con él.

Por último, decida qué significa “correcto” antes de mirar ningún resultado. Para los campos extraídos de un documento, que todos los campos coincidan exactamente. Para una categoría, que sea la misma categoría. Para una respuesta escrita, use una lista corta de comprobación que evalúa una persona: responde a la pregunta, no inventa nada, el tono es el adecuado.

Fije la nota mínima en ese mismo momento. Por ejemplo: el 95% de los casos correctos, y el resto lo detecta una persona en la revisión. Escribí más sobre ese reparto del trabajo en [lo que queda en manos de las personas después de automatizar](/es/blog/human-in-the-loop).

## Tres números por cada modelo

Pase los mismos casos por dos modelos de un mismo proveedor: el más grande y uno de los pequeños. Dé a los dos las mismas instrucciones. Anote tres números.

| Número | Cómo se mide | Qué decide |
|---|---|---|
| Calidad | La proporción de casos de prueba que son correctos según su regla | Si el modelo es capaz de hacer el trabajo |
| Velocidad | Segundos desde la petición hasta la respuesta completa, en el caso típico y en el peor | Si una persona puede esperarla |
| Costo por tarea | Tokens de entrada y de salida de un caso típico, multiplicados por la lista de precios | Si su volumen es asumible |

La calidad va primero, porque una respuesta rápida, barata y equivocada tiene su propio costo. Alguien tiene que encontrarla y corregirla. Póngale precio a un error, en minutos del tiempo de una persona multiplicados por el costo por hora, y la comparación se vuelve aritmética.

La velocidad importa cuando hay una persona esperando: un cliente en un chat, un empleado que rellena un formulario. Para el trabajo que se hace en segundo plano, 2 segundos o 20 dan lo mismo.

El costo por tarea es el más pequeño de los tres números y el que más preocupa a la gente. Multiplíquelo por el volumen mensual antes de formarse una opinión. A $0.02 por documento, 2,000 documentos cuestan $40 al mes, y 2,000,000 cuestan $40,000.

![Grabado de un mazo y un pequeño martillo de joyero, uno junto al otro sobre un banco de trabajo](./2.webp)

Después lea los fallos, y no solo la puntuación. Repase cada caso en el que cada modelo se equivocó. Los fallos a menudo se agrupan: todos los escaneos, todos los correos largos, un proveedor. Un grupo es una buena noticia, porque un grupo se puede resolver con una regla.

La lectura es sencilla. Si los dos modelos aprueban, quédese con el pequeño. Si solo aprueba el grande, quédese con ese, y compruebe si unas instrucciones más claras y un ejemplo o dos hacen aprobar al pequeño.

Si ninguno aprueba, mire primero la definición de la tarea y los datos. Es poco probable que un tercer modelo salve una tarea mal definida.

## Enrutar los casos fáciles a un modelo más barato

Enrutar significa enviar cada caso al modelo más barato que pueda resolverlo. Una oficina de correspondencia hace lo mismo cuando pone las cartas ordinarias en una mesa y las certificadas en otra.

Hay dos formas sencillas de enrutar.

1. **Por una regla que se puede comprobar antes de que trabaje ningún modelo.** El tipo de documento, su longitud, su idioma, si es un escaneo. Los PDF limpios van al modelo pequeño y los escaneos van al grande.
2. **Por escalamiento.** El modelo pequeño responde primero. Después una comprobación decide si la respuesta es aceptable: están todos los campos obligatorios, el total es igual a la suma de las líneas. Las respuestas que no pasan van al modelo grande, y lo que falla allí va a una persona.

El enrutamiento añade una pieza móvil. Hay dos juegos de instrucciones que mantener y dos modelos que probar después de cada cambio. Solo compensa con volumen, y el ejemplo de más abajo muestra dónde está el límite.

![Grabado de una palanca de cambio de agujas de ferrocarril junto a dos vías que se separan](./3.webp)

Sobre la lectura de documentos en general, incluido qué hacer con los casos que ningún modelo resuelve bien, vea mi artículo sobre [el procesamiento de documentos con IA](/es/blog/ai-document-processing).

## Un plan para las actualizaciones de modelos

Un modelo se parece más a una suscripción que a una compra, porque el proveedor lo va a cambiar. Los proveedores retiran los modelos antiguos según un calendario publicado: vea las páginas de retirada de modelos de [OpenAI](https://developers.openai.com/api/docs/deprecations) y [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations). El aviso se cuenta en meses, y después de la fecha de retirada las peticiones al modelo antiguo fallan.

Cuatro hábitos lo convierten en un trámite de rutina:

1. Guarde la versión exacta del modelo en un solo ajuste, para que cambiarla sea una edición y no una búsqueda por todo el código.
2. Conserve el conjunto de prueba y vuelva a pasarlo con cada cambio de modelo o de instrucciones. Los 40 casos que eligieron el modelo ahora protegen contra una caída silenciosa de la calidad.
3. Apunte en un calendario las fechas de retirada del proveedor, con un recordatorio 2 meses antes.
4. Guarde las instrucciones y los casos de prueba en archivos de texto simples que no estén atados a un proveedor, para poder probar el modelo de otro proveedor en una tarde.

Un modelo más nuevo no es automáticamente mejor en su tarea. Puede ser mejor en promedio y peor con sus facturas, y el conjunto de prueba es la forma de averiguarlo.

## Un ejemplo con números inventados

Una empresa quiere leer las facturas de sus proveedores y pasarlas a su sistema contable, 8 campos por factura. Todos los precios y las puntuaciones de abajo son inventados.

El conjunto de prueba son 40 facturas reales: 30 PDF limpios y 10 escaneos. Un caso cuenta como correcto solo cuando coinciden los 8 campos.

| Medida | Modelo grande | Modelo pequeño |
|---|---|---|
| PDF limpios correctos | 30 de 30 | 30 de 30 |
| Escaneos correctos | 9 de 10 | 4 de 10 |
| Total de correctos | 39 de 40 (97.5%) | 34 de 40 (85%) |
| Segundos por factura | 7 | 2 |
| Costo por factura | $0.02 | $0.002 |

La empresa procesa 2,000 facturas al mes, y 500 de ellas son escaneos. Un error detectado en la revisión cuesta 5 minutos del tiempo de un auxiliar contable a $30 la hora, es decir, $2.50.

- **Todo al grande.** Modelo: 2,000 × $0.02 = $40. Errores: el 10% de 500 escaneos son 50, y 50 × $2.50 = $125. Total: $165.
- **Todo al pequeño.** Modelo: 2,000 × $0.002 = $4. Errores: el 60% de 500 escaneos son 300, y 300 × $2.50 = $750. Total: $754.
- **Con enrutamiento, los PDF al pequeño y los escaneos al grande.** Modelo: 1,500 × $0.002 + 500 × $0.02 = $13. Errores: 50 × $2.50 = $125. Total: $138.

El modelo pequeño parece 10 veces más barato y resulta 4.6 veces más caro, porque los errores cuestan más que los tokens. El enrutamiento ahorra $165 − $138 = $27 al mes, que no alcanzan para pagar un enrutador. Con este volumen la respuesta es el modelo grande para todo, y lo que hay que mejorar son los escaneos.

![Grabado de un ábaco de madera con hileras de cuentas corridas hacia un lado](./4.webp)

Ahora multiplique el volumen por 100. Con 200,000 facturas al mes, la partida del modelo es de $4,000 con todo al grande. Con enrutamiento, es 150,000 × $0.002 + 50,000 × $0.02 = $1,300. Un ahorro de $2,700 al mes justifica la pieza móvil adicional.

La velocidad nunca entró en la decisión. Las facturas se procesan en segundo plano y nadie las espera.

## Lo que la prueba no puede decirle

Una prueba de 40 casos es un instrumento tosco. Un caso equivale a 2.5 puntos porcentuales, así que 95% y 97.5% son el mismo resultado. Y 30 aciertos de 30 no demuestran que el modelo nunca falle con los PDF limpios. Muestran que los fallos son demasiado raros para aparecer en 30 intentos, así que siga contando los errores en el uso real.

La prueba cubre los casos que a usted se le ocurrió incluir, y el trabajo real traerá otros. Añada cada fallo nuevo al conjunto, y será más útil cada mes.

No cubre adónde van sus datos. Si usted puede enviar documentos de clientes a un proveedor determinado, y dónde se procesan, es asunto del contrato y de la legislación sobre privacidad. Consulte las normas vigentes, o pregunte a un profesional, antes de enviar el primer documento real.

Mide un modelo en un momento concreto. Los tiempos de respuesta cambian con la carga, y los proveedores actualizan sus modelos, y por eso la prueba se conserva y se repite.

Tampoco dice nada sobre un modelo que ejecuta acciones, como enviar correos o modificar registros. Eso necesita otro tipo de prueba y límites más estrictos.

## Una regla de decisión

1. Si la tarea no se puede escribir en una frase con una entrada y una salida, deténgase y defínala.
2. Si ningún modelo llega a su nota mínima, arregle los datos o la tarea, o deje el trabajo en manos de personas.
3. Si el modelo pequeño aprueba, úselo.
4. Si solo aprueba el modelo grande y el costo mensual del modelo está por debajo de unos $100, úselo y deje de optimizar. Su tiempo cuesta más que la diferencia.
5. Si una persona espera la respuesta, fije primero un límite de tiempo, por ejemplo 3 segundos, y elija entre los modelos que lo cumplen.
6. Añada enrutamiento solo cuando el ahorro mensual pague su desarrollo en menos de un año.

## Preguntas frecuentes

### ¿Cuál es el mejor modelo de IA para una empresa?

Ninguno en particular. El modelo que encabeza una clasificación pública puede perder frente a uno más pequeño con sus documentos. Pruebe dos o tres con 20 a 50 casos propios y deje que decidan los números.

### ¿Es suficiente un modelo de IA más barato?

Para tareas acotadas con reglas claras, como clasificar correos o extraer campos de documentos limpios, a menudo lo es. Tiende a quedarse atrás con entradas desordenadas y con tareas que exigen varios pasos de razonamiento. Pase los dos por los mismos casos y cuente.

### ¿Cuántos casos de prueba necesito?

Con 20 basta para ver una diferencia grande y para encontrar grupos de fallos. Con 50 la imagen es más estable. A partir de ahí, añada casos a medida que aparezcan fallos reales, en lugar de armar un conjunto grande por adelantado.

### ¿Qué es una ventana de contexto?

Es la cantidad de texto que un modelo puede recibir de una vez, medida en tokens: instrucciones, documentos, conversación y respuesta juntos. Todo lo que hay en ella se paga en cada petición. Los documentos más largos que la ventana hay que dividirlos o hacer primero una búsqueda en ellos, algo que expliqué en [RAG, fine-tuning o un prompt largo](/es/blog/rag-vs-fine-tuning).

Para ver cómo es la lectura de un documento en la práctica, pruebe la demo de lectura de documentos en el [Lab](/es/lab).

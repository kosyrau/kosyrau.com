---
title: "Coolify: aplicaciones en producción en un servidor alquilado"
description: "Qué hace Coolify, cómo montar un servidor alquilado con despliegue en cada push, volúmenes y copias de seguridad, y cuándo conviene una plataforma gestionada."
date: 2026-11-06
tags: [Desarrollo, Herramientas]
keywords: ["Coolify", "alojamiento propio con Coolify", "Coolify o Vercel", "PaaS autoalojado", "desplegar una aplicación Docker en un VPS", "alternativa a Heroku"]
cover: ./cover.webp
coverAlt: "Grabado de un molino de agua junto a un río con una figura en la compuerta"
---

Toda aplicación que usted lanza necesita un lugar donde funcionar. Lo habitual es elegir entre una plataforma gestionada que cobra por cada aplicación y un servidor desnudo que espera que usted sea administrador de sistemas. Coolify queda entre los dos, y este artículo explica qué hace, cómo montaría yo un servidor alquilado para producción, cuánto cuesta y cuándo no conviene hacerlo.

## Qué es Coolify

[Coolify](https://coolify.io/docs/get-started/introduction) se describe a sí mismo como una plataforma de código abierto y autoalojable para desplegar y gestionar aplicaciones, bases de datos y servicios. Dicho de forma sencilla, es un panel de control que usted instala en un servidor que alquila, y hace el trabajo rutinario que de otro modo haría por usted una empresa de hosting.

Un servidor aquí es una computadora en un centro de datos que se alquila por mes. Por sí solo es una máquina vacía con una línea de comandos. Coolify le pone un panel en el navegador, donde usted conecta un repositorio de código, presiona desplegar y obtiene un sitio web que funciona con HTTPS, el candado de la barra de direcciones.

La imagen que uso es la de un edificio alquilado. Una plataforma gestionada es una oficina con servicios: todo está hecho y el precio es por escritorio. Un servidor desnudo es un local vacío con un juego de llaves. Coolify es un conserje que usted instala en el local vacío, uno que sabe dejar entrar a los inquilinos, cambiar las cerraduras y mantener las luces encendidas.

A un dueño le importan dos detalles. Coolify es gratis cuando lo aloja usted mismo, así que solo paga el servidor. Y sus aplicaciones no dependen de él para seguir en pie: según su documentación, lo que usted desplegó sigue funcionando aunque el panel de Coolify se caiga.

## Qué reemplaza

El propio sitio de Coolify lo presenta como una alternativa a Vercel, Heroku, Netlify y Railway. Esas son plataformas gestionadas: usted les entrega su código, ellas lo ejecutan y usted nunca ve un servidor.

Las plataformas gestionadas son buenos productos. Se arranca rápido con ellas y cubren los turnos de noche. A cambio, la factura crece con cada aplicación, cada base de datos y cada usuario adicional.

Coolify reemplaza la capa de la plataforma y le deja a usted el servidor. Se hace cargo de estas tareas:

- construir su aplicación a partir del código del repositorio;
- publicar una versión nueva sin que nadie entre al servidor;
- emitir y renovar los certificados HTTPS;
- dirigir cada dominio a la aplicación correcta;
- guardar la configuración y los secretos, como las claves de API;
- mostrar los registros y el historial de despliegues;
- ejecutar las bases de datos y programar sus copias de seguridad.

No reemplaza a la persona que decide qué hacer cuando el disco está lleno. Esa parte sigue siendo suya, y vuelvo a ella más abajo.

![Grabado de un aro de llaves de hierro colgado de un gancho junto a un candado](./1.webp)

Este sitio está desplegado así. El código vive en GitHub, Coolify lo construye a partir de un Dockerfile, Cloudflare está delante, y cada push a la rama principal publica una versión nueva.

## El montaje, pieza por pieza

Un montaje de producción en un solo servidor tiene siete partes. Ninguna es exótica, y cada una responde a una pregunta sencilla.

1. **Un servidor.** Alquile un servidor Linux a cualquier proveedor. La [guía de instalación](https://coolify.io/docs/get-started/installation) indica como mínimo 2 núcleos de CPU, 2 GB de memoria y 10 GB de disco libre, y advierte que hay que vigilar los recursos cuando las aplicaciones se construyen en la misma máquina. Yo tomaría más que el mínimo, porque las construcciones y las aplicaciones en marcha lo comparten.
2. **El propio Coolify.** La instalación es un solo script que usted ejecuta en el servidor. Cuando termina, abre el panel en un navegador y crea la cuenta de administrador. Hágalo de inmediato: la guía advierte que quien llegue primero a la página de registro se convierte en el administrador.
3. **Un dominio.** Apunte su dominio al servidor con un registro DNS. El DNS es la libreta de direcciones de internet: les dice a los navegadores qué máquina responde por su nombre.
4. **Cloudflare delante.** Con un registro en modo proxy, [Cloudflare se sitúa entre sus visitantes y su servidor](https://developers.cloudflare.com/dns/proxy-status/) y responde con sus propias direcciones en lugar de las de usted. Los archivos estáticos se pueden guardar en caché cerca del visitante, y una avalancha de tráfico basura se topa primero con Cloudflare. Elija el ajuste que además cifra y verifica el tramo entre Cloudflare y su servidor.
5. **Una construcción con Docker.** Un contenedor es una caja sellada que guarda su aplicación y todo lo que necesita para funcionar. Un Dockerfile es la receta de esa caja, y se guarda en el repositorio junto al código. Coolify puede desplegar desde un repositorio Git, un Dockerfile, un archivo Docker Compose o una imagen ya construida. El Dockerfile es mi opción por defecto, porque la misma receta produce la misma caja en una laptop y en el servidor.
6. **Despliegue en cada push.** Conecte el repositorio mediante la integración de Coolify con GitHub y active el despliegue automático. A partir de ahí, enviar un cambio a la rama principal inicia una construcción y sustituye la versión en marcha. Nadie entra al servidor para publicar.
7. **Volúmenes y copias de seguridad.** Esta es la parte que la gente se salta, así que tiene su propia sección.

Los seis primeros pasos son trabajo rutinario para un desarrollador. En el séptimo es donde un montaje de producción se distingue de una demo.

![Grabado de una torre de entrada de piedra con el rastrillo levantado y un farol colgado](./2.webp)

Hay un hábito que ayuda desde el primer día: lleve un registro escrito del servidor, los dominios, las aplicaciones, los secretos y las copias de seguridad. Si una aplicación empieza como [un MVP en seis a doce semanas](/es/blog/mvp-in-twelve-weeks), esa página de notas forma parte del alcance.

## Volúmenes y copias de seguridad

Aquí está la trampa. Cada despliegue tira el contenedor viejo y arranca uno nuevo. La [página de Coolify sobre almacenamiento persistente](https://coolify.io/docs/knowledge-base/persistent-storage) lo dice sin rodeos: los datos escritos solo en el sistema de archivos del propio contenedor desaparecen cuando ese contenedor se elimina.

Así que todo lo que su aplicación deba recordar tiene que vivir fuera de la caja. Un volumen es una carpeta del servidor que se conecta al contenedor y sobrevive cuando el contenedor se reemplaza. Ahí van los archivos subidos, y también una base de datos basada en archivos.

El CRM de este sitio guarda sus datos en SQLite, que es una base de datos almacenada en un único archivo. Un archivo así tiene que estar en un volumen. Sin él, el primer despliegue después del primer lead borraría todo el embudo.

Un volumen lo protege de un redespliegue. No lo protege de un disco muerto, de un servidor borrado ni de su propio error. La misma página de la documentación tiene un título que dice que el almacenamiento persistente no es una copia de seguridad, y aconseja guardar al menos una copia fuera del servidor de despliegue y probar cómo la va a restaurar.

Mi lista de verificación para los datos:

- cada carpeta en la que la aplicación escribe está en un volumen, y hay una lista de ellas;
- cada base de datos tiene una copia de seguridad programada, al menos diaria;
- una copia de cada respaldo sale del servidor hacia un almacenamiento en otro proveedor;
- las instantáneas del servidor que ofrece el proveedor de hosting están activadas como segunda red de seguridad;
- una vez por trimestre alguien restaura una copia en una máquina de pruebas y abre la aplicación.

La última línea es la que cuenta. Una copia de seguridad que usted nunca ha restaurado es una esperanza.

## Los costos frente a una plataforma gestionada

La licencia no cuesta nada. En la [página de precios](https://coolify.io/pricing), Coolify autoalojado figura como gratis para siempre en el momento de escribir esto. También existe Coolify Cloud, de pago, donde el equipo de Coolify aloja el panel y usted sigue poniendo sus propios servidores: $5 al mes por hasta 2 servidores conectados y $3 al mes por cada uno adicional, en el momento de escribir esto.

Las plataformas gestionadas cobran de otra manera. Como punto de referencia, [Vercel publica su plan Pro](https://vercel.com/pricing) a $20 al mes por desarrollador en el momento de escribir esto, con el uso aparte. Otras plataformas cobran por aplicación, por base de datos o por unidad de cómputo. Consulte las listas de precios vigentes, porque cambian a menudo.

![Grabado de un ábaco de madera con una bolsa de cuero para monedas a su lado](./3.webp)

Una comparación justa tiene una partida que las páginas de precios dejan fuera, y esa partida es su tiempo. La trato igual que en [el costo real de la automatización con IA](/es/blog/ai-automation-costs): construir es una factura, operar es otra y el mantenimiento es la tercera.

| Partida | Plataforma gestionada | Un servidor con Coolify |
| --- | --- | --- |
| Cuota de la plataforma | Por aplicación, por usuario o por uso | $0 si es autoalojado |
| Servidor | Incluido | Alquiler mensual fijo |
| Copias de seguridad | A menudo incluidas o como extra | Almacenamiento que usted paga y configura |
| Actualizaciones y parches de seguridad | Trabajo de la plataforma | Trabajo suyo |
| Una falla de noche | Trabajo de la plataforma | Trabajo suyo, o de nadie |
| Costo de una décima aplicación | Unas diez veces el de la primera | Casi cero hasta que el servidor se llena |

## Un ejemplo con números inventados

Tome una plataforma gestionada que cobra $25 al mes por aplicación y $15 al mes por base de datos. Tome un servidor alquilado de $40 al mes, un almacenamiento para copias de $5 al mes y 2 horas al mes de atención de un desarrollador a $60 la hora.

El lado autoalojado es fijo: $40 + $5 + 2 × $60 = $165 al mes.

Una empresa con 2 aplicaciones y 1 base de datos le paga a la plataforma 2 × $25 + $15 = $65 al mes. El alojamiento propio costaría $100 más al mes, así que solo en dinero sale perdiendo.

Una empresa con 8 aplicaciones y 4 bases de datos le paga a la plataforma 8 × $25 + 4 × $15 = $260 al mes. El alojamiento propio ahorra $260 − $165 = $95 al mes, que son $1,140 al año, y la diferencia crece con cada aplicación nueva.

Sin las 2 horas de atención, el servidor parece costar $45 al mes y gana en los dos casos. Muchas comparaciones se hacen así, y por eso engañan. Alguien dedica esas horas, aunque nadie las facture.

## Lo que el alojamiento propio le deja a usted

Un servidor es un único punto de falla. Si la máquina se cae, todo lo que hay en ella se cae a la vez. Una plataforma gestionada suele ejecutar su aplicación en más de una máquina, y un solo servidor alquilado no puede.

Las actualizaciones son suyas. El sistema operativo, Docker y el propio Coolify necesitan parches, y un servidor sin parches en la internet pública no pasa inadvertido mucho tiempo. El panel es además una sola puerta a todas las aplicaciones que usted tiene, así que necesita una contraseña fuerte y la menor exposición posible.

Un molinero del siglo XIX era dueño de la rueda hidráulica, y por eso era dueño de cada reparación de la rueda hidráulica. El alojamiento propio es el mismo trato. Usted deja de pagar alquiler por la maquinaria y pasa a ser la persona a la que llaman cuando se detiene.

![Grabado de una aceitera y una llave inglesa apoyadas contra una rueda dentada de hierro](./4.webp)

Coolify tampoco le resuelve las cuestiones legales. Si usted guarda datos sujetos a normas especiales, como historias clínicas o números de tarjetas de pago, importa dónde y cómo se alojan. Revise las normas vigentes o consulte a un profesional antes de pasarlos a un servidor que administra usted mismo.

## Una regla para elegir

Aloje usted mismo con Coolify cuando estas cuatro condiciones se cumplan a la vez:

- tiene 5 aplicaciones o más, o espera tenerlas dentro de un año;
- alguien puede dedicarle al servidor de 1 a 2 horas al mes y está localizable cuando se rompe;
- una hora de caída es una molestia y no una pérdida que se cuenta en miles de dólares;
- los datos no están sujetos a normas especiales de alojamiento.

Quédese en una plataforma gestionada cuando tenga una o dos aplicaciones, cuando no haya nadie técnico a mano o cuando cada minuto de caída tenga un precio. La cuota de la plataforma es entonces el seguro más barato que puede comprar. Es el mismo razonamiento que uso en [las decisiones de construir o comprar software](/es/blog/build-or-buy-software): sea dueño de algo solo cuando serlo le da algo que el alquiler no le da.

## Preguntas frecuentes

### ¿Coolify es gratis de verdad?

La versión autoalojada es gratuita y de código abierto. Usted paga el servidor, el almacenamiento de las copias de seguridad y el tiempo que alguien dedica a cuidarlo. El panel alojado, Coolify Cloud, es una opción de pago.

### ¿Qué tamaño de servidor necesita Coolify?

El mínimo oficial es de 2 núcleos de CPU, 2 GB de memoria y 10 GB de disco libre. Las aplicaciones y sus construcciones también necesitan espacio, así que empiece un tamaño por encima del mínimo y vigile el gráfico de memoria durante el primer mes.

### ¿Qué pasa con mis aplicaciones si Coolify deja de funcionar?

Según la documentación de Coolify, las aplicaciones desplegadas siguen funcionando si el panel se cae. Usted pierde la forma cómoda de desplegarlas y gestionarlas hasta que vuelva, mientras que los contenedores, los volúmenes y los datos siguen en su servidor.

### ¿Es seguro el alojamiento propio para una empresa pequeña?

Es tan seguro como cuidadosa sea la persona que lo mantiene. Con actualizaciones, un firewall, Cloudflare delante y copias de seguridad probadas, un servidor es un hogar razonable para el sitio web de una empresa y sus herramientas internas. Sin esas cuatro cosas, una plataforma gestionada es la opción más segura.

Si prefiere que esto quede montado de una vez y se le entregue con las llaves y el registro escrito, las opciones a precio fijo están en la [página de servicios](/es/services).

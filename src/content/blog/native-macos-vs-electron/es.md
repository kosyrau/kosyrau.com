---
title: "macOS nativo o Electron: el stack para una aplicación de Mac"
description: "Cómo elegir entre una app nativa en Swift y un envoltorio de Electron para un producto de Mac: acceso al sistema, memoria, aspecto, equipo y distribución."
date: 2026-05-28
tags: [Desarrollo, Herramientas]
keywords: ["macOS nativo vs Electron", "Swift o Electron", "desarrollar una app para Mac", "desarrollo de apps con SwiftUI", "vender una app fuera del Mac App Store", "app para la barra de menús"]
cover: ./cover.webp
coverAlt: "Grabado de un taller de sastre con un abrigo en un maniquí y una barra con abrigos colgados"
---

Una aplicación para Mac se puede construir con las herramientas de Apple o como una página web dentro de un envoltorio de escritorio, y la elección es difícil de deshacer una vez que los clientes tienen la aplicación. Decide qué puede hacer la aplicación en el equipo, qué sensación da al usarla, quién puede construirla y cómo la vende usted. Este artículo compara los dos caminos punto por punto y termina con una regla para elegir.

## Dos caminos hacia una aplicación para Mac

Una aplicación **nativa** se escribe en Swift, el lenguaje de programación de Apple, normalmente con SwiftUI, el conjunto de herramientas de Apple para construir interfaces. Usa los botones, los menús y las ventanas que ofrece el propio macOS.

**Electron** va por el otro camino. Su documentación lo describe como [un framework para crear aplicaciones de escritorio con JavaScript, HTML y CSS](https://www.electronjs.org/docs/latest/): las tecnologías de un sitio web, empaquetadas junto con el motor de navegador Chromium y el entorno de ejecución Node.js. Así, un solo código funciona en Windows, macOS y Linux. Visual Studio Code, Slack y Discord están entre las aplicaciones que aparecen en el propio sitio de Electron, así que nadie puede llamarlo un juguete.

Una analogía ayuda. Una aplicación nativa habla el idioma local. Una aplicación Electron viaja con un intérprete: puede trabajar en cualquier país, pero el intérprete la acompaña a todas partes y todo pasa por él.

Debo declarar de qué lado estoy. [Dotwatt](/es/work/dotwatt), mi aplicación para macOS que gestiona la carga de la batería y el consumo de energía en los Mac con Apple Silicon, está escrita en Swift y SwiftUI, y [NewDesk](/es/work/newdesk), que organiza escritorios y contextos de trabajo, está en desarrollo. Construí Dotwatt de forma nativa, así que llego a esta comparación con una preferencia, y he intentado ser justo con el otro camino.

## Acceso al sistema

Empiece por lo que la aplicación tiene que tocar. Anote las 5 cosas que hace y que un sitio web no puede hacer: estar en la barra de menús, reaccionar a un atajo de teclado global, leer el estado del hardware, ordenar las ventanas de otras aplicaciones, funcionar en silencio en segundo plano.

Una aplicación nativa llega directamente a los frameworks de Apple, incluidos los nuevos en el mismo año en que aparecen. Electron ofrece acceso ya hecho a lo más común, como menús, notificaciones y diálogos de archivos. Todo lo que queda fuera de esa lista necesita un módulo nativo, un trozo de código nativo acoplado a la aplicación web, y llegado ese punto usted necesita de todos modos a un desarrollador nativo.

![Grabado de un aro con llaves de hierro colgado de un gancho junto al ojo de una cerradura](./1.webp)

Así que la regla es simple. Si la mayoría de sus 5 puntos son funciones del sistema, la aplicación es nativa por naturaleza. Una herramienta que gestiona la carga y la energía vive entera en esa lista, y para algo tan cercano al hardware yo no consideraría otro camino.

Si los 5 puntos son sobre todo “funciona sin conexión” y “tiene un icono en el Dock”, el sistema no es su producto, y el camino web está abierto.

## Memoria y batería

Cada aplicación Electron lleva su propia copia de un motor de navegador. Es el precio de verse idéntica en todas partes: la descarga es más grande, y una ventana en reposo suele usar más memoria que una nativa que hace el mismo trabajo.

La razón es estructural. El motor se ejecuta como varios procesos, igual que un navegador, antes de que su propio código haya hecho nada.

No doy cifras, porque dependen de la aplicación. Usted puede medir las aplicaciones que ya usa: abra el Monitor de Actividad en su Mac y compárelas en las pestañas Memoria y Energía.

Cuánto importa esto depende de cómo vive la aplicación. Una utilidad que funciona todo el día en la barra de menús de una laptop debería ser casi invisible para la batería. Un gestor de batería que agotara la batería sería un producto difícil de vender. A una herramienta principal de trabajo que se queda abierta en una mesa de trabajo, como un editor o un chat de equipo, se le perdona mucho más.

La ingeniería sigue pesando más que el framework. Una aplicación nativa descuidada puede malgastar energía, y una aplicación Electron hecha con cuidado puede comportarse de forma impecable.

## Aspecto y sensación de uso

Los controles nativos traen consigo el comportamiento del sistema: navegación con el teclado, compatibilidad con lectores de pantalla, modo oscuro, ajustes de tamaño de texto y los atajos estándar. Nadie tiene que construirlos, y nadie tiene que acordarse de hacerlo.

También siguen al sistema cuando Apple lo cambia. Cuando Apple presentó su diseño Liquid Glass, su guía decía que una aplicación que usa componentes estándar de SwiftUI, UIKit o AppKit [adopta el aspecto y el comportamiento más recientes](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass) al recompilarla con las herramientas más recientes.

![Grabado de un espejo de pie alto con marco de madera tallada](./2.webp)

En un envoltorio web usted lo dibuja todo. Eso es una ventaja cuando la marca quiere una aplicación idéntica en Mac, en Windows y en la web. Es un costo en el Mac, donde los usuarios de muchos años notan los detalles: cómo se desplaza una lista, cómo se selecciona el texto, si los menús tienen lo que ellos esperan.

La accesibilidad merece su propia línea en el plan. En un envoltorio web, la compatibilidad con lectores de pantalla y el uso solo con teclado hay que construirlos y probarlos como cualquier otra función.

Esto lo decide quiénes son sus compradores. La gente que paga por una utilidad para Mac a menudo eligió el Mac por la sensación que da al usarlo. Una herramienta interna para 30 empleados no tiene ese público.

## Velocidad de desarrollo y conocimientos del equipo

El argumento más fuerte de Electron son las personas. Los desarrolladores web suelen ser más fáciles de encontrar que los de Swift, y un equipo que ya tiene un producto web puede reutilizar buena parte de él. Si Windows importa, un solo código para los dos es un gran ahorro.

Lo nativo tiene un argumento más estrecho. En un producto solo para Mac, un desarrollador que conoce SwiftUI no es más lento, y las partes estándar de la interfaz llevan poco código. El costo aparece el día que usted quiere Windows, porque eso es un proyecto aparte.

Las herramientas de programación con IA acortan los dos caminos, con los límites que describí en [vibe coding para fundadores](/es/blog/vibe-coding-for-founders). Elija el stack que elija, la primera versión debería ser pequeña, y escribí sobre cómo recortarla en [un MVP en seis a doce semanas](/es/blog/mvp-in-twelve-weeks).

El mantenimiento también es distinto. Una aplicación Electron tiene que seguir las nuevas versiones de Electron, porque el motor de navegador que lleva dentro necesita actualizaciones de seguridad. Una aplicación nativa hay que comprobarla con cada nueva versión de macOS.

La pregunta que me resulta más útil es quién mantendrá la aplicación en el año 3. Elija el stack que esa persona conoce.

## Distribución

Hay dos tiendas para una aplicación de Mac, y los dos stacks pueden usar cualquiera de ellas.

| | Mac App Store | Directo desde su sitio |
| --- | --- | --- |
| La revisión de Apple | App Review para cada versión | Un análisis automático de notarización |
| Sandbox | Obligatorio | Opcional |
| Pagos | Los gestiona Apple a cambio de una comisión | Su propio proveedor de pagos |
| Licencias | Las gestiona Apple | Sus propias claves de licencia |
| Actualizaciones | Las entrega la tienda | Su propio mecanismo de actualización |
| Encontrar clientes | La búsqueda de la tienda, más su marketing | Solo su marketing |

La fila del sandbox decide más de lo que parece. Apple indica que para distribuir a través del Mac App Store [hay que activar el App Sandbox](https://developer.apple.com/documentation/security/app-sandbox), que limita una aplicación a los recursos del sistema que ha declarado. Las aplicaciones que trabajan en lo profundo del sistema a menudo no pueden hacer su trabajo dentro de él.

Fuera de la tienda, Apple le pide firmar la aplicación y enviarla a [notarización](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution), un análisis automático en busca de contenido malicioso que no es App Review. Todo lo demás le toca construirlo a usted. Dotwatt tiene sus propias licencias, actualizaciones y pagos, y ese es el trabajo que pide el camino directo.

Vender directamente también lo convierte a usted en el vendedor, con reembolsos e impuestos a las ventas que gestionar. Algunos proveedores de pagos actúan como vendedor legal y se hacen cargo de eso a cambio de una comisión más alta. Pregunte a un contador qué esquema conviene en su país.

![Grabado de un sello de latón junto a un sobre lacrado con una cinta](./3.webp)

En cuanto a la comisión, el [Small Business Program](https://developer.apple.com/app-store/small-business-program/) de Apple la fija en el 15% para los desarrolladores que ganaron hasta 1 millón de USD en el año anterior, en el momento de escribir esto. La tarifa estándar por encima de ese umbral es más alta. Revise las condiciones vigentes, porque estas reglas cambian.

## Un ejemplo con números inventados

Tomemos una utilidad para Mac con un precio de $29 que vende 1,500 copias en su primer año, construida por un desarrollador que cuesta $3,000 a la semana.

**El stack.** Digamos que el desarrollo nativo lleva 10 semanas, o $30,000, y que un desarrollo en Electron hecho por un desarrollador web lleva 8 semanas, o $24,000. Para un producto solo para Mac, lo nativo cuesta $6,000 más.

Añada Windows y el panorama se da la vuelta. Electron necesita quizá 2 semanas más, con un total de $30,000. Lo nativo necesita un segundo proyecto de 9 semanas, con un total de $30,000 + $27,000 = $57,000. La diferencia es de $27,000 a favor de Electron.

**La tienda.** Los ingresos son 1,500 × $29 = $43,500.

| | Mac App Store | Directo |
| --- | --- | --- |
| Comisiones en el año 1 | 15% = $6,525 | 5% + $0.50 por venta = $2,925 |
| Desarrollo único de licencias y actualizaciones | $0 | 2 semanas = $6,000 |
| Queda en el año 1 | $36,975 | $34,575 |
| Queda en el año 2, con las mismas ventas | $36,975 | $40,575 |

La comisión del camino directo es una tarifa inventada de un proveedor de pagos: el 5% de $43,500 son $2,175, más 1,500 × $0.50 = $750. En el año 1 la tienda deja $2,400 más. A partir del año 2 el camino directo deja $3,600 más cada año, así que el trabajo de licencias se recupera en 6,000 ÷ 3,600 = 1.7 años.

La tabla deja fuera a los clientes que la búsqueda de la tienda podría traer y a los que su propio sitio podría convertir mejor. Ponga su propia estimación de ambos en la línea de ventas antes de decidir.

Ninguna de las dos respuestas es obvia antes de hacer la cuenta, y por eso hay que hacerla.

## Lo que la comparación deja fuera

Hay caminos intermedios. [Tauri](https://tauri.app/start/), por ejemplo, construye la interfaz con tecnología web pero usa la vista web del propio sistema en lugar de incluir un navegador, y dice que una aplicación mínima puede pesar menos de 600KB. También existen otros kits multiplataforma. A cada uno se le aplican los mismos cinco puntos: acceso al sistema, memoria, aspecto, conocimientos y distribución.

La comparación tampoco tiene en cuenta a quien construye. Un buen desarrollador en cualquiera de los dos stacks supera a uno corriente en el otro, y las semanas inventadas de arriba serán distintas para su equipo. Pida estimaciones reales.

![Grabado de una caja de herramientas de carpintero abierta, con una sierra, un cepillo y un mazo](./4.webp)

Por último, las reglas de Apple no son fijas. Las condiciones de la comisión, los requisitos del sandbox y la notarización han cambiado a lo largo de los años, así que lea la documentación vigente antes de comprometerse con una tienda.

## Una regla de decisión

Elija lo **nativo** cuando el producto es solo para dispositivos Apple, cuando su función principal es una función del sistema, cuando funciona en segundo plano todo el día o cuando los compradores pagan por el acabado.

Elija **Electron** o un envoltorio similar cuando Windows y Mac hacen falta los dos desde la primera versión, cuando ya existen una aplicación web y un equipo web, o cuando la aplicación es sobre todo formularios, listas y contenido.

Elija el **Mac App Store** cuando la aplicación cabe dentro del sandbox y usted prefiere pagar una comisión antes que construir pagos, licencias y actualizaciones. Elija la venta **directa** cuando la aplicación necesita un acceso que el sandbox no permite, o cuando usted quiere su propia lista de clientes y sus propios precios. Algunos productos hacen las dos cosas.

## Preguntas frecuentes

### ¿Electron es malo para las aplicaciones de Mac?

No. Hay productos muy conocidos hechos con él. Suele consumir más memoria y da una sensación menos nativa, y lo compensa con un solo código para varios sistemas. Si ese intercambio es bueno depende del producto.

### ¿Se puede vender una aplicación Electron en el Mac App Store?

Sí. La documentación de Electron incluye una guía para el envío al Mac App Store. El requisito del sandbox se aplica de la misma manera, y algunas funciones quedan desactivadas en esa compilación.

### ¿SwiftUI basta para construir una aplicación de Mac completa?

Para la mayoría de las aplicaciones, sí, con AppKit, el framework más antiguo de Apple, disponible para los rincones a los que SwiftUI no llega. Dotwatt está escrita en Swift y SwiftUI.

### ¿Necesito el Mac App Store para vender una aplicación de Mac?

No. Puede vender desde su propio sitio si firma y notariza la aplicación y se ocupa usted mismo de los pagos, las licencias y las actualizaciones. Es más trabajo al principio y más control después.

Anote las 5 cosas que su aplicación tiene que hacer y que un sitio web no puede, y el stack suele elegirse solo. Si quiere hablar de un producto, [escríbame](/es/contact).

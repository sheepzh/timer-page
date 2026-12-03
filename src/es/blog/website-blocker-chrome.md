---
title: "Cómo bloquear sitios web en Chrome, Edge y Firefox"
titleTemplate: false
description: "Extensión gratuita y de código abierto para bloquear sitios web en Chrome, Edge y Firefox: lista de bloqueo, franjas horarias, límite diario y verificación para desbloquear."
---

# Cómo bloquear sitios web en Chrome, Edge y Firefox

Ya sabes cuál es. La abres sin haberlo decidido, la pestaña ya está cargada y veinte minutos después sigues haciendo scroll. Un bloqueador sirve cuando te quita la decisión de encima, no cuando te la devuelve cada vez.

Así se bloquean sitios web con <a href="/es/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a>, una extensión gratuita y de código abierto para Chrome, Edge y Firefox que no pide cuenta.

## Dos formas de bloquear, y no son lo mismo

Casi todos los bloqueadores solo hacen la primera.

| Modo | Qué pasa |
| --- | --- |
| **Bloquear** | Todos los sitios siguen accesibles excepto los que pongas en la lista. Sirve cuando son tres o cuatro manías concretas |
| **Permitir solo** | Solo los sitios de la lista son accesibles. Todo lo demás queda bloqueado, también lo que nunca se te había ocurrido |

«Permitir solo» es el modo para un navegador de trabajo donde no se abre nada más que documentación y correo. Es más duro de lo que parece: empieza con la lista de bloqueo y cámbiate solo si no paras de añadir excepciones.

Hay una tercera lista que conviene conocer. Los sitios en la lista blanca no se registran ni se bloquean, así que puedes dejar una herramienta de trabajo fuera de los informes y de las reglas a la vez.

## Bloquear un sitio del todo, sin límite de tiempo

Un límite diario raciona un sitio. A veces lo que quieres es que desaparezca.

- Mete el sitio en la lista de bloqueo y déjalo ahí, o pon el filtro en «Permitir solo» y no lo incluyas
- Usa **períodos no permitidos** para las horas que quieres recuperar, por ejemplo de 9:00 a 12:00 en días laborables; fuera de esa franja el sitio funciona con normalidad
- Pon un **límite semanal** cuando el diario no encaja, por ejemplo para un sitio que solo quieres los fines de semana

Las reglas admiten expresiones en la URL, así que una regla cubre un dominio entero, una ruta como `www.youtube.com/shorts` o un subdominio, mientras `music.youtube.com` sigue abierto. El prefijo `+` excluye subpáginas concretas de una regla más amplia. La referencia completa está en la [guía de control](/es/guide/basic/limit).

## Que el bloqueo aguante a las once de la noche

Bloquear es la parte fácil. Lo que decide si funciona es lo difícil que sea deshacerlo.

Por regla puedes elegir:

- **Desbloqueo directo** en la página de administración, para reglas que solo quieres que frenen un poco
- **Contraseña**, o **código de verificación** en tres niveles de dificultad: reescribir un texto contra reloj, dígitos de la parte decimal de π o un código de 6 dígitos de tu aplicación de autenticación
- **Sin desbloqueo**: cuando se alcanza el límite diario, la página sigue cubierta hasta el día siguiente

Dos ajustes suavizan eso a propósito. La duración de la pausa vuelve a abrir el sitio un número fijo de minutos cada vez, y el número de aplazamientos permite un puñado de prórrogas antes de que el bloqueo sea definitivo. Una regla marcada como **bloqueada** pide verificación incluso antes de llegar al límite.

Pon el nivel estricto en el sitio que de verdad te cuesta las tardes, y deja el resto con contraseña. Las reglas estrictas pueden frenarte cuando necesitas algo con prisa, y el aviso en los ajustes dice exactamente eso.

## Por qué un bloqueador que además mide vale más

Una lista de bloqueo te dice qué decidiste evitar. No te dice si la decisión fue acertada.

Como la misma extensión [registra el tiempo por sitio web](/es/guide/basic/stat) automáticamente, puedes leer los números de la semana pasada antes de escribir la regla: qué dominio se llevó 40 minutos al día, en qué horas pasó, si las sesiones largas fueron una visita o quince. Entonces el límite es un número elegido con datos y no una suposición.

Después el informe muestra si ese tiempo fue a parar a algo mejor o simplemente a otro sitio. Eso un bloqueador a secas no lo puede responder.

## Preguntas que salen al configurarlo

**¿Puedo bloquear una web para siempre, sin poner un límite de tiempo?**
Sí. Con la lista de bloqueo del filtro, o con «Permitir solo» dejando ese sitio fuera de la lista. No hace falta ningún límite de tiempo.

**¿Funciona en el móvil?**
Chrome para Android no admite extensiones, es una limitación de la plataforma. Firefox para Android sí, y ahí el bloqueo funciona. En iPhone y iPad no hay extensión de este tipo; allí quedan el tiempo de uso del sistema y el router.

**¿Se puede saltar el bloqueo?**
Con desbloqueo directo, de un clic. Con contraseña, código de verificación o dos factores se convierte en una acción consciente, y con el nivel estricto no se puede hasta el día siguiente. Lo difícil que te lo pongas es el ajuste que de verdad importa.

**¿Y para YouTube en concreto?**
Las mismas reglas sirven: límite diario, límite por visita y franjas bloqueadas. Los pasos están en la [guía para limitar el tiempo en sitios](/es/guide/basic/limit), y puedes dejar `music.youtube.com` fuera de la regla restringiendo solo `www.youtube.com`.

## Lo que esta extensión no bloquea

- Funciona dentro del navegador. Las apps del móvil, otros navegadores del mismo equipo y los filtros a nivel de red quedan fuera de su alcance
- No es un producto de control parental ni de DNS, y no filtra nada para otra cuenta de usuario del dispositivo

Todos los datos se quedan en el almacenamiento local de tu navegador, sin cuenta y sin telemetría. El código tiene licencia MIT y se puede leer.

## Un punto de partida en cinco minutos

1. Instala la extensión desde la tienda de tu navegador
2. Abre el panel, ve a la sección de control y crea una regla para el sitio que más reabres
3. Pon primero períodos no permitidos en tu franja de trabajo, y después un límite diario
4. Deja el desbloqueo con contraseña, y en el peor sitio pon «sin desbloqueo»
5. Mira el informe dentro de una semana y ajusta el número

## Seguir leyendo

- [Limitar tiempo en sitios](/es/guide/basic/limit) — la referencia completa de las reglas
- [Registrar tiempo en sitios](/es/guide/basic/stat) — cómo se registra el tiempo por sitio
- [Analizar hábitos de navegación](/es/guide/basic/analysis) — los informes para elegir el número del límite
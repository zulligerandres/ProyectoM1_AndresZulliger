# Documentación del uso de IA

## Cómo trabajé con la IA
Usé la IA como guía, soporte y asistente. Construí la página por etapas: en cada una escribía y probaba el código, y después le pedía a la IA que lo validara y me sugiriera mejoras simples que correspondieran a esa etapa.

Antes de aplicar una sugerencia me hice las 3 preguntas sugeridas en Hands On:
**¿lo entiendo?, ¿lo necesito?, ¿lo puedo modificar?**
Lo que no se vio en el Módulo 1 o no correspondía a la etapa, lo analicé, pero de igual manera lo descarté o lo dejé como mejora pendiente.
Para usar `navigator.clipboard` y `localStorage`, lo consulté con chat gpt ya que no lo habiamos visto en el curso.

## Recorrido
1. Estructura HTML
2. Estilos base
3. Conectar JavaScript
4. Color HEX al azar
5. Mostrar la paleta
6. Diseño con Flexbox y Grid
7. Formato HSL
8. Mensaje de feedback
9. Revisión final y accesibilidad
10. Regenerar al cambiar opciones
11. Animación de las tarjetas
12. Versión celular
13. Bloquear colores
14. Copiar el código
15. Guardar paletas

---

## 1. Estructura HTML
**Lo que le pedí:** que validara si la estructura era semántica y si los `label` estaban bien asociados.

**Lo que me sugirió:** agregar `type="button"` al botón, un `aria-live` para avisos, un botón de copiar y un mensaje inicial.

**Lo que decidí:** apliqué `type="button"`. El `aria-live` no lo agregué porque más adelante usé `role="status"` en el mensaje. El botón de copiar y el mensaje inicial los dejé para más adelante (los hice en las etapas 10 y 14).

![Consulta HTML](capturas/ia-A01-revision-html-2.png)
![Mejora propuesta](capturas/ia-A02-mejora-propuesta-html-2.png)
![Mejora propuesta](capturas/ia-A03-mejora-propuesta-html-2.png)
![type button](capturas/ia-A04-type-button-html-2.png)

---

## 2. Estilos base
**Lo que le pedí:** que validara las variables en `:root`, los tamaños en `rem` y el contraste.

**Lo que me sugirió:** oscurecer el color del foco para que tenga más contraste, o usar el color principal.

**Lo que decidí:** oscurecí el foco a `hsl(40, 100%, 30%)`. No usé el color principal porque el foco tiene que diferenciarse del botón.

![Consulta CSS](capturas/ia-B01-revision-css.png)
![Propuesta de luminosidad](capturas/ia-B01-propuesta-de-luminosidad-css.png)

---

## 3. Conectar JavaScript
**Lo que le pedí:** que validara la conexión del JS con `defer` y la selección de elementos con `getElementById`.

**Lo que me sugirió y lo que decidí:** la IA confirmó que estaba bien conectado: el archivo carga, encuentra los 3 elementos y `defer` hace que el JS espere a que se cargue el HTML. Me propuso probar el clic del botón con un `console.log`; lo usé solo como prueba y en la etapa 5 lo reemplacé por la función `generarPaleta`.

![Consulta JS](capturas/ia-C01-revision-js.png)
![Revisión](capturas/ia-C02-revision-avance-js.png)
![Revisión ok](capturas/ia-C02-revision-avance-ok-js.png)

---

## 4. Color HEX al azar
**Lo que le pedí:** que revisara línea por línea `numeroAleatorio` y `generarHex`, y si siempre devuelve un color HEX válido.

**Lo que me sugirió y lo que decidí:** la IA me explicó la fórmula paso a paso con números de ejemplo y los casos extremos (siempre da un número entre 0 y 15). Confirmó que `generarHex` siempre devuelve un HEX válido: empieza con `#`, tiene 6 caracteres y todos salen de la lista. No hubo cambios.

![Consulta HEX](capturas/ia-C03-revision-avance-js.png)
![Respuesta](capturas/ia-C03-revision-avance-ok1-js.png)
![Respuesta](capturas/ia-C03-revision-avance-ok2-js.png)

---

## 5. Mostrar la paleta
**Lo que le pedí:** que validara el clic y la separación entre `generarColores` (datos) y `mostrarPaleta` (pantalla).

**Lo que me sugirió y lo que decidí:** la IA confirmó que el código estaba bien organizado y era seguro: cada función hace una sola cosa, separé los datos de lo que se muestra y uso `textContent` en lugar de `innerHTML`. Me avisó que los colores todavía no se veían porque la muestra no tenía alto, y se resolvió con el CSS de la etapa 6. No hubo cambios.

![Consulta](capturas/ia-C04-revision-avance-1-js.png)
![Revisión](capturas/ia-C04-revision-avance-1.1-js.png)
![Respuesta](capturas/ia-C04-revision-avance-1-ok-js.png)

---

## 6. Diseño con Flexbox y Grid
**Lo que le pedí:** que validara Flexbox y Grid y cómo se ve en distintas pantallas.

**Lo que me sugirió:** heredar la tipografía en select y botón, un borde en las tarjetas y el foco visible.

**Lo que decidí:** apliqué `font-family: inherit` y el borde con una variable nueva (`--color-borde`). El foco visible lo hice en la etapa 9, que era donde correspondía.

![Consulta](capturas/ia-B02-revision-css.png)
![Revisión](capturas/ia-B02-revision-1.1-css.png)
![Propuesta de cambio](capturas/ia-B02-PropuestadeCambio-css.png)

---

## 7. Formato HSL
**Lo que le pedí:** que validara si los colores HSL son siempre correctos y si el cambio entre HEX y HSL funciona bien.

**Lo que me sugirió y lo que decidí:** la IA confirmó que los HSL siempre son válidos y que los rangos de saturación y luz evitan grises apagados y colores casi negros o blancos. Me sugirió cambiar el operador `? :` por un `if` y agrandar las tarjetas a `11rem` para que el código HSL entre en una línea. Dejé el `? :` porque lo entiendo, y dejé `9rem` para que entren 6 colores por fila: que el HSL ocupe dos líneas no es un error.

![Consulta](capturas/ia-C04-revision-avance-2-js.png)
![Revisión](capturas/ia-C04-revision-avance-2.1-js.png)
![Respuesta](capturas/ia-C04-revision-avance-2-ok-js.png)

---

## 8. Mensaje de feedback
**Lo que le pedí:** que validara el mensaje con `setTimeout` y `role="status"`.

**Lo que me sugirió:** usar `clearTimeout` para los clics seguidos, agregar el formato al texto del mensaje y subir el tiempo a 3 segundos.

**Lo que decidí:** no apliqué ninguna. `clearTimeout` no se vio en el módulo y el problema solo aparece con dos clics en menos de 2 segundos. Agregar el formato no evitaba que el texto se repitiera, y `toUpperCase()` no lo usé en el curso. Dejé los 2 segundos porque al probarlo se lee bien. Le respondí a la IA con estas razones.

![Consulta](capturas/ia-D01-revision-avance-1.1-js.png)
![Mi respuesta a la IA](capturas/ia-D01-revision-avance-1.2-js.png)

---

## 9. Revisión final y accesibilidad
**Lo que hice:** agregué el foco visible para navegar con Tab, revisé que no quedara ningún `console.log` y pasé Lighthouse.

**Resultado:** Lighthouse dio **100 en Accesibilidad** y la consola no muestra errores.

![Sin console.log](capturas/ia-C05-NoConsolog-js.png)
![Foco visible](capturas/live-server-avance_09.png)

---

## 10. Regenerar al cambiar opciones
**Lo que le pedí:** que validara los eventos `change` y la llamada a `generarPaleta()` al cargar la página.

**Lo que me sugirió:** está bien hecho. Me hizo notar que así resolví el "mensaje inicial" que había dejado pendiente en la etapa 1. Propuso que el mensaje no apareciera al abrir la página.

**Lo que decidí:** dejé el mensaje al abrir, porque le informa al usuario qué pasó y el código queda más simple.

![Consulta](capturas/ia-C06-AutogeneracionPaleta-js.png)
![Propuesta](capturas/ia-C06-AutogeneracionPaleta-Prop-Cambio-js.png)
![Mi respuesta](capturas/ia-C06-AutogeneracionPaleta-Prop-Cambio-Rta-js.png)

---

## 11. Animación de las tarjetas
**Lo que le pedí:** que validara la animación al pasar el mouse (`transition`, `transform` y `box-shadow`).

**Lo que me sugirió:** juntar las dos reglas de `.tarjeta` y agregar `prefers-reduced-motion` para quien desactiva las animaciones.

**Lo que decidí:** no junté las reglas, porque mi CSS está ordenado por secciones y cada una explica una cosa. Dejé `prefers-reduced-motion` como mejora pendiente: no se vio en el módulo.

![Consulta](capturas/ia-B03-Rev-AnimacionBoxPaleta_PopUp-css.png)
![Propuesta](capturas/ia-B03-Rev-PropCambio-AnimacionBoxPaleta_PopUp-css.png)
![Mi respuesta](capturas/ia-B03-Rta-PropCambio-AnimacionBoxPaleta_PopUp-css.png)

---

## 12. Versión celular
**Lo que le pedí:** que validara la media query de 600px.

**Lo que me sugirió:** un `gap` más chico dentro de la media query y cambiar el texto del encabezado.

**Lo que decidí:** lo dejé como está, porque en el celular se ve prolijo y funciona.

![Consulta](capturas/ia-B04-Rev_VersionCelularMediaQuery-css.png)
![Propuesta](capturas/ia-B04-Rev-PropCambioREM-VersionCelularMediaQuery-css.png)
![Mi respuesta](capturas/ia-B04-Rta-Rev-PropCambioREM-VersionCelularMediaQuery-css.png)

---

## 13. Bloquear colores
**Lo que le pedí:** que validara el bloqueo de colores, y le avisé que no se mantenía el color bloqueado.

**Lo que me respondió:** probó el código con un DOM simulado y confirmó que funcionaba. Me dijo que lo más probable era que la página se estuviera recargando.

**Lo que decidí:** grabé la pantalla y otra IA confirmó la causa: yo tocaba el botón de recargar del navegador en lugar de "Generar paleta". El código no tenía error. Aprendí que los datos de la página, como los bloqueos, se pierden al recargar si no se guardan.

![Consulta](capturas/ia-D02-BloqueoDeTarjeta-1.0-js.png)
![Respuesta](capturas/ia-D02-BloqueoDeTarjeta-1.1-js.png)
![Diagnóstico](capturas/ia-D02-BloqueoDeTarjeta-1.2-js.png)
![Diagnóstico](capturas/ia-D02-BloqueoDeTarjeta-1.3-js.png)
![Solución](capturas/ia-D02-BloqueoDeTarjeta-1.4-js.png)

---

## 14. Copiar el código
**Lo que le pedí:** que validara el copiado con `navigator.clipboard` (aprobado por la docente).

**Lo que me sugirió:** un `aria-label` para que el lector de pantalla diga "Copiar #…", corregir el foco que la tarjeta recortaba y un `aria-label` en el botón del candado.

**Lo que decidí:** apliqué el `aria-label` del código y corregí el foco con `outline-offset: -3px`. El `aria-label` del candado lo dejé como mejora pendiente.

![Consulta](capturas/ia-D03-Rev-CopiadoDeCodigo-1.0-js.png)
![Respuesta](capturas/ia-D03-Rev-CopiadoDeCodigo-1.1-js.png)
![Respuesta](capturas/ia-D03-Rev-CopiadoDeCodigo-1.2-js.png)
![Cambio aria-label](capturas/ia-C07-CambioSugerido-AriaLabel-js.png)
![Cambio en el CSS](capturas/ia-B05-Rta-CambioSugerido-CopiadoDeCodigo-css.png)

---

## 15. Guardar paletas
**Lo que le pedí:** que validara cómo guardo y leo las paletas en `localStorage` (aprobado por la docente).

**Lo que me sugirió:** `try...catch` por si el dato guardado se rompe, que los cuadraditos se puedan leer con lector de pantalla, que entren en el celular y un borde para los colores claros.

**Lo que decidí:** apliqué `role="img"` y `aria-label` en los cuadraditos, `flex-wrap` para que entren en el celular y el borde. Dejé `try...catch` como pendiente: no se vio en el módulo y en el uso normal no pasa.

![Consulta](capturas/ia-D04-Rev-GuardadoDePaleta1.0-js.png)
![Respuesta](capturas/ia-D04-Rev-GuardadoDePaleta1.1-js.png)
![Respuesta](capturas/ia-D04-Rev-GuardadoDePaleta1.2-js.png)
![Respuesta](capturas/ia-D04-Rev-GuardadoDePaleta1.3-js.png)
![Respuesta](capturas/ia-D04-Rev-GuardadoDePaleta1.4-js.png)
![Cambios](capturas/ia-D04-Rev-GuardadoDePaleta_2.0-js.png)

---

## Conclusión
Lo que más me sirvió de la IA fue usarla para validar cada etapa antes de avanzar. Me ayudó a entender por qué funcionaba el código y a encontrar errores reales que yo no había visto, como el foco recortado en las tarjetas o las paletas guardadas que se salían de la pantalla en el celular.

También aprendí a no aceptar todo lo que me proponía. Me hice las 3 preguntas necesarias, descarté lo que no vimos en el módulo y consulté con ella antes de usar `navigator.clipboard` y `localStorage`por ejemplo. Cuando el bloqueo de colores "no funcionaba", grabé la pantalla y descubrí que el error era mío: tocaba el botón de recargar del navegador. El código estaba bien.

Me llevo que la IA acelera mucho el trabajo, pero las decisiones las tengo que tomar yo y tengo que poder explicar cada línea del proyecto.

# Generador de Paletas · Proyecto Integrador M1

Aplicación web para generar paletas de colores al azar, pensada para el equipo de diseño de Colorfly Studio. Permite elegir 6, 8 o 9 colores en formato HEX o HSL, bloquear los colores que gustan, copiar sus códigos y guardar paletas.

- **Sitio publicado (GitHub Pages):** https://zulligerandres.github.io/ProyectoM1_AndresZulliger/
- **Repositorio:** https://github.com/zulligerandres/ProyectoM1_AndresZulliger

## Índice
1. [Estructura del repositorio](#estructura-del-repositorio)
2. [Instrucciones de uso](#instrucciones-de-uso)
3. [Ejecución de forma local](#ejecución-de-forma-local)
4. [Pasos para realizar el despliegue](#pasos-para-realizar-el-despliegue)
5. [Decisiones técnicas](#decisiones-técnicas)
6. [Mejoras](#mejoras)
7. [Documentación IA](#documentación-ia)
8. [Flujo de la app](#flujo-de-la-app)

## Estructura del repositorio
```
ProyectoM1_AndresZulliger/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js
└── docs/
    ├── documentacion-ia.md
    └── capturas/
```

## Instrucciones de uso
1. Al abrir la página ya aparece una paleta.
2. Elegí la cantidad de colores (6, 8 o 9) y el formato (HEX o HSL). La paleta se actualiza sola al cambiar una opción.
3. Tocá **Generar paleta** para sortear colores nuevos. Aparece un mensaje de confirmación.
4. Tocá **🔓 Bloquear** en un color para que no cambie al regenerar.
5. Tocá el **código** de un color para copiarlo.
6. Tocá **Guardar paleta** para guardarla: aparece en "Paletas guardadas" y sigue ahí al recargar la página.

## Ejecución de forma local
1. Cloná o descargá este repositorio.
2. Abrí la carpeta en VS Code.
3. Clic derecho en `index.html` → **Open with Live Server**.

> El copiado de códigos funciona con Live Server o en la página publicada. Si abrís `index.html` con doble clic, el navegador puede bloquearlo.

## Pasos para realizar el despliegue
1. Subir el proyecto a un repositorio **público** de GitHub.
2. En el repositorio: **Settings → Pages**.
3. En **Branch** elegir `main` y la carpeta `/ (root)` → **Save**.
4. Esperar 1–2 minutos: GitHub muestra el link del sitio arriba de esa página.
5. Cada `git push` a `main` actualiza la página publicada.

## Decisiones técnicas
- **Solo HTML, CSS y JavaScript**, sin frameworks ni librerías.
- **HTML semántico:** `header`, un solo `main`, `section` y `footer`; las paletas son listas (`ul` / `li`) y cada `select` tiene su `label`.
- **CSS:** colores en variables `:root`, tamaños en `rem`, Flexbox para las opciones y Grid para la paleta. El archivo está ordenado en secciones numeradas.
- **JavaScript:** funciones chicas y separadas. `generarColores` arma los datos y `mostrarPaleta` los muestra. Se usa `textContent` en lugar de `innerHTML` y `Number()` para leer la cantidad.
- **Colores al azar:** fórmula `Math.floor(Math.random() * (max - min + 1)) + min`. HEX sorteando 6 caracteres de una lista; HSL con matiz 0-359, saturación 40-100 % y luz 25-75 %.
- **Bloqueo:** cada color es un objeto `{ color, bloqueado }` y la paleta en pantalla se guarda en `paletaActual`. Un color bloqueado mantiene su formato aunque se cambie de HEX a HSL, porque está fijo.
- **Paletas guardadas:** se guardan solo los códigos en `localStorage`, con `JSON.stringify` y `JSON.parse`. `navigator.clipboard` y `localStorage` no se vieron en el módulo: los usé con aprobación de la docente.
- **Accesibilidad:** foco visible con Tab, botón de bloqueo con `aria-pressed`, `aria-label` en los códigos ("Copiar #…") y en los cuadraditos guardados, mensaje con `role="status"` y códigos sobre fondo blanco para el contraste. **Lighthouse: 100 en Accesibilidad.**
- **Microfeedback:** mensaje que desaparece a los 2 segundos con `setTimeout`.
- **Responsive:** media query de 600px: en el celular las opciones quedan una debajo de la otra y los colores de a 2.

## Mejoras

### Funcionalidades extra 
- La paleta se regenera sola al cambiar la cantidad o el formato, y arranca con una paleta al abrir.
- Animación sutil al pasar el mouse por las tarjetas.
- Versión para celular con media query.
- Bloqueo de colores.
- Copiar el código de un color con un clic.
- Paletas guardadas en `localStorage`.

### Mejoras pendientes
- Respetar a quien desactiva las animaciones en su compu (`prefers-reduced-motion`).
- `aria-label` en el botón del candado que diga qué color bloquea.
- Proteger la lectura de paletas guardadas con `try...catch` por si el dato se rompe.
- Evitar guardar la misma paleta dos veces.
- Borrar paletas guardadas y volver a cargar una paleta guardada.

## Documentación IA
Usé la IA en cada etapa para validar mi código. Antes de aplicar una sugerencia me hice las 3 preguntas: ¿lo entiendo?, ¿lo necesito?, ¿lo puedo modificar?
El detalle de cada consulta (qué le pedí, qué me sugirió y qué decidí) está en [docs/documentacion-ia.md](docs/documentacion-ia.md).

Algunas capturas de los prompts:

![Prompt revisión HTML](docs/capturas/ia-A01-revision-html-2.png)
![Mi respuesta a la IA sobre el mensaje de feedback](docs/capturas/ia-D01-revision-avance-1.2-js.png)
![Diagnóstico del bloqueo de colores](docs/capturas/ia-D02-BloqueoDeTarjeta-1.4-js.png)
![Prompt guardado de paletas](docs/capturas/ia-D04-Rev-GuardadoDePaleta1.0-js.png)

## Flujo de la app
![Página publicada en GitHub Pages](docs/capturas/Github-publicaciodepagina-01.png)
![Paleta al abrir la página](docs/capturas/live-server-avance_10_paletaautogenerada.png)
![Mensaje de feedback](docs/capturas/live-server-avance_08.png)
![Animación al pasar el mouse](docs/capturas/live-server-avance_11-RevisionSombreadoyPopup.png)
![Versión celular](docs/capturas/live-server-avance_12-VersionCelularMQ.png)
![Colores bloqueados](docs/capturas/live-server-avance_13-BloqueoDeTarjeta.png)
![Código copiado](docs/capturas/live-server-avance_14-GuardadoDeCodigo.png)
![Paletas guardadas](docs/capturas/live-server-avance_16-CorreccionAnchoTarjetas-9Paletas.png)

---
Andrés Zulliger · Henry · Full Stack Developer con IA

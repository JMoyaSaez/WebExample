# ACTIVIDAD HCI · ANTES Y DESPUÉS: Rescata esta interfaz

**Duración:** 10–15 minutos · **Modalidad:** individual · **Tecnologías:** HTML5, CSS3 y JavaScript

## El reto

La misma noticia aparece dos veces:

- **ANTES (izquierda):** web deliberadamente mal diseñada. Tiene letra pequeña, contraste insuficiente y una animación que distrae. Es el caso de estudio; **no la modifiques**.
- **DESPUÉS (derecha):** web con una base de lectura mejorada. Tu misión es añadir **tres preferencias interactivas** para que cada persona pueda adaptar la experiencia a sus necesidades.

Al pulsar cada botón, **solo debe cambiar la versión «Después»**. Así podrás observar y explicar las diferencias entre ambas versiones.

## ¿Qué tienes que programar?

1. **Texto grande:** aumenta los párrafos de la columna derecha a **20 px**, con interlineado **1.8**.
2. **Alto contraste:** cambia los párrafos de la columna derecha a un tono muy oscuro (**#071426**).
3. **Reducir movimiento:** detén la animación decorativa de la columna derecha.

Los tres botones deben poder **activar y desactivar** su efecto por separado.

## Plan de trabajo (15 minutos)

| Tiempo | Acción |
|---|---|
| 0–2 min | Abre la web y compara «Antes» y «Después». Identifica los tres problemas. |
| 2–7 min | Completa **TODO 1, 2 y 3** en `styles.css`. |
| 7–12 min | Completa **TODO 4, 5 y 6** en `app.js`. |
| 12–15 min | Prueba los botones y publica los archivos en GitHub. |

## Archivos

- `index.html`: incluye las dos versiones y los botones; está preparado.
- `styles.css`: completa los tres bloques CSS marcados como **TODO 1–3**.
- `app.js`: completa los tres bloques de interacción marcados como **TODO 4–6**.

### Pistas (sin darte la solución completa)

El elemento de la columna derecha tiene `id="despues"`. JavaScript ya lo selecciona en la variable `vistaMejorada`. Para activar y desactivar una preferencia:

```js
const activado = vistaMejorada.classList.toggle(preferencia.claseCss);
boton.setAttribute('aria-pressed', String(activado));
```

En CSS, delimita cada regla con `#despues` para que **no altere la columna izquierda**. Por ejemplo:

```css
#despues.texto-grande .noticia__texto {
  font-size: 20px;
  line-height: 1.8;
}
```

Recuerda mostrar un mensaje comprensible en `estado.textContent` después de cada clic. **No necesitas instalar dependencias.**

## Pruebas que debes superar

- [ ] «Antes» conserva siempre sus problemas y no cambia al pulsar botones.
- [ ] «Después» es más legible desde el principio.
- [ ] Los tres botones funcionan de forma independiente en «Después».
- [ ] Pulsar de nuevo un botón desactiva su preferencia.
- [ ] Cada botón refleja su estado mediante `aria-pressed`.
- [ ] El mensaje inferior anuncia el último cambio.
- [ ] Puedes navegar con **Tab** y activar los botones con **Intro** o **Espacio**.
- [ ] En móvil, las dos versiones se apilan para mantener la lectura.

## Entrega en GitHub

Sube los cuatro archivos **`index.html`, `styles.css`, `app.js` e `INSTRUCCIONES.md`** a la raíz de tu repositorio. Activa **GitHub Pages** en la rama principal y carpeta raíz. Comparte la URL publicada.

**Reflexión para entregar (dos frases):** ¿Qué problema de la versión «Antes» perjudica más la experiencia? ¿Qué mejora de la versión «Después» aporta más valor y por qué?

**Extra, si terminas antes:** guarda y restaura las preferencias mediante `localStorage`.

> **Idea clave de HCI:** la accesibilidad básica debe formar parte del diseño inicial; las preferencias permiten adaptar todavía más la experiencia a cada usuario.

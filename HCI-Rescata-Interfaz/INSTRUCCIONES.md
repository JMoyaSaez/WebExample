# UX LAB · U9 · ACTIVIDAD HCI: Dos webs, dos experiencias

**Duración:** 15 minutos · **Modalidad:** individual · **Tecnologías:** HTML5, CSS3 y JavaScript

## Contexto

Imagina que trabajas como desarrollador/a de **NEXO**, un portal de noticias tecnológicas. La primera versión de su web recibe quejas: cuesta leer, hay demasiadas distracciones y en móvil aparece desplazamiento horizontal.

El equipo de diseño ha creado una segunda versión, más clara, responsiva y accesible. Ahora necesita que tú programes tres controles de personalización.

**Abre `index.html` y pulsa «Ver la web corregida».** Navegarás a una segunda página completa, `mejorada.html`. No son dos tarjetas en una misma pantalla: **son dos versiones del sitio NEXO**, con el mismo contenido principal.

| Primera pantalla | Segunda pantalla |
|---|---|
| `index.html` · Web sin corregir | `mejorada.html` · Web corregida |
| Letra pequeña y poco contraste | Texto legible y jerarquía clara |
| Publicidad y distracciones | Contenido prioritario |
| Animación muy rápida | Movimiento sutil |
| Ancho fijo, problemática en móvil | Diseño responsivo |
| **Solo analizar** | **Analizar y programar** |

## Tu misión

En la **pantalla corregida**, completa seis TODO para hacer funcionar tres botones:

1. **Texto grande:** cambiar el tamaño de los párrafos del artículo a **20 px** y su interlineado a **1.8**.
2. **Alto contraste:** cambiar el color de los párrafos del artículo a **#071426**.
3. **Reducir movimiento:** desactivar la animación decorativa del artículo.

**Importante:** no debes editar `index.html` ni modificar los estilos de la versión sin corregir. Todos los cambios interactivos se aplicarán al artículo `#despues` de `mejorada.html`.

## Propuesta de 15 minutos

| Tiempo | Actividad |
|---|---|
| 0–3 min | Visita ambas pantallas. Anota tres diferencias de usabilidad. |
| 3–8 min | Resuelve **TODO 1, 2 y 3** al final de `styles.css`. |
| 8–12 min | Resuelve **TODO 4, 5 y 6** de `app.js`. |
| 12–15 min | Comprueba los controles y sube los archivos a GitHub. |

## Archivos

- **`index.html`**: primera pantalla, deliberadamente mal diseñada. No editar.
- **`mejorada.html`**: segunda pantalla, con correcciones de UX y controles preparados.
- **`styles.css`**: estilos de ambas pantallas y tres TODO para personalizar el artículo corregido.
- **`app.js`**: lógica de los botones y tres TODO de interacción.
- **`INSTRUCCIONES.md`**: este documento.

### Pistas de código

En `app.js` ya existe la referencia:

```js
const vistaMejorada = document.getElementById('despues');
```

Para activar y desactivar una clase:

```js
const activado = vistaMejorada.classList.toggle(preferencia.claseCss);
boton.setAttribute('aria-pressed', String(activado));
```

En `styles.css` asegúrate de que las reglas solo afecten al artículo de `mejorada.html`:

```css
#despues.texto-grande .noticia__texto {
  font-size: 20px;
  line-height: 1.8;
}
```

También debes anunciar el cambio en `estado.textContent`. **No necesitas instalar librerías ni utilizar un servidor.**

## Checklist de pruebas

- [ ] Puedo navegar de la web sin corregir a la corregida y volver.
- [ ] Son pantallas distintas, no dos columnas de la misma página.
- [ ] La web original permanece intacta después de mis cambios.
- [ ] Los tres botones de la web corregida se pueden activar y desactivar por separado.
- [ ] Cada botón refleja su estado mediante `aria-pressed`.
- [ ] Un mensaje accesible informa del último cambio.
- [ ] Los controles funcionan usando Tab, Intro y Espacio.
- [ ] La pantalla corregida se adapta a móvil sin desplazamiento horizontal.

## Entrega

Sube **los cinco archivos** al mismo repositorio de GitHub. En **Settings → Pages**, publica la rama principal desde la carpeta raíz.

GitHub Pages abrirá automáticamente `index.html` (versión original), y el botón «Ver la web corregida» te llevará a `mejorada.html`.

**Reflexión (dos frases):** ¿Qué error de la primera web perjudica más al usuario? ¿Qué decisión de la segunda web aporta mayor mejora y por qué?

### Si terminas antes

Utiliza `localStorage` para recordar las tres preferencias de lectura al volver a visitar la pantalla corregida.

> **Idea clave HCI:** la accesibilidad básica no debe depender de un botón opcional. Una web debe funcionar bien desde el principio; los controles de personalización aportan un nivel adicional de adaptación.

# ACTIVIDAD HCI: Rescata esta interfaz

**Duración:** 10–15 minutos · **Modalidad:** individual

## Misión

Tienes una página HTML5 con una noticia que presenta tres problemas: texto pequeño, poco contraste y animación constante.

Programa los tres botones para que permitan:

1. **Texto grande:** aumentar el cuerpo de la noticia a 17 px y el interlineado a 1.7.
2. **Alto contraste:** oscurecer el texto para facilitar la lectura.
3. **Reducir movimiento:** detener la animación decorativa.

## Archivos

- `index.html`: estructura semántica y botones (preparado).
- `styles.css`: completa los bloques **TODO 1, 2 y 3**.
- `app.js`: completa los bloques **TODO 4, 5 y 6**.

**Pistas:**

```js
const activado = document.body.classList.toggle(preferencia.claseCss);
boton.setAttribute('aria-pressed', String(activado));
```

```css
body.texto-grande .noticia__texto {
  font-size: 17px;
  line-height: 1.7;
}
```

Adapta los patrones a los tres botones. No hace falta instalar ninguna dependencia.

## Comprobaciones antes de entregar

- [ ] Funcionan los tres botones de forma independiente.
- [ ] Puedo activar y desactivar cada preferencia.
- [ ] Los botones actualizan `aria-pressed` correctamente.
- [ ] Un mensaje confirma al usuario el último cambio.
- [ ] Puedo utilizar la web con Tab y barra espaciadora.
- [ ] La página funciona en móvil y escritorio.

## Entrega en GitHub

Sube **index.html, styles.css, app.js** e **INSTRUCCIONES.md** a la raíz del repositorio. Activa GitHub Pages para la rama principal y carpeta raíz. Comparte la URL publicada.

Responde en dos frases:

**¿Cuál de las tres mejoras tiene mayor impacto en la usabilidad de la noticia? ¿Por qué?**

## Extra si terminas antes

Guarda y recupera las preferencias del usuario mediante `localStorage`.

> Nota HCI: la personalización es útil, pero una web debería ser accesible desde su diseño inicial. Los problemas de esta página son intencionados para practicar.

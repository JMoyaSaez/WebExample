# Mobile UX Lab · Unidad 10 HCI

Una aplicación, dos lenguajes visuales. Laboratorio web de 10–15 minutos para comparar Android (inspirado en Material Design 3) e iOS (inspirado en Apple HIG). No es una aplicación nativa, un emulador ni una implementación oficial de ambos sistemas. La simulación de Dynamic Type y Safe Areas ayuda a visualizar los conceptos; no reproduce las APIs nativas.

## Inicio rápido

Abre `index.html` en un navegador moderno o sirve la carpeta con `python -m http.server 8000`. Los audios son locales; no hacen falta CDN, API, npm ni conexión a Internet una vez descargado el proyecto. El ajuste de volumen funciona en navegadores que permiten cambiar `HTMLMediaElement.volume` (en ciertos dispositivos móviles el volumen lo controla el sistema).

## Actividad (15 minutos)

1. **3 min:** reproduce una pista y alterna Android/iOS. Verifica que la reproducción y su posición no se reinician. Compara botones, navegación, superficies y jerarquía.
2. **4 min:** busca `TODO 1` en `android.css`. Cambia la paleta de Android, manteniendo el contraste entre el texto y su fondo. No cambies los colores de iOS.
3. **4 min:** busca `TODO 2` en `index.html` y `app.js`. Añade un botón de reinicio con nombre accesible. Al activarlo, vuelve al inicio de la pista sin modificar el estado de reproducción. Usa un listener de clic y `audio.currentTime`.
4. **2 min:** prueba ambos modos de color, texto ampliado, teclado y Safe Areas. Comprueba que los controles siguen siendo visibles y utilizables. Activa iOS para alternar Dynamic Island y notch.
5. **2 min:** guarda los cambios y súbelos a GitHub.

### Comprobación

- La misma tarea se puede completar en las dos interfaces.
- Cambiar de plataforma no reinicia la música.
- El botón nuevo funciona tanto en pausa como en reproducción.
- El texto ampliado no oculta ni superpone los controles.
- Los botones se pueden activar con el teclado y tienen foco visible.
- Las áreas de interacción están separadas de las zonas reservadas simuladas.

Pregunta final: ¿Qué patrón cambiarías para facilitar el uso con una sola mano? Justifica tu respuesta en dos frases.

## GitHub Pages

Descomprime el ZIP y sube **el contenido de la carpeta** a la raíz del repositorio (conserva `assets/`). En Settings → Pages → Build and deployment, selecciona Deploy from a branch, rama `main` y carpeta `/ (root)`. Guarda y abre la URL que muestra GitHub.

## Archivos

- `index.html`: estructura semántica y controles.
- `styles.css`: componentes comunes, diseño responsivo, accesibilidad y marco simulado.
- `android.css`: tema Android; contiene TODO 1.
- `ios.css`: tema iOS.
- `app.js`: estado, audio, navegación y personalización; contiene TODO 2.
- `assets/`: tres pistas musicales originales sintetizadas para esta actividad, sin grabaciones comerciales ni bibliotecas externas.

Referencias de estudio: https://m3.material.io/ y https://developer.apple.com/design/human-interface-guidelines/

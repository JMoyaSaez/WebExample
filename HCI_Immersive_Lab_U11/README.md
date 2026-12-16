# HCI Immersive Lab · v1.0

Actividad de la Unidad 11: realidad física, aumentada y virtual. Duración orientativa: 10–15 minutos. Situarla después de la diapositiva 5 de la Clase 1.

## Publicación
Descomprimir el ZIP en la raíz de un repositorio GitHub. En Settings > Pages, elegir Deploy from a branch, rama main y /(root). Abrir la URL de Pages. También puede abrirse index.html localmente para la simulación sin cámara. Sin dependencias externas.

## Actividad
1. Comparar Real, AR y VR.
2. En AR mover el robot, cambiar tamaño/rotación, iluminación y oclusión. Simular pérdida de seguimiento y recalibrar.
3. En VR variar el punto de vista. Completar las tres misiones y la reflexión final.
4. Debatir cómo se aplican las heurísticas de Nielsen: visibilidad, control y recuperación.

## Implementación
HTML5 semántico, CSS3 (perspectiva, transformaciones, sombras, transiciones, media queries) y JavaScript nativo. Ilustraciones generadas optimizadas en WebP. El robot interactivo es un SVG independiente; el fondo físico es idéntico en Real/AR. La escena VR combina CSS 3D con un recorte de una ilustración espacial. Galería de referencias visuales incluida.

La aplicación es un simulador conceptual en pantalla, no una implementación AR/VR inmersiva. No usa Three.js, SLAM, WebXR ni detección real de superficies. La cámara opcional utiliza getUserMedia (HTTPS, permiso explícito, sin audio), solo superpone el objeto en pantalla y se detiene al salir de AR o abandonar la página. No se envían imágenes ni datos de evaluación; tema y preferencia de movimiento se guardan localmente.

## Controles
Los sliders son accesibles por teclado; la manipulación con ratón/táctil es alternativa. La preferencia del sistema para reducir movimiento se respeta. Los resultados de las misiones permanecen en la sesión actual. La reflexión tiene feedback inmediato.

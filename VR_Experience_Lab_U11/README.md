# VR Experience Lab — HCI · Unidad 11 · Clase 2

Actividad docente: **10–15 minutos**. HTML5, CSS3 y JavaScript sin frameworks ni servicios externos.

## Objetivo
Experimentar dos diseños de la misma interfaz inmersiva, rediseñar seis aspectos HCI y evaluar los cambios con datos realmente medidos. Es una simulación visual de realidad virtual en pantalla (no WebXR ni seguimiento de cabeza); no requiere gafas, permisos ni cámara.

## Publicación
Descomprime el ZIP en una carpeta del repositorio GitHub. Mantén juntos `index.html`, `styles.css`, `app.js` y `assets/`. Abre `index.html` para uso local o utiliza GitHub Pages si ya está activado en el repositorio. Todas las rutas son relativas.

## Guía docente
1. **Briefing (1 min):** leer la misión.
2. **Misión A (3 min):** recuperar energía, oxígeno y comunicaciones, desde el sector de comunicaciones. Explorar códigos, navegación y feedback. Las pistas son voluntarias.
3. **Rediseño (3 min):** modificar etiquetas, tamaños, jerarquía, feedback, orientación y sobrecarga; probar la mini consola. Formular una hipótesis.
4. **Misión B (2–3 min):** repetir exactamente la misión. Cambian los ajustes de interfaz, no los objetivos ni su orden.
5. **Evaluación (3 min):** comparar métricas, responder tres preguntas, escribir reflexión y descargar el informe. Opcionalmente entregar el TXT al docente mediante el campus virtual.

## Métricas
- Tiempo: desde inicio de cada prueba hasta la última acción correcta (incluye lectura y exploración).
- Acciones: selecciones de consola, desplazamientos entre sectores y solicitudes de pista. No incluye ajustes globales o pantalla completa.
- Errores: acciones de consola incorrectas o fuera de secuencia.
- Giros/saltos y pistas: subcontadores de acciones.
- No se almacenan ni envían datos a ningún servidor. Si recargas, pierdes el progreso; descarga el informe antes.
- El orden A→B puede generar aprendizaje. No atribuyas todas las diferencias al diseño. Para experimentar entre grupos, sería interesante contrabalancear el orden de las interfaces en una futura versión.

## Decisiones de diseño
La interfaz A es deliberadamente menos clara, pero no bloquea la navegación por teclado ni provoca movimientos bruscos. El modo B permite activar o desactivar las seis mejoras de manera independiente. El encuadre simulado no equivale al campo óptico de un HMD. La transición es corta o instantánea; se respeta la preferencia del sistema de movimiento reducido. Las etiquetas y objetivos son HTML real, compatibles con teclado; no se ha realizado una auditoría formal WCAG.

## Solución
- Energía: RST PWR / Restablecer energía.
- Oxígeno: STAB O₂ / Estabilizar oxígeno.
- Comunicaciones: TX STAT / Enviar estado.
- Autoevaluación: 1A, 2B, 3C.
La imagen espacial se reutiliza del material gráfico del laboratorio inmersivo U11.

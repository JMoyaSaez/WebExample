// UX LAB · U9 · Actividad de 15 minutos
// El HTML de partida ya incluye los botones.
// Completa estos TODO para activar los tres modos.

const preferencias = [
  { botonId: 'btnTexto', claseCss: 'texto-grande', nombre: 'Texto grande' },
  { botonId: 'btnContraste', claseCss: 'alto-contraste', nombre: 'Alto contraste' },
  { botonId: 'btnMovimiento', claseCss: 'movimiento-reducido', nombre: 'Reducir movimiento' }
];

const estado = document.getElementById('estado');
const vistaMejorada = document.getElementById('despues');

preferencias.forEach(preferencia => {
  const boton = document.getElementById(preferencia.botonId);
  boton.addEventListener('click', () => {
    // TODO 4: activa/desactiva la clase SOLO sobre la noticia #despues.
    // Pista: vistaMejorada.classList.toggle(preferencia.claseCss);

    // TODO 5: refleja el estado real en el botón (aria-pressed).
    // Pista: boton.setAttribute('aria-pressed', String(activado));

    // TODO 6: comunica al usuario qué preferencia acaba de cambiar.
    // Pista: estado.textContent = preferencia.nombre + ': activada/desactivada';
  });
});

// EXTRA: guarda las preferencias en localStorage y restáuralas al cargar.

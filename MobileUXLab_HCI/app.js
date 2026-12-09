'use strict';
const $ = id => document.getElementById(id);
const root = document.documentElement;
const audio = $('audio');
const tracks = [
  { title: 'Electric Sunset', artist: 'Pulse Lab · Synthwave', src: 'assets/electric-sunset.mp3' },
  { title: 'Ocean Signal', artist: 'Pulse Lab · Chill electronic', src: 'assets/ocean-signal.mp3' },
  { title: 'Night Orbit', artist: 'Pulse Lab · Ambient', src: 'assets/night-orbit.mp3' }
];
let index = 0;
let playRequest = 0;
const announce = message => { $('feedback').textContent = message; };
const formatTime = seconds => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}` : '0:00';
function refreshPlayback() {
  const playing = !audio.paused && !audio.ended;
  $('play').setAttribute('aria-label', playing ? 'Pausar' : 'Reproducir');
  $('play-icon').setAttribute('href', playing ? '#i-pause' : '#i-play');
}
function refreshTime() {
  const valid = Number.isFinite(audio.duration) && audio.duration > 0;
  $('seek').disabled = !valid;
  $('seek').value = valid ? Math.round(audio.currentTime / audio.duration * 1000) : 0;
  $('seek').setAttribute('aria-valuetext', `${formatTime(audio.currentTime)} de ${formatTime(audio.duration)}`);
  $('elapsed').textContent = formatTime(audio.currentTime);
  $('duration').textContent = formatTime(audio.duration);
}
async function startPlayback() {
  const request = ++playRequest;
  $('player-error').hidden = true;
  try { await audio.play(); }
  catch (error) {
    if (request !== playRequest || error.name === 'AbortError') return;
    $('player-error').textContent = 'No se pudo reproducir la pista. Comprueba los archivos de audio e inténtalo de nuevo.';
    $('player-error').hidden = false;
  }
  refreshPlayback();
}
function refreshLibrary() {
  document.querySelectorAll('.track-row').forEach((row, i) => {
    if (i === index) row.setAttribute('aria-current', 'true'); else row.removeAttribute('aria-current');
    row.querySelector('use').setAttribute('href', i === index ? '#i-check' : '#i-play');
  });
}
function selectTrack(i, autoplay = !audio.paused) {
  ++playRequest;
  index = (i + tracks.length) % tracks.length;
  const track = tracks[index];
  audio.pause();
  audio.src = track.src;
  $('track-title').textContent = track.title;
  $('track-artist').textContent = track.artist;
  $('cover').dataset.track = index;
  $('cover-number').textContent = String(index + 1).padStart(2, '0');
  $('player-error').hidden = true;
  refreshTime(); refreshPlayback(); refreshLibrary();
  announce(`Pista seleccionada: ${track.title}`);
  if (autoplay) startPlayback();
}
function setView(view) {
  const player = view === 'player';
  $('player-panel').hidden = !player;
  $('library-panel').hidden = player;
  $('app-title').textContent = player ? 'Reproduciendo' : 'Biblioteca';
  $('nav-player').removeAttribute('aria-current'); $('nav-library').removeAttribute('aria-current');
  $(player ? 'nav-player' : 'nav-library').setAttribute('aria-current', 'page');
}
function setPlatform(platform) {
  root.dataset.platform = platform;
  const ios = platform === 'ios';
  $('device-label').textContent = ios ? 'iOS · HUMAN INTERFACE GUIDELINES' : 'ANDROID · MATERIAL 3';
  $('platform-note').textContent = ios ? 'iOS: controles ligeros, navegación inferior y contenido protagonista. Observa la Dynamic Island y el indicador de inicio.' : 'Android: superficies tonales, botón principal destacado y navegación inferior con indicador de selección.';
  $('notch-setting').hidden = !ios;
  announce(ios ? 'Interfaz iOS' : 'Interfaz Android');
}
document.querySelectorAll('input[name="platform"]').forEach(radio => radio.addEventListener('change', () => { if (radio.checked) setPlatform(radio.value); }));
$('dark').addEventListener('change', e => { root.dataset.theme = e.target.checked ? 'dark' : 'light'; });
$('large').addEventListener('change', e => root.classList.toggle('large-text', e.target.checked));
$('safe').addEventListener('change', e => root.classList.toggle('show-safe', e.target.checked));
$('motion').addEventListener('change', e => root.classList.toggle('reduce-motion', e.target.checked));
$('notch').addEventListener('change', e => root.classList.toggle('classic-notch', e.target.checked));
$('play').addEventListener('click', () => { if (audio.paused) startPlayback(); else { ++playRequest; audio.pause(); } });
$('prev').addEventListener('click', () => selectTrack(index - 1));
$('next').addEventListener('click', () => selectTrack(index + 1));
$('seek').addEventListener('input', e => { if (Number.isFinite(audio.duration)) { audio.currentTime = Number(e.target.value) / 1000 * audio.duration; refreshTime(); } });
$('volume').addEventListener('input', e => { audio.volume = Number(e.target.value) / 100; $('volume-value').textContent = `${e.target.value}%`; });
$('nav-player').addEventListener('click', () => setView('player'));
$('nav-library').addEventListener('click', () => setView('library'));
tracks.forEach((track, i) => {
  const button = document.createElement('button'); button.className = 'track-row'; button.type = 'button';
  const content = document.createElement('div'); const title = document.createElement('strong'); const artist = document.createElement('small');
  title.textContent = track.title; artist.textContent = track.artist; content.append(title, artist); button.append(content);
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg'); svg.setAttribute('aria-hidden','true'); const use = document.createElementNS(svg.namespaceURI,'use'); use.setAttribute('href','#i-play'); svg.append(use); button.append(svg);
  button.addEventListener('click', () => { selectTrack(i, true); setView('player'); $('nav-player').focus(); });
  $('tracks').append(button);
});
['play','pause','ended','emptied'].forEach(event => audio.addEventListener(event, refreshPlayback));
['timeupdate','durationchange','loadedmetadata','emptied','seeked'].forEach(event => audio.addEventListener(event, refreshTime));
audio.addEventListener('ended', () => { announce('Fin de la pista'); });
audio.addEventListener('error', () => { $('player-error').textContent = 'No se ha podido cargar el audio local.'; $('player-error').hidden = false; });
audio.volume = 0.6;
refreshPlayback(); refreshTime(); refreshLibrary();
// TODO 2: al pulsar el nuevo botón, asigna 0 a audio.currentTime,
// actualiza la posición con refreshTime() y anuncia la acción con announce().
// El botón no debe cambiar si la música estaba en reproducción o en pausa.

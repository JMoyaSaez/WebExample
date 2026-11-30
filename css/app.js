/* CSS3 LAB · Motor de interacciones sin frameworks ni dependencias externas. */
(() => {
  'use strict';

  const labs = window.CSS_LABS || [];
  const $ = selector => document.querySelector(selector);
  const nav = $('#labNavigation');
  const stage = $('#demoStage');
  const controls = $('#controls');
  const codeText = $('#codeText');
  const codeTabs = [...document.querySelectorAll('[data-code-tab]')];
  const STORAGE = 'css3-lab-hci-v1';
  const DEFAULT_JS = '// Esta demostración se consigue con CSS3.\n// JavaScript solo gestiona los controles del laboratorio.';
  let lessonIndex = 0;
  let state = {};
  let activeTab = 'css';
  let visited = new Set();
  let theme = 'light';
  let toastTimeout;

  function restoreProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE) || '{}');
      if (Array.isArray(saved.visited)) {
        visited = new Set(saved.visited.filter(id => labs.some(lab => lab.id === id)));
      }
      if (saved.theme === 'dark') theme = 'dark';
      if (labs.some(lab => lab.id === saved.current)) {
        lessonIndex = labs.findIndex(lab => lab.id === saved.current);
      }
    } catch { /* Sigue funcionando si el navegador bloquea almacenamiento. */ }
  }

  function persistProgress() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify({
        visited: [...visited], current: labs[lessonIndex].id, theme
      }));
    } catch { /* El aprendizaje no depende de localStorage. */ }
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  function renderNavigation() {
    nav.replaceChildren();
    let lastGroup = '';
    labs.forEach((lab, index) => {
      if (lab.group !== lastGroup) {
        const label = document.createElement('div');
        label.className = 'nav-group-label';
        label.textContent = lab.group;
        nav.append(label);
        lastGroup = lab.group;
      }
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'nav-lab' + (index === lessonIndex ? ' is-active' : '');
      button.setAttribute('aria-current', index === lessonIndex ? 'step' : 'false');
      const number = document.createElement('span');
      number.className = 'lab-index';
      number.textContent = String(index + 1).padStart(2, '0');
      const title = document.createElement('span');
      title.className = 'lab-title';
      title.textContent = lab.title;
      const check = document.createElement('span');
      check.className = 'lab-seen';
      check.setAttribute('aria-label', visited.has(lab.id) ? 'Visto' : 'Pendiente');
      check.textContent = visited.has(lab.id) ? '✓' : '';
      button.append(number, title, check);
      button.addEventListener('click', () => selectLesson(index, true));
      nav.append(button);
    });
    $('#progressCount').textContent = visited.size + '/' + labs.length;
    $('#progressFill').style.width = (visited.size / labs.length * 100) + '%';
  }

  function renderControls() {
    controls.replaceChildren();
    const lab = labs[lessonIndex];
    lab.controls.forEach((control, index) => {
      const item = document.createElement('div');
      item.className = 'control-item';
      const top = document.createElement('div');
      top.className = 'control-top';
      const label = document.createElement('label');
      const id = 'control-' + control.key;
      label.setAttribute('for', id);
      label.textContent = control.label;
      const value = document.createElement('output');
      value.className = 'control-value';
      value.id = 'value-' + control.key;
      top.append(label, value);
      let input;
      if (control.type === 'select') {
        input = document.createElement('select');
        control.options.forEach(option => {
          const element = document.createElement('option');
          element.value = String(option.value);
          element.textContent = option.label;
          input.append(element);
        });
        input.value = String(state[control.key]);
      } else {
        input = document.createElement('input');
        input.type = 'range';
        input.min = control.min;
        input.max = control.max;
        input.step = control.step;
        input.value = state[control.key];
      }
      input.id = id;
      input.dataset.key = control.key;
      input.setAttribute('aria-describedby', value.id);
      input.addEventListener(control.type === 'select' ? 'change' : 'input', event => {
        const raw = event.currentTarget.value;
        state[control.key] = typeof lab.defaults[control.key] === 'number'
          ? Number(raw) : raw;
        updateControlValue(control);
        updatePreview();
      });
      item.append(top, input);
      controls.append(item);
      updateControlValue(control);
    });
  }

  function updateControlValue(control) {
    const element = $('#value-' + control.key);
    if (!element) return;
    const value = state[control.key];
    if (control.type === 'select') {
      element.textContent = control.options.find(option => String(option.value) === String(value))?.label.split(' · ')[0] || String(value);
    } else {
      element.textContent = String(value) + (control.unit || '');
    }
  }

  function getCode(tab) {
    const lab = labs[lessonIndex];
    if (tab === 'css') return lab.css(state);
    if (tab === 'html') return lab.codeHtml || lab.html;
    return lab.js || DEFAULT_JS;
  }

  function updateCode() {
    codeText.textContent = getCode(activeTab);
    $('#downloadExtension').textContent = '.' + (activeTab === 'js' ? 'js' : activeTab);
    codeTabs.forEach(tab => {
      const selected = tab.dataset.codeTab === activeTab;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
  }

  function updatePreview() {
    const lab = labs[lessonIndex];
    $('#liveCss').textContent = lab.css(state);
    if (lab.id === 'responsive') {
      const frame = stage.querySelector('#responsiveFrame');
      if (frame) {
        frame.srcdoc = lab.frameHTML(state);
        const ruler = stage.querySelector('#rulerWidth');
        if (ruler) ruler.textContent = state.width;
      }
    }
    updateCode();
  }

  function setupDemoInteractions() {
    const lab = labs[lessonIndex];
    if (lab.id === 'transition') {
      const button = stage.querySelector('.transition-example');
      button.addEventListener('click', () => {
        const active = button.classList.toggle('is-active');
        button.setAttribute('aria-pressed', String(active));
      });
    }
    if (lab.id === 'animation') {
      const button = stage.querySelector('.animation-pause');
      const container = stage.querySelector('.animation-example');
      button.addEventListener('click', () => {
        const paused = container.classList.toggle('is-paused');
        button.textContent = paused ? '▶ Reanudar animación' : '⏸ Pausar animación';
        button.setAttribute('aria-pressed', String(paused));
      });
    }
    if (lab.id === 'pseudo') {
      const form = stage.querySelector('.state-example');
      const input = stage.querySelector('#stateEmail');
      form.addEventListener('submit', event => event.preventDefault());
      form.querySelector('button').addEventListener('click', () => {
        const output = form.querySelector('.state-feedback');
        output.textContent = input.checkValidity()
          ? '✓ Formato correcto. ¡Buen trabajo!'
          : 'Revisa el correo: falta un formato válido.';
        output.style.color = input.checkValidity() ? '#127b64' : '#b44337';
      });
    }
    if (lab.id === 'scroll') {
      const track = stage.querySelector('.snap-track');
      track.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          track.scrollBy({left: event.key === 'ArrowRight' ? 225 : -225, behavior: 'smooth'});
        }
      });
    }
  }

  function closeMenu() {
    $('#sidebar').classList.remove('is-open');
    $('#menuBackdrop').hidden = true;
    $('#openMenu').setAttribute('aria-expanded', 'false');
  }

  function selectLesson(index, fromNavigation = false) {
    if (index < 0 || index >= labs.length) return;
    lessonIndex = index;
    const lab = labs[index];
    state = {...lab.defaults};
    visited.add(lab.id);
    $('#lessonCategory').textContent = lab.group.toUpperCase();
    $('#lessonIndex').textContent = String(index + 1).padStart(2, '0') + ' DE ' + labs.length;
    $('#lessonTitle').textContent = lab.title;
    $('#lessonDescription').textContent = lab.description;
    $('#previewLabel').textContent = lab.label;
    $('#hciInsight').textContent = lab.hci;
    $('#challengeText').textContent = lab.challenge;
    $('#hintText').textContent = lab.hint;
    $('#hintText').hidden = true;
    $('#hintButton').textContent = 'Ver una pista';
    $('#hintButton').setAttribute('aria-expanded', 'false');
    $('#prevLab').disabled = index === 0;
    $('#nextLab').disabled = index === labs.length - 1;
    activeTab = 'css';
    stage.innerHTML = lab.html;
    renderControls();
    setupDemoInteractions();
    updatePreview();
    renderNavigation();
    persistProgress();
    if (fromNavigation) {
      closeMenu();
      $('#lesson').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
    }
  }

  async function copyCode() {
    const code = getCode(activeTab);
    try {
      await navigator.clipboard.writeText(code);
      showToast('Código copiado. ¡Listo para probarlo!');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.append(textarea);
      textarea.select();
      const succeeded = document.execCommand('copy');
      textarea.remove();
      showToast(succeeded ? 'Código copiado.' : 'Selecciona el código para copiarlo.');
    }
  }

  function downloadCode() {
    const ext = activeTab === 'js' ? 'js' : activeTab;
    const code = getCode(activeTab);
    const mime = activeTab === 'css' ? 'text/css' : activeTab === 'html' ? 'text/html' : 'text/javascript';
    const file = new Blob([code], {type: mime + ';charset=utf-8'});
    const href = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = href;
    link.download = 'css3-lab-' + labs[lessonIndex].id + '.' + ext;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
    showToast('Archivo .' + ext + ' preparado para descargar.');
  }

  function wireEvents() {
    $('#prevLab').addEventListener('click', () => selectLesson(lessonIndex - 1, true));
    $('#nextLab').addEventListener('click', () => selectLesson(lessonIndex + 1, true));
    $('#resetLab').addEventListener('click', () => {
      state = {...labs[lessonIndex].defaults};
      stage.innerHTML = labs[lessonIndex].html;
      renderControls();
      setupDemoInteractions();
      updatePreview();
      showToast('Valores iniciales restaurados.');
    });
    $('#copyCode').addEventListener('click', copyCode);
    $('#downloadCode').addEventListener('click', downloadCode);
    codeTabs.forEach(tab => tab.addEventListener('click', () => {
      activeTab = tab.dataset.codeTab;
      updateCode();
    }));
    $('#hintButton').addEventListener('click', () => {
      const nextHidden = !$('#hintText').hidden;
      $('#hintText').hidden = nextHidden;
      $('#hintButton').setAttribute('aria-expanded', String(!nextHidden));
      $('#hintButton').textContent = nextHidden ? 'Ver una pista' : 'Ocultar pista';
    });
    $('#themeToggle').addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      document.body.classList.toggle('dark', theme === 'dark');
      $('#themeToggle').setAttribute('aria-label', theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro');
      persistProgress();
    });
    $('#openMenu').addEventListener('click', () => {
      $('#sidebar').classList.add('is-open');
      $('#menuBackdrop').hidden = false;
      $('#openMenu').setAttribute('aria-expanded', 'true');
      $('#closeMenu').focus();
    });
    $('#closeMenu').addEventListener('click', () => { closeMenu(); $('#openMenu').focus(); });
    $('#menuBackdrop').addEventListener('click', closeMenu);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && $('#sidebar').classList.contains('is-open')) {
        closeMenu();
        $('#openMenu').focus();
      }
    });
  }

  if (!labs.length) {
    $('#lessonTitle').textContent = 'No se pudieron cargar los ejemplos';
    return;
  }
  restoreProgress();
  document.body.classList.toggle('dark', theme === 'dark');
  wireEvents();
  selectLesson(lessonIndex);
})();

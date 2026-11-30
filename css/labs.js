/* CSS3 LAB: catálogo pedagógico. Cada ejemplo contiene su HTML, CSS y una reflexión HCI. */
window.CSS_LABS = [
  {
    id: 'box', group: 'Fundamentos', title: 'El modelo de caja',
    description: 'Comprende content, padding, border y margin. Modifica el espacio interior y exterior de una tarjeta.',
    hci: 'Los espacios no son decoración: separan acciones, crean jerarquía y evitan pulsaciones accidentales. Un botón necesita una zona de interacción cómoda.',
    challenge: 'Consigue una tarjeta con 32 px de espacio interior, 4 px de borde y una separación de 20 px.',
    hint: 'Prueba padding = 32, border = 4 y margin = 20.',
    label: 'Observa cómo crece el elemento al añadir espacio',
    defaults: {padding: 24, border: 3, margin: 12},
    controls: [
      {key:'padding', label:'Espacio interior', type:'range', min:0, max:60, step:2, unit:'px'},
      {key:'border', label:'Grosor del borde', type:'range', min:0, max:12, step:1, unit:'px'},
      {key:'margin', label:'Margen exterior', type:'range', min:0, max:40, step:2, unit:'px'}
    ],
    html: `<div class="box-outer"><div class="box-target"><span class="box-kicker">CONTENIDO</span><strong>Una tarjeta legible</strong><small>El padding separa el texto del borde.</small></div></div>`,
    css: s => `.box-outer { background: #d3f5e9; padding: 8px; border: 1px dashed #28ac8a; border-radius: 16px; }
.box-target {
  box-sizing: border-box;
  margin: ${s.margin}px;
  padding: ${s.padding}px;
  border: ${s.border}px solid #54bfa7;
  border-radius: 12px;
  background: white;
  color: #14263d;
  display: grid; gap: 10px; min-width: 165px;
  box-shadow: 0 8px 24px #123a3314;
}
.box-target strong { font-size: 19px; }
.box-target small { color: #617184; }
.box-kicker { font: 700 10px system-ui; color: #168b74; letter-spacing: .16em; }`
  },
  {
    id: 'gradient', group: 'Fundamentos', title: 'Colores y degradados',
    description: 'Los gradientes crean profundidad y dirección visual sin utilizar archivos de imagen.',
    hci: 'Una combinación atractiva puede perder legibilidad. Comprueba siempre el contraste del texto sobre el fondo y evita usar solo color para transmitir estados.',
    challenge: 'Crea un degradado diagonal y comprueba si el texto blanco sigue siendo legible en ambos extremos.',
    hint: 'Empieza por un ángulo de 135° y prueba combinaciones de azul y violeta.',
    label: 'El degradado se dibuja directamente con CSS',
    defaults: {angle: 125, hue: 212, hue2: 270},
    controls: [
      {key:'angle', label:'Dirección', type:'range', min:0, max:360, step:5, unit:'°'},
      {key:'hue', label:'Tono inicial', type:'range', min:0, max:360, step:5, unit:'°'},
      {key:'hue2', label:'Tono final', type:'range', min:0, max:360, step:5, unit:'°'}
    ],
    html: `<article class="gradient-banner"><span class="gradient-orb"></span><div><small>EXPLORA EL COLOR</small><h3>Diseñar también<br>es dirigir la mirada.</h3><p>Un fondo puede reforzar la jerarquía visual.</p></div><span class="gradient-arrow" aria-hidden="true">↗</span></article>`,
    css: s => `.gradient-banner {
  background: linear-gradient(${s.angle}deg,
    hsl(${s.hue} 75% 35%), hsl(${s.hue2} 75% 48%));
  color: #fff; padding: 36px; border-radius: 24px;
  position: relative; overflow: hidden; min-height: 245px;
  width: min(100%, 510px); display: flex; align-items: end;
}
.gradient-banner div { z-index: 1; position: relative; }
.gradient-banner h3 { font-size: clamp(24px, 5vw, 33px); margin: 8px 0 12px; line-height: 1.15; }
.gradient-banner p { font-size: 13px; opacity: .9; margin: 0; }
.gradient-banner small { font-weight: 800; letter-spacing: .15em; }
.gradient-orb { position: absolute; width: 180px; height: 180px; border-radius: 50%; top: -45px; right: -35px; border: 30px solid #ffffff24; }
.gradient-arrow { position: absolute; top: 23px; right: 27px; font-size: 31px; }`
  },
  {
    id: 'type', group: 'Fundamentos', title: 'Tipografía y jerarquía',
    description: 'Experimenta con tamaño, peso, interlineado y espaciado entre letras en una interfaz real.',
    hci: 'La jerarquía tipográfica ayuda a localizar información rápidamente. Tamaños demasiado pequeños o líneas demasiado juntas dificultan la lectura y aumentan la carga cognitiva.',
    challenge: 'Encuentra una combinación cómoda para leer en móvil: título destacado y párrafo con suficiente interlineado.',
    hint: 'Prueba 28 px, peso 700, interlineado 1.6 y espaciado cercano a 0.',
    label: 'Jerarquía visual mediante propiedades tipográficas',
    defaults: {size: 27, weight: 700, leading: 1.5, spacing: 0},
    controls: [
      {key:'size', label:'Tamaño del título', type:'range', min:18, max:42, step:1, unit:'px'},
      {key:'weight', label:'Peso', type:'select', options:[{value:400,label:'400 · Regular'},{value:500,label:'500 · Medium'},{value:600,label:'600 · Semibold'},{value:700,label:'700 · Bold'},{value:800,label:'800 · Extra bold'}]},
      {key:'leading', label:'Interlineado', type:'range', min:1, max:2, step:.1, unit:''},
      {key:'spacing', label:'Espaciado de letras', type:'range', min:-2, max:5, step:.5, unit:'px'}
    ],
    html: `<article class="type-preview"><span class="type-tag">LEER ES INTERACTUAR</span><h3>Una buena tipografía<br>nos hace el camino fácil.</h3><p>La legibilidad es esencial para que las personas comprendan una interfaz sin esfuerzo. Los tamaños, los espacios y el contraste contribuyen a esa experiencia.</p><span class="type-link">Continuar leyendo <span aria-hidden="true">→</span></span></article>`,
    css: s => `.type-preview { width: min(100%, 460px); padding: 20px; color: #1b2b43; font-family: system-ui, sans-serif; }
.type-preview h3 {
  font-size: ${s.size}px;
  font-weight: ${s.weight};
  line-height: 1.16;
  letter-spacing: ${s.spacing}px;
  margin: 13px 0 18px;
}
.type-preview p { font-size: 15px; line-height: ${s.leading}; color: #627185; margin: 0 0 18px; }
.type-tag { font-size: 11px; letter-spacing: .16em; font-weight: 800; color: #209b82; }
.type-link { font-size: 13px; color: #177f68; font-weight: 750; }`
  },
  {
    id: 'shadows', group: 'Fundamentos', title: 'Bordes y sombras',
    description: 'Controla el radio de esquinas, la difusión y la profundidad de una tarjeta con box-shadow.',
    hci: 'Las sombras y las formas pueden sugerir qué elementos son interactivos. Utilízalas con coherencia: demasiadas elevaciones compiten por la atención.',
    challenge: 'Diseña una tarjeta con apariencia ligera: esquinas suaves y sombra amplia pero poco intensa.',
    hint: 'Prueba radio 22 px, desenfoque 28 px y elevación 12 px.',
    label: 'La profundidad puede comunicar agrupación',
    defaults: {radius: 20, blur: 26, depth: 12},
    controls: [
      {key:'radius', label:'Radio de esquina', type:'range', min:0, max:50, step:1, unit:'px'},
      {key:'blur', label:'Desenfoque sombra', type:'range', min:0, max:65, step:1, unit:'px'},
      {key:'depth', label:'Elevación', type:'range', min:0, max:30, step:1, unit:'px'}
    ],
    html: `<div class="shadow-card"><div class="shadow-icon">✦</div><span class="shadow-sub">DISEÑO DE PRODUCTO</span><strong>Espacios que respiran.</strong><p>El relieve ayuda a diferenciar superficies y niveles.</p><span class="shadow-chip">Interfaz cuidada ↗</span></div>`,
    css: s => `.shadow-card {
  width: min(100%, 330px); background: #fff; color: #1b2b42;
  border: 1px solid #e6eaf0; border-radius: ${s.radius}px;
  box-shadow: 0 ${s.depth}px ${s.blur}px #1e34512a;
  padding: 26px; display: flex; flex-direction: column; align-items: start; gap: 12px;
}
.shadow-icon { background: #d4f6eb; color: #189a80; width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; font-size: 25px; }
.shadow-sub { color: #158d78; font-size: 10px; font-weight: 800; letter-spacing: .11em; }
.shadow-card strong { font-size: 23px; }
.shadow-card p { color: #677789; margin: 0; font-size: 13px; line-height: 1.6; }
.shadow-chip { background: #eef4f8; border-radius: 8px; padding: 9px 13px; font-size: 12px; font-weight: 700; }`
  },
  {
    id: 'variables', group: 'Fundamentos', title: 'Variables CSS y diseño coherente',
    description: 'Cambia unos pocos tokens y observa cómo se actualizan varios componentes de una misma interfaz.',
    hci: 'Un sistema de diseño coherente acelera el aprendizaje de la interfaz. Los mismos colores, espacios y radios deben comunicar el mismo significado en todas las pantallas.',
    challenge: 'Unifica los tres componentes con esquinas de 18 px y una identidad cromática reconocible.',
    hint: 'Ajusta --radio a 18 px y modifica --accent desde el control de tono.',
    label: 'Una variable controla múltiples componentes',
    defaults: {hue: 168, radius: 14, gap: 14},
    controls: [
      {key:'hue', label:'Color de marca', type:'range', min:0, max:360, step:5, unit:'°'},
      {key:'radius', label:'Radio compartido', type:'range', min:0, max:30, step:1, unit:'px'},
      {key:'gap', label:'Espaciado compartido', type:'range', min:4, max:30, step:2, unit:'px'}
    ],
    html: `<div class="tokens-demo"><div class="token-top"><span class="token-logo">◈</span><strong>Tu espacio</strong><span class="token-dot"></span></div><div class="token-stats"><article><small>PROYECTOS</small><b>12</b></article><article><small>ACTIVOS</small><b>08</b></article></div><button class="token-button" type="button">Crear un proyecto <span aria-hidden="true">＋</span></button><span class="token-foot">Todo comparte los mismos tokens visuales.</span></div>`,
    css: s => `.tokens-demo {
  --accent: hsl(${s.hue} 65% 40%);
  --accent-light: hsl(${s.hue} 68% 94%);
  --radio: ${s.radius}px;
  --space: ${s.gap}px;
  padding: 22px; width: min(100%, 360px);
  background: #fff; border: 1px solid #e5eaf0;
  border-radius: calc(var(--radio) + 5px);
  display: grid; gap: var(--space); color: #17253b;
}
.token-top { display: flex; gap: 10px; align-items: center; }
.token-logo { background: var(--accent); color: white; padding: 10px; border-radius: var(--radio); }
.token-dot { margin-left: auto; background: var(--accent); width: 9px; height: 9px; border-radius: 50%; }
.token-stats { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space); }
.token-stats article { border-radius: var(--radio); padding: 20px; background: var(--accent-light); display: grid; gap: 7px; }
.token-stats small { font-size: 10px; color: var(--accent); font-weight: 800; }
.token-stats b { font-size: 31px; }
.token-button { border: 0; color: #fff; background: var(--accent); border-radius: var(--radio); padding: 14px; display: flex; justify-content: space-between; cursor: pointer; font-weight: 700; }
.token-foot { font-size: 11px; color: #708092; }`
  },
  {
    id: 'flex', group: 'Layout', title: 'Flexbox: ordenar en una dimensión',
    description: 'Cambia la dirección y alineación para entender cómo Flexbox organiza los elementos.',
    hci: 'La alineación constante reduce el esfuerzo de exploración. En móvil, cambiar de fila a columna puede ser más útil que simplemente reducir los tamaños.',
    challenge: 'Coloca las tarjetas en columna, centradas y con 22 px de separación.',
    hint: 'Selecciona flex-direction: column, justify-content: center y gap: 22px.',
    label: 'Observa los ejes principal y transversal',
    defaults: {direction:'row', justify:'center', align:'center', gap:14},
    controls: [
      {key:'direction',label:'Dirección',type:'select',options:[{value:'row',label:'row · horizontal'},{value:'column',label:'column · vertical'},{value:'row-reverse',label:'row-reverse'}]},
      {key:'justify',label:'Eje principal',type:'select',options:[{value:'flex-start',label:'Inicio'},{value:'center',label:'Centro'},{value:'space-between',label:'Separados'},{value:'space-around',label:'Alrededor'}]},
      {key:'align',label:'Eje transversal',type:'select',options:[{value:'flex-start',label:'Inicio'},{value:'center',label:'Centro'},{value:'flex-end',label:'Final'}]},
      {key:'gap',label:'Separación',type:'range',min:0,max:36,step:2,unit:'px'}
    ],
    html: `<div class="flex-example"><div class="flex-item"><span>01</span><strong>Descubre</strong></div><div class="flex-item"><span>02</span><strong>Explora</strong></div><div class="flex-item"><span>03</span><strong>Aplica</strong></div></div>`,
    css: s => `.flex-example {
  display: flex;
  flex-direction: ${s.direction};
  justify-content: ${s.justify};
  align-items: ${s.align};
  gap: ${s.gap}px;
  width: 100%; min-height: 285px; padding: 18px;
  background: #e9f5f3; border: 1px dashed #66c3ac; border-radius: 18px;
}
.flex-item { flex: 0 1 auto; min-width: 93px; padding: 17px 13px; border-radius: 12px; background: #fff; color: #1a3643; border: 1px solid #cfe5e0; display: grid; gap: 10px; text-align: center; box-shadow: 0 6px 18px #1849360f; }
.flex-item span { color: #13a184; font-size: 11px; font-weight: 900; }
.flex-item strong { font-size: 12px; }`
  },
  {
    id: 'grid', group: 'Layout', title: 'CSS Grid: diseñar en dos dimensiones',
    description: 'Crea cuadrículas configurables con columnas y separación. Ideal para galerías, dashboards y tarjetas.',
    hci: 'Una cuadrícula consistente facilita comparar elementos. Aumentar columnas sin considerar el ancho disponible puede hacer que los contenidos resulten ilegibles.',
    challenge: 'Construye una galería de tres columnas con una separación de 18 px. Después prueba cuatro columnas y evalúa la legibilidad.',
    hint: 'Configura grid-template-columns a repeat(3, 1fr) y gap a 18px.',
    label: 'La distribución cambia manteniendo el mismo HTML',
    defaults: {columns:3, gap:12, radius:12},
    controls: [
      {key:'columns',label:'Número de columnas',type:'range',min:1,max:4,step:1,unit:''},
      {key:'gap',label:'Separación',type:'range',min:0,max:30,step:2,unit:'px'},
      {key:'radius',label:'Redondeado',type:'range',min:0,max:28,step:2,unit:'px'}
    ],
    html: `<div class="grid-example"><article class="grid-tile"><span>✦</span><strong>Diseño</strong></article><article class="grid-tile"><span>◈</span><strong>Datos</strong></article><article class="grid-tile"><span>▦</span><strong>Web</strong></article><article class="grid-tile"><span>◉</span><strong>UX</strong></article><article class="grid-tile"><span>✳</span><strong>Apps</strong></article><article class="grid-tile"><span>⌘</span><strong>HCI</strong></article></div>`,
    css: s => `.grid-example { display: grid; grid-template-columns: repeat(${s.columns}, minmax(0, 1fr)); gap: ${s.gap}px; width: 100%; }
.grid-tile { min-width: 0; background: #e1f4ee; color: #134638; padding: 23px 8px; border: 1px solid #bde4d7; border-radius: ${s.radius}px; display: grid; gap: 12px; place-items: center; }
.grid-tile:nth-child(2n) { background: #e7edff; color: #3a509b; border-color: #d2dcfa; }
.grid-tile:nth-child(3n) { background: #fff1da; color: #a6631d; border-color: #f7e2bf; }
.grid-tile span { font-size: 27px; line-height: 1; }
.grid-tile strong { font-size: 12px; }`
  },
  {
    id: 'position', group: 'Layout', title: 'Posicionamiento y sticky',
    description: 'Compara position: sticky con la posición normal. Desplázate dentro de la tarjeta para ver el efecto.',
    hci: 'Los elementos persistentes ayudan si facilitan tareas frecuentes, pero pueden ocupar demasiado espacio en móviles o tapar información importante.',
    challenge: 'Activa sticky, fija la barra a 0 px y haz scroll dentro de la demostración.',
    hint: 'Selecciona sticky y top = 0. Desplázate dentro del recuadro.',
    label: 'Haz scroll dentro de la tarjeta para ver el sticky',
    defaults: {mode:'sticky', top:0, radius:12},
    controls: [
      {key:'mode',label:'Tipo de posición',type:'select',options:[{value:'sticky',label:'sticky'},{value:'static',label:'static'}]},
      {key:'top',label:'Distancia superior',type:'range',min:0,max:45,step:5,unit:'px'},
      {key:'radius',label:'Esquinas',type:'range',min:0,max:24,step:2,unit:'px'}
    ],
    html: `<div class="sticky-viewport"><div class="sticky-heading"><span>✳ REVISTA HCI</span><strong>Contenido destacado</strong></div><div class="sticky-articles"><p><b>01 — Descubrimiento</b><br>Empieza con las necesidades del usuario y no con la interfaz.</p><p><b>02 — Diseño</b><br>Explora alternativas y pon a prueba la arquitectura visual.</p><p><b>03 — Prototipo</b><br>Construye soluciones evaluables con las personas adecuadas.</p><p><b>04 — Validación</b><br>Recoge evidencia, corrige fricciones y vuelve a iterar.</p><p><b>05 — Aprendizaje</b><br>Las decisiones de diseño deben poder justificarse.</p></div></div>`,
    css: s => `.sticky-viewport { height: 275px; width: min(100%, 390px); overflow-y: auto; border: 1px solid #cad8e5; border-radius: 15px; background: #fff; color: #1a3044; }
.sticky-heading {
  position: ${s.mode};
  top: ${s.top}px;
  z-index: 2; background: #173549; color: #fff; padding: 17px;
  border-radius: ${s.radius}px;
  display: grid; gap: 6px; box-shadow: 0 4px 14px #0d17222b;
}
.sticky-heading span { font-size: 10px; letter-spacing: .12em; color: #72e5c1; font-weight: 800; }
.sticky-heading strong { font-size: 16px; }
.sticky-articles { padding: 15px; }
.sticky-articles p { padding: 10px 0; line-height: 1.6; font-size: 12px; color: #607286; border-bottom: 1px solid #e6edf2; }
.sticky-articles b { color: #1b384c; }`
  },
  {
    id:'ratio', group:'Layout', title:'Imágenes, aspect-ratio y object-fit',
    description:'Mantén proporciones estables y decide cómo encaja el contenido visual dentro de una tarjeta.',
    hci:'Recortar imágenes sin criterio puede ocultar información importante. object-fit: cover llena el espacio, pero contain es preferible cuando el objeto completo es relevante.',
    challenge:'Crea una miniatura panorámica (16/9), con cover y esquinas de 16 px. Después compara con contain.',
    hint:'Selecciona 16 / 9, cover y 16 px.',
    label:'La misma ilustración con diferentes encuadres',
    defaults:{ratio:'16 / 9',fit:'cover',radius:16},
    controls:[
      {key:'ratio',label:'Proporción',type:'select',options:[{value:'16 / 9',label:'16:9 · Panorámica'},{value:'1 / 1',label:'1:1 · Cuadrada'},{value:'4 / 3',label:'4:3 · Clásica'},{value:'3 / 4',label:'3:4 · Retrato'}]},
      {key:'fit',label:'Ajuste de contenido',type:'select',options:[{value:'cover',label:'cover · Rellena y recorta'},{value:'contain',label:'contain · Muestra todo'},{value:'fill',label:'fill · Deforma'}]},
      {key:'radius',label:'Esquinas',type:'range',min:0,max:36,step:2,unit:'px'}
    ],
    html: `<figure class="ratio-figure"><div class="ratio-frame"><img class="ratio-art" src="./landscape.svg" alt="Paisaje de montaña ilustrado en tonos azules"></div><figcaption>Imagen de ejemplo · Paisaje</figcaption></figure>`,
    css:s=>`.ratio-figure { margin: 0; width: min(100%, 420px); }
.ratio-frame { width: 100%; aspect-ratio: ${s.ratio}; background: #d8e5f2; border-radius: ${s.radius}px; overflow: hidden; display: grid; place-items: center; }
.ratio-art { width: 100%; height: 100%; object-fit: ${s.fit}; }
.ratio-figure figcaption { font-size: 12px; margin-top: 13px; color: #687b8e; }
/* Para una imagen real, utiliza:
img { width: 100%; height: 100%; object-fit: ${s.fit}; } */`
  },
  {
    id:'responsive', group:'Layout', title:'Responsive y media queries',
    description:'Redimensiona un navegador real dentro del laboratorio. La cuadrícula cambia automáticamente al cruzar el breakpoint.',
    hci:'Responsive no significa encoger la versión de escritorio. Hay que priorizar contenido, legibilidad, objetivos táctiles y navegación según el espacio disponible.',
    challenge:'Reduce la pantalla por debajo del breakpoint y comprueba cómo dos columnas pasan a una. ¿Qué información conserva su prioridad?',
    hint:'Arrastra el ancho hasta 360 px y compara con 700 px.',
    label:'Una ventana aislada con media query real',
    defaults:{width:610, breakpoint:480},
    controls:[
      {key:'width',label:'Anchura de pantalla simulada',type:'range',min:290,max:730,step:10,unit:'px'},
      {key:'breakpoint',label:'Breakpoint',type:'range',min:380,max:620,step:20,unit:'px'}
    ],
    html:`<div class="responsive-demo"><div class="responsive-ruler"><span>↔ <strong id="rulerWidth">610</strong> px</span><span>REDIMENSIONA</span></div><iframe class="responsive-frame" id="responsiveFrame" title="Demostración real de una página responsive" loading="eager"></iframe></div>`,
    codeHtml:`<main class="cards">
  <article class="feature">Destacado</article>
  <article>Explorar</article>
  <article>Aprender</article>
</main>`,
    css:s=>`/* El iframe representa un viewport independiente. */
.responsive-frame { width: ${s.width}px; max-width: 100%; }
/* En la página demostrada: */
.cards { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: ${s.breakpoint}px) {
  .cards { grid-template-columns: 1fr; }
}`,
    frameHTML:s=>`<!doctype html><html lang="es"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#f1f6fa;color:#1b3044;padding:17px}
header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}header b{font-size:15px}header span{font-size:10px;background:#d9f6ea;color:#146e59;padding:6px 8px;border-radius:20px}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:12px}.cards article{border-radius:12px;background:#fff;padding:16px;min-height:77px;box-shadow:0 4px 12px #152a4312}.cards article small{display:block;color:#6a7a8a;font-size:10px;margin-top:8px}
.feature{background:linear-gradient(135deg,#153e60,#2a9582)!important;color:#fff;grid-column:1/-1}.feature small{color:#c1f5e5!important}
@media(max-width:${s.breakpoint}px){.cards{grid-template-columns:1fr}body{padding:10px}header b{font-size:13px}}
</style></head><body><header><b>◈ Exploratorio</b><span>UI RESPONSIVE</span></header><main class="cards"><article class="feature"><strong>Tu próximo descubrimiento</strong><small>Contenido principal, siempre visible</small></article><article><strong>✦ Explorar</strong><small>Descubre ideas nuevas</small></article><article><strong>◉ Aprender</strong><small>Recursos prácticos</small></article></main></body></html>`
  },
  {
    id:'pseudo', group:'Interacción', title:'Pseudoclases y estados',
    description:'Explora :hover, :focus-visible y :invalid. Interactúa con el botón y el formulario; prueba también la tecla Tab.',
    hci:'Un estado solo hover excluye a quienes navegan por teclado o pantalla táctil. :focus-visible garantiza orientación y los errores deben explicarse de forma comprensible.',
    challenge:'Navega con Tab hasta el botón y observa el anillo de foco. Escribe un email incorrecto y pierde el foco.',
    hint:'Usa Tab y Shift+Tab. Para el error prueba “correo” sin arroba.',
    label:'Haz clic, pasa el ratón y utiliza el teclado',
    defaults:{focus:4,radius:12,hover:1.05},
    controls:[
      {key:'focus',label:'Anillo de foco',type:'range',min:0,max:8,step:1,unit:'px'},
      {key:'radius',label:'Esquinas',type:'range',min:0,max:25,step:1,unit:'px'},
      {key:'hover',label:'Escala hover',type:'range',min:1,max:1.2,step:.01,unit:'×'}
    ],
    html:`<form class="state-example" novalidate><label for="stateEmail">Correo electrónico</label><input type="email" id="stateEmail" placeholder="nombre@ejemplo.com" required aria-describedby="stateHelp"><small id="stateHelp">Introduce un correo con formato válido.</small><button type="button">Probar interacción →</button><span class="state-feedback" role="status"></span></form>`,
    css:s=>`.state-example { width: min(100%, 340px); display: grid; gap: 10px; color:#1b3045; }
.state-example label { font-size: 12px; font-weight: 800; }
.state-example input { padding: 14px; font: inherit; background: #fff; color:#182a3e; border: 1px solid #aabac9; border-radius: ${s.radius}px; min-width: 0; }
.state-example input:not(:placeholder-shown):invalid { border: 2px solid #d45b56; }
.state-example input:focus-visible, .state-example button:focus-visible {
  outline: ${s.focus}px solid #2bc3a0; outline-offset: 3px;
}
.state-example button { border: 0; border-radius: ${s.radius}px; padding: 14px 16px; background: #165a70; color: white; font-weight: 750; cursor: pointer; transition: transform .2s, background .2s; }
.state-example button:hover { transform: scale(${s.hover}); background: #157b83; }
.state-example small { color: #6c7d8d; font-size: 11px; }
.state-feedback { color:#127b64; font-size: 12px; font-weight:700; }
@media (prefers-reduced-motion: reduce) { .state-example button { transition: none; } }`,
    js:`const boton = document.querySelector('.state-example button');
boton.addEventListener('click', () => {
  const email = document.querySelector('#stateEmail');
  document.querySelector('.state-feedback').textContent =
    email.checkValidity() ? 'Formato válido ✓' : 'Revisa el correo';
});`
  },
  {
    id:'transition', group:'Interacción', title:'Transiciones y feedback',
    description:'Ajusta la duración y curva de aceleración; pulsa el componente para alternar entre dos estados.',
    hci:'Una transición breve puede confirmar que una acción se ha ejecutado. Una animación lenta o innecesaria, en cambio, retrasa la tarea y puede generar molestias.',
    challenge:'Logra un cambio rápido y natural usando 250 ms y ease-out. Compáralo con 1500 ms.',
    hint:'Cambia la duración a 250 ms y easing a ease-out. Pulsa el botón.',
    label:'Pulsa la tarjeta para activar y desactivar',
    defaults:{duration:350,easing:'ease-in-out',distance:28},
    controls:[
      {key:'duration',label:'Duración',type:'range',min:100,max:1800,step:50,unit:'ms'},
      {key:'easing',label:'Curva',type:'select',options:[{value:'ease',label:'ease'},{value:'linear',label:'linear'},{value:'ease-in',label:'ease-in'},{value:'ease-out',label:'ease-out'},{value:'ease-in-out',label:'ease-in-out'}]},
      {key:'distance',label:'Desplazamiento',type:'range',min:0,max:65,step:1,unit:'px'}
    ],
    html:`<button class="transition-example" type="button" aria-pressed="false"><span class="transition-disc">✓</span><span class="transition-words"><strong>Notificaciones</strong><small>Pulsa para cambiar de estado</small></span><span class="transition-switch"><i></i></span></button>`,
    css:s=>`.transition-example { width: min(100%, 420px); text-align: left; border: 1px solid #d9e3ec; background: #fff; padding: 20px; display: flex; align-items: center; gap: 12px; border-radius: 20px; cursor: pointer; color: #1b3045; box-shadow: 0 10px 28px #24496b12; transition: background ${s.duration}ms ${s.easing}; }
.transition-disc { width: 44px; height: 44px; border-radius: 14px; background: #edf1f5; color: #8ea1b2; display: grid; place-items: center; font-size: 20px; transition: background ${s.duration}ms ${s.easing}, transform ${s.duration}ms ${s.easing}; flex-shrink: 0; }
.transition-words { display: grid; gap: 5px; flex: 1; }
.transition-words strong { font-size: 14px; }.transition-words small { font-size: 11px; color: #77899a; }
.transition-switch { width: 53px; height: 28px; border-radius: 24px; background:#cbd5dd; padding: 4px; transition: background ${s.duration}ms ${s.easing}; flex-shrink: 0; }
.transition-switch i { display: block; width: 20px; height: 20px; border-radius: 50%; background: white; transition: transform ${s.duration}ms ${s.easing}; }
.transition-example.is-active { background: #e4f9f1; }.transition-example.is-active .transition-disc { background: #b5ecd8; transform: translateY(-${s.distance}px) scale(1.07); color: #16775d; }
.transition-example.is-active .transition-switch { background: #23a37e; }.transition-example.is-active .transition-switch i { transform: translateX(25px); }
.transition-example:focus-visible { outline:3px solid #25a98c; outline-offset:4px; }
@media (prefers-reduced-motion: reduce) { .transition-example, .transition-disc, .transition-switch, .transition-switch i { transition: none; } }`,
    js:`document.querySelector('.transition-example')
  .addEventListener('click', event => {
    const boton = event.currentTarget;
    const activo = boton.classList.toggle('is-active');
    boton.setAttribute('aria-pressed', String(activo));
  });`
  },
  {
    id:'transform', group:'Interacción', title:'Transformaciones 2D',
    description:'Gira, amplía e inclina un elemento sin modificar su posición en el flujo de la página.',
    hci:'Las transformaciones refuerzan feedback y atención; un exceso dificulta identificar el objetivo. Mantén siempre la consistencia y controla posibles solapamientos.',
    challenge:'Haz que la tarjeta gire 12°, aumente su escala a 1.1 y tenga inclinación cero.',
    hint:'rotate(12deg) scale(1.1) skew(0deg).',
    label:'Transformaciones combinadas en tiempo real',
    defaults:{rotate:-8,scale:1,skew:0},
    controls:[
      {key:'rotate',label:'Rotación',type:'range',min:-45,max:45,step:1,unit:'°'},
      {key:'scale',label:'Escala',type:'range',min:.6,max:1.3,step:.05,unit:'×'},
      {key:'skew',label:'Inclinación',type:'range',min:-25,max:25,step:1,unit:'°'}
    ],
    html:`<div class="transform-container"><div class="transform-ticket"><div class="transform-top"><span>◈</span><small>CREATIVE PASS</small></div><strong>Todo empieza<br>con una idea.</strong><span class="transform-bottom">✦ WEB EXPERIENCE <b>·</b> 2026</span></div></div>`,
    css:s=>`.transform-container { display: grid; place-items: center; min-height: 300px; width: 100%; overflow: hidden; }
.transform-ticket {
  transform: rotate(${s.rotate}deg) scale(${s.scale}) skew(${s.skew}deg);
  background: linear-gradient(145deg,#182948,#3a497a 65%,#7359aa);
  color: white; width: 245px; min-height: 190px; padding: 22px;
  border-radius: 17px; display: flex; flex-direction: column; justify-content: space-between;
  box-shadow: 0 22px 35px #14203a40;
}
.transform-top { display: flex; justify-content: space-between; align-items: center; }.transform-top span { font-size: 23px; }.transform-top small { font-size: 9px; letter-spacing: .16em; }
.transform-ticket strong { font-size: 23px; line-height: 1.16; }.transform-bottom { letter-spacing:.14em; font-size: 9px; opacity: .78; }.transform-bottom b { padding: 0 6px; }`
  },
  {
    id:'animation', group:'Interacción', title:'Animaciones con @keyframes',
    description:'Modifica velocidad y distancia de una animación. Pausa y reanuda para comprender sus estados.',
    hci:'Las animaciones deben aportar información o feedback, no distraer. Respeta prefers-reduced-motion para las personas sensibles al movimiento.',
    challenge:'Crea una animación lenta de 3 segundos y 40 px de recorrido. Después páusala.',
    hint:'Duración: 3 s. Distancia: 40 px. El botón está bajo la esfera.',
    label:'Animación CSS con control de pausa',
    defaults:{duration:2,distance:28,size:78},
    controls:[
      {key:'duration',label:'Duración',type:'range',min:.5,max:5,step:.5,unit:'s'},
      {key:'distance',label:'Recorrido vertical',type:'range',min:0,max:60,step:5,unit:'px'},
      {key:'size',label:'Tamaño',type:'range',min:45,max:105,step:5,unit:'px'}
    ],
    html:`<div class="animation-example"><div class="animation-halo"><div class="animation-ball">✦</div></div><strong>Un movimiento con sentido</strong><small>Observa la aceleración y la repetición.</small><button class="animation-pause" type="button" aria-pressed="false">⏸ Pausar animación</button></div>`,
    css:s=>`.animation-example { display: grid; justify-items: center; gap: 10px; color: #23384b; text-align: center; }
.animation-halo { height: 168px; width: 210px; display: grid; place-items: center; background: radial-gradient(circle,#c6f4e7 0%,#e9faf5 49%,transparent 72%); }
.animation-ball {
  width: ${s.size}px; height: ${s.size}px; display: grid; place-items: center;
  border-radius: 24px; background: linear-gradient(145deg,#1ea988,#235d91); color: #fff;
  font-size: 33px; box-shadow: 0 15px 25px #166b8536;
  animation: levitar ${s.duration}s ease-in-out infinite alternate;
}
@keyframes levitar {
  from { transform: translateY(${s.distance}px) rotate(-8deg); }
  to { transform: translateY(-${s.distance}px) rotate(8deg); }
}
.animation-example strong { font-size: 15px; }.animation-example small { color: #788999; font-size: 11px; }
.animation-pause { border: 1px solid #b9d9d0; border-radius: 30px; color: #176e5c; background: #fff; padding: 10px 15px; cursor: pointer; font-weight: 700; margin-top: 8px; }
.animation-example.is-paused .animation-ball { animation-play-state: paused; }
.animation-pause:focus-visible { outline: 3px solid #23a88d; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .animation-ball { animation: none; } }`,
    js:`document.querySelector('.animation-pause')
  .addEventListener('click', event => {
    const container = document.querySelector('.animation-example');
    const pausado = container.classList.toggle('is-paused');
    event.currentTarget.textContent = pausado ? '▶ Reanudar' : '⏸ Pausar animación';
    event.currentTarget.setAttribute('aria-pressed', String(pausado));
  });`
  },
  {
    id:'scroll', group:'Interacción', title:'Scroll Snap: carruseles sin librerías',
    description:'Desliza horizontalmente las tarjetas. CSS puede hacer que cada elemento encaje al detener el desplazamiento.',
    hci:'Un carrusel debe permitir descubrir que existe contenido adicional y ofrecer navegación con teclado. No ocultes información importante solo fuera de pantalla.',
    challenge:'Prueba scroll-snap-align: center y después start. ¿Qué opción ofrece una orientación más clara?',
    hint:'Desplaza la galería con el trackpad, rueda horizontal o Shift+rueda. También puedes usar las flechas tras enfocarla.',
    label:'Desliza las tarjetas o enfoca la galería con Tab',
    defaults:{snap:'start',gap:14,width:210},
    controls:[
      {key:'snap',label:'Punto de ajuste',type:'select',options:[{value:'start',label:'start'},{value:'center',label:'center'},{value:'end',label:'end'}]},
      {key:'gap',label:'Espacio',type:'range',min:0,max:30,step:2,unit:'px'},
      {key:'width',label:'Anchura de tarjeta',type:'range',min:140,max:280,step:10,unit:'px'}
    ],
    html:`<div class="snap-wrap"><div class="snap-help">DESLIZA PARA DESCUBRIR <span>↔</span></div><div class="snap-track" tabindex="0" aria-label="Galería horizontal de tarjetas"><article class="snap-card"><span>01 / EXPLORAR</span><strong>Observa</strong><small>Busca necesidades reales.</small></article><article class="snap-card"><span>02 / IDEAR</span><strong>Diseña</strong><small>Compara alternativas.</small></article><article class="snap-card"><span>03 / CREAR</span><strong>Prototipa</strong><small>Haz tangible la idea.</small></article><article class="snap-card"><span>04 / MEDIR</span><strong>Valida</strong><small>Aprende del usuario.</small></article></div></div>`,
    css:s=>`.snap-wrap { width: 100%; min-width: 0; }.snap-help { display: flex; justify-content: space-between; color: #687e91; font-size: 10px; font-weight: 800; letter-spacing: .12em; margin-bottom: 16px; }
.snap-track { display: flex; gap: ${s.gap}px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 6px 22px; scrollbar-color: #36b39b #dfeae8; scrollbar-width: thin; }
.snap-track:focus-visible { outline: 3px solid #19a58a; outline-offset: 3px; border-radius: 10px; }
.snap-card { scroll-snap-align: ${s.snap}; flex: 0 0 ${s.width}px; min-height: 190px; border-radius: 18px; padding: 21px; display: flex; flex-direction: column; justify-content: space-between; color: white; background: linear-gradient(145deg,#214f62,#318e89); }
.snap-card:nth-child(2) { background: linear-gradient(145deg,#44457d,#8e5eaa); }.snap-card:nth-child(3) { background: linear-gradient(145deg,#885534,#d89560); }.snap-card:nth-child(4) { background: linear-gradient(145deg,#244f7c,#6f9cca); }
.snap-card span { font-size: 10px; letter-spacing: .12em; font-weight: 800; opacity: .8; }
.snap-card strong { font-size: 27px; }.snap-card small { opacity: .86; font-size: 12px; }`
  },
  {
    id:'filters', group:'Interacción', title:'Filtros y efecto cristal',
    description:'Experimenta con filter, backdrop-filter y transparencia. Mira el resultado sobre un fondo de color.',
    hci:'Los efectos de cristal y desenfoque deben mantener contraste suficiente. Evita depender exclusivamente de superficies transparentes si el contenido del fondo cambia.',
    challenge:'Crea una tarjeta con desenfoque de 14 px y opacidad suficiente para leer bien. Prueba después una opacidad baja.',
    hint:'Empieza con blur 14 px, opacidad .65 y saturación 110%.',
    label:'El fondo atraviesa parcialmente la superficie',
    defaults:{blur:14,opacity:.65,saturation:120},
    controls:[
      {key:'blur',label:'Desenfoque trasero',type:'range',min:0,max:30,step:2,unit:'px'},
      {key:'opacity',label:'Opacidad',type:'range',min:.1,max:1,step:.05,unit:''},
      {key:'saturation',label:'Saturación',type:'range',min:50,max:200,step:10,unit:'%'}
    ],
    html:`<div class="glass-scene"><div class="glass-orb one"></div><div class="glass-orb two"></div><div class="glass-card"><span>◈ CONTENIDO PREMIUM</span><strong>Diseño con capas.</strong><p>El contraste es tan importante como la estética.</p><button type="button">Descubrir más ↗</button></div></div>`,
    css:s=>`.glass-scene { width: min(100%, 460px); min-height: 286px; border-radius: 23px; position: relative; display: grid; place-items: center; overflow: hidden; background: linear-gradient(135deg,#122e53,#5a6fc2 55%,#2ab0b0); padding: 23px; }
.glass-orb { position:absolute; border-radius:50%; filter: saturate(${s.saturation}%); }.glass-orb.one { width: 190px; height:190px; background:#f5a754; left:-40px; top:-60px; }.glass-orb.two { width:160px; height:160px; background:#52d9ae; right:-44px; bottom:-45px; }
.glass-card { position:relative; width:100%; max-width:330px; border:1px solid #ffffff68; border-radius:19px; padding:25px; background:rgba(255,255,255,${s.opacity}); backdrop-filter:blur(${s.blur}px); -webkit-backdrop-filter:blur(${s.blur}px); color:#16324a; display:grid; gap:12px; box-shadow:0 12px 30px #0d214127; }
.glass-card span { color:#166d79; font-size:10px; font-weight:900; letter-spacing:.12em; }.glass-card strong { font-size:23px; }.glass-card p { font-size:12px; line-height:1.6; margin:0; }.glass-card button { justify-self:start; background:#1c5164; color:white; border:0; padding:10px 13px; border-radius:8px; font-weight:700; cursor:pointer; }`
  }
];

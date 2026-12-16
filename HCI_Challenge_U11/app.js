'use strict';
const $=id=>document.getElementById(id), N=QUESTIONS.length;
let answers=Array(N).fill(null), current=0, finished=false;
// Material visual: las ilustraciones que contienen la solución se reservan para la corrección.
const ART = ['02-evolution','03-ar-vr','04-tracking','04-tracking','05-education','06-retail','07-development','08-devices','09-recovery','09-recovery'];
const PREVIEW = ['02-evolution','01-cover','07-development','01-cover','05-education','01-cover','07-development','08-devices','07-development','01-cover'];
const UX = [
 'Visibilidad del estado: el progreso indica cuántas preguntas has respondido.',
 'Consistencia: los controles mantienen la misma posición y significado.',
 'Control y libertad: puedes volver a una pregunta sin perder tu respuesta.',
 'Reconocimiento antes que recuerdo: el mapa de preguntas permite localizar las pendientes.',
 'Diseño minimalista: la escena y el texto se organizan sin competir con la tarea.',
 'Prevención de errores: el resumen permite revisar antes de corregir.',
 'Accesibilidad: prueba Tab, las flechas del teclado y la tecla Espacio.',
 'Flexibilidad: el diseño se adapta al móvil y permite cambiar de tema.',
 'Feedback: la selección tiene una señal visual y un anuncio para lectores de pantalla.',
 'Movimiento con propósito: las transiciones son breves y se pueden desactivar.'
];
const INSIGHT = [
 'Antes de rediseñar, compara eficacia, esfuerzo y satisfacción con la interfaz anterior.',
 'Una modalidad de interacción se define por la relación con el entorno, no por el dispositivo.',
 'Una estimación espacial inestable perjudica la confianza en la interfaz.',
 'La estabilidad perceptiva ayuda al usuario a construir un modelo mental coherente.',
 'Mide el aprendizaje con tareas y evidencias, no con el efecto sorpresa.',
 'La correspondencia con el mundo real facilita tomar decisiones informadas.',
 'La reutilización técnica no sustituye la validación con usuarios y dispositivos.',
 'Diseñar para el contexto incluye coste, compatibilidad y ergonomía.',
 'Un fallo técnico debe convertirse en un estado comprensible para la persona.',
 'Un buen mensaje de error explica qué ocurre y ofrece una acción de recuperación.'
];
const screens=['welcome','quiz','check','results'];
function show(screen,focus){screens.forEach(id=>$(id).hidden=id!==screen);if(focus)$(focus).focus();window.scrollTo(0,0)}
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e}
function count(){return answers.filter(x=>x!==null).length}
function updateProgress(){const n=count();$('progress').value=n;$('progress-label').textContent=`${n} de ${N} respondidas`;$('percent').textContent=`${Math.round(n/N*100)}%`;Array.from($('steps').children).forEach((b,i)=>{b.dataset.done=answers[i]!==null;b.textContent=`${i+1}${answers[i]!==null?' ✓':''}`;b.setAttribute('aria-label',`Pregunta ${i+1}, ${answers[i]!==null?'respondida':'sin responder'}`);if(i===current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
function renderQuestion(){const q=QUESTIONS[current];$('question-image').src=`assets/${PREVIEW[current]}.webp`;$('image-caption').textContent=PREVIEW[current]===ART[current]?'Contexto visual · ilustración conceptual':'Contexto AR · ilustración específica al corregir';$('ux-note').textContent=UX[current];$('topic').textContent=q.topic;$('counter').textContent=`Pregunta ${current+1} de ${N}`;$('context').textContent=q.context;$('question-title').textContent=q.question;$('choices').replaceChildren();q.options.forEach((option,i)=>{const label=el('label',undefined,'choice'), input=el('input');input.type='radio';input.name='answer';input.value=i;input.checked=answers[current]===i;input.addEventListener('change',()=>{answers[current]=i;updateProgress();$('status').textContent=`Respuesta guardada. ${count()} de ${N} respondidas.`});const letter=el('span',String.fromCharCode(65+i),'letter');letter.setAttribute('aria-hidden','true');label.append(input,letter,el('span',option));$('choices').append(label)});$('previous').disabled=current===0;$('next').textContent=current===N-1?'Revisar test →':'Siguiente →';updateProgress();show('quiz','question-title')}
function go(i){if(finished)return;current=i;renderQuestion()}
function review(){if(finished)return;$('check-count').textContent=count()===N?'Has respondido todas las preguntas. Puedes corregir el test.':`Has respondido ${count()} de ${N}. Las preguntas sin responder contarán como no acertadas.`;$('check-list').replaceChildren();QUESTIONS.forEach((q,i)=>{const b=el('button',undefined,'check-row');b.append(el('span',`${i+1}. ${q.topic}`),el('small',answers[i]===null?'Sin responder':'Respondida ✓'));b.addEventListener('click',()=>go(i));$('check-list').append(b)});show('check','check-title')}
function getResults(){const score=QUESTIONS.reduce((n,q,i)=>n+(answers[i]===q.answer),0);const blocks={};QUESTIONS.forEach((q,i)=>{const b=blocks[q.topic]??={correct:0,total:0};b.total++;if(answers[i]===q.answer)b.correct++});return {score,blocks}}
function results(){if(finished)return;finished=true;const {score,blocks}=getResults();$('score').textContent=score;$('score-ring').style.setProperty('--score-angle',`${score/N*360}deg`);$('score-ring').setAttribute('aria-label',`${score} de ${N} puntos`);$('result-message').textContent=score===N?'¡Excelente! Has identificado todas las decisiones clave.':score>=7?'Buen dominio de los conceptos. Revisa los puntos que puedes reforzar.':'Cada respuesta es una oportunidad para aprender. Revisa las explicaciones.';$('result-summary').textContent=`${score} aciertos · ${count()-score} errores · ${N-count()} sin responder · ${score*10}%`;$('blocks').replaceChildren();for(const [name,b] of Object.entries(blocks)){const row=el('div',undefined,'block'), label=el('div');label.append(el('span',name),el('strong',`${b.correct}/${b.total}`));const bar=el('progress');bar.max=b.total;bar.value=b.correct;bar.setAttribute('aria-label',`${name}: ${b.correct} de ${b.total}`);row.append(label,bar);$('blocks').append(row)}$('answers').replaceChildren();QUESTIONS.forEach((q,i)=>{const correct=answers[i]===q.answer,d=el('details'),s=el('summary',`${i+1}. ${q.topic} · ${correct?'✓ Acierto':answers[i]===null?'— Sin responder':'✕ Error'}`,correct?'correct':'incorrect'),box=el('div',undefined,'explanation');box.append(el('p',q.context),el('p',q.question),el('p',`Tu respuesta: ${answers[i]===null?'Sin responder':q.options[answers[i]]}`),el('p',`Respuesta correcta: ${q.options[q.answer]}`),el('p',q.why),el('p',`Repasa: diapositiva ${q.slide}.`,'reference'));const insight=el('div',undefined,'teaching-note');insight.append(el('strong','Mirada HCI'),el('p',INSIGHT[i]));const picture=el('img',undefined,'correction-art');picture.src=`assets/${ART[i]}.webp`;picture.alt='';picture.width=1100;picture.height=1100;picture.loading='lazy';const copy=el('div',undefined,'correction-copy');copy.append(...Array.from(box.children),insight);box.append(copy,picture);d.append(s,box);d.open=!correct;$('answers').append(d)});$('copy-status').textContent='';show('results','result-title')}
function start(){answers=Array(N).fill(null);current=0;finished=false;renderQuestion()}
QUESTIONS.forEach((q,i)=>{const b=el('button',String(i+1));b.type='button';b.addEventListener('click',()=>go(i));$('steps').append(b)});
$('start').addEventListener('click',start);$('previous').addEventListener('click',()=>go(Math.max(0,current-1)));$('next').addEventListener('click',()=>current===N-1?review():go(current+1));$('review').addEventListener('click',review);$('back').addEventListener('click',()=>go(current));$('submit').addEventListener('click',results);$('restart').addEventListener('click',start);
function setTheme(dark){document.documentElement.dataset.theme=dark?'dark':'light';$('theme').textContent=dark?'Modo claro':'Modo oscuro';$('theme').setAttribute('aria-pressed',String(dark));try{localStorage.setItem('hci-theme',dark?'dark':'light')}catch{}}
let theme;try{theme=localStorage.getItem('hci-theme')}catch{}setTheme(theme?theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches);$('theme').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme!=='dark'));
$('copy').addEventListener('click',async()=>{const {score,blocks}=getResults();const text=`HCI Challenge · Unidad 11, Clase 1\nResultado: ${score}/${N}\n${Object.entries(blocks).map(([k,b])=>`${k}: ${b.correct}/${b.total}`).join('\n')}\nActividad formativa (autocorrección local).`;try{await navigator.clipboard.writeText(text);$('copy-status').textContent='Resumen copiado.'}catch{const blob=new Blob([text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='resultado_hci.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('copy-status').textContent='Resumen preparado como archivo de texto.'}});

// Las preferencias de movimiento son independientes del tema y respetan el sistema.
function setMotion(reduce){document.documentElement.dataset.motion=reduce?'reduce':'normal';$('motion').setAttribute('aria-pressed',String(reduce));$('motion').textContent=reduce?'Movimiento reducido':'Reducir movimiento';try{localStorage.setItem('hci-motion',reduce?'reduce':'normal')}catch{}}
let motion;try{motion=localStorage.getItem('hci-motion')}catch{}setMotion(motion==='reduce');$('motion').addEventListener('click',()=>setMotion(document.documentElement.dataset.motion!=='reduce'));

"use strict";
// HCI U11 · Todo el estado se mantiene localmente. Sin API, ni telemetría.
const $ = id => document.getElementById(id);
const phases = ["Briefing","Misión A","Rediseño","Misión B","Resultados"];
const pages = ["brief","trial","workshop","trial","results"];
const settings = [
 {id:"labels",name:"Etiquetas comprensibles",why:"Sustituye códigos técnicos por acciones que describen lo que ocurrirá.",principle:"Nielsen 2 · Correspondencia con el mundo real"},
 {id:"targets",name:"Controles cómodos de seleccionar",why:"Aumenta las zonas de interacción y separa alternativas para disminuir pulsaciones accidentales.",principle:"Ley de Fitts · Accesibilidad"},
 {id:"hierarchy",name:"Jerarquía visual",why:"Destaca la acción principal sin ocultar las alternativas. Ayuda a identificar lo relevante.",principle:"Nielsen 8 · Diseño estético y minimalista"},
 {id:"feedback",name:"Feedback inmediato y contextual",why:"Confirma éxitos y explica errores dentro de la consola, cerca del control utilizado.",principle:"Nielsen 1 y 9 · Visibilidad y recuperación"},
 {id:"orientation",name:"Orientación y navegación directa",why:"Muestra el nombre del sector y un mapa de tres destinos. Facilita saber dónde estamos y adónde ir.",principle:"Nielsen 6 y 7 · Reconocimiento y eficiencia"},
 {id:"minimal",name:"Reducir ruido visual",why:"Oculta información de diagnóstico irrelevante para la misión principal.",principle:"Nielsen 8 · Carga cognitiva"}
];
const systems = [
 {name:"Energía",code:"SYS.PWR / 01",task:"Restablecer la energía",title:"Control de energía",desc:"Reactiva el suministro principal.",color:"#ffc275",actions:[["Aislar suministro","ISO PWR"],["Restablecer energía","RST PWR"],["Diagnóstico","DIAG"]],correct:1},
 {name:"Oxígeno",code:"SYS.ENV / 02",task:"Estabilizar el oxígeno",title:"Control de oxígeno",desc:"Estabiliza el nivel de oxígeno.",color:"#83e9d8",actions:[["Estabilizar oxígeno","STAB O₂"],["Purgar circuito","PURG O₂"],["Solo lectura","READ"]],correct:0},
 {name:"Comunicaciones",code:"SYS.COM / 03",task:"Enviar el estado a control",title:"Comunicaciones",desc:"Transmite la confirmación de estado.",color:"#a9b5ff",actions:[["Silenciar canal","MUTE"],["Reiniciar enlace","RST LINK"],["Enviar estado","TX STAT"]],correct:2}
];
const questions = [
 {q:"¿Qué mejora reduce la necesidad de recordar códigos?",options:["Etiquetas con verbos y significado","Más luces y animaciones","Mostrar solo códigos"],correct:0,why:"Reconocer una acción es más sencillo que recordar un código (Nielsen 6)."},
 {q:"¿Qué principio aplicamos al confirmar una acción cerca del botón?",options:["Realismo gráfico","Visibilidad del estado del sistema","Aumento de latencia"],correct:1,why:"El usuario necesita saber si la acción se ejecutó y qué resultado obtuvo."},
 {q:"Si tardas menos en la misión B, ¿demuestra que todo se debe al diseño?",options:["Sí, el tiempo es suficiente","Sí, si has usado más colores","No; también has aprendido la tarea"],correct:2,why:"El orden fijo introduce un efecto de aprendizaje. Para aislar el diseño, convendría contrabalancear el orden entre alumnos."}
];
let phase=0,mode="A",sector=2,stage=0,stats=null,timerInterval=null,results={},motion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,completed=false;
let config=Object.fromEntries(settings.map(s=>[s.id,false]));
const emptyConfig=Object.fromEntries(settings.map(s=>[s.id,false]));
const effective=()=>mode==="A"?emptyConfig:config;
const labelTime=t=>{let s=Math.floor(t);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
function show(n){
 phase=n;
 document.querySelectorAll(".page").forEach(el=>el.hidden=el.id!==pages[n]);
 $("steps").innerHTML=phases.map((p,i)=>'<div class="step '+(i===n?"active":i<n?"done":"")+'" '+(i===n?'aria-current="step"':'')+'><b>'+(i<n?"✓":i+1)+'</b><span>'+p+'</span></div>').join("");
 window.scrollTo(0,0);
 const h=document.querySelector("#"+pages[n]+" h1");h.tabIndex=-1;h.focus({preventScroll:true});
}
function applyMotion(){
 document.body.classList.toggle("reduced",motion);
 $("motion").setAttribute("aria-pressed",String(motion));
 $("motion").textContent="Movimiento reducido: "+(motion?"sí":"no");
}
$("motion").addEventListener("click",()=>{motion=!motion;applyMotion()});
function elapsed(){return stats?((stats.ended||performance.now())-stats.started)/1000:0}
function updateMetrics(){
 $("timer").textContent=labelTime(elapsed());
 $("actions").textContent=stats.actions;
 $("errors").textContent=stats.errors;
}
function startTrial(m){
 clearInterval(timerInterval);
 mode=m;sector=2;stage=0;completed=false;stats={started:performance.now(),ended:null,actions:0,errors:0,nav:0,hints:0};
 $("trial-label").textContent=m==="A"?"FASE 02 · EXPERIENCIA DE REFERENCIA":"FASE 04 · EXPERIENCIA REDISEÑADA";
 $("trial-title").textContent=m==="A"?"Misión A · Interfaz sin optimizar":"Misión B · Tu interfaz";
 $("trial-intro").textContent=m==="A"?"Realiza las tareas en orden. Comprueba qué dificultades introduce la interfaz.":"Repite los mismos objetivos, partiendo desde el mismo sector y con tus mejoras activadas.";
 $("trial-complete").hidden=true;$("hint-text").textContent="";$("hint").disabled=false;
 show(m==="A"?1:3);renderObjectives();renderScene();updateMetrics();
 timerInterval=setInterval(updateMetrics,200);
}
function renderObjectives(){
 $("objectives").innerHTML=systems.map((s,i)=>'<li class="'+(i<stage?"completed":i===stage?"current":"")+'"><span class="objective-dot">'+(i<stage?"✓":i+1)+'</span><span>'+s.task+(i<stage?" · Hecho":i===stage?" · Actual":"")+'</span></li>').join("");
 $("mission-bar").style.width=(stage/3*100)+"%";$("progress-label").textContent=stage+" de 3 sistemas recuperados";
}
function feedback(message,isError=false){
 $("console-feedback").textContent=message;
 $("console-feedback").classList.toggle("bad",isError);
}
function renderScene(){
 const c=effective(),s=systems[sector],scene=$("scene");
 scene.style.setProperty("--sector",s.color);
 scene.style.setProperty("--zoom",mode==="A"?1.12:(80/Number($("fov").value)).toFixed(2));
 scene.classList.toggle("compact",!c.targets);
 scene.classList.toggle("no-hierarchy",!c.hierarchy);
 $("clutter").hidden=c.minimal;
 $("station-tag").textContent=c.orientation?s.name.toUpperCase():s.code;
 $("orientation").textContent=c.orientation?(sector+1)+" / 3 · Orientación activa":"AZ "+String((sector+1)*4).padStart(2,"0");
 $("console-id").textContent=s.code;
 $("console-title").textContent=c.labels?s.title:s.code;
 $("console-desc").textContent=c.labels?s.desc:"Interfaz de servicio · módulo "+(sector+1);
 $("controls").replaceChildren();
 s.actions.forEach((action,i)=>{
 const b=document.createElement("button");
 b.textContent=c.labels?action[0]:action[1];
 // La versión A conserva navegación por teclado aunque sus etiquetas sean menos claras.
 b.classList.toggle("primary-action",c.hierarchy&&i===s.correct);
 b.disabled=completed||sector<stage;
 b.addEventListener("click",()=>operate(i));$("controls").append(b);
 });
 $("system-state").textContent=c.feedback?(sector<stage?"SISTEMA OPERATIVO":"PENDIENTE"):"● "+(sector<stage?"OK":"--");
 feedback(c.feedback?(sector<stage?"✓ Sistema recuperado":"Preparado para recibir una acción."):"");
 $("nav-center").textContent=c.orientation?s.name:"VISTA "+(sector+1);
 $("sector-nav").hidden=!c.orientation;
 $("sector-nav").replaceChildren();
 systems.forEach((sys,i)=>{const b=document.createElement("button");b.textContent=(i<stage?"✓ ":"")+sys.name;b.setAttribute("aria-current",String(i===sector));b.disabled=completed||i===sector;b.addEventListener("click",()=>{moveTo(i);$("viewport").focus({preventScroll:true})});$("sector-nav").append(b)});
 $("turnleft").disabled=completed;$("turnright").disabled=completed;
}
function moveTo(next){
 if(completed||next===sector)return;
 const direction=next>sector?1:-1;sector=next;stats.actions++;stats.nav++;renderScene();updateMetrics();
 if(!motion&&(mode==="A"||$("speed").value==="smooth")){
 $("scene").classList.remove("turn");void $("scene").offsetWidth;$("scene").style.setProperty("--offset",direction*10+"px");$("scene").classList.add("turn");
 }
}
function turn(delta){moveTo((sector+delta+systems.length)%systems.length)}
$("turnleft").addEventListener("click",()=>turn(-1));$("turnright").addEventListener("click",()=>turn(1));
$("viewport").addEventListener("keydown",e=>{if(e.target!==$("viewport"))return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1)}});
function operate(i){
 if(completed)return;
 const c=effective(),s=systems[sector];stats.actions++;
 if(sector!==stage||i!==s.correct){
 stats.errors++;
 feedback(c.feedback?(sector!==stage?"Primero completa el objetivo actual.":"Esta acción no resuelve el objetivo. Revisa las opciones."):"ERR · 0x04",true);
 updateMetrics();return;
 }
 stage++;renderObjectives();renderScene();$("viewport").focus({preventScroll:true});
 // La lista de objetivos queda siempre visible: apoyo educativo común a ambas versiones.
 feedback(c.feedback?"✓ "+s.task+": completado. "+(stage<3?"Continúa con el siguiente objetivo.":"Misión finalizada."):"OK · 0x00");
 $("hint-text").textContent="";
 if(stage===3)finishTrial();
 updateMetrics();
}
$("hint").addEventListener("click",()=>{
 if(completed)return;
 stats.hints++;stats.actions++;const s=systems[stage];
 $("hint-text").textContent="Busca "+s.name+" ("+s.code+"). Selecciona «"+(effective().labels?s.actions[s.correct][0]:s.actions[s.correct][1])+"».";
 updateMetrics();
});
function finishTrial(){
 completed=true;stats.ended=performance.now();clearInterval(timerInterval);
 results[mode]={seconds:elapsed(),actions:stats.actions,errors:stats.errors,nav:stats.nav,hints:stats.hints};
 $("controls").querySelectorAll("button").forEach(b=>b.disabled=true);
 $("turnleft").disabled=true;$("turnright").disabled=true;$("hint").disabled=true;
 $("sector-nav").querySelectorAll("button").forEach(b=>b.disabled=true);
 $("trial-complete").hidden=false;
 $("completion-text").textContent="Tiempo: "+labelTime(elapsed())+" · "+stats.actions+" acciones · "+stats.errors+" errores.";
 $("next-trial").textContent=mode==="A"?"Rediseñar interfaz →":"Ver resultados →";
 $("next-trial").focus({preventScroll:true});$("trial-complete").scrollIntoView({block:"nearest",behavior:"auto"});
}
$("next-trial").addEventListener("click",()=>{
 if(!completed)return;
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(mode==="A"){renderWorkshop();show(2)}else{renderResults();show(4)}
});
$("start").addEventListener("click",()=>startTrial("A"));
$("fullscreen").addEventListener("click",async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else if($("viewport").requestFullscreen)await $("viewport").requestFullscreen();else feedback("Pantalla completa no disponible en este navegador.",true)}catch{feedback("Pantalla completa no disponible.",true)}
});
document.addEventListener("fullscreenchange",()=>{$("fullscreen").setAttribute("aria-label",document.fullscreenElement?"Salir de pantalla completa":"Activar pantalla completa")});
function renderWorkshop(){
 $("settings-list").innerHTML=settings.map(s=>'<label class="setting"><input type="checkbox" id="set-'+s.id+'" '+(config[s.id]?"checked":"")+'><span><strong>'+s.name+'</strong><p>'+s.why+'</p><span class="principle">'+s.principle+'</span></span></label>').join("");
 settings.forEach(s=>$("set-"+s.id).addEventListener("change",e=>{config[s.id]=e.target.checked;updatePreview()}));updatePreview()
}
function updatePreview(){
 $("preview-title").textContent=config.orientation?"Sector: Energía":"Vista 1";
 $("preview-label").textContent=config.labels?"Control de energía":"SYS.PWR";
 $("preview-button").textContent=config.labels?"Restablecer energía":"RST PWR";
 $("preview-button").classList.toggle("mini",!config.targets||!config.hierarchy);
 $("preview-clutter").hidden=config.minimal;
 $("preview-feedback").textContent="";
 $("preview-caption").textContent=Object.values(config).filter(Boolean).length+" de "+settings.length+" mejoras activadas. Prueba el botón de ejemplo.";
}
$("preview-button").addEventListener("click",()=>$("preview-feedback").textContent=config.feedback?"✓ Energía restablecida (ejemplo)":"OK · 0x00");
$("recommended").addEventListener("click",()=>{config=Object.fromEntries(settings.map(s=>[s.id,true]));renderWorkshop()});
$("fov").addEventListener("input",()=>$("fov-val").textContent=$("fov").value+"°");
$("speed").addEventListener("change",()=>$("speed-val").textContent=$("speed").value==="instant"?"Instantánea":"Suave");
$("start-b").addEventListener("click",()=>startTrial("B"));
const number=(key,v)=>key==="seconds"?labelTime(v):String(v);
const metricDefinitions=[["Tiempo","seconds"],["Acciones","actions"],["Errores","errors"],["Giros / saltos","nav"],["Pistas","hints"]];
function renderResults(){
 const a=results.A,b=results.B;
 $("result-metrics").innerHTML=metricDefinitions.slice(0,3).map(([name,k])=>{
 const diff=k==="seconds"?Math.round(b[k]-a[k]):b[k]-a[k];
 const sign=diff>0?"+":diff<0?"−":"";
 return '<article class="card metric-card"><small>'+name.toUpperCase()+' · MISIÓN B</small><strong>'+number(k,b[k])+'</strong><div class="delta">Misión A: '+number(k,a[k])+' · '+sign+Math.abs(diff)+(k==="seconds"?" s":"")+' de diferencia</div></article>'
 }).join("");
 $("chart").innerHTML=metricDefinitions.map(([name,k])=>{
 const max=Math.max(a[k],b[k],1);return '<div class="chart-row"><h3>'+name+'</h3>'+["A","B"].map(m=>'<div class="bar-line"><b>'+m+'</b><div class="track" aria-hidden="true"><div class="bar '+m.toLowerCase()+'" style="width:'+results[m][k]/max*100+'%"></div></div><span>'+number(k,results[m][k])+'</span></div>').join("")+'</div>';
 }).join("");
 $("result-settings").innerHTML=settings.map(s=>'<div class="decision"><strong>'+(config[s.id]?"✓":"○")+' '+s.name+' · '+(config[s.id]?"Activada":"No activada")+'</strong><span>'+s.principle+'</span></div>').join("")+'<div class="decision">Campo simulado: '+$("fov").value+'° · Giro: '+($("speed").value==="instant"?"instantáneo":"suave")+'</div>';
 $("quiz").innerHTML=questions.map((q,i)=>'<fieldset class="question"><legend>'+(i+1)+'. '+q.q+'</legend>'+q.options.map((o,j)=>'<label><input type="radio" name="q'+i+'" value="'+j+'">'+o+'</label>').join("")+'<p class="answer" id="answer'+i+'" role="status"></p></fieldset>').join("");
 $("quiz-score").textContent="";
}
function grade(){
 let correct=0,answered=0;
 questions.forEach((q,i)=>{
 const chosen=document.querySelector('input[name="q'+i+'"]:checked'),out=$("answer"+i);
 if(!chosen){out.textContent="Selecciona una respuesta.";out.classList.add("incorrect");return}
 answered++;const good=Number(chosen.value)===q.correct;if(good) correct++;
 out.textContent=(good?"✓ Correcto. ":"✗ Revisa: ")+q.why;out.classList.toggle("incorrect",!good);
 });
 $("quiz-score").textContent=correct+" de "+questions.length+" correctas · "+answered+" respondidas.";
 return correct;
}
$("grade").addEventListener("click",grade);
$("download").addEventListener("click",()=>{
 const content=["VR EXPERIENCE LAB · HCI U11 / CLASE 2","Informe personal de actividad","",...metricDefinitions.map(([name,k])=>name+": A = "+number(k,results.A[k])+" | B = "+number(k,results.B[k])),"","CONFIGURACIÓN B",...settings.map(s=>s.name+": "+(config[s.id]?"Sí":"No")),"Encuadre simulado: "+$("fov").value+"°","Giro configurado: "+$("speed").value,"","HIPÓTESIS",($("prediction").value.trim()||"No introducida"),"","AUTOEVALUACIÓN: "+grade()+"/"+questions.length,"","REFLEXIÓN 1",($("reflection1").value.trim()||"Sin respuesta"),"","REFLEXIÓN 2",($("reflection2").value.trim()||"Sin respuesta"),"","Limitaciones: simulación en pantalla, no VR óptica real. Orden A→B fijo: posible efecto de aprendizaje. Las acciones cuentan controles de misión, navegación y pistas; errores = selección de una acción de consola incorrecta o fuera de orden."].join("\n");
 const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="Informe_VR_Experience_Lab.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
});
function reset(){
 if(phase!==0&&!window.confirm("¿Reiniciar la actividad? Se perderán las medidas y reflexiones actuales."))return;
 clearInterval(timerInterval);results={};stats=null;config=Object.fromEntries(settings.map(s=>[s.id,false]));
 ["prediction","reflection1","reflection2"].forEach(id=>$(id).value="");$("fov").value="80";$("speed").value="smooth";$("fov-val").textContent="80°";$("speed-val").textContent="Suave";show(0)
}
$("reset").addEventListener("click",reset);$("again").addEventListener("click",reset);
applyMotion();show(0);

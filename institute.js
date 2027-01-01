(()=>{
'use strict';
const root=document.getElementById('nvInstitute');if(!root)return;
const $=id=>document.getElementById(id),storage='nvLinkerV1';
const groups=[
 {name:'ASPIDS',color:'#f37068',letter:'A',motto:'Sapientia · Astutia · Imperium',en:'Your choices resonated with initiative, competitive strategy and leadership. Aspids value ambition, decisive action and resourcefulness.',es:'Tus decisiones resonaron con la iniciativa, la estrategia competitiva y el liderazgo. Los Aspids valoran la ambición, la determinación y el ingenio.'},
 {name:'BitKnows',color:'#91ce79',letter:'B',motto:'Mens · Scientia · Cognitio',en:'Your choices resonated with curiosity, analytical problem-solving and invention. BitKnows value learning, discovery and inventive technology.',es:'Tus decisiones resonaron con la curiosidad, el análisis y la invención. Los BitKnows valoran el aprendizaje, el descubrimiento y la tecnología creativa.'},
 {name:'C-Quantix',color:'#72c9ff',letter:'C',motto:'Ultra Tempus Spatiumque',en:'Your choices resonated with imagination, empathy and standing up for others. C-Quantix value courage, originality and inclusion.',es:'Tus decisiones resonaron con la imaginación, la empatía y el apoyo a los demás. Los C-Quantix valoran el valor, la originalidad y la inclusión.'}
];
const words={
en:{explore:'EXPLORE ASTÉRIOS INSTITUTE',about:'Founded by technology entrepreneur Hendrik Valemont, the Astérios Institute was conceived to educate young people whose abilities and circumstances challenge conventional human standards. Located on the peaceful island of Astérios, it is a residential institution of higher education, advanced training and experimental research.\n\nHere, science, technology and campus life converge. Students develop their talents, forge friendships and confront the challenges of identity, coexistence and a rapidly changing world. The Institute is linked to an extraordinary archipelago whose scientific, biological and technological mysteries invite exploration.\n\nIts guiding philosophy is to prepare students not merely for the world they inherit, but for the world they will help shape.',closeAbout:'CLOSE',arrival:'THE TEMPLE OF FUTURE FORMATION',welcome:'WELCOME TO THE',motto:'The House of Those Who Dare',intro:'We do not prepare you for the world that exists, but for the one that is coming.',duvs:'Ooooooh… a new arrival! I’m D.U.V.S. — Duvs, for friends. Ten decisions. Three groups. Trust your first instinct. Ready?',start:'DISCOVER MY GROUP',privacy:'A fictional affinity game, not a psychological assessment. No account. Your choices stay on this page.',previous:'PREVIOUS',restart:'START AGAIN',recommend:'YOUR GROUP RECOMMENDATION',design:'DESIGN YOUR LINKER',workshop:'VALEMONT CORP. · LINKER WORKSHOP',designTitle:'Design your Linker™',finish:'Chassis finish',module:'Primary module',display:'Interface',activate:'ACTIVATE MY LINKER',active:'LINKER ACTIVATED',virtual:'Virtual prototype. Quantum Master Linker and ExoShield functions are reserved for future missions.',save:'SAVE ON THIS DEVICE',download:'DOWNLOAD VIRTUAL PASS',forget:'CLEAR SAVED LINKER',reference:'Original Linker design reference',back:'BACK TO MY GROUP',choose:'Choose another group',saved:'Saved on this browser.',cleared:'Saved Linker cleared.',error:'Storage unavailable.',step:'QUESTION',enter:'ENTER ASTÉRIOS INSTITUTE',park:'Before the visit. Inside the park. Back at home. Future continuity · Powered by AtencIA™',tie:'Several groups fit your choices. Choose your preferred group.'},
es:{explore:'EXPLORA EL INSTITUTO ASTÉRIOS',about:'Fundado por el empresario tecnológico Hendrik Valemont, el Instituto Astérios fue concebido para formar a jóvenes cuyas capacidades y circunstancias desafían las convenciones humanas. Situado en la apacible isla Astérios, es una institución residencial de educación superior, formación avanzada e investigación experimental.\n\nAquí convergen la ciencia, la tecnología y la vida universitaria. Los estudiantes desarrollan sus talentos, forjan amistades y afrontan los desafíos de la identidad, la convivencia y un mundo en constante transformación. El Instituto está vinculado a un archipiélago extraordinario cuyos misterios científicos, biológicos y tecnológicos invitan a la exploración.\n\nSu filosofía es preparar a los estudiantes no solo para el mundo que heredan, sino para aquel que contribuirán a construir.',closeAbout:'CERRAR',arrival:'EL TEMPLO DE LA FORMACIÓN DEL FUTURO',welcome:'BIENVENIDO AL',motto:'La casa de quienes se atreven',intro:'No te preparamos para el mundo que existe, sino para el que está por venir.',duvs:'Ooooooh… ¡una nueva visita! Soy D.U.V.S., Duvs para los amigos. Diez decisiones. Tres grupos. Confía en tu primer instinto. ¿Listo?',start:'DESCUBRIR MI GRUPO',privacy:'Juego de afinidad ficticio, no una evaluación psicológica. Sin cuenta. Tus respuestas quedan en esta página.',previous:'ANTERIOR',restart:'VOLVER A EMPEZAR',recommend:'TU GRUPO RECOMENDADO',design:'DISEÑA TU LINKER',workshop:'VALEMONT CORP. · TALLER LINKER',designTitle:'Diseña tu Linker™',finish:'Acabado del chasis',module:'Módulo principal',display:'Interfaz',activate:'ACTIVAR MI LINKER',active:'LINKER ACTIVADO',virtual:'Prototipo virtual. Las funciones Quantum Master Linker y ExoShield se reservan para futuras misiones.',save:'GUARDAR EN ESTE DISPOSITIVO',download:'DESCARGAR PASE VIRTUAL',forget:'BORRAR LINKER GUARDADO',reference:'Referencia original del diseño Linker',back:'VOLVER A MI GRUPO',choose:'Elige otro grupo',saved:'Guardado en este navegador.',cleared:'Linker guardado eliminado.',error:'Almacenamiento no disponible.',step:'PREGUNTA',enter:'ENTRAR AL INSTITUTO ASTÉRIOS',park:'Antes de la visita. Dentro del parque. De vuelta en casa. Futura continuidad · Powered by AtencIA™',tie:'Varios grupos coinciden con tus elecciones. Elige el que prefieras.'}
};
Object.assign(words.en,{filmSignal:'INCOMING TRANSMISSION',filmTitle:'Meet Duvs',filmIntro:'Before you discover your Asterios Institute group, meet your resident AI. He has a few things to tell you.',filmPlay:'WATCH DUVS',filmMeta:'Orientation film · 2:55 · English audio',filmContinue:'SCROLL DOWN TO TAKE THE TEST ↓',filmError:'The film could not load. Try again or scroll down to take the test.',filmLabel:'Duvs introduction',filmSubsOff:'CC · SPANISH: OFF',filmSubsOn:'CC · SPANISH: ON',filmDownload:'↓ DOWNLOAD VIDEO'});
Object.assign(words.es,{filmSignal:'TRANSMISIÓN ENTRANTE',filmTitle:'Conoce a Duvs',filmIntro:'Antes de descubrir tu grupo del Instituto Astérios, conoce a tu IA residente. Tiene algunas cosas que contarte.',filmPlay:'VER A DUVS',filmMeta:'Video de orientación · 2:55 · Audio en inglés',filmContinue:'DESLIZA HACIA ABAJO PARA HACER LA PRUEBA ↓',filmError:'No se pudo cargar el video. Inténtalo de nuevo o desliza hacia abajo para hacer la prueba.',filmLabel:'Presentación de Duvs',filmSubsOff:'CC · ESPAÑOL: NO',filmSubsOn:'CC · ESPAÑOL: SÍ',filmDownload:'↓ DESCARGAR VIDEO'});
Object.assign(words.en,{resonance:'COGNITIVE RESONANCE PROTOCOL',testIntro:'10 quick decisions. Up to 15 seconds each. Choose your first instinct. No going back.',untimed:'Play without a time limit',skip:'SKIP',timedOut:'Time expired. Moving to the next decision.',skipped:'Decision skipped.',insufficient:'Not enough responses to recommend a group. Try again when you are ready, or play without a time limit.',multiple:'MULTIPLE RESONANCES DETECTED',chooseTie:'Choose between your equally matched groups.',noTimer:'NO TIMER'});
Object.assign(words.es,{resonance:'PROTOCOLO DE RESONANCIA COGNITIVA',testIntro:'10 decisiones rápidas. Hasta 15 segundos por pregunta. Confía en tu instinto. No podrás retroceder.',untimed:'Jugar sin límite de tiempo',skip:'OMITIR',timedOut:'Se agotó el tiempo. Siguiente decisión.',skipped:'Decisión omitida.',insufficient:'No hay suficientes respuestas para recomendarte un grupo. Inténtalo cuando estés listo o juega sin límite de tiempo.',multiple:'MÚLTIPLES RESONANCIAS DETECTADAS',chooseTie:'Elige entre los grupos con la misma afinidad.',noTimer:'SIN TEMPORIZADOR'});
Object.assign(words.en,{filmDownloadPreparing:'PREPARING VIDEO…',filmDownloadReady:'SAVE TO FILES',filmDownloadSharing:'OPENING SAVE OPTIONS…',filmDownloadWait:'Preparing your selected video. Please wait.',filmDownloadChoose:'Video ready. Tap SAVE TO FILES, then choose Save to Files and your folder.',filmDownloadFallback:'Use your browser’s download options to save the video.',filmDownloadRetry:'Could not prepare the video for sharing. Tap Download Video to try again.'});
Object.assign(words.es,{filmDownloadPreparing:'PREPARANDO VIDEO…',filmDownloadReady:'GUARDAR EN ARCHIVOS',filmDownloadSharing:'ABRIENDO OPCIONES…',filmDownloadWait:'Preparando el video seleccionado. Espera un momento.',filmDownloadChoose:'Video listo. Toca GUARDAR EN ARCHIVOS, elige Guardar en Archivos y selecciona tu carpeta.',filmDownloadFallback:'Usa las opciones de descarga de tu navegador para guardar el video.',filmDownloadRetry:'No se pudo preparar el video para compartir. Toca Descargar video para intentarlo de nuevo.'});
const film=$('nviFilmVideo'),filmPlay=$('nviFilmPlay'),filmStatus=$('nviFilmStatus');
const spanishTrack=$('nviSpanishSubs'),spanishToggle=$('nviFilmSubtitles');
const filmDownload=$('nviFilmDownload'),filmDownloadStatus=$('nviFilmDownloadStatus');
const downloadVariants={
 clean:{url:'video/dubs-introduction-v1.mp4?v=068',name:'D.U.V.S.-Asterios-Institute.mp4'},
 es:{url:'video/dubs-introduction-es-v1.mp4?v=069',name:'D.U.V.S.-Asterios-Institute-ES.mp4'}
};
let downloadKey=null,downloadState='idle',preparedFile=null,downloadController=null,downloadGeneration=0;
function selectedDownload(){return spanishTrack.track.mode==='showing'?'es':'clean'}
function syncFilmDownload(){
 const key=selectedDownload();
 if(key!==downloadKey){
  downloadGeneration++;downloadController?.abort();downloadController=null;preparedFile=null;downloadState='idle';downloadKey=key;
 }
 const variant=downloadVariants[key];
 filmDownload.href=variant.url;filmDownload.download=variant.name;
 const busy=downloadState==='loading'||downloadState==='sharing';
 filmDownload.setAttribute('aria-busy',String(busy));
 filmDownload.setAttribute('aria-disabled',String(busy));
 filmDownload.textContent=t(({loading:'filmDownloadPreparing',ready:'filmDownloadReady',sharing:'filmDownloadSharing'})[downloadState]||'filmDownload');
 const message=({loading:'filmDownloadWait',ready:'filmDownloadChoose',fallback:'filmDownloadFallback',error:'filmDownloadRetry'})[downloadState];
 filmDownloadStatus.hidden=!message;filmDownloadStatus.textContent=message?t(message):'';
}
function canShareVideo(file){
 try{return typeof navigator.share==='function'&&typeof navigator.canShare==='function'&&navigator.canShare({files:[file]})}catch{return false}
}
function supportsVideoSharing(){
 try{return canShareVideo(new File([new Uint8Array([0])],'video.mp4',{type:'video/mp4'}))}catch{return false}
}
async function sharePreparedVideo(generation){
 if(generation!==downloadGeneration||!preparedFile)return;
 const file=preparedFile;
 if(!canShareVideo(file)){downloadState='fallback';syncFilmDownload();return}
 downloadState='sharing';syncFilmDownload();
 try{
  // Call the native share sheet from a fresh user gesture. iOS offers Save to Files here.
  await navigator.share({files:[file]});
  if(generation===downloadGeneration)downloadState='ready';
 }catch(error){
  if(generation===downloadGeneration)downloadState=error?.name==='AbortError'||error?.name==='NotAllowedError'?'ready':'fallback';
 }finally{if(generation===downloadGeneration)syncFilmDownload()}
}
filmDownload.addEventListener('click',async event=>{
 // Read the actual track on click, including changes made in the native video controls.
 syncFilmDownload();
 if(downloadState==='fallback'||!supportsVideoSharing())return;
 event.preventDefault();
 if(downloadState==='loading'||downloadState==='sharing')return;
 const generation=downloadGeneration;
 if(downloadState==='ready'&&preparedFile){await sharePreparedVideo(generation);return}
 const variant=downloadVariants[downloadKey],controller=new AbortController();
 downloadController=controller;downloadState='loading';syncFilmDownload();
 try{
  const response=await fetch(variant.url,{signal:controller.signal});
  if(!response.ok)throw new Error('video download failed');
  const blob=await response.blob();
  if(!blob.size||!/^video\/mp4(?:;|$)/i.test(response.headers.get('content-type')||blob.type))throw new Error('invalid video response');
  if(generation!==downloadGeneration)return;
  preparedFile=new File([blob],variant.name,{type:'video/mp4'});
  downloadState=canShareVideo(preparedFile)?'ready':'fallback';syncFilmDownload();
  // A long fetch can expire Safari's transient activation. A second tap is always available.
  if(downloadState==='ready'&&navigator.userActivation?.isActive)await sharePreparedVideo(generation);
 }catch(error){
  if(generation===downloadGeneration){downloadState='error';preparedFile=null;syncFilmDownload()}
 }finally{if(generation===downloadGeneration)downloadController=null}
});
function syncSpanishSubtitles(){
 const on=spanishTrack.track.mode==='showing';
 spanishToggle.setAttribute('aria-pressed',String(on));
 spanishToggle.textContent=t(on?'filmSubsOn':'filmSubsOff');
 syncFilmDownload();
}
spanishToggle.addEventListener('click',()=>{
 spanishTrack.track.mode=spanishTrack.track.mode==='showing'?'disabled':'showing';
 syncSpanishSubtitles();
});
film.addEventListener('loadedmetadata',syncSpanishSubtitles);
film.textTracks?.addEventListener?.('change',syncSpanishSubtitles);
function filmFailed(){film.pause();film.hidden=true;filmPlay.hidden=false;filmStatus.hidden=false;filmStatus.textContent=t('filmError')}
filmPlay.addEventListener('click',()=>{filmStatus.hidden=true;filmPlay.hidden=true;film.hidden=false;if(film.error)film.load();film.play().catch(filmFailed)});
film.addEventListener('error',filmFailed);
function filmFinished(){
 if(document.fullscreenElement===film&&typeof document.exitFullscreen==='function')document.exitFullscreen().catch(()=>{});
 if(film.webkitDisplayingFullscreen&&typeof film.webkitExitFullscreen==='function'){try{film.webkitExitFullscreen()}catch{}}
 film.hidden=true;filmPlay.hidden=false;filmStatus.hidden=true;
 try{film.currentTime=0}catch{}
}
film.addEventListener('ended',filmFinished);
$('nviFilmContinue').addEventListener('click',()=>{film.pause();$('nviWelcome').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('nviStart').focus({preventScroll:true})});
const resonance=globalThis.NVResonance;
const options={nviFinish:[['obsidian','Obsidian','Obsidiana'],['titanium','Titanium','Titanio'],['gold','Champagne gold','Dorado champaña']],nviModule:[['COMM','Communication','Comunicación'],['RESEARCH','Research','Investigación'],['HOLO','Holographic projection','Proyección holográfica'],['GUIDE','Digital guide','Guía digital']],nviDisplay:[['emblem','Group emblem','Emblema del grupo'],['grid','Data grid','Cuadrícula de datos'],['orbit','Orbital interface','Interfaz orbital']]};
let lang='en',stage='welcome',session=null,group=0,tied=false,tiedGroups=[],activated=false,clock=null,deadline=0,config={nviFinish:'obsidian',nviModule:'COMM',nviDisplay:'emblem'};
const t=k=>words[lang][k];
const panelIds={welcome:'nviWelcome',quiz:'nviQuiz',result:'nviResult',workshop:'nviWorkshop'};
const dubLines={en:['Let’s begin. No wrong answers. Well, unless you decide to jump into Aqualith.','Interesting. I’m taking notes. Purely fictional ones, of course.','Now we’re getting somewhere.','An unusual answer. Excellent.','Nearly there. Try not to overthink it.','Last one. The future awaits.'],es:['Comencemos. No hay respuestas incorrectas. Bueno, salvo que decidas saltar a Aqualith.','Interesante. Estoy tomando notas. Ficticias, por supuesto.','Ahora sí nos estamos entendiendo.','Una respuesta poco común. Excelente.','Ya casi. No le des demasiadas vueltas.','La última. El futuro te espera.']};
function renderDubs(){const host=$('nviDubsHost'),line=$('nviDubsLine');if(!host||!line)return;host.hidden=stage==='workshop';host.dataset.stage=stage;$('nviDubsFilm').hidden=stage!=='welcome';line.hidden=stage==='welcome';if(stage!=='welcome')film.pause();if(stage==='welcome')line.textContent=t('duvs');else if(stage==='quiz')line.textContent=(session?.index===session?.questions.length-1?dubLines[lang][5]:dubLines[lang][Math.min(4,Math.floor((session?.index??0)/2))]);else if(stage==='result'){line.textContent=tied?(lang==='es'?'¡Un empate! Tu talento no cabe en una sola categoría. La elección es tuya.':'A tie! Your talent refuses to fit in one category. The choice is yours.'):(lang==='es'?'¡Excelente! Grupo '+groups[group].letter+' — '+groups[group].name+'. Bienvenido al Instituto Astérios.':'Excellent! Group '+groups[group].letter+' — '+groups[group].name+'. Welcome to the Astérios Institute.');}}
const crestFiles=['aspids-crest-v3.webp','bitknows-crest-v3.webp','c-quantix-crest-v3.webp'];
function crest(i){const g=groups[i];return '<div class="nvi-group" style="--g:'+g.color+'"><img class="nvi-original-crest" src="images/institute/'+crestFiles[i]+'" width="520" height="650" alt="" loading="lazy">'+g.name+'</div>'}
function show(s,focus=true){stage=s;renderDubs();for(const [k,id] of Object.entries(panelIds))$(id).hidden=k!==s;if(focus){const el=$(s==='quiz'?'nviQuestion':s==='result'?'nviGroupName':s==='workshop'?'nviDesignTitle':'nviStart');el.focus({preventScroll:true});$(panelIds[s]).scrollIntoView({block:'nearest',behavior:'auto'})}}
function stopClock(){if(clock!==null)clearInterval(clock);clock=null;deadline=0}
function updateClock(){
 if(stage!=='quiz'||!session||!session.timed||!deadline)return;
 const remaining=Math.max(0,deadline-performance.now());
 $('nviClockValue').textContent=Math.ceil(remaining/1000)+'s';
 $('nviClockBar').style.width=(remaining/resonance.LIMIT_MS*100)+'%';
 $('nviClock').classList.toggle('nvi-urgent',remaining<=5000);
 if(remaining<=0&&!document.hidden)advanceDecision(null,session.index,'timeout');
}
function renderQuiz(fresh=false,focus=false){
 if(!session||session.index>=session.questions.length)return;
 const i=session.index,q=session.questions[i];renderDubs();
 $('nviStep').textContent=t('step')+' '+(i+1)+' / '+session.questions.length;
 $('nviProgress').style.width=(i/session.questions.length*100)+'%';
 $('nviQuestion').textContent=q[lang];
 const box=$('nviAnswers');box.replaceChildren();box.classList.toggle('nvi-visual-answers',q.visual);
 q.answers.forEach((answer,k)=>{
  const b=document.createElement('button');b.type='button';b.className='nvi-answer';
  if(answer.art){const art=document.createElement('span');art.className='nvi-stimulus nvi-art-'+answer.art;art.setAttribute('aria-hidden','true');b.append(art);}
  const label=document.createElement('span');label.textContent=answer[lang];b.append(label);
  b.onclick=()=>advanceDecision(k,i);box.append(b);
 });
 $('nviSkipDecision').onclick=()=>advanceDecision(null,i,'skip');
 $('nviClock').classList.toggle('nvi-no-timer',!session.timed);
 if(!session.timed){$('nviClockValue').textContent=t('noTimer');$('nviClockBar').style.width='0%';$('nviClock').classList.remove('nvi-urgent');}
 if(fresh&&session.timed){stopClock();deadline=performance.now()+resonance.LIMIT_MS;clock=setInterval(updateClock,100);updateClock();}
 if(focus)$('nviQuestion').focus({preventScroll:true});
}
function advanceDecision(choice,index,reason='answer'){
 if(stage!=='quiz'||!session||session.index!==index)return;
 if(session.timed&&deadline&&performance.now()>=deadline){choice=null;reason='timeout';}
 if(!resonance.record(session,index,choice))return;
 stopClock();
 $('nviDecisionStatus').textContent=reason==='timeout'?t('timedOut'):reason==='skip'?t('skipped'):'';
 if(session.index<session.questions.length){renderQuiz(true,true);return;}
 $('nviProgress').style.width='100%';
 const result=resonance.score(session);
 if(!result.sufficient){session=null;show('welcome');$('nviTestNotice').textContent=t('insufficient');$('nviTestNotice').hidden=false;return;}
 tiedGroups=result.winners;group=tiedGroups[0];tied=tiedGroups.length>1;activated=false;
 renderResult();show('result');
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateClock()});

function renderResult(){
 const g=groups[group];root.style.setProperty('--group',tied?'#72c9ff':g.color);
 $('nviResultCrest').classList.toggle('nvi-tie-crests',tied);
 $('nviResultCrest').innerHTML=tied?tiedGroups.map(crest).join(''):crest(group);
 $('nviGroupName').textContent=tied?t('multiple'):(lang==='es'?'GRUPO ':'GROUP ')+g.letter+' — '+g.name;
 renderDubs();$('nviGroupMotto').textContent=tied?'':g.motto;$('nviGroupText').textContent=tied?t('chooseTie'):g[lang];
 $('nviChoose').replaceChildren();$('nviDesign').disabled=tied;
 if(tied)for(const i of tiedGroups){const b=document.createElement('button');b.type='button';b.className='nvi-btn';b.textContent=groups[i].name;b.onclick=()=>{group=i;tied=false;activated=false;renderResult();$('nviGroupName').focus({preventScroll:true})};$('nviChoose').append(b);}
}
function renderWorkshop(){const g=groups[group];root.style.setProperty('--group',g.color);for(const [id,opts] of Object.entries(options)){const select=$(id);select.replaceChildren();for(const [val,eng,esp] of opts){const op=document.createElement('option');op.value=val;op.textContent=lang==='en'?eng:esp;select.append(op)}select.value=config[id]}$('nviCase').setAttribute('fill',({obsidian:'url(#nviMetal)',titanium:'#8b9da7',gold:'#a98950'})[config.nviFinish]);$('nviWatchMark').textContent=({emblem:g.letter,grid:'▦',orbit:'◎'})[config.nviDisplay];$('nviWatchModule').textContent=config.nviModule;$('nviLinkerGroup').textContent=g.name+' · '+g.motto;$('nviActivated').hidden=!activated;renderMission();$('nviActivationText').textContent=g.name+' · '+config.nviModule}
function translate(){root.lang=lang;renderDubs();film.setAttribute('aria-label',t('filmLabel'));syncSpanishSubtitles();if(!filmStatus.hidden)filmStatus.textContent=t('filmError');for(const el of root.querySelectorAll('[data-nvi]'))el.textContent=t(el.dataset.nvi);for(const b of root.querySelectorAll('[data-nvi-lang]'))b.setAttribute('aria-pressed',String(b.dataset.nviLang===lang));for(const b of document.querySelectorAll('[data-nvi-open]'))if(b.id!=='nvIslandInstitute')b.textContent=t('enter');$('nviPark').textContent=t('park');renderMission();if(stage==='quiz')renderQuiz(false,false);if(stage==='result')renderResult();if(stage==='workshop')renderWorkshop()}
function reset(){stopClock();session=null;activated=false;tied=false;tiedGroups=[];group=0;$('nviTestNotice').hidden=true;$('nviDecisionStatus').textContent='';discoveries.clear();renderMission();show('welcome')}
function payload(){return {version:1,discoveries:[...discoveries],group:groups[group].name,finish:config.nviFinish,module:config.nviModule,display:config.nviDisplay,language:lang}}
for(const b of root.querySelectorAll('[data-nvi-lang]'))b.onclick=()=>{lang=b.dataset.nviLang;translate();window.dispatchEvent(new CustomEvent('nv:institute-language',{detail:lang}))};
for(const b of root.querySelectorAll('[data-nvi-reset]'))b.onclick=reset;
for(const b of document.querySelectorAll('[data-nvi-open]'))b.onclick=()=>root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const about=$('nviAbout'),explore=$('nviExplore');function toggleAbout(open){about.hidden=!open;explore.setAttribute('aria-expanded',String(open));if(!open)explore.focus({preventScroll:true})}explore.onclick=()=>toggleAbout(about.hidden);$('nviAboutClose').onclick=()=>toggleAbout(false);$('nviNext').onclick=()=>$('nviDubsHost').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
$('nviGroups').innerHTML=groups.map((_,i)=>crest(i)).join('');
$('nviStart').onclick=()=>{stopClock();if(!resonance){$('nviTestNotice').textContent=lang==='es'?'No se pudo cargar la prueba. Recarga la página.':'The test could not load. Reload the page.';$('nviTestNotice').hidden=false;return;}session=resonance.createSession(!$('nviUntimed').checked);$('nviTestNotice').hidden=true;$('nviDecisionStatus').textContent='';show('quiz',false);renderQuiz(true,true);$('nviQuiz').scrollIntoView({block:'start',behavior:'auto'})};
$('nviDesign').onclick=()=>{if(tied)return;renderWorkshop();show('workshop')};
$('nviBack').onclick=()=>{renderResult();show('result')};
for(const id of Object.keys(options))$(id).onchange=()=>{config[id]=$(id).value;activated=false;renderWorkshop()};
$('nviActivate').onclick=()=>{activated=true;renderWorkshop()};
$('nviSave').onclick=()=>{if(!activated)return;try{localStorage.setItem(storage,JSON.stringify(payload()));$('nviSaveStatus').textContent=t('saved')}catch{$('nviSaveStatus').textContent=t('error')}};
$('nviForget').onclick=()=>{try{localStorage.removeItem(storage);$('nviSaveStatus').textContent=t('cleared')}catch{$('nviSaveStatus').textContent=t('error')}};
$('nviDownload').onclick=()=>{if(!activated)return;const p=payload(),g=groups[group];const svg='<svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540"><rect width="900" height="540" rx="22" fill="#081525"/><rect x="20" y="20" width="860" height="500" rx="16" fill="none" stroke="'+g.color+'" stroke-width="4"/><g text-anchor="middle" font-family="sans-serif" fill="#f1e7d2"><text x="450" y="90" font-size="27">ASTÉRIOS INSTITUTE</text><text x="450" y="142" font-size="20">VIRTUAL LINKER PASS</text><text x="450" y="256" font-size="92" fill="'+g.color+'">'+g.letter+'</text><text x="450" y="316" font-size="40">'+g.name+'</text><text x="450" y="370" font-size="23">'+p.finish+' / '+p.module+' / '+p.display+'</text><text x="450" y="450" font-size="18">NovaVerse · Powered by AtencIA</text><text x="450" y="480" font-size="14">Fictional souvenir · Not a park admission ticket</text></g></svg>';const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),a=document.createElement('a');a.href=u;a.download='asterios-linker-pass.svg';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
const encounters=[
{id:'neovo',name:'NEOVO',file:'neovo.png',en:'An explorer companion. Establish a connection and learn how its navigation can support an expedition.',es:'Un compañero explorador. Establece una conexión y descubre cómo su navegación puede apoyar una expedición.'},
{id:'tankuro',name:'TANKURO',file:'tankuro.png',en:'A BitKnows companion with a digital interface. Observe its signals and add an encounter to your archive.',es:'Un compañero de BitKnows con interfaz digital. Observa sus señales y registra el encuentro en tu archivo.'},
{id:'crist',name:'CRIST',file:'crist.png',en:'A crystal creature from the NovaVerse visual archive. Approach gently, observe, and record the discovery.',es:'Una criatura cristalina del archivo visual de NovaVerse. Acércate con cuidado, observa y registra el descubrimiento.'}
];
const discoveries=new Set();
const mission=document.createElement('section');mission.id='nviMission';mission.className='nvi-mission';mission.hidden=true;$('nviWorkshop').append(mission);
function renderMission(){
 mission.hidden=!activated;if(!activated)return;
 const es=lang==='es';
 mission.innerHTML='<div class="nvi-rule"></div><p class="nvi-kicker">'+(es?'PRIMERA MISIÓN · EXPLORACIÓN':'FIRST MISSION · EXPLORATION')+'</p><h3 class="nvi-title">'+(es?'Descubre tu universo':'Discover your universe')+'</h3><p class="nvi-copy">'+(es?'Utiliza tu Linker virtual para registrar tres encuentros.':'Use your virtual Linker to record three encounters.')+'</p><p class="nvi-count" role="status">'+discoveries.size+' / 3 '+(es?'descubrimientos':'discoveries')+'</p><div class="nvi-encounters"></div><p class="nvi-note">'+(es?'Simulación web. No utiliza cámara, ubicación ni hardware. Guarda tu Linker de nuevo para conservar el progreso.':'Web simulation. No camera, location or hardware. Save your Linker again to keep progress.')+'</p>';
 const list=mission.querySelector('.nvi-encounters');
 for(const c of encounters){const article=document.createElement('article');article.className='nvi-encounter';const img=document.createElement('img');img.src='images/institute/'+c.file;img.alt=c.name;img.loading='lazy';article.append(img);const h=document.createElement('h4');h.textContent=c.name;article.append(h);const p=document.createElement('p');p.textContent=c[lang];article.append(p);const b=document.createElement('button');b.type='button';b.className='nvi-btn';b.dataset.encounter=c.id;b.disabled=discoveries.has(c.id);b.textContent=b.disabled?(es?'REGISTRADO':'RECORDED'):(es?'REGISTRAR EN LINKER':'RECORD IN LINKER');b.onclick=()=>{discoveries.add(c.id);renderMission();const next=mission.querySelector('button:not(:disabled)');if(next)next.focus({preventScroll:true});else mission.querySelector('.nvi-count').setAttribute('tabindex','-1'),mission.querySelector('.nvi-count').focus({preventScroll:true})};article.append(b);list.append(article)}
 if(discoveries.size===encounters.length){const done=document.createElement('p');done.className='nvi-complete';done.textContent=es?'¡MISIÓN COMPLETADA! Tu archivo de exploración está activo.':'MISSION COMPLETE! Your exploration archive is active.';mission.append(done)}
}
const park=document.createElement('p');park.id='nviPark';park.className='nvi-note';$('nviWorkshop').append(park);
try{const p=JSON.parse(localStorage.getItem(storage)||'null');if(p?.version===1){const i=groups.findIndex(g=>g.name===p.group);if(i>=0&&Object.entries(options).every(([id,list])=>list.some(x=>x[0]===p[({nviFinish:'finish',nviModule:'module',nviDisplay:'display'})[id]]))){group=i;lang=p.language==='es'?'es':'en';config={nviFinish:p.finish,nviModule:p.module,nviDisplay:p.display};activated=true;if(Array.isArray(p.discoveries))p.discoveries.filter(x=>encounters.some(c=>c.id===x)).forEach(x=>discoveries.add(x));renderWorkshop();show('workshop',false)}}}catch{}
try{const pref=localStorage.getItem('nvSiteLang');if(pref==='en'||pref==='es')lang=pref}catch{}
window.addEventListener('nv:language',e=>{lang=e.detail==='es'?'es':'en';translate()});
translate();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(es=>{for(const e of es)e.target.classList.toggle('nvi-wait',!e.isIntersecting)},{threshold:.1});for(const e of root.querySelectorAll('.nvi-reveal'))io.observe(e)}
})();

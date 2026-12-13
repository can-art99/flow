import { Clock } from '../core/physics.js';
import { InputHub, manualLight, clamp } from '../core/input.js';
import { Lumen } from '../modes/lumen.js';
import { icon } from './icons.js';
import { heroArt, boardArt, canvasSurface } from './art.js';
import { Feedback, preference, save } from './feedback.js';

const $=id=>document.getElementById(id);
const modes=[
  ['Lumen','IŞIK VE OPTİK','Işık halkasını kristallerle buluştur.','#ffd29f','#392c26'],
  ['Gravity','YER ÇEKİMİ','Telefonu eğerek küreyi yörüngesine taşı.','#bdaaff','#2c2547'],
  ['Momentum','İVME','Küçük bir hareketle küreye hız ver.','#ff9e92','#402731'],
  ['Polar','MANYETİZMA','Kutupları değiştirerek çekim yönünü belirle.','#91d7ff','#1e3248'],
  ['Echo','SES VE REZONANS','Sesinle yüksel, sessizlikte süzül.','#8ce6cf','#1a3a39']
];
const hero=canvasSurface($('hero')),board=canvasSurface($('board'));
const feedback=new Feedback(),hub=new InputHub(),manual=manualLight();
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let index=0,game=null,clock=new Clock(),bursts=[],paused=false;
let best=Number(preference('lumen.simulated',0))||0,stored=true;
let last=0,homeTime=0,frameId=0;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
function soundIcon() {
  $('sound').innerHTML=icon(feedback.sound?'sound':'silent');
  $('sound').ariaLabel=feedback.sound?'Sesi kapat':'Sesi aç';
}
function toggleSound() {
  feedback.sound=!feedback.sound;feedback.unlock();feedback.note(523);
  save('sound',feedback.sound?'yes':'no');soundIcon();
}
soundIcon();
$('sound').onclick=toggleSound;
modes.forEach(([name,,,accent,bg],i)=>{
  const btn=document.createElement('button');
  btn.className='mode';
  btn.style.setProperty('--accent',accent);btn.style.setProperty('--bg',bg);
  btn.innerHTML='<div class="tile">'+icon(name)+'</div>'+name;
  btn.onclick=()=>select(i);
  $('modes').append(btn);
});
function select(n,quiet=false) {
  index=(n+modes.length)%modes.length;
  const [name,category,desc,tone]=modes[index];
  document.documentElement.style.setProperty('--tone',tone);
  $('name').textContent=name.toUpperCase();$('name').classList.toggle('long',index===2);
  $('category').textContent=category;
  $('description').textContent=desc;
  $('actions').hidden=index!==0;$('soon').hidden=index===0;
  [...$('modes').children].forEach((btn,i)=>btn.setAttribute('aria-pressed',i===index));
  if(!quiet){
    feedback.unlock();feedback.note([392,440,493,523,587][index]);
    if(!calm.matches)$('hero').animate([{opacity:.3},{opacity:1}],{duration:360});
  }
  hero(heroArt,homeTime,index,tone);schedule();
}
$('prev').onclick=()=>select(index-1);$('next').onclick=()=>select(index+1);
let swipe=null;
$('stage').onpointerdown=e=>{if(e.target===$('stage'))swipe=e.clientX;};
$('stage').onpointerup=e=>{
  if(swipe!==null && Math.abs(e.clientX-swipe)>44)select(index+Math.sign(swipe-e.clientX));
  swipe=null;
};
$('stage').onpointercancel=()=>swipe=null;

function showSheet(title,copy,items) {
  const modal=$('sheet'),body=$('dialogBody');
  body.innerHTML='<h2 id="title">'+title+'</h2>'+copy;
  items.forEach(([name,fn,style='secondary'])=>{
    const btn=document.createElement('button');btn.className=style;
    btn.innerHTML=name;btn.disabled=!fn;btn.onclick=fn;body.append(btn);
  });
  if(!modal.open)modal.showModal();
}
function closeSheet() { $('sheet').close();last=performance.now();schedule(); }
function settings() {
  const on=v=>'<span>'+(v?'Açık':'Kapalı')+'</span>';
  showSheet('Ayarlar','<p class="rules">LUMEN’de kaydırıcıyı sürükle. Halkanın kenarını kristalde yarım saniye tut. Üst üste isabetler puanını 5 kata kadar artırır. Zen’de süre ve can sınırı yok.</p>',[
    ['Ses '+on(feedback.sound),()=>{toggleSound();settings()},'option'],
    ['Titreşim '+(feedback.supported?on(feedback.haptic):'<span>Desteklenmiyor</span>'),feedback.supported?()=>{feedback.haptic=!feedback.haptic;save('haptic',feedback.haptic?'yes':'no');settings()}:null,'option'],
    ['Lumen rekoru <span>'+best+'</span>',null,'option'],
    ['Tamam',closeSheet,'primary']
  ]);
}
$('settings').onclick=settings;
function setLight(v) {
  const value=clamp(v);
  $('intensity').value=value*100;
  const normalized=Number($('intensity').value)/100;
  manual.set(normalized,performance.now());
  $('rail').style.setProperty('--at',normalized*100+'%');
  $('power').textContent='%'+Math.round(normalized*100);
}
$('intensity').oninput=e=>setLight(Number(e.target.value)/100);
function start(zen) {
  closeSheet();feedback.unlock();feedback.note(329);feedback.note(493,.32,.09);
  $('home').hidden=true;$('game').hidden=false;
  clock=new Clock();game=new Lumen(zen,Math.floor(Math.random()*4294967296));
  bursts=[];paused=false;
  hub.start(manual,performance.now());setLight(.26);
  $('record').style.visibility=zen?'hidden':'visible';
  $('readout').querySelector('label').textContent=hub.source.label;
  hud();updateTarget();board(boardArt,game,0,bursts,calm.matches);
  last=performance.now();schedule();
}
$('play').onclick=()=>start(false);$('zen').onclick=()=>start(true);
function home() {
  hub.stop();game=null;paused=false;
  $('home').hidden=false;$('game').hidden=true;closeSheet();
  select(0,true);
}
function suspend() {
  paused=true;hub.stop();feedback.audio?.suspend().catch(()=>{});
}
function resume() {
  closeSheet();feedback.unlock();hub.start(manual,performance.now());
  setLight(Number($('intensity').value)/100);paused=false;
  last=performance.now();schedule();
}
function pause() {
  if(!game || game.done || paused)return;
  suspend();
  showSheet('Mola','<p>Bu testte yalnızca sanal parlaklık kullanılır. Ekran ayarların değişmez.</p>',[
    ['Devam et',resume,'primary'],['Baştan başla',()=>start(game.zen)],['Ana ekrana dön',home]
  ]);
}
$('pause').onclick=pause;$('back').onclick=pause;
function finish() {
  hub.stop();paused=true;
  showSheet(game.score>game.previousBest?'Yeni rekor':'Tur bitti',
    '<p>'+game.score+' puan · '+game.hits+' kristal<br>En iyi '+best+(stored?'':' · Bu oturumda')+'</p>',[
    ['Tekrar oyna',()=>start(false),'primary'],['Ana ekrana dön',home]
  ]);
}
$('sheet').oncancel=e=>{e.preventDefault();if(!game)closeSheet();else if(!game.done)resume();else home()};
function hud() {
  const g=game;
  g.previousBest??=best;
  if(g.score>best){best=g.score;stored=save('lumen.simulated',best);}
  $('score').textContent=g.zen?g.hits:g.score;
  $('streak').textContent=g.zen?'ZEN':g.combo>1?'×'+g.combo+' seri':'';
  $('best').textContent=best;
  $('hearts').innerHTML=g.zen?icon('zen'):Array.from({length:3},(_,i)=>'<i style="opacity:'+(i<g.lives?1:.15)+'">'+icon('gem')+'</i>').join('');
}
function updateTarget(){
  const g=game;
  $('band').style.left=100*(g.target-g.tolerance)+'%';
  $('band').style.width=200*g.tolerance+'%';
  const message=g.cooldown?'':g.lock?'Biraz tut…':g.hits===0?'Kaydırarak halkayı kristale getir':g.target>g.wave.x?'Işığı artır':'Işığı azalt';
  if($('hint').textContent!==message)$('hint').textContent=message;
}
function advance(dt,t) {
  const input=hub.read(t);
  if(input===null)return;
  clock.advance(dt,step=>game.step(step,input));
  for(const event of game.events) {
    feedback.cue(event);
    bursts.push({target:game.target,a:game.angle,at:game.time,
      label:event.type==='miss'?'−1':game.zen?'✦':'+'+event.points,
      tint:event.type==='miss'?'#ff9c98':'#fff0c2'});
    hud();
  }
  game.events.length=0;
  bursts=bursts.filter(b=>game.time-b.at<.8);
  updateTarget();board(boardArt,game,calm.matches?0:game.time,bursts,calm.matches);
  if(game.done)finish();
}
function schedule(){
  if(!frameId && !document.hidden && !paused && !$('sheet').open)frameId=requestAnimationFrame(frame);
}
function frame(t) {
  frameId=0;
  if(document.hidden || paused || $('sheet').open)return;
  const elapsed=t-last;
  if(elapsed >= (game?1000/60:1000/30)-.65) {
    last=t;
    if(game)advance(elapsed/1000,t);
    else {
      homeTime=calm.matches?0:homeTime+Math.min(.08,elapsed/1000);
      hero(heroArt,homeTime,index,modes[index][3]);
      if(calm.matches)return;
    }
  }
  schedule();
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){pause();feedback.audio?.suspend().catch(()=>{});}
  else {last=performance.now();schedule();}
});
window.addEventListener('pagehide',pause);
window.addEventListener('resize',schedule);
document.addEventListener('keydown',e=>{
  if($('sheet').open)return;
  if(!game && ['ArrowLeft','ArrowRight'].includes(e.key))select(index+(e.key==='ArrowLeft'?-1:1));
  if(!game)return;
  if(e.key==='Escape')pause();
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1}[e.key];
  if(delta){e.preventDefault();setLight(+($('intensity').value)/100+delta*.025);}
});
select(0,true);

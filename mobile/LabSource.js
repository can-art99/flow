export default String.raw`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><title>Flowy · Fizik atölyesi</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}body{margin:0;background:#060513;color:white;font:15px Manrope,system-ui;user-select:none;-webkit-user-select:none}main{max-width:530px;height:100dvh;margin:auto;display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 16px max(14px,env(safe-area-inset-bottom));background:radial-gradient(ellipse at 48% 44%,var(--wash),transparent 68%);text-align:center}header,nav,aside,footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
button,a{color:inherit;background:none;font:inherit;border:0;cursor:pointer;text-decoration:none;min-height:44px;padding:5px}a{display:flex;align-items:center;font-size:13px;color:#d2cfe3}header button{width:44px;font-size:18px}b{letter-spacing:4px;font-size:18px}#bar{margin:0}#bar button{flex:1;min-height:30px;padding:0;display:flex;align-items:center}aside{font:13px system-ui;color:var(--c);margin:7px 6px 0}i{height:3px;flex:1;border-radius:4px;background:#ffffff25}i.on{background:var(--c);box-shadow:0 0 9px var(--c)}canvas{width:100%;height:0;min-height:0;flex:1;touch-action:none}p{margin:6px auto;max-width:365px;min-height:40px;line-height:20px;font-size:14px}footer button{flex:1;border-radius:17px;background:var(--c);color:#121220;min-height:52px;touch-action:none}footer button+button{background:#ffffff10;color:var(--c);flex:.67}nav{margin-top:12px}nav button{flex:1;font:11px system-ui;color:#a8a6bc;padding:2px 0}svg{height:32px;display:block;margin:0 auto 4px}nav button.selected{color:var(--c)}[hidden]{display:none!important}#status{color:var(--c);font:12px system-ui;min-height:17px}#tools{display:flex;align-items:center;justify-content:center;font:12px system-ui;color:var(--c)}@media(max-height:650px){nav{margin-top:4px}p{margin:2px;font-size:13px}footer button{min-height:44px}svg{height:24px}aside{margin-top:2px}}
main{padding:calc(10px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));height:100svh;height:100dvh;overflow:hidden;position:relative}
header{padding:0 3px}header button{font-size:14px;opacity:.88}#switch{width:auto;text-align:left;padding:0 9px}b{font-size:14px;letter-spacing:3px}#bar{margin:0 12px;gap:4px}#bar i{height:2px}aside{margin:9px 12px 0;font-size:12px;color:#dbdae9}#counter{font-size:11px;color:var(--c)}#status{font-size:11px;color:var(--c);letter-spacing:.45px}p{font:13px/18px system-ui;color:#dddbea;min-height:36px;max-width:310px}
section{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:24px;background:#0b0b18f5;overflow:auto}
section strong{letter-spacing:2px;font-size:21px}section a{align-self:center}#pick{display:flex;gap:8px;justify-content:center}#pick button,section>button{background:#ffffff0d;border-radius:14px;padding:8px 16px}#pick .chosen{color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}#act{background:var(--c);color:#130e20}#vibe:disabled{font-size:12px;color:#afaeba}
header svg{width:17px;height:17px;margin:auto}#mic{color:var(--c)}#tools{position:absolute;top:90px;left:0;right:0}#tools input{width:88px;accent-color:var(--c)}
@media(max-height:660px){section{gap:5px;padding:12px}p{font-size:12px}nav{margin:0}main{padding-top:env(safe-area-inset-top)}}
#pick{flex-wrap:wrap;gap:6px}#pick button{width:17%;padding:5px 0;font-size:13px}section{justify-content:safe center}nav button svg{display:block;margin:0 auto 5px;width:36px;height:36px}nav button.selected svg{outline:1px solid var(--c);outline-offset:2px;border-radius:32%}</style>
<main><header><button id="switch" aria-label="Modlar"><b></b> ⌄</button><div><button id="mic" aria-label="Mikrofon" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/></svg></button><button id="sound" aria-label="Ses"></button><button id="pause" aria-label="Mola"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 5v14M16 5v14"/></svg></button></div></header>
<aside id="bar"></aside><aside><span id="level"></span><span id="counter"></span></aside>
<canvas></canvas><div id="status"></div><div id="tools" hidden>Hassasiyet <input aria-label="Hassasiyet" type="range" min="2" max="60" value="16"></div><p></p>
<section hidden><strong></strong><div id="pick"></div><nav></nav><button id="act">Devam et</button><button id="alt">Baştan</button><button id="vibe"></button><a href="#">‹ Flowy ana menü</a></section></main>
<script>window.flowConfig=__CONFIG__</script>
<script>(()=>{
const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d'),act=$('#act'),alt=$('#alt'),note=$('#status');
const modes=[
 ['Gravity','#c4acff','Serbest düşüş','Küreyi diğer gezegene doğru fırlat. Kesik çizgi uçuş yönünü gösterir.','Yörüngeden çık','M4 23Q-2 15 14 7T28 9Q34 17 18 25T4 23M11 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0'],
 ['Momentum','#ffa787','Enerji aktarımı','İlk bilyeyi sola çekip bırak. Son bilye altın yaya kadar yükselsin.','Çek ve bırak','M3 4H29M6 4V20M16 4V20M26 4V20M2 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0M22 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0'],
 ['Polar','#85dcff','Manyetik rota','Mıknatısı sürükle. İnciyi altın halkada tut. Kırmızı alan iter, mavi çeker.','Kutbu değiştir','M5 5V18a11 11 0 0 0 22 0V5H20V18a4 4 0 0 1-8 0V5ZM5 11H12M20 11H27'],
 ['Echo','#7cebd7','Ses kapıları','Basılı tutarak yüksel, bırakarak alçal. Küreyi titreşen kapıların ortasından geçir.','Basılı tut','M3 13V19M9 7V25M16 3V29M23 9V23M29 13V19'],
 ['Liquid','#77dfff','Hâl değişimi','Kabı eğmek için basılı tut. Akış sürerken bırak, bardağı altın aralıkta doldur.','Eğ ve dök','M16 3C12 10 6 14 6 20A10 10 0 0 0 26 20C26 14 20 10 16 3ZM11 20Q11 24 16 25']
];
const tau=Math.PI*2,{sin,cos,abs,hypot,min,max}=Math,clamp=(x,a,b)=>min(b,max(a,x));
let m,tint,s,paused=false,held=false,audio,silent=false,mic,request=0,frame=0,clock=0,last=0;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function unlock(){try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{})}catch{}}
function tone(f,vol=.065){
 if(!audio||silent||mic)return;
 for(let k of [1,1.5,2.01]){
 const o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime;
 o.frequency.value=f*k;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(vol/k,a+.014);g.gain.exponentialRampToValueAtTime(.0001,a+.82/k);
 o.connect(g);g.connect(audio.destination);o.start();o.stop(a+1)}
}
// The original interaction families are reused with distinct paths and timing.
const chapters=[
 ['Ay tozu','Yoğun katman','Üç atmosfer','İkiz geçit','Ani düşüş','Soğuk cephe','Sarkaç','Güneş rüzgârı','Ağır yıldız','Olay ufku'],
 ['İlk aktarım','Çift salınım','Geri tepme','Hareketli hedef','Kısa yay','Yüksek çift','Ayna vuruşu','Dalga','Çapraz çift','Son salınım'],
 ['Yakalama','Zıt kutup','Kutup zinciri','Yörünge','Üçgen','Ters akım','Elmas','Kutup dansı','Çapraz alan','Manyetik ağ'],
 ['İlk nefes','Derin ses','Yankı','Oktav','Merdiven','Kesik ses','Dalga boyu','Fısıltı','Boğaz','Son akor'],
 ['Birleşme','Buz kırıcı','Bulut avı','Mercan','Kristal kemer','Çiy','Girdap','Kutup gecesi','Muson','Gelgit']
];
const fall=[
 [.38,.38],[.42,1.25,.5],[.32,1.6,.48,1.18],[.8,.18,.9],[1.55,.31,1.5],[.22,.75,1.42,.26],[.55,1.45,.34,1.2],[.43,.99,.35,1.36,.8],[1.42,.42,1.69,.75,.34],[.27,1.22,.51,1.62,.8,1.1]
];
const slots=[[235],[158,306],[122,231,343],[140,312],[179,335],[134,231,319],[110,246,362],[108,198,274,360],[115,192,278,355],[100,168,235,307,374]];
const echoes=[
 [111,281,152],[310,122,270,176],[95,249,130,305,180],[126,126,275,275,150],[320,262,190,118,225],[125,243,114,268,144,212],[200,115,200,305,200,105],[277,259,208,155,136,221,245],[110,306,120,312,130,280,183],[207,95,216,303,217,109,264,182]
];
const magnets=[
 [[258,119,1]],[[254,308,1],[83,118,-1]],[[116,100,1],[273,226,-1],[97,354,1]],
 [[261,120,1],[253,337,1],[84,330,-1]],[[179,79,1],[275,338,-1],[80,339,-1]],
 [[254,314,-1],[259,101,1],[99,107,-1],[128,300,1]],
 [[180,69,1],[292,221,1],[189,364,-1],[73,212,1]],
 [[101,114,-1],[257,341,1],[268,95,-1],[93,323,1],[180,220,-1]],
 [[275,95,1],[86,362,-1],[77,84,1],[282,353,-1],[195,190,1]],
 [[71,121,-1],[286,329,1],[173,65,-1],[78,333,1],[276,118,-1],[171,244,1]]
];
const liquidRoutes=[
 [[80,137],[261,115],[287,301],[89,363]],[[86,128],[273,165],[182,72]],[[82,305],[264,204],[133,86]],
 [[54,328],[290,132],[181,60],[278,387],[76,162]],
 [[73,83],[174,127],[267,81],[294,277]],
 [[240,334],[93,237],[248,132],[135,65]],
 [[299,211],[246,327],[106,353],[47,221],[103,105],[240,91]],
 [[52,149],[294,151],[108,80],[233,80],[185,238]],
 [[66,304],[232,354],[289,221],[158,158],[68,79]],
 [[51,69],[289,378],[60,378],[302,70],[264,208],[81,238],[180,112]]
];
const family=[[0,1,2,1,1,2,2,2,2,2],[0,1,2,3,0,1,2,3,2,3],[0,1,2,2,2,2,2,2,2,2],[0,1,2,1,2,2,2,2,2,2],[0,1,2,0,1,2,0,1,2,0]];
const send=(type,value)=>window.ReactNativeWebView?.postMessage(JSON.stringify({type,value}));
const cfg=window.flowConfig;
const complete=cfg.completed;
function stopMic(){if(mic)send('stop');mic=null;$('#tools').hidden=true}
function listen(){
 if(mic){stopMic();ui();return}
 mic={floor:0,count:0,last:performance.now(),value:0};send('start');note.textContent='Mikrofon izni bekleniyor';
}
window.flowLevel=v=>{
 if(!mic)return;
 if(v<0){
  stopMic();ui();
  note.textContent=({
   '-2':'Ayarlar → Uygulamalar → Flowy → Mikrofon iznini aç.',
   '-3':'Oyuna dönüp mikrofona tekrar dokun.',
   '-4':'Ses ayarı açılamadı. Tekrar dene.',
   '-5':'Mikrofon başlatılamadı. Tekrar dene.',
   '-6':'Ses sinyali kesildi. Mikrofonu yeniden aç.'
  })[v]||'Mikrofon kullanılamıyor · Dokunarak oyna';
  return
 }
 if(!mic.count){mic.until=performance.now()+1200;ui();$('#tools').hidden=false}
 mic.last=performance.now();
 if(mic.last<mic.until){mic.floor+=v;mic.count++}
 mic.value=v;
};
function voice(){
 if(!mic)return 0;if(s.win)return 0;
 if(performance.now()-mic.last>(mic.count?950:15000)){window.flowLevel(-6);return 0}
 if(!mic.count)return 0;
 if(performance.now()<mic.until){note.textContent='Sessiz kal · Kalibrasyon';return 0}
 const p=clamp((mic.value-mic.floor/mic.count*1.25-.001)*Number($('input').value),0,1);
 note.textContent='Mikrofon · '+Math.round(p*100)+'%';return p;
}
window.flowPause=()=>{if(!paused)pause()};
const fields=magnets;
const goals=['Buz','Su','Buhar'],inks=['#bdcaff','#48edee','#ffbba4'];
const tips=[
 ['Düşüşü başlat. Açıklığa denk gelmek için basılı tutarak yavaşla.','Yoğun katmanda düşüş hızlanır. İki açıklığı geç.','Üç katmanı geç. Hızlı bölgede erken frenle.'],
 ['Bilyeyi sola çekip bırak. Son bilye ışıklı yaya ulaşsın.','İki bilyeyi ger. Salınım altın yaya geldiğinde yakala.','Önce soldan, sonra sağdan ger. İki aktarımı tamamla.','Bilyeyi ger. Hareketli yayla buluşacak anda bırak.'],
 ['Mıknatısı sürükle. İnciyi halkanın içine çekip bırak.','Önce maviye çek. Sonra kırmızı kutupla ikinci halkaya it.','Halkaları sırayla doldur. Renge göre kutup değiştir.']
];
const gates=slots;
function portal(j){return 180+(69+2*s.id)*sin(s.t*(1.18+.065*s.id+j*.074)+j*2.2+.45+s.id*.48)}
function gravity(){return fall[s.id][s.count]}
function field(){return fields[s.id][min(s.count,fields[s.id].length-1)]}
function amplitude(){
 if(s.n===3)return .61+(.23+s.id*.008)*sin(s.t*(1.16+s.id*.137));
 return s.count?({2:.84,6:.36,8:.75}[s.id]):[.54,.78,.42,0,.28,.975,.91,0,.61,0][s.id]
}
function swing(){return s.pull*sin(max(0,s.age-.44)*Math.PI/.98)}
function feedback(){
 if(s.msg||s.win||s.done||paused)return;
 let a;
 if(m===0)a=(held&&s.fuel>0?'Fren · ':gravity().toFixed(2)+' g  · ')+Math.ceil(s.fuel*100)+'% enerji';
 if(m===2)a=(s.sign===1?'Çekim +':'İtme −')+'   ·   '+s.count+' / '+fields[s.id].length;
 if(m===4)a=['Birleşme','Buz','Yoğuşma'][s.n]+'   ·   '+s.count+' / '+liquidRoutes[s.id].length;
 if(a&&note.textContent!==a)note.textContent=a
}
const names=chapters;
const liquidTips=['Parmağınla akıntı oluştur. Damlaları birleştir.','Buzu gerip bırak. Kristalleri kırmak için duvarlardan sektir.','Basınca buharlaş, bırakınca yoğunlaş. Sürükleyerek bulutları topla.'];
let vibrating=cfg.haptic,vibeOn=vibrating;
function tactile(length){if(vibeOn)send('haptic',length)}
function pulse(x,y,col,duration){
 s.ripple={x,y,col,at:s.t};tactile(duration)
}
function vibeUI(){
 $('#vibe').disabled=!vibrating;
 $('#vibe').textContent=vibrating?(vibeOn?'Titreşim açık':'Titreşim kapalı'):'Titreşim ana ayarlarda kapalı';
}
$('#vibe').onclick=()=>{vibeOn=!vibeOn;tactile(18);vibeUI()};
function reset(id=0){
 const n=family[m][id];
 held=false;s={n,id,t:0,x:90,y:265,vx:0,vy:0,flight:false,trail:[],pull:0,age:0,mx:128,my:208,sign:1,charge:0,gate:276,count:0,run:false,win:0,msg:'',until:0,fuel:1,tx:180,ty:230,found:[],mist:0};
 if(m===0){s.y=43;s.x=180}
 if(m===3)s.y=210;
 if(m===4){s.x=180;s.y=[237,337,397][n]}
 ui()
}
function ui(){
 const n=s.id,levels=names[m],menu=paused||s.done;
 $('b').textContent=modes[m][0].toUpperCase();
 $('#level').textContent=String(n+1).padStart(2,'0')+'　'+levels[n];$('#counter').textContent=modes[m][2];
 $('#bar').innerHTML=levels.map((_,i)=>'<i class="'+(i===n||complete[m].includes(i)?'on':'')+'"></i>').join('');
 $('section').hidden=!menu;
 $('strong').textContent=s.done?(complete[m].length===10?'Yolculuk tamamlandı':'Bölüm tamamlandı'):'Mola';
 $('#pick').innerHTML=levels.map((_,i)=>'<button class="'+(i===n?'chosen':'')+'">'+String(i+1).padStart(2,'0')+(complete[m]?.includes(i)?' ✓':'')+'</button>').join('');
 document.querySelectorAll('#pick button').forEach((b,i)=>b.onclick=()=>{stopMic();paused=false;unlock();reset(i)});
 $('#mic').hidden=m!==3;$('#mic').style.opacity=mic?'1':'.6';
 $('p').textContent=m===4?liquidTips[s.n]:m===3?mic?'Sesinle yüksel, sessizlikte alçal.':'Basılı tutarak yüksel veya üstten mikrofonu aç.':m===2?'Sürükle · Kutbu değiştirmek için dokun':m===0?'Dokunarak düşüşü başlat, basılı tutarak yavaşla.':tips[m][s.n];
 act.textContent=s.done?(complete[m].length===10?'Tekrar oyna':'Eksik bölüme geç'):'Devam et';
 alt.textContent=s.done?'Sonraki mod':'Baştan';
 note.textContent=m===3?'Ses kapıları':'';
 vibeUI()
}
function select(i){
 if(i===4&&cfg.nativeLiquid){stopMic();paused=true;send('liquid');return}
 stopMic();paused=false;m=i;tint=modes[m][1];$('main').style.setProperty('--c',tint);$('main').style.setProperty('--wash',tint+'15');
 document.querySelectorAll('nav button').forEach((e,j)=>e.classList.toggle('selected',i===j));reset(max(0,chapters[m].findIndex((_,i)=>!complete[m].includes(i))));
}
modes.forEach(([name,color,,,,path],i)=>{
 const b=document.createElement('button');b.lang='en';b.innerHTML=(cfg.icons?.[i]||'')+name;
 b.onclick=()=>{unlock();select(i);tone(280+i*41)};$('nav').append(b)
});
function pause(){paused=!paused;held=false;stopMic();if(paused)audio?.suspend();else unlock();ui()}
$('#switch').onclick=$('#pause').onclick=pause;
$('#mic').onclick=listen;
function soundIcon(){
 $('#sound').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9h5l5-5v16l-5-5H3Z '+(silent?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>'
}
$('#sound').onclick=()=>{silent=!silent;soundIcon();unlock();tone(430)};soundIcon()
document.onvisibilitychange=()=>{if(document.hidden&&!paused)pause()};
window.onpagehide=stopMic;
function hint(msg){s.msg=msg;s.until=s.t+1.25;note.textContent=msg}
function win(){if(s.win)return;
 if(!complete[m].includes(s.id)){complete[m].push(s.id);send('win',[m,s.id])}
 s.win=1;held=false;tone(523);hint('✦　'+names[m][s.id]+' tamamlandı')}
function press(){
 unlock();if(paused){pause();return}if(s.done){reset();return}if(s.win)return;
 held=true;
 if(m===0&&!s.flight){s.flight=true;tone(280)}
 
 if(m===1&&s.run&&s.n===1){
   held=false;if(abs(swing()-amplitude())<.145)win();
   else {s.run=false;s.pull=0;hint('Yayla çakıştığında yakala')}
 }
 if(m===2){s.run=true;s.sign*=-1;s.msg='';ui();tone(s.sign>0?492:311)}
 if(m===3)s.run=true
}
function release(){if(held&&m===1&&!s.run&&s.pull>.04){s.run=true;s.age=0}held=false}
act.onclick=()=>{unlock();paused=false;if(s.done)select(m);else ui()};
alt.onclick=()=>{unlock();paused=false;if(s.done)select((m+1)%5);else reset(s.id)};
function coords(e){
 const r=canvas.getBoundingClientRect(),z=min(r.width/360,r.height/450);
 return [(e.clientX-r.left-r.width/2)/z+180,(e.clientY-r.top-r.height/2)/z+225]
}
function drag(e){
 const [x,y]=coords(e);
 if(hypot(x-s.start,y-s.startY)>5)s.moved=true;
 if(m===2&&s.moved){s.run=true;s.mx=clamp(x,25,335);s.my=clamp(y-24,28,420)}
 if(m===1&&!s.run)s.pull=clamp((s.start-x)*(s.count&&s.n===2?-1:1)/84,0,1.12);
 if(m===4){
  s.tx=clamp(x,20,340);s.ty=clamp(y,30,420);
  if(s.n===1){s.dx=s.start-x;s.dy=s.startY-y;s.vx=s.vy=0}
 }
}
canvas.onpointerdown=e=>{
 if(paused||s.done||s.win||held)return;
 canvas.setPointerCapture(e.pointerId);unlock();held=true;s.pointer=e.pointerId;
 if(m===1&&s.run&&s.n===1){press();return}
 if(m===0||m===3)press();
 [s.start,s.startY]=coords(e);s.moved=false;drag(e)
};
canvas.onpointermove=e=>{if(held&&e.pointerId===s.pointer)drag(e)};
canvas.onpointerup=e=>{
 if(!held||e.pointerId!==s.pointer)return;
 if(m===2&&!s.moved){press();s.run=false;s.vx=s.vy=0}
 if(m===4&&s.n===1){
   const scale=min(5,570/max(1,hypot(s.dx,s.dy)));
   s.vx=s.dx*scale;s.vy=s.dy*scale;s.dx=s.dy=0;tone(312)
 }
 release()
};
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(s.pointer===e.pointerId)held=false};
function echoY(){return echoes[s.id][s.count]}
function step(dt,power){
 if(s.done)return;s.t+=dt;
 if(s.win){s.win-=dt;if(s.win<=0){if(s.id===names[m].length-1){s.win=0;s.done=true;stopMic();ui()}else reset(s.id+1)}return}
 if(s.msg&&s.t>s.until){s.msg='';ui()}
 const n=s.n;
 feedback();
 if(m===0&&s.flight){
   s.age+=dt;
   const braking=held&&s.fuel>0;
   if(braking)s.fuel=max(0,s.fuel-dt/(s.id>=7?9:n===2?6:5));
   s.vy=clamp(s.vy+dt*(braking?-430:gravity()*122),braking?21:0,196);
   s.y+=s.vy*dt;
   if(s.y>=gates[s.id][s.count]){
     if(abs(portal(s.count)-180)>45-n*2){s.y=s.count?gates[s.id][s.count-1]+14:43;s.vy=0;s.flight=false;held=false;s.fuel=1;
       hint(s.count?'Son halkadan devam et':'Açıklığı bekle · Yeniden bırak');return}
     tone(396+s.count*92);s.count++
   }
   if(s.y>=411)win()
 }
 if(m===1){
   
   if(s.run){
     const old=s.age;s.age+=dt;
     if(old<.44&&s.age>=.44){tone(319+180*s.pull);pulse(180,229,tint,Math.round(12+s.pull*20))}
     if(old<.93&&s.age>=.93)s.peak=amplitude();
     if(s.age>=1.42){
       const d=s.pull-s.peak;s.run=false;s.pull=0;
       if(n===1)hint(d<-.13?'Daha fazla ger':'Yayda yakalamak için dokun');
       else if(abs(d)<(n===0?.155:.125)){
         if(n===2&&!s.count){s.count=1;tone(537);hint('Şimdi sağdaki bilyeyi sağa çek')}
         else win()
       }else hint(d<0?'Biraz daha fazla ger':'Daha az ger')
     }
   }
 }
 if(m===2&&s.run){
   const [x,y,pol]=field(),d=hypot(x-s.x,y-s.y);
   const capture=pol===s.sign&&d<40;
   const dx=s.mx-s.x,dy=s.my-s.y,r=max(1,hypot(dx,dy));
   const force=s.sign>0?min(179,r*5):-min(140,max(0,145-r)*1.65);
   const damping=1-Math.exp(-dt*12);
   s.vx+=((capture?(x-s.x)*5:force*dx/r)-s.vx)*damping;
   s.vy+=((capture?(y-s.y)*5:force*dy/r)-s.vy)*damping;
   s.x=clamp(s.x+s.vx*dt,16,344);s.y=clamp(s.y+s.vy*dt,16,434);
   if(capture&&!s.charge)pulse(x,y,pol>0?tint:"#ff8079",20);
   s.charge=clamp(s.charge+dt*(capture?1:-1.4),0,1);
   if(s.charge>.53){
     s.count++;s.charge=0;s.run=false;s.vx=s.vy=0;
     if(s.count===fields[s.id].length)win();else{tone(533);hint(field()[2]<0?'Kırmızıya geç · İnciyi it':'Maviye geç · İnciyi çek')}
   }
 }
 if(m===3){
 if(power>.1)s.run=true;
 if(s.run){
 s.vy+=((held?-155:95-255*power)-s.vy)*dt*9;s.y=clamp(s.y+s.vy*dt,45,395);
 s.gate-=dt*(82+5*s.id);
 if(s.gate<=76){
 if(abs(s.y-echoY())<55-2.1*s.id){s.count++;tone(370+60*s.count);if(s.count>=echoes[s.id].length){win();return}}
 else hint('Kapıyı ortala');
 s.gate=355;
 }
 }
 }
 if(m===4){
   const points=liquidRoutes[s.id];
   if(n===0){
     if(s.id>=6)s.vx+=sin(s.t*2)*dt*340;
     const dx=s.tx-s.x,dy=s.ty-s.y,r=max(65,hypot(dx,dy));
     s.vx+=dt*((held?1200*dx/r:0)-4.6*s.vx);
     s.vy+=dt*((held?1200*dy/r:0)-4.6*s.vy)
   }else if(n===1){
     s.vx*=Math.exp(-.62*dt);s.vy*=Math.exp(-.62*dt)
   }else{
     s.mist=clamp(s.mist+dt*(held?2.6:-2.6),0,1);
     s.vy+=((118-255*s.mist)-s.vy)*dt*6;
     s.vx+=(clamp((s.tx-s.x)*5,-245,245)-s.vx)*dt*8
   }
   const radius=n===0?22+4*s.count:18;
   s.x+=dt*s.vx;s.y+=dt*s.vy;
   if(s.x<radius||s.x>360-radius){s.x=clamp(s.x,radius,360-radius);s.vx*=-.89}
   if(s.y<radius||s.y>450-radius){s.y=clamp(s.y,radius,450-radius);s.vy*=-.89}
   points.forEach(([x,y],i)=>{
     if(s.found[i]||hypot(s.x-x,s.y-y)>radius+17)return;
     if(n===1&&hypot(s.vx,s.vy)<115)return;
     if(n===2&&s.mist>.6)return;
     s.found[i]=true;s.count++;pulse(x,y,tint,14);tone(323+s.count*88);
     if(s.count===points.length)win()
   })
 }
}
function disc(x,y,r,color,a=1){
 c.globalAlpha=a;c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill()
}
function ellipse(x,y,r,h,col,a=1,w=1,rot=0,from=0,to=tau){
 c.globalAlpha=a;c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.ellipse(x,y,r,h,rot,from,to);c.stroke()
}
function line(x,y,X,Y,col,a=1,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.globalAlpha=a;c.lineWidth=w;c.stroke()
}
function glow(x,y,r,color,a){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,(color.length===4?color+'0':color+'00'));disc(x,y,r,g,a)
}
function sheen(x,y,r,h,col,rot=0){
 const g=c.createLinearGradient(x-r,y-h,x+r,y+h);
 ['#fff4ee',col,'#706bfe44','#ffffff',col].forEach((v,i)=>g.addColorStop(i/4,v));
 ellipse(x,y,r,h,col,.16,7,rot);ellipse(x,y,r,h,g,.95,1.8,rot);
 ellipse(x,y,r*.96,h*.93,'#fbdeff',.62,.75,rot,.48,1.91);
}
function pearl(x,y,r,color){
 if(r<6){glow(x,y,r*3,color,.7);disc(x,y,r,color);disc(x-1,y-1,r*.56,'#fff');return}
 c.save();c.translate(x,y);c.scale(r,r);
 glow(0,0,1.84,color,.45);
 const g=c.createRadialGradient(-.18,-.21,.03,0,0,1);
 ['#141026','#211639',color+'7a','#221734','#100d21',color+'86',color,'#fff'].forEach((v,i)=>g.addColorStop([0,.29,.54,.72,.8,.9,.97,1][i],v));
 disc(0,0,1,g);c.clip();c.globalCompositeOperation='lighter';
 glow(.38,.72,.83,color,.68);glow(-.61,-.54,.56,'#ffbacc',.46);
 for(let i=0;i<7;i++)ellipse(.02,-.06+i*.028,1.09,.35+i*.028,i===2?'#fff':color,.26-i*.032,.024,-.41,.2,2.93);
 ellipse(0,0,.91,.91,'#ffdbb1',.97,.036,0,.57,2.64);
 ellipse(0,0,.94,.93,'#fff',.9,.033,0,3.31,4.87);
 ellipse(-.32,-.6,.32,.105,'#fff',.85,.066,-.43,3,5.68);
 glow(-.42,-.66,.26,'#fff',.98);disc(-.42,-.66,.075,'#fff');
 glow(.71,.4,.21,'#b3ffff',.95);c.restore()
}
function flare(x,y,k,col){
 glow(x,y,k*1.6,col,.58);glow(x,y,k*.55,'#fff',.9);
 line(x-k,y,x+k,y,'#fff',.68,.8);line(x,y-k*.61,x,y+k*.61,'#fff',.85,.8)
}
function draw(){
 const z=min(canvas.width/360,canvas.height/450),n=s.n,t=still?0:s.t;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
 c.setTransform(z,0,0,z,canvas.width/2-z*180,canvas.height/2-z*225);
 glow(98,176,242,tint,.095);glow(250,288,225,'#7d4de9',.1);
 for(let i=0;i<5;i++)flare(18+i*79,35+(i*157)%371,3+2*sin(t+i),tint);
 for(let i=0;i<86;i++)disc(i*137.1%360,460-(i*51.7+t*2)%470,i%6?.66:1.2,tint,.4+.27*sin(i+t));
 if(m===0){
   const layers=gates[s.id];
   for(let j=0;j<=layers.length;j++){
     const y=layers[j-1]||0,h=(layers[j]||420)-y;
     const value=fall[s.id][j];
     glow(j%2?0:360,y+h/2,140,value>1?'#fe6676':'#875bff',.18);
     c.fillStyle=value>1?'#ffb18e':'#d4c0ff';c.font='12px system-ui';c.textAlign='left';c.globalAlpha=.82;
     if(j===0||n>0)c.fillText(value+' g',15,y+28)
   }
   pearl(298,72,29,'#9374f9');sheen(298,72,51,10,'#d9adff',-.52);ellipse(298,72,55,12,'#ffd6ea',.55,.7,-.52);flare(339,49,6,tint);
   if(n===0){pearl(61,322,21,'#ff957d');ellipse(61,322,34,6,'#ffdea8',.82,1.4,.37,0,Math.PI)}

   glow(180,446,203,'#bc91ff',.49);pearl(180,627,209,'#847ace');
   for(let i=0;i<7;i++)ellipse(180,628,212+i*4,212+i*4,tint,.35-i*.043);
   for(let j=0;j<48;j++){
     const u=(j*133.7)%360,v=(j*59.7+480-t*27%480)%480;
     line(u,v,u,v+2+s.vy*.055,tint,.36)
   }
   for(let j=0;j<layers.length;j++){
     const y=layers[j],x=portal(j),r=54-n*2,k=j<s.count?'#90ffe0':j===s.count?'#ffcea2':tint;
     glow(x,y,76,k,.21);
     for(const u of [-1,1]){
       const edge=x+u*r;
       line(u<0?0:360,y,edge,y,k,.15,11);line(u<0?0:360,y,edge,y,k,.85,1.8);pearl(edge,y,5,k)
     }
     sheen(x,y,r,12,k);ellipse(x,y+4,r,12,k,.48);
   }
   for(let i=0;i<12;i++)disc(180,s.y-i*(2+s.vy*.025),7-i*.52,tint,(12-i)*.042);
   glow(180,s.y,42,'#fff4ce',.49);pearl(180,s.y,11,'#fff2cf');
   if(held&&s.flight&&s.fuel>0)ellipse(180,s.y,32,9,tint,.95,2);
   line(180,s.y+17,180,410,tint,.15);
 }
 if(m===1){
   c.save();c.translate(27,48);c.scale(.85,.85);
   if(s.count&&n===2){c.translate(360,0);c.scale(-1,1)}
   const L=116,a=amplitude(),w=n===2?.125:.145;
   const arc=(r,col,b)=>ellipse(260,97,r,r,col,.86,b,0,Math.PI/2-a-w,Math.PI/2-a+w);
   for(let i=0;i<5;i++)ellipse(180,316,152-i*9,12-i,tint,.19-i*.03,1);
   glow(180,214,162,'#ff6840',.22);
   line(66,96,294,96,tint,.18,10);line(66,96,294,96,'#ffe3cb',1,2);
   arc(L,'#ffd680',9);arc(L,'#fff',2);
   ellipse(260,97,L,L,tint,.38,1,.0,.46,Math.PI/2);
   for(let j=0;j<5;j++){
     const origin=100+j*40,both=n===1;
     const offset=s.run?s.pull*max(0,cos(min(.44,s.age)*Math.PI/.88)):s.pull;
     const theta=j===0||both&&j===1?-offset:j===4||both&&j===3?swing():0;
     const x=origin+L*sin(theta),y=97+L*cos(theta);
     for(const u of [-1,1])line(origin+u*5,97,x+u*3,y-16,'#ffdfbf',.71);
     pearl(origin,97,3,'#fcd5b8');
     pearl(x,y,20,j===4||both&&j===3?'#ffc172':j===2?'#ff77ad':'#ff8492');
     flare(x-9,y-13,6,'#ff9bcb');
     ellipse(x,316,18,3,'#ffb0cd',.26,1);
     if(s.run)flare(x-17,y,14*max(.01,1-abs(s.age-.44-j*.018)*11),'#ff90af');
     ellipse(x,y,18,9,'#fff',.44,.8,-.65,2.9,5.2);
     glow(x,316,27,tint,.21);
     if(s.run)glow(x,y,46,'#ffba68',max(0,1-abs(s.age-.44-j*.018)*11))
   }
   c.restore()
 }
 if(m===2){
   const [u,v,pol]=field(),col=s.sign===1?tint:'#ff7d80',to=pol===1?tint:'#ff7d80';
   glow(s.mx,s.my,136,col,.19);
   for(let k=0;k<4;k++){
     ellipse(s.mx,s.my,56+k*14,27+k*8,col,.29,1.1,t*.21+k*.67);
     const a=t*.88+k*1.57;
     glow(s.mx+54*cos(a),s.my+54*sin(a),7,col,.85)
   }
   const angle=Math.atan2(s.y-s.my,s.x-s.mx),d=hypot(s.y-s.my,s.x-s.mx);
   c.save();c.translate(s.mx,s.my);c.rotate(angle);
   for(let j=-7;j<=7;j++){
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*.22,j*29,d*.78,j*29,d,0);
     c.globalAlpha=.39;c.strokeStyle=col;c.lineWidth=.85;c.stroke();
     const f=(j*.12+3+t*.42*s.sign%1)%1;
     disc(d*(.66*f+.34*f*f*(3-2*f)),j*87*f*(1-f),1.85,col,.88);
   }c.restore();
   for(let i=s.count+1;i<fields[s.id].length;i++){
     const [x,y,k]=fields[s.id][i];ellipse(x,y,19,19,k>0?tint:'#ff7d80',.37,1.6)
   }
   glow(u,v,87,to,.42);
   for(let j=0;j<24;j++){const a=t*.2+j*tau/24;disc(u+54*cos(a),v+54*sin(a),1.2,to,.64)}
   sheen(u,v,38,38,to);
   for(let j=0;j<3;j++)ellipse(u,v,46,46,to,.88,2,t*.4+j*tau/3,0,1.28);
   ellipse(u,v,42,42,'#ffecbd',1,4,0,0,tau*s.charge/.53);
   line(u-8,v,u+8,v,to,.9,2);if(pol>0)line(u,v-8,u,v+8,to,.9,2);
   for(let j=1;j<=3;j++)ellipse(s.mx,s.my,20+12*j,20+12*j,col,.23);
   pearl(s.mx,s.my,23,s.sign===1?'#487aff':'#ff628c');ellipse(s.mx,s.my,32,32,col,.92,5,t,0,4.6);
   glow(s.x,s.y,27,'#ffe6cd',.72);pearl(s.x,s.y,12,'#ffe6cd')
 }
 if(m===3){
   const h=55-2.1*s.id,x=s.gate,y=echoY()??s.y;
   for(let k=0;k<17;k++){
     c.beginPath();
     for(let u=-80;u<450;u+=5){
       const d=(u-76)/150;
       c.lineTo(u,s.y+(y-s.y)*clamp(d,0,1)+sin(.027*u-2*t+.078*k)*(16+abs(d)*20)+(k-8)*1.8)
     }
     c.strokeStyle=k<15?'#46fddd':'#b880ff';c.globalAlpha=.12;c.lineWidth=1;c.stroke()
   }
   glow(x,y,148,'#5bdbca',.18);
   for(let j=18;j>=0;j-=6){
     const r=h+j*3.3+sin(t*2+j*.22)*3;
     const u=x+j*3.8;
     glow(u,y,r,'#27e9b4',.12);
     sheen(u,y,15+j*.64,r,j===0?'#a0ffdb':'#39cca6',-.12);
     flare(u+sin(.12)*r,y-r,7,'#4dffbc')
   }
   for(const a of [-1,1])glow(x+8*a,y+h*a,19,'#acffed',.74);
   for(let j=0;j<19;j++)disc(76-j*5,s.y+j*s.vy*.005+sin(t*5+j*.32)*j*.47,7-j*.34,tint,.75-j*.035);
   glow(76,s.y,41,tint,.54);pearl(76,s.y,13,'#edffe4');
   for(let j=0;j<48;j++){const r=(3+abs(sin(t*4+j*.4))*(4+abs(s.vy)*.08))*sin(Math.PI*j/48);line(62+j*5,415-r,62+j*5,415+r,tint,.66,2)}
 }
 if(m===4){
   const pts=liquidRoutes[s.id];
   const drop=(x,y,r,k)=>{
     glow(x,y,r*2.4,k,.42);pearl(x,y,r,k);
     ellipse(x,y,.89*r,.88*r,'#fffadf',.88,2,-.32,3.72,4.9);
     ellipse(x,y,.92*r,.85*r,'#f3aaff',.9,2,-.28,.52,1.96)
   };
   for(let i=0;i<24;i++){
     c.beginPath();
     for(let x=-60;x<430;x+=6)c.lineTo(x,300+5*i+56*sin(.013*x+.8*t+i*.087)+25*cos(.027*x-.7*t+i*.17));
     c.globalAlpha=.055+.044*sin(i*.4+t);c.strokeStyle=i<11?tint:'#c788ff';c.lineWidth=1.4;c.stroke()
   }
   for(let i=0;i<27;i++)ellipse(i*77%350,450-((i*98+t*9)%450),2+i%5,2+i%5,tint,.21);
   pts.forEach(([x,y],j)=>{
     if(s.found[j])return;
     if(!n){
       const d=hypot(x-s.x,y-s.y);
       if(d<92)line(x,y,s.x,s.y,tint,.34,(92-d)*.3);
       for(let i=0;i<3;i++){
         const a=(t*.46+i/3+j*.21)%1;
         ellipse(x,y+22,12+a*37,3+a*9,'#78faff',.62*(1-a),1.3)
       }
       drop(x,y+sin(t*2+j)*3,16,'#66fcea')
     }else if(n===1){
       glow(x,y,58,'#b588ff',.6);
       for(let a=0;a<6;a++){
         const b=a*tau/6+t*.28;
         c.beginPath();c.moveTo(x,y);c.lineTo(x+23*cos(b),y+23*sin(b));c.lineTo(x+23*cos(b+tau/6),y+23*sin(b+tau/6));c.closePath();
         c.fillStyle=['#b576ff','#f4c0ff','#8660fa'][a%3];c.globalAlpha=.76;c.fill();c.strokeStyle='#fff';c.stroke()
       }
     }else{
       for(let k=0;k<13;k++)glow(x+cos(k*13+t*.48)*25,y+sin(k*5)*12,25,'#edcbff',.33);
       ellipse(x,y,34,23,'#ffdaff',.69,1.2);drop(x,y,8,'#ffcbf6')
     }
   });
   if(n===1){
     if(held&&s.dx!=null){
       const r=max(1,hypot(s.dx,s.dy));
       for(let j=1;j<12;j++)disc(s.x+j*13*s.dx/r,s.y+j*13*s.dy/r,2,tint,1-j/13)
     }
     glow(s.x,s.y,64,tint,.58);
     c.save();c.translate(s.x,s.y);c.rotate((s.x+s.y)/101);
     for(let j=0;j<3;j++){
       c.rotate(tau/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-24);c.lineTo(21,-12);c.lineTo(21,12);c.closePath();c.globalAlpha=.94;c.fillStyle=['#6e93ee','#b6faff','#99a1ff'][j];c.fill();c.strokeStyle='#fff';c.stroke()
     }c.restore()
   }else{
     const r=n?19-14*s.mist:22+s.count*4;
     c.save();c.translate(s.x,s.y);c.rotate(Math.atan2(s.vy,s.vx));const f=1+min(.27,hypot(s.vx,s.vy)*.001);
     c.scale(f,1/f);drop(0,0,r,tint);c.restore();
     for(let j=0;j<s.mist*35;j++)glow(s.x+23*sin(j*21+t),s.y-23+((t*34+j*3)%51),17,'#ffdeff',.37)
   }
 }
 if(s.ripple&&s.t-s.ripple.at<.5){
   const {x,y,col,at}=s.ripple,q=(s.t-at)*2;
   if(!still)for(let i=0;i<14;i++){
     const a=i*2.4,d=(18+q*(38+i%4*12));disc(x+cos(a)*d,y+sin(a)*d+q*q*20,1.8-q,col,1-q)
   }
   glow(x,y,59,col,.55*(1-q));ellipse(x,y,21+q*53,21+q*53,col,1-q,2)
 }
 if(s.win>0){glow(180,225,190,tint,s.win*.7);ellipse(180,225,180*(1-s.win),180*(1-s.win),tint,s.win,2)}
}
new ResizeObserver(()=>{
 const d=min(2,devicePixelRatio);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;draw()
}).observe(canvas);
silent=!cfg.sound;soundIcon();select(cfg.mode);$('a').onclick=e=>{e.preventDefault();stopMic();send('home')};
function tick(now){
 if(!paused&&!s.done&&now-last>21){
 clock+=min(.09,(now-last)/1000);const v=voice();
 while(clock>=1/120){step(1/120,v);clock-=1/120}
 draw();last=now
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)

})()</script></html>
`;

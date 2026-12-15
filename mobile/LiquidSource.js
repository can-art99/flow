export default String.raw`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><title>Flowy · Liquid</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}body{margin:0;background:#060513;color:white;font:15px Manrope,system-ui;user-select:none;-webkit-user-select:none}main{max-width:530px;height:100dvh;margin:auto;display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 16px max(14px,env(safe-area-inset-bottom));background:radial-gradient(ellipse at 48% 44%,var(--wash),transparent 68%);text-align:center}header,nav,aside,footer{display:flex;align-items:center;justify-content:space-between;gap:6px}
button,a{color:inherit;background:none;font:inherit;border:0;cursor:pointer;text-decoration:none;min-height:44px;padding:5px}a{display:flex;align-items:center;font-size:13px;color:#d2cfe3}header button{width:44px;font-size:18px}b{letter-spacing:4px;font-size:18px}#bar{margin:0}#bar button{flex:1;min-height:30px;padding:0;display:flex;align-items:center}aside{font:13px system-ui;color:var(--c);margin:7px 6px 0}i{height:3px;flex:1;border-radius:4px;background:#ffffff25}i.on{background:var(--c);box-shadow:0 0 9px var(--c)}canvas{width:100%;height:0;min-height:0;flex:1;touch-action:none}p{margin:6px auto;max-width:365px;min-height:40px;line-height:20px;font-size:14px}footer button{flex:1;border-radius:17px;background:var(--c);color:#121220;min-height:52px;touch-action:none}footer button+button{background:#ffffff10;color:var(--c);flex:.67}nav{margin-top:12px}nav button{flex:1;font:11px system-ui;color:#a8a6bc;padding:2px 0}svg{height:32px;display:block;margin:0 auto 4px}nav button.selected{color:var(--c)}[hidden]{display:none!important}#status{color:var(--c);font:12px system-ui;min-height:17px}#tools{display:flex;align-items:center;justify-content:center;font:12px system-ui;color:var(--c)}@media(max-height:650px){nav{margin-top:4px}p{margin:2px;font-size:13px}footer button{min-height:44px}svg{height:24px}aside{margin-top:2px}}
main{padding:calc(10px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom));height:100svh;height:100dvh;overflow:hidden;position:relative}
header{padding:0 3px}header button{font-size:14px;opacity:.88}#switch{width:auto;text-align:left;padding:0 9px}b{font-size:14px;letter-spacing:3px}#bar{margin:0 12px;gap:4px}#bar i{height:2px}aside{margin:9px 12px 0;font-size:12px;color:#dbdae9}#counter{font-size:11px;color:var(--c)}#status{font-size:11px;color:var(--c);letter-spacing:.45px}p{font:13px/18px system-ui;color:#dddbea;min-height:36px;max-width:310px}
section{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:24px;background:#0b0b18f5;overflow:auto}
section strong{letter-spacing:2px;font-size:21px}section a{align-self:center}#pick{display:flex;gap:8px;justify-content:center}#pick button,section>button{background:#ffffff0d;border-radius:14px;padding:8px 16px}#pick .chosen{color:var(--c);box-shadow:inset 0 0 0 1px var(--c)}#act{background:var(--c);color:#130e20}#vibe:disabled{font-size:12px;color:#afaeba}
header svg{width:17px;height:17px;margin:auto}#mic{color:var(--c)}#tools{position:absolute;top:90px;left:0;right:0}#tools input{width:88px;accent-color:var(--c)}
@media(max-height:660px){section{gap:5px;padding:12px}p{font-size:12px}nav{margin:0}main{padding-top:env(safe-area-inset-top)}}
#pick{flex-wrap:wrap;gap:6px}#pick button{width:17%;padding:5px 0;font-size:13px}section{justify-content:safe center}nav button svg{display:block;margin:0 auto 5px;width:36px;height:36px}nav button.selected svg{outline:1px solid var(--c);outline-offset:2px;border-radius:32%}main{--c:#86edff;--wash:#2879a626}header div{display:flex}#sound{font-size:12px;width:62px;padding:0}#pick button{width:47%;min-height:44px;padding:6px 2px;font-size:12px}#status{font-size:14px}p{font-size:14px}#act{width:85%;margin:0 auto}</style>
<main><header><button id="switch"><b>LIQUID</b> ⌄</button><div><button id="sound">Ses kıs</button><button id="pause" aria-label="Mola">❚❚</button></div></header>
<aside id="bar"></aside><aside><span id="level"></span><span id="counter"></span></aside>
<canvas></canvas><div id="status"></div><p></p>
<section hidden><strong></strong><div id="pick"></div><button id="act"></button><a href="#">‹ Diğer modlar</a></section></main>
<script>const config=__CONFIG__;function send(type,value){window.ReactNativeWebView?.postMessage(JSON.stringify({type,value}))}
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
const maps=[
 ['İlk dönüşüm',180,180,[[155,130]],180,[]],
 ['Yan akıntı',80,219,[[161,265]],92,[[272,380]]],
 ['Çifte filtre',278,155,[[188,105],[119,226]],272,[[61,342],[175,401]]],
 ['Seken buz',105,105,[[182,70],[112,210]],134,[[255,365]]],
 ['Su döngüsü',250,212,[[192,273],[119,139]],245,[[52,376],[144,332],[305,410]]],
 ['Ters akıntı',264,124,[[192,110],[116,219]],112,[[74,323],[186,376],[280,415]]],
 ['İki yol',176,92,[[187,81],[114,192]],270,[[82,388],[272,318]]],
 ['Gelgit',96,215,[[186,215],[116,126]],245,[[132,314],[287,352],[230,410]]],
 ['Çifte çiy',204,155,[[183,130],[116,216]],83,[[70,389],[167,325],[285,388]]],
 ['Son döngü',142,92,[[187,95],[117,185]],85,[[64,334],[185,389],[298,325]]]
];
const $=q=>document.querySelector(q),canvas=$('canvas'),c=canvas.getContext('2d');
const tau=Math.PI*2,{min,max,cos,sin,hypot}=Math,clamp=(x,a,b)=>min(b,max(a,x));
const aqua='#64ecff',violet='#bd9cff',hot='#ffba84';
let id,ice,gate,filters,cup,drops,x,y,vx,vy,phase,t,held=false,paused=false,aim,tx,ty,origin,flash,msg,expires,won,muted=false,audio,results=[],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
results=config.completed[4].slice();
muted=!config.sound;
if(muted){$('#sound').style.opacity=.35;$('#sound').textContent='Ses aç'}
$('a').onclick=e=>{e.preventDefault();send('home')};
window.flowPause=()=>{if(!paused)menu()};
function ping(f){
 if(!audio||muted)return;
 for(const k of [1,1.5,2.01]){
 const a=audio.currentTime,o=audio.createOscillator(),g=audio.createGain();o.frequency.value=k*f;
 g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.048/k,a+.015);g.gain.exponentialRampToValueAtTime(.0001,a+.82/k);
 o.connect(g);g.connect(audio.destination);o.start();o.stop(a+1)}
}
let chilling=false,frost=0,trail=[],left=0,right=0,lastTurn=0;
function slosh(dt){
 const before=x,prev=vx;
 // Spring steering, free coast and mildly elastic walls.
 vx+=dt*(held?200*(tx-x)-15*vx:-5*vx);
 vx=clamp(vx,-1100,1100);
 x=clamp(x+vx*dt,26,334);
 if((x===26&&vx<0)||(x===334&&vx>0))vx*=-.54;
 const lift=Math.abs(vx)*.014;
 vy+=dt*((365+(held?(ty-365)*.29:0)-lift-y)*108-12*vy);
 y=clamp(y+vy*dt,345,415);
 if(!still){
 trail.push({x,y,t,vx});while(trail.length&&trail[0].t<t-.29)trail.shift()
 }
 const d=x-before,speed=Math.abs(d)/dt;
 const work=held?Math.abs(d)*clamp((speed-105)/350,0,1):0;
 // Only matching distances in opposite directions cool the drop.
 if(d>0)right+=work;else left+=work;
 const paired=min(left,right);
 left=min(136,left-paired);right=min(136,right-paired);
 frost=min(1,frost+paired/(196+18*id));
 if(prev*vx<=0&&t-lastTurn>.16&&held&&Math.abs(tx-x)>29){
 lastTurn=t;burst(aqua,340+290*frost)
 }
 if(frost>=1){
 chilling=false;phase=1;held=false;aim=null;vx=vy=0;burst(violet,790)
 }
}
let retry=0,filled=false,mirrored=false;
const fork=()=>id===6||id===9, tides=()=>id===7||id===9, twin=()=>id>=8, flow=()=>id===5||id===9;
function wind(){return flow()?117*sin(1.85*t+.4):0}
function tide(){return .5+.5*sin(t*1.85)}
function respawn(){x=gate;y=238;vx=vy=0;held=false;retry=0}

function reset(n){
 retry=0;filled=mirrored=false;
 chilling=false;left=right=frost=lastTurn=0;trail=[];
 id=n;let label;[label,ice,gate,filters,cup,drops]=maps[n];drops=drops.map(v=>[...v]);
 phase=0;t=0;held=paused=false;aim=flash=null;vx=vy=won=expires=0;x=id===0?84:180;y=407;
 $('#level').textContent=String(n+1).padStart(2,'0')+'　'+label;$('#bar').innerHTML=maps.map((_,i)=>'<i class="'+(results.includes(i)||i===id?'on':'')+'"></i>').join('');
 $('section').hidden=true;hud()
}
function say(str){msg=str;expires=t+1.2}
function burst(col,f){if(config.haptic)send("haptic",f>=700?23:12);flash={x,y,col,at:t};ping(f);expires=0}
function extraHint(last){
 if(chilling||phase===3||id<5)return '';
 if(phase===0&&flow()&&drops.length)return 'Akıntı yön değiştiriyor. Damlaları yakala.';
 if(phase===1&&fork())return 'İki camdan birini kır. Geçitler seçtiğin tarafa döner.';
 if(phase!==2)return '';
 if(last&&twin())return filled?'Şimdi ikinci haznenin üzerinde bırak.':'Parlayan hazneye bırak. Sonra diğerini doldur.';
 if(last)return '';
 if(tides()&&y>filters[0][0]-11)return 'Mor kapı genişlerken yüksel. Daralırsa bırakıp bekle.';
 if(flow())return 'Akıntıyı izle. Basılı tutup ters yöne sürükle.';
 if(twin())return filled?'İkinci geçişte açıklıklar ters tarafta.':'İki hazne için iki kez yüksel.';
 return '';
}
function hud(){
 const last=phase===2&&y<filters.at(-1)[0]-11;
 const hint=extraHint(last)||(chilling?'Damlayı geniş hareketlerle sağa sola salla.':phase===0?drops.length?'Suyu sürükle, küçük damlaları birleştir.':'Damlayı kar tanesine götür.':phase===1?id===3&&x<166?'Buzu gerip yan duvardan sektir. Camı kır.':'Aşağı doğru ger ve bırak. Buzla parlayan camı kır.':phase===3?'Su hazneye doldu.':last?'Haznenin üzerine gelince bırak, suya dönüş.':'Basılı tut ve turkuaz oklardan geç. Pembe cama değme.');
 const status=chilling?'Donma　%'+Math.floor(frost*100):phase===3?(results.length===maps.length?'Döngü tamamlandı':'Bölüm tamamlandı'):t<expires?msg:phase===0?(drops.length?'Kalan damla · '+drops.length:'Donma'):phase===1?'Katı · '+(aim?Math.round(aim.speed/590*100)+'%':'Çek ve bırak'):held?'Buhar · Yükseliyor':y>235?'Basılı tut · Yüksel':'Su · Yoğunlaşma';
 if($('p').textContent!==hint)$('p').textContent=hint;
 if($('#status').textContent!==status)$('#status').textContent=status;
 $('#counter').textContent=chilling?'Kristalleşme':['Su','Buz',held?'Buhar':'Su','Denge'][phase];
}
function menu(end=false){
 paused=true;held=false;aim=null;$('section').hidden=false;
 $('strong').textContent=end?(results.length===maps.length?'Döngü tamamlandı':'Bölüm tamamlandı'):'Liquid · Mola';
 $('#pick').innerHTML=maps.map(([name],i)=>'<button>'+String(i+1).padStart(2,'0')+'　'+name+(results.includes(i)?'　✓':'')+'</button>').join('');
 document.querySelectorAll('#pick button').forEach((b,i)=>b.onclick=()=>reset(i));
 $('#act').textContent=end?(results.length===maps.length?'Yeniden oyna':'Eksik bölüme geç'):'Devam et';
 $('#act').onclick=()=>{if(end)return reset(max(0,maps.findIndex((_,i)=>!results.includes(i))));paused=false;$('section').hidden=true}
}
$('#pause').onclick=$('#switch').onclick=()=>menu();
$('#sound').onclick=()=>{muted=!muted;$('#sound').style.opacity=muted?.35:1;$('#sound').textContent=muted?'Ses aç':'Ses kıs'};
document.onvisibilitychange=()=>{if(document.hidden&&!paused)menu()};
function point(e){
 const r=canvas.getBoundingClientRect(),z=min(r.width/360,r.height/450);
 return [(e.clientX-r.left-r.width/2)/z+180,(e.clientY-r.top-r.height/2)/z+225]
}
function move(e){
 if(held!==e.pointerId)return;
 const [a,b]=point(e);

 tx=clamp(a,17,343);ty=clamp(b,287,432);
 if(phase===1&&origin){
 const u=origin[0]-a,v=origin[1]-b,d=max(1,hypot(u,v)),speed=min(590,d*7);
 aim={u:u/d*speed,v:v/d*speed,speed}
 }
}
canvas.onpointerdown=e=>{
 if(paused||held||retry||phase===3)return;
 try{audio??=new(window.AudioContext||window.webkitAudioContext)();audio.resume()}catch{}
 held=e.pointerId;canvas.setPointerCapture(held);origin=point(e);move(e)
};
canvas.onpointermove=move;
canvas.onpointerup=e=>{
 if(held!==e.pointerId)return;
 move(e);held=false;
 if(aim){if(aim.speed>130){vx=aim.u;vy=aim.v;ping(275)}else say('Biraz daha ger');aim=null}
};
canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(held===e.pointerId){held=false;aim=null}};
function gap(i){return i===0&&tides()?3+40*tide():[41,37,35,34,34,35,34,34,36,35][id]}
function hole(i){const u=filters[i][1]+(id===4?26*sin(1.25*t+i):0);return mirrored?360-u:u}
function step(dt){
 t+=dt;
 if(phase===3){if(t-won>1){if(id===maps.length-1)menu(true);else reset(id+1)}return}
 if(chilling){slosh(dt);return}
 if(phase===0){
 if(flow())for(const drop of drops)drop[0]=clamp(drop[0]+wind()*dt*.48,20,340);
 const r=14+3*(maps[id][5].length-drops.length);
 if(held){vx+=((tx-x)*69-vx*14)*dt;vy+=((ty-y)*69-vy*14)*dt}
 else{vx*=Math.exp(-8*dt);vy*=Math.exp(-8*dt)}
 x=clamp(x+(vx+wind()*.56)*dt,r,360-r);y=clamp(y+vy*dt,270+r,450-r);
 drops=drops.filter(([a,b])=>{if(hypot(a-x,b-y)>r+10)return true;burst(aqua,530);return false});
 if(hypot(x-ice,y-346)<32){
 if(drops.length){say('Önce tüm damlaları topla');return}
 chilling=true;trail=[];burst(violet,309)
 }
 }else if(phase===1){
 if(aim)return;
 x+=vx*dt;y+=vy*dt;vx*=Math.exp(-.87*dt);vy*=Math.exp(-.87*dt);
 if(x<16||x>344){x=clamp(x,16,344);vx*=-.96;ping(312)}
 if(y>434){y=434;vy*=-.95}
 if(id===3&&x>67&&x<143&&y>294&&y<326){
 if(y-vy*dt>=326||y-vy*dt<=294){y=vy<0?326:294;vy*=-.98}else{x=vx<0?143:67;vx*=-.98}
 }
 if(y<=276){
 const hit=fork()&&x>180?268:gate;
 if(Math.abs(x-hit)<38&&vy< -138){
 gate=hit;mirrored=fork()&&gate>180;
 phase=2;x=gate;y=238;vx=vy=0;held=false;burst(hot,425)
 }else{y=276;vy=Math.abs(vy)*.91;say(Math.abs(x-hit)<38?'Daha hızlı vur':'Parlayan parçayı hedefle')}
 }
 }else{
 if(retry){
  if(t>=retry){retry=0;x=gate;y=238;vx=vy=0;burst(aqua,315);say('Yeniden yüksel')}
  return
 }
 const old=y;
 vx+=((held?clamp((tx-x)*10,-335,335)+wind():0)-vx)*dt*16;
 vy+=((held?-72:146)-vy)*dt*11;
 x=clamp(x+vx*dt,12,348);y=clamp(y+vy*dt,15,240);
 for(let i=0;i<filters.length;i++){
 const f=filters[i][0];
 const dx=gap(i)-Math.abs(x-hole(i));
 if(Math.abs(y-f)<=10 && dx<=6){
  burst('#ff577e',153);say('Cama değdin · Buhara dön');
  retry=t+.36;held=false;vx=vy=0;return
 }
 }
 if(!held&&old<=77&&y>77&&Math.abs(x-cup)<=35){
 if(twin()&&!filled){
  filled=true;cup=360-cup;mirrored=!mirrored;burst(aqua,611);respawn();say('İlk hazne doldu · 1 / 2');return
 }
 phase=3;won=t;x=cup;y=80;burst(aqua,785);
 if(!results.includes(id)){results.push(id);send('win',[4,id])}
 }
 if(!held&&old<230&&y>=230)say('Basılı tut ve yeniden yüksel')
 }
}
function rail(a,b,y,col){
 line(a,y,b,y,col,.13,10);line(a,y,b,y,col,.7,2);line(a,y-2,b,y-2,'#ffffff',.58,.75)
}
function upper(q){
 const coral='#ff7097';
 for(let i=0;i<filters.length;i++){
  const f=filters[i][0],u=hole(i),g=gap(i);
  glow(u,f,68,'#38f7ed',.19);
  for(const dir of [-1,1]){
   const edge=u+dir*g,len=dir<0?edge:360-edge;
   c.save();c.translate(edge,f);c.scale(dir,1);
   const fill=c.createLinearGradient(0,-6,0,6);
   ['#ffcbd4','#ad385d','#40173c','#ff5979','#ffc1aa'].forEach((v,j)=>fill.addColorStop(j/4,v));
   line(4,0,len,0,coral,.1,18);
   c.beginPath();c.moveTo(0,0);c.lineTo(9,-5);c.lineTo(len,-5);c.lineTo(len,5);c.lineTo(9,5);c.closePath();
   c.fillStyle=fill;c.globalAlpha=.91;c.fill();
   line(8,-5,len,-5,'#ffe8ff',.7,.85);
   for(let j=15;j<len-8;j+=24){
    line(j,-4,j+8,4,'#ffb3b7',.43,1);
    line(j+8,4,j+22,-4,'#ffb3b7',.27,.7)
   }
   glow(5,0,26,coral,.63);pearl(5,0,5,coral);flare(5,0,7,coral);
   c.restore()
  }
  if(tides()&&i===0){
   for(const side of [-1,1]){
    const a=u+side*(g+18);
    glow(a,f,20,violet,.65);line(a-12,f,a+12,f,violet,.92,3)
   }
   ellipse(u,f,44,16,violet,.34,1.5)
  }
  if(g<10)continue;
  for(let j=0;j<3;j++){
   const h=(q*22+13*j)%39,cy=f+19-h;
   for(const dir of [-1,1])line(u,cy-3,u+dir*6,cy+1,'#8affee',.88*sin(h*Math.PI/39),1.5)
  }
  for(let j=0;j<12;j++)disc(u+sin(j*5)*g*.68,f+20-(j*13+q*28)%40,.85,aqua,.48)
 }
 if(twin()){
 const other=360-cup;
 ellipse(other,75,34,7,filled?aqua:violet,.71,1.6);
 ellipse(other,74,34,24,filled?aqua:violet,.55,1.6,0,0,Math.PI);
 if(filled){glow(other,76,38,aqua,.64);pearl(other,78,12,aqua)}
 }
 const bowl=c.createLinearGradient(cup-36,0,cup+36,0);
 ['#ebffff','#49e7ff','#1d497d','#092948','#688cff','#d7fff9'].forEach((v,i)=>bowl.addColorStop(i/5,v));
 glow(cup,65,67,aqua,.36);
 c.globalAlpha=.82;c.fillStyle=bowl;c.beginPath();c.moveTo(cup-35,75);
 c.bezierCurveTo(cup-31,108,cup+31,108,cup+35,75);c.fill();
 ellipse(cup,74,35,25,aqua,.75,1,0,0,Math.PI);
 sheen(cup,75,35,8,'#8cffe8');
 ellipse(cup,75,29,5,'#ffffff',.58,1);
 for(let j=0;j<3;j++)ellipse(cup,77+j*5,31-j*5,5,aqua,.4,1);
 for(let j=0;j<18;j++){const a=j*tau/18+.3*q;disc(cup+29*cos(a),49+16*sin(a),1,aqua,.48)}
 const v=45+sin(q*2)*3;
 for(const dir of [-1,1])line(cup,v+4,cup+dir*6,v-2,'#fff',.95,2);
 flare(cup-26,71,8,aqua)
}

function draw(){
 const z=min(canvas.width/360,canvas.height/450),q=still?0:t;
 c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);c.setTransform(z,0,0,z,canvas.width/2-z*180,canvas.height/2-z*225);
 glow(ice,350,190,violet,.18);glow(cup,44,147,aqua,.19);glow(gate,259,99,hot,.21);
 for(let i=0;i<74;i++)disc(i*107.11%360,(900+i*71-q*3%450)%450,.4+i%3*.32,aqua,.38);
 for(let i=0;i<10;i++){
 c.beginPath();for(let a=0;a<=360;a+=6)c.lineTo(a,407+i*4+11*sin(a*.025+q+i*.3));
 c.globalAlpha=.12;c.strokeStyle=aqua;c.lineWidth=.9;c.stroke()}
 if(flow()){
  const w=wind(),sign=Math.sign(w);
  for(let j=0;j<26;j++){
   const a=(j*79)%320+20,b=(j%2?149:346)+sin(j*11)*23;
   const u=a+w*.124;
   line(a,b,u,b,aqua,.42,1.1);
   for(const v of [-1,1])line(u,b,u-sign*4,b+v*3,aqua,.53,1)
  }
 }
 upper(q);
 rail(0,gate-38,260,'#9e9de9');rail(gate+38,360,260,'#9e9de9');
 if(phase<2){
 rail(gate-38,gate+38,260,hot);
 for(let i=0;i<6;i++){const a=gate-36+i*12;line(a,266,a+12,254,hot,.7,1.5)}
 flare(gate,260,10+3*sin(q*3),hot);
 }else for(let j=0;j<5;j++)ellipse(gate,257+j*3,39+j,4,hot,.65-j*.1);
 if(fork()&&phase<2){
 rail(230,306,260,hot);
 for(let i=0;i<6;i++)line(232+i*12,266,244+i*12,254,hot,.7,1.5);
 flare(268,260,10+3*sin(q*3),hot)
 }
 if(id===3)rail(83,127,310,'#eb9cf9');
 if(phase===0&&!chilling){
 sheen(ice,346,30,30,violet);
 for(let i=0;i<6;i++){const a=i*tau/6;line(ice,346,ice+19*cos(a),346+19*sin(a),'#f9edff',.95,1.7);
 for(const b of [-.46,.46])line(ice+11*cos(a),346+11*sin(a),ice+16*cos(a+b),346+16*sin(a+b),violet,1,1.6)}
 for(const [u,v] of drops){pearl(u,v,10,aqua);ellipse(u,v,15+2*sin(q*3),15+2*sin(q*3),aqua,.58)}
 }
 if(phase===1){
 c.save();c.translate(x,y);c.rotate((x+y)*.013);
 for(let i=0;i<6;i++){
 c.rotate(tau/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-19);c.lineTo(16.45,-9.5);c.closePath();
 c.fillStyle=['#683ed2','#c4faff','#645fac','#ecaaff','#9579ff','#ffffff'][i];c.globalAlpha=.9;c.fill();c.strokeStyle='#ffffff';c.lineWidth=.9;c.stroke()}
 c.restore();flare(x-8,y-11,9,violet);
 if(aim)for(let i=1;i<16;i++){
 const a=x+aim.u*i*.027,b=y+aim.v*i*.027;
 if(b<276||b>434)break;
 disc(a<16?32-a:a>344?688-a:a,b,2.5,hot,1-i*.045)}
 }else if(retry){
  glow(x,y,37,'#ff618d',.6);
 }else if(phase===2&&held){
  pearl(x,y,6,aqua);
 for(let i=0;i<17;i++){const a=x+sin(i*2.4+q)*9,b=y+((q*28+i*11)%25)-4;glow(a,b,11,'#aeeeff',.19);disc(a,b,1.35,'#ffffff',.58)}
 }else if(phase===3){for(let j=0;j<5;j++)sheen(cup,75+j*2,29-j*2,4,aqua)}
 else if(!chilling){pearl(x,y,phase===0?14+3*(maps[id][5].length-drops.length):13,aqua);ellipse(x,y+22,24,4,aqua,.44)}
 if(chilling){
 const k=frost,r=20+maps[id][5].length,stretch=still?1:1+Math.abs(vx)*.00054*(1-k*.8);
 for(let i=0;i<trail.length;i+=3){
 const p=trail[i],age=t-p.t,w=1-age/.30;
 if(Math.abs(p.vx)<100)continue;
 const dy=age*(150*age+50*sin(p.t*36));
 ellipse(p.x,p.y+26,10+age*58,2+age*9,aqua,w*.22);
 disc(p.x,p.y+dy,1+5*w*w,aqua,.55*w);
 disc(p.x,p.y-dy*1.5,1+2*w,'#ffffff',w*.54)
 }
 glow(x,y,63,violet,.24+.46*k);
 ellipse(x,y+30,r*stretch*1.27,4,aqua,.44);
 c.save();c.translate(x,y);c.rotate(Math.atan2(vy,Math.abs(vx)+100)*Math.sign(vx));c.scale(stretch,1/stretch);
 pearl(0,0,r,k>.58?violet:aqua);
 for(let i=0;i<6;i++){
 const a=i*tau/6,u=r*clamp(k*1.42-i*.075,0,1);
 if(u<.2)continue;
 c.beginPath();c.moveTo(0,0);c.lineTo(u*cos(a),u*sin(a));c.lineTo(u*cos(a+tau/6),u*sin(a+tau/6));c.closePath();
 c.fillStyle=['#c1f5ff','#9a77ff','#e1f9ff'][i%3];c.globalAlpha=.45+k*.5;c.fill();c.strokeStyle='#fff';c.lineWidth=.85;c.stroke()
 }
 c.restore();
 for(let i=0;i<2;i++){
 const dir=i?1:-1,b=180+dir*(36+111*k);
 line(180,438,b,438,violet,.24,5);line(180,438,b,438,'#b9faff',.92,1.3);
 for(const v of [-1,1])line(b-dir*6,438+v*4,b,438,aqua,.92,1.5)
 }
 }
 if(flash&&t-flash.at<.55){
 const a=(t-flash.at)/.55;ellipse(flash.x,flash.y,16+a*51,16+a*51,flash.col,1-a,2);
 if(!still)for(let i=0;i<19;i++)disc(flash.x+cos(i*4)*a*51,flash.y+sin(i*4)*a*51+a*a*22,2-a,flash.col,1-a)}
}
new ResizeObserver(()=>{const d=min(2,devicePixelRatio);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;draw()}).observe(canvas);
reset(max(0,maps.findIndex((_,i)=>!results.includes(i))));
let prev=0,acc=0;
function tick(now){
 if(!paused&&now-prev>=16){acc+=min(.065,(now-prev)/1000);while(acc>=1/120&&!paused){step(1/120);acc-=1/120}draw();hud();prev=now}
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
</script></html>`;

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
function stopMic(){request++;mic?.stream.getTracks().forEach(v=>v.stop());mic?.src.disconnect();mic=null;$('#tools').hidden=true}
async function listen(){
 if(mic){stopMic();ui();return}
 unlock();const id=++request;note.textContent='Mikrofon izni bekleniyor';
 let stream;
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true});
 if(id!==request){stream.getTracks().forEach(v=>v.stop());return}
 const src=audio.createMediaStreamSource(stream),an=audio.createAnalyser();an.fftSize=1024;src.connect(an);
 mic={src,an,stream,b:new Float32Array(1024),floor:0,count:0,until:performance.now()+1200};
 $('#tools').hidden=false;ui()
 }catch{stream?.getTracks().forEach(v=>v.stop());if(id===request)note.textContent='Mikrofon açılamadı · Dokunarak oyna'}
}
function voice(){
 if(!mic)return 0;
 const tr=mic.stream.getAudioTracks()[0];
 if(!tr||tr.readyState!=='live'||tr.muted||audio.state!=='running'){stopMic();ui();note.textContent='Ses kesildi · Dokunarak oyna';return 0}
 mic.an.getFloatTimeDomainData(mic.b);let v=0;for(const x of mic.b)v+=x*x;v=Math.sqrt(v/mic.b.length);
 if(performance.now()<mic.until){mic.floor+=v;mic.count++;note.textContent='Bir saniye sessiz kal · Kalibrasyon';return 0}
 const power=clamp((v-mic.floor/max(1,mic.count)*1.25-.001)*Number($('input').value),0,1);
 note.textContent='Mikrofon · '+Math.round(power*100)+'%';return power
}
const paths=[
 [[78,95],[78,343,1],[280,343,0],[280,92,2]],
 [[77,350],[77,91,2],[279,124,1],[279,338,1],[102,386,0]],
 [[70,88],[70,350,1],[180,370,0],[180,105,2],[294,125,1],[294,330,1],[198,361,0]]
];
const fields=[[[258,119,1]],[[254,308,1],[83,118,-1]],[[116,100,1],[273,226,-1],[97,354,1]]];
const goals=['Buz','Su','Buhar'],inks=['#bdcaff','#48edee','#ffbba4'];
const tips=[
 ['Düşüşü başlat. Açıklığa denk gelmek için basılı tutarak yavaşla.','Yoğun katmanda düşüş hızlanır. İki açıklığı geç.','Üç katmanı geç. Hızlı bölgede erken frenle.'],
 ['Bilyeyi sola çekip bırak. Son bilye ışıklı yaya ulaşsın.','İki bilyeyi ger. Salınım altın yaya geldiğinde yakala.','Önce soldan, sonra sağdan ger. İki aktarımı tamamla.'],
 ['Mıknatısı sürükle. İnciyi halkanın içine çekip bırak.','Önce maviye çek. Sonra kırmızı kutupla ikinci halkaya it.','Üç halkayı sırayla doldur. Renge göre kutup değiştir.']
];
const gates=[[235],[158,306],[122,231,343]];
function portal(j){return 180+75*sin(s.t*(1.23+.14*s.n+j*.085)+j*2.2+.45)}
function gravity(){return [[.38],[.42,1.25,.5],[.32,1.6,.48,1.18]][s.n][s.count]??.38}
function phase(){return s.temp<.32?0:s.temp<.72?1:2}
function segment(){return paths[s.n][s.count+1]||paths[s.n].at(-1)}
function liquidHint(){
 const k=segment()[2];return ['Dondur · Buzu rayda kaydır','Sıvı hâlde kanaldan geçir','Buharlaştır · Yukarı yüksel'][k]
}
function field(){return fields[s.n][min(s.count,fields[s.n].length-1)]}
function amplitude(){return s.n===2&&s.count?.84:[.54,.78,.42][s.n]}
function swing(){return s.pull*sin(max(0,s.age-.44)*Math.PI/.98)}
function feedback(){
 if(s.msg||s.win||s.done||paused)return;
 let a;
 if(m===0)a=(held&&s.fuel>0?'Fren · ':gravity().toFixed(2)+' g  · ')+Math.ceil(s.fuel*100)+'% enerji';
 if(m===2)a=(s.sign===1?'Çekim +':'İtme −')+'   ·   '+s.count+' / '+fields[s.n].length;
 if(m===4){a=goals[phase()]+'   ·   '+(s.count+1)+' / '+(paths[s.n].length-1);if($('p').textContent!==liquidHint())$('p').textContent=liquidHint()}
 if(a&&note.textContent!==a)note.textContent=a
}
const names=[['Ay tozu','Yoğun katman','Üç atmosfer'],['İlk aktarım','Çift salınım','Geri tepme'],['Yakalama','Zıt kutup','Kutup zinciri'],['İlk nefes','Derin ses','Yankı'],['Buz köprüsü','Yoğuşma','Su döngüsü']];
function reset(n=0){
 held=false;s={n,t:0,x:90,y:265,vx:0,vy:0,a:0,flight:false,trail:[],pull:0,age:0,mx:128,my:208,sign:n===1?-1:1,charge:0,gate:370,count:0,run:false,tilt:0,drops:[],amount:0,win:0,msg:'',until:0};
 s.fuel=1;s.fraction=0;s.temp=n===1?.48:.08;s.heatDir=1;
 if(m===0){s.y=43;s.x=180}
 if(m===3){s.y=210;s.gate=276};
 ui()
}
function ui(){
 const n=s.n;
 $('b').textContent=modes[m][0].toUpperCase();
 $('#level').textContent='0'+(n+1)+' / 03　'+names[m][n];$('#counter').textContent=modes[m][2];
 $('#bar').innerHTML=[0,1,2].map(i=>'<button aria-label="Bölüm '+(i+1)+'"><i class="'+(i<=n?'on':'')+'"></i></button>').join('');
 document.querySelectorAll('#bar button').forEach((b,i)=>b.onclick=()=>{stopMic();paused=false;unlock();reset(i)});
 $('p').textContent=paused?'Oyun duraklatıldı':s.done?'Üç bölümü de tamamladın.':mic?'Yumuşak bir “aaa” ile yüksel. Sessizlikte küre alçalır.':modes[m][3];
 act.textContent=paused?'Devam et':s.done?'Yeniden oyna':modes[m][4];
 alt.textContent=paused?'Baştan':s.done?'Sonraki mod':m===3?mic?'Mikrofonu kapat':'Mikrofon':'Tekrar';
 if(!paused&&!s.done){
 if(m<3)$('p').textContent=tips[m][n];
 if(m===0)act.textContent=s.flight?'Basılı tut · Fren':'Düşüşü başlat';
 if(m===4){note.textContent=goals[phase()];$('p').textContent=liquidHint();act.textContent='☀  Isıt';alt.textContent='❄  Soğut'}
 }
 $('#pause').textContent=paused?'▶':'Ⅱ';note.textContent=m===2?(s.sign>0?'Mavi · Çekim':'Kırmızı · İtme'):m===3?'Dokunmatik · Mikrofon isteğe bağlı':'Dokunmatik';
}
function select(i){
 stopMic();paused=false;m=i;tint=modes[m][1];$('main').style.setProperty('--c',tint);$('main').style.setProperty('--wash',tint+'28');
 document.querySelectorAll('nav button').forEach((e,j)=>e.classList.toggle('selected',i===j));reset();
}
modes.forEach(([name,color,,,,path],i)=>{
 const b=document.createElement('button');b.innerHTML='<svg viewBox="0 0 32 32"><path stroke="'+color+'" stroke-width="2" fill="none" stroke-linecap="round" d="'+path+'"/></svg>'+name;
 b.onclick=()=>{unlock();select(i);tone(280+i*41)};$('nav').append(b)
});
function pause(){paused=!paused;held=false;stopMic();if(paused)audio?.suspend();else unlock();ui()}
$('#pause').onclick=pause;$('#sound').onclick=()=>{silent=!silent;$('#sound').textContent=silent?'×':'♫';unlock();tone(430)};
document.onvisibilitychange=()=>{if(document.hidden&&!paused)pause()};
window.onpagehide=stopMic;
alt.onclick=()=>{if(paused){paused=false;unlock();reset(s.n)}else if(s.done)select((m+1)%5);else if(m===4)return;else if(m===3)listen();else reset(s.n)};
function hint(msg){s.msg=msg;s.until=s.t+1.25;note.textContent=msg}
function win(){if(s.win)return;s.win=1;tone(523);hint('✦　'+names[m][s.n]+' tamamlandı')}
function press(){
 unlock();if(paused){pause();return}if(s.done){reset();return}if(s.win)return;
 held=true;
 if(m===0&&!s.flight){s.flight=true;act.textContent='Basılı tut · Fren';tone(280)}
 if(m===4)s.heatDir=1;
 if(m===1&&s.run&&s.n===1){
   held=false;if(abs(swing()-amplitude())<.145)win();
   else {s.run=false;s.pull=0;hint('Yayla çakıştığında yakala')}
 }
 if(m===2){s.run=true;s.sign*=-1;s.msg='';ui();tone(s.sign>0?492:311)}
 if(m===3)s.run=true
}
function release(){if(held&&m===1&&!s.run&&s.pull>.04){s.run=true;s.age=0}held=false}
alt.onpointerdown=e=>{if(m===4&&!s.done&&!paused&&!s.win){unlock();alt.setPointerCapture(e.pointerId);held=true;s.heatDir=-1}};
alt.onpointerup=alt.onlostpointercapture=alt.onpointercancel=release;
act.onpointerdown=e=>{s.pointer=e.pointerId;act.setPointerCapture(e.pointerId);press()};
act.onpointerup=act.onpointercancel=act.onlostpointercapture=release;
function drag(e){
 const r=canvas.getBoundingClientRect(),z=min(r.width/360,r.height/450);
 const x=(e.clientX-r.left-r.width/2)/z+180,y=(e.clientY-r.top-r.height/2)/z+225;
 if(m===2){s.run=true;s.mx=clamp(x,25,335);s.my=clamp(y-24,28,420)}
 if(m===1&&!s.run)s.pull=clamp((s.start-x)*(s.count?-1:1)/84,0,1.12)
}
canvas.onpointerdown=e=>{
 if(paused||s.done||s.win||m===4)return;
 canvas.setPointerCapture(e.pointerId);unlock();held=true;
 if(m===1&&s.run&&s.n===1){press();return}
 if(m===0||m===3)press();
 const r=canvas.getBoundingClientRect();s.start=(e.clientX-r.left-r.width/2)/min(r.width/360,r.height/450)+180;
 drag(e)
};
canvas.onpointermove=e=>{if(held&&canvas.hasPointerCapture(e.pointerId))drag(e)};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release;
function echoY(){return [[111,281,152],[310,122,270,176],[95,249,130,305,180]][s.n][s.count]}
function step(dt,power){
 if(s.done)return;s.t+=dt;
 if(s.win){s.win-=dt;if(s.win<=0){if(s.n===2){s.done=true;stopMic();ui()}else reset(s.n+1)}return}
 if(s.msg&&s.t>s.until){s.msg='';ui()}
 const n=s.n;
 feedback();
 if(m===0&&s.flight){
   s.age+=dt;
   const braking=held&&s.fuel>0;
   if(braking)s.fuel=max(0,s.fuel-dt/(n===2?6:5));
   s.vy=clamp(s.vy+dt*(braking?-430:gravity()*122),braking?21:0,196);
   s.y+=s.vy*dt;
   if(s.y>=gates[n][s.count]){
     if(abs(portal(s.count)-180)>45-n*2){s.y=s.count?gates[n][s.count-1]+14:43;s.vy=0;s.flight=false;held=false;s.fuel=1;
       act.textContent='Tekrar bırak';hint(s.count?'Son halkadan devam et':'Açıklığı bekle · Yeniden bırak');return}
     tone(396+s.count*92);s.count++
   }
   if(s.y>=411)win()
 }
 if(m===1){
   if(!s.run&&held&&s.pointer!=null&&act.hasPointerCapture(s.pointer))s.pull=min(1.12,s.pull+dt*.73);
   if(s.run){
     const old=s.age;s.age+=dt;
     if(old<.44&&s.age>=.44)tone(319+180*s.pull);
     if(s.age>=1.42){
       const d=s.pull-amplitude();s.run=false;s.pull=0;
       if(n===1)hint(d<-.13?'Daha fazla ger':'Yayda yakalamak için dokun');
       else if(abs(d)<(n===0?.155:.125)){
         if(n===2&&!s.count){s.count=1;tone(537);hint('Şimdi sağdaki bilyeyi sağa çek')}
         else win()
       }else hint(d<0?'Biraz daha fazla ger':'Daha az ger')
     }
   }
   const label=s.run&&n===1?'Yakala':s.count?'Sağdan ger':'Ger ve bırak';
   if(act.textContent!==label)act.textContent=label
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
   s.charge=clamp(s.charge+dt*(capture?1:-1.4),0,1);
   if(s.charge>.53){
     s.count++;s.charge=0;s.run=false;s.vx=s.vy=0;
     if(s.count===fields[n].length)win();else{tone(533);hint(field()[2]<0?'Kırmızıya geç · İnciyi it':'Maviye geç · İnciyi çek')}
   }
 }
 if(m===3){
 if(power>.1)s.run=true;
 if(s.run){
 s.vy+=((held?-155:95-255*power)-s.vy)*dt*9;s.y=clamp(s.y+s.vy*dt,45,395);
 s.gate-=dt*(82+16*n);
 if(s.gate<=76){
 if(abs(s.y-echoY())<55-7*n){s.count++;tone(370+60*s.count);if(s.count>=3+n){win();return}}
 else hint('Kapıyı ortala');
 s.gate=355;
 }
 }
 }
 if(m===4){
   const prior=phase();s.temp=clamp(s.temp+(held?dt*s.heatDir*.53:0),0,1);
   if(prior!==phase())tone([350,490,690][phase()]);
   const [x,y]=paths[n][s.count],[u,v,k]=segment();
   const rate=phase()===k?1:phase()<k?-.38:-.66;
   s.fraction=clamp(s.fraction+rate*dt*(105+n*15)/hypot(u-x,v-y),0,1);
   if(s.fraction>=1){
     s.fraction=0;s.count++;tone(380+s.count*75);
     if(s.count===paths[n].length-1)win()
   }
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
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color+'00');disc(x,y,r,g,a)
}
function pearl(x,y,r,color){
 glow(x,y,r*1.85,color,.38);
 const g=c.createRadialGradient(x-r*.38,y-r*.5,0,x,y,r);
 for(const [k,v] of [[0,'#fff'],[.19,color],[.62,color+'71'],[.87,'#161029'],[.98,color],[1,'#fff']])g.addColorStop(k,v);
 disc(x,y,r,g);ellipse(x,y,r*.94,r*.94,'#fff',.81,1.4,0,3.5,5.12);
 ellipse(x,y,r*.96,r*.96,'#ffc6e3',.85,1.3,0,.3,1.8)
}
function draw(){
 const z=min(canvas.width/360,canvas.height/450),n=s.n,t=still?0:s.t;
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);
 c.setTransform(z,0,0,z,canvas.width/2-z*180,canvas.height/2-z*225);
 glow(187,237,201,tint,.09);
 for(let i=0;i<86;i++)disc(i*137.1%360,460-(i*51.7+t*2)%470,i%6?.66:1.2,tint,.4+.27*sin(i+t));
 if(m===0){
   const layers=gates[n];
   for(let j=0;j<=layers.length;j++){
     const y=layers[j-1]||0,h=(layers[j]||420)-y;
     const value=[[.38,.38],[.42,1.25,.5],[.32,1.6,.48,1.18]][n][j];
     glow(j%2?0:360,y+h/2,140,value>1?'#fe6676':'#875bff',.18);
     c.fillStyle=value>1?'#ffb18e':'#d4c0ff';c.font='12px system-ui';c.textAlign='left';c.globalAlpha=.82;
     if(j===0||n>0)c.fillText(value+' g',15,y+28)
   }
   pearl(298,72,29,'#9374f9');ellipse(298,72,44,9,'#ffd6ea',.83,1.4,-.52,0,Math.PI);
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
     ellipse(x,y,r,12,k,.95,2);ellipse(x,y+4,r,12,k,.48);
   }
   for(let i=0;i<12;i++)disc(180,s.y-i*(2+s.vy*.025),7-i*.52,tint,(12-i)*.042);
   glow(180,s.y,42,'#fff4ce',.49);pearl(180,s.y,11,'#fff2cf');
   if(held&&s.flight&&s.fuel>0)ellipse(180,s.y,32,9,tint,.95,2);
   line(180,s.y+17,180,410,tint,.15);
 }
 if(m===1){
   c.save();c.translate(27,48);c.scale(.85,.85);
   if(s.count){c.translate(360,0);c.scale(-1,1)}
   const L=116,a=amplitude(),w=n===2?.125:.145;
   const arc=(r,col,b)=>ellipse(260,97,r,r,col,.86,b,0,Math.PI/2-a-w,Math.PI/2-a+w);
   for(let i=0;i<5;i++)ellipse(180,316,152-i*9,12-i,tint,.19-i*.03,1);
   glow(180,214,162,'#ff6840',.22);
   line(66,96,294,96,tint,.3,10);line(66,96,294,96,'#ffe3cb',1,2);
   arc(L,'#ffd680',9);arc(L,'#fff',2);
   ellipse(260,97,L,L,tint,.38,1,.0,.46,Math.PI/2);
   for(let j=0;j<5;j++){
     const origin=100+j*40,both=n===1;
     const offset=s.run?s.pull*max(0,cos(min(.44,s.age)*Math.PI/.88)):s.pull;
     const theta=j===0||both&&j===1?-offset:j===4||both&&j===3?swing():0;
     const x=origin+L*sin(theta),y=97+L*cos(theta);
     for(const u of [-1,1])line(origin+u*5,97,x+u*3,y-16,'#ffdfbf',.71);
     pearl(origin,97,3,'#fcd5b8');
     pearl(x,y,20,j===4||both&&j===3?'#ffdc90':j===2?'#ff9389':tint);
     ellipse(x,y,18,9,'#fff',.44,.8,-.65,2.9,5.2);
     glow(x,316,27,tint,.21);
     if(s.run)glow(x,y,46,'#ffba68',max(0,1-abs(s.age-.44-j*.018)*11))
   }
   c.restore()
 }
 if(m===2){
   const [u,v,pol]=field(),col=s.sign===1?tint:'#ff7d80',to=pol===1?tint:'#ff7d80';
   const angle=Math.atan2(s.y-s.my,s.x-s.mx),d=hypot(s.y-s.my,s.x-s.mx);
   c.save();c.translate(s.mx,s.my);c.rotate(angle);
   for(let j=-7;j<=7;j++){
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*.22,j*29,d*.78,j*29,d,0);
     c.globalAlpha=.29;c.strokeStyle=col;c.lineWidth=.85;c.stroke();
     const f=(j*.12+3+t*.42*s.sign%1)%1;
     disc(d*(.66*f+.34*f*f*(3-2*f)),j*87*f*(1-f),1.85,col,.88);
   }c.restore();
   for(let i=s.count+1;i<fields[n].length;i++){
     const [x,y,k]=fields[n][i];ellipse(x,y,19,19,k>0?tint:'#ff7d80',.37,1.6)
   }
   glow(u,v,65,to,.33);ellipse(u,v,38,38,to,.9,2);
   for(let j=0;j<3;j++)ellipse(u,v,46,46,to,.88,2,t*.4+j*tau/3,0,1.28);
   ellipse(u,v,42,42,'#ffecbd',1,4,0,0,tau*s.charge/.53);
   line(u-8,v,u+8,v,to,.9,2);if(pol>0)line(u,v-8,u,v+8,to,.9,2);
   for(let j=1;j<=3;j++)ellipse(s.mx,s.my,20+12*j,20+12*j,col,.23);
   pearl(s.mx,s.my,19,col);ellipse(s.mx,s.my,28,28,col,.92,5,t,0,4.6);
   glow(s.x,s.y,27,'#ffe6cd',.72);pearl(s.x,s.y,12,'#ffe6cd')
 }
 if(m===3){
 if(!s.run){for(let j=1;j<4;j++)ellipse(275-j*51,echoY()+j*27,13,42,tint,.24,1.2)}
 const h=55-7*n;
 for(let i=0;i<3;i++){
 const x=s.gate+i*280,y=echoY()??s.y;
 if(x>420)break;
 glow(x,y,100,tint,.13);
 for(let j=0;j<10;j++)ellipse(x+j*2,y,18+j*.9,h+j*4+3*sin(t*4+j),j<4?tint:'#c792ff',j===0?1:.28,j?1:2);
 }
 for(let k=0;k<8;k++){
 c.beginPath();for(let j=0;j<110;j++)c.lineTo(76-j,s.y+j*s.vy*.002+sin(j*.097+t*4+k*.21)*j*.21);
 c.strokeStyle=tint;c.globalAlpha=.46;c.lineWidth=1;c.stroke()
 }
 pearl(76,s.y,12,'#d4ffec');
 for(let j=0;j<40;j++){const h=4+abs(sin(t*4+j*.4))*(5+abs(s.vy)*.085);line(80+j*5,420-h,80+j*5,420+h,tint,.58,2)}
 }
 if(m===4){
   const route=paths[n],k=phase(),col=inks[k];
   const mid=n===2?124:180;
   const cy=n===2?205:222;
   if(n!==2){
     glow(mid,cy,91,col,.21);
     for(let b=0;b<3;b++){
       const angle=t*.26+b*Math.PI/3;
       ellipse(mid,cy,62,22,col,.46,1,angle);
       const u=62*cos(t*1.4+b*2),v=22*sin(t*1.4+b*2);
       pearl(mid+u*cos(angle)-v*sin(angle),cy+u*sin(angle)+v*cos(angle),4,inks[b])
     }
     pearl(mid,cy,12,col)
   }
   for(let i=1;i<route.length;i++){
     const [x,y]=route[i-1],[u,v,h]=route[i],active=i===s.count+1;
     const a=active?1:i<=s.count?.43:.26;
     c.save();c.translate(x,y);c.rotate(Math.atan2(v-y,u-x));
     const len=hypot(u-x,v-y);
     const glass=c.createLinearGradient(0,-21,0,21);
     for(const [p,b] of [[0,'#fff'],[.09,inks[h]],[.23,'#0e3749'],[.56,'#193b53'],[.91,inks[h]],[1,'#fff']])glass.addColorStop(p,b);
     line(0,0,len,0,glass,a*.48,42);
     for(const sign of [-1,1])line(0,sign*21,len,sign*21,'#c9faff',a*.74);
     for(let j=0;j<9;j++){
       const f=(t*.29+j/9)%1;
       disc(len*f,12*sin(t*1.9+j*19),h===2?3:1.3,inks[h],a*.66)
     }
     if(active&&s.fraction>0){
       const front=len*s.fraction;
       if(h===1){
         const fill=c.createLinearGradient(0,0,front,0);
         fill.addColorStop(0,'#18abdb22');fill.addColorStop(1,'#5affffbc');
         c.fillStyle=fill;c.globalAlpha=.8;c.fillRect(0,-17,front,34);
         for(let b=0;b<16;b++)ellipse(front*((b*.17+t*.32)%1),11*sin(t+b*17),1+b%3,1+b%3,'#ffffff',.55)
       }else if(h===2)for(let b=0;b<19;b++)glow(front*((b*.17+t*.4)%1),11*sin(t+b*17),13,inks[2],.36)
     }
     if(h===1)for(let j=-2;j<=2;j++)line(len*.5-7,j*7,len*.5+7,j*7,inks[1],a,2);
     if(h===0)for(let j=0;j<4;j++)ellipse(len*.5+j*13-20,12,5,5,inks[0],a,1.4);
     c.restore();
     glow(u,v,49,inks[h],a*.59);ellipse(u,v,29,29,inks[h],a,2);
     ellipse(u,v,24,24,'#fff',a*.7,1);
     if(active){c.fillStyle=inks[h];c.globalAlpha=1;c.font='bold 13px system-ui';c.textAlign='center';c.fillText(goals[h],u,v+4)}
   }
   const [x,y]=route[s.count],[u,v]=segment(),f=s.fraction;
   const X=x+(u-x)*f,Y=y+(v-y)*f;
   glow(X,Y,74,col,.68);
   c.save();c.translate(X,Y);
   if(k===0){
     c.rotate(.17+sin(t)*.08);c.lineWidth=1.6;
     for(const [pts,color] of [[[-23,-13,0,-26,23,-13,0,0],'#ddfaff'],[[-23,-13,0,0,0,27,-23,13],'#70aafa'],[[0,0,23,-13,23,13,0,27],'#8264e3']]){
       c.beginPath();for(let j=0;j<8;j+=2)c.lineTo(pts[j],pts[j+1]);c.closePath();c.fillStyle=color;c.globalAlpha=.88;c.fill();c.strokeStyle='#eafaff';c.stroke()
     }
   }else if(k===1){
     c.scale(1+.055*sin(t*5),1-.065*sin(t*5));pearl(0,0,22,col);
     for(let j=0;j<4;j++)pearl(26*cos(j*2+t),26*sin(j*2+t),3,col)
   }else for(let j=0;j<28;j++){
     const a=(t*.55+j*.289)%1;
     glow(19*sin(j*33+a*5),25-60*a,10+14*a,col,.75*(1-a));
     disc(19*sin(j*33+a*5),25-60*a,2,'#fff',.85*(1-a))
   }
   c.restore();
   for(let j=0;j<3;j++){
     const start=[0,.32,.72][j],end=[.32,.72,1][j];
     line(62+236*start,434,58+236*end,434,inks[j],k===j?.95:.4,4)
   }
   pearl(60+s.temp*236,434,7,'#ffffff')
 }
 if(s.win>0){glow(180,225,190,tint,s.win*.7);ellipse(180,225,180*(1-s.win),180*(1-s.win),tint,s.win,2)}
}
new ResizeObserver(()=>{
 const d=min(2,devicePixelRatio);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;draw()
}).observe(canvas);
select(max(0,modes.findIndex(v=>v[0].toLowerCase()===location.hash.slice(1))));
function tick(now){
 if(!paused&&!s.done&&now-last>21){
 clock+=min(.09,(now-last)/1000);const v=voice();
 while(clock>=1/120){step(1/120,v);clock-=1/120}
 draw();last=now
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)

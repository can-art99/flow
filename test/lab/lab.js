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
const fields=[[[258,119,1]],[[254,308,1],[83,118,-1]],[[116,100,1],[273,226,-1],[97,354,1]]];
const goals=['Buz','Su','Buhar'],inks=['#bdcaff','#48edee','#ffbba4'];
const tips=[
 ['Düşüşü başlat. Açıklığa denk gelmek için basılı tutarak yavaşla.','Yoğun katmanda düşüş hızlanır. İki açıklığı geç.','Üç katmanı geç. Hızlı bölgede erken frenle.'],
 ['Bilyeyi sola çekip bırak. Son bilye ışıklı yaya ulaşsın.','İki bilyeyi ger. Salınım altın yaya geldiğinde yakala.','Önce soldan, sonra sağdan ger. İki aktarımı tamamla.','Bilyeyi ger. Hareketli yayla buluşacak anda bırak.'],
 ['Mıknatısı sürükle. İnciyi halkanın içine çekip bırak.','Önce maviye çek. Sonra kırmızı kutupla ikinci halkaya it.','Üç halkayı sırayla doldur. Renge göre kutup değiştir.']
];
const gates=[[235],[158,306],[122,231,343]];
function portal(j){return 180+75*sin(s.t*(1.23+.14*s.n+j*.085)+j*2.2+.45)}
function gravity(){return [[.38],[.42,1.25,.5],[.32,1.6,.48,1.18]][s.n][s.count]??.38}
function field(){return fields[s.n][min(s.count,fields[s.n].length-1)]}
function amplitude(){if(s.n===3)return .65+.275*sin(s.t*1.65);return s.n===2&&s.count?.84:[.54,.78,.42][s.n]}
function swing(){return s.pull*sin(max(0,s.age-.44)*Math.PI/.98)}
function feedback(){
 if(s.msg||s.win||s.done||paused)return;
 let a;
 if(m===0)a=(held&&s.fuel>0?'Fren · ':gravity().toFixed(2)+' g  · ')+Math.ceil(s.fuel*100)+'% enerji';
 if(m===2)a=(s.sign===1?'Çekim +':'İtme −')+'   ·   '+s.count+' / '+fields[s.n].length;
 if(m===4)a=['Birleşme','Buz','Yoğuşma'][s.n]+'   ·   '+s.count+' / '+(s.n===0?4:3);
 if(a&&note.textContent!==a)note.textContent=a
}
const names=[['Ay tozu','Yoğun katman','Üç atmosfer'],['İlk aktarım','Çift salınım','Geri tepme','Hareketli hedef'],['Yakalama','Zıt kutup','Kutup zinciri'],['İlk nefes','Derin ses','Yankı'],['Birleşme','Buz kırıcı','Bulut avı']];
const wet=[[80,137],[261,115],[287,301],[89,363]];
const shards=[[86,128],[273,165],[182,72]];
const clouds=[[82,305],[264,204],[133,86]];
const liquidTips=['Parmağınla akıntı oluştur. Dört damlayı birleştir.','Buzu gerip bırak. Kristalleri kırmak için duvarlardan sektir.','Basınca buharlaş, bırakınca yoğunlaş. Sürükleyerek üç bulutu topla.'];
let vibrating=typeof navigator!=='undefined'&&typeof navigator.vibrate==='function',vibeOn=vibrating;
function tactile(length){
 if(!vibeOn)return;
 try{if(!navigator.vibrate(length))vibeOn=false}catch{vibeOn=false}
}
function pulse(x,y,col,duration){
 s.ripple={x,y,col,at:s.t};tactile(duration)
}
function vibeUI(){
 $('#vibe').disabled=!vibrating;
 $('#vibe').textContent=vibrating?(vibeOn?'Titreşim açık':'Titreşim kapalı'):'Bu tarayıcıda titreşim yok';
}
$('#vibe').onclick=()=>{vibeOn=!vibeOn;tactile(18);vibeUI()};
function reset(n=0){
 held=false;s={n,t:0,x:90,y:265,vx:0,vy:0,flight:false,trail:[],pull:0,age:0,mx:128,my:208,sign:1,charge:0,gate:276,count:0,run:false,win:0,msg:'',until:0,fuel:1,tx:180,ty:230,found:[],mist:0};
 if(m===0){s.y=43;s.x=180}
 if(m===3)s.y=210;
 if(m===4){s.x=180;s.y=[237,337,397][n]}
 ui()
}
function ui(){
 const n=s.n,levels=names[m],menu=paused||s.done;
 $('b').textContent=modes[m][0].toUpperCase();
 $('#level').textContent='0'+(n+1)+'　'+levels[n];$('#counter').textContent=modes[m][2];
 $('#bar').innerHTML=levels.map((_,i)=>'<i class="'+(i<=n?'on':'')+'"></i>').join('');
 $('section').hidden=!menu;
 $('strong').textContent=s.done?'Yolculuk tamamlandı':'Mola';
 $('#pick').innerHTML=levels.map((_,i)=>'<button class="'+(i===n?'chosen':'')+'">0'+(i+1)+'</button>').join('');
 document.querySelectorAll('#pick button').forEach((b,i)=>b.onclick=()=>{stopMic();paused=false;unlock();reset(i)});
 $('#mic').hidden=m!==3;$('#mic').style.opacity=mic?'1':'.6';
 $('p').textContent=m===4?liquidTips[n]:m===3?mic?'Sesinle yüksel, sessizlikte alçal.':'Basılı tutarak yüksel veya üstten mikrofonu aç.':m===2?'Sürükle · Kutbu değiştirmek için dokun':m===0?'Dokunarak düşüşü başlat, basılı tutarak yavaşla.':tips[m][n];
 act.textContent=s.done?'Tekrar oyna':'Devam et';
 alt.textContent=s.done?'Sonraki mod':'Baştan';
 note.textContent=m===3?'Ses kapıları':'';
 vibeUI()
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
$('#switch').onclick=$('#pause').onclick=pause;
$('#mic').onclick=listen;
function soundIcon(){
 $('#sound').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9h5l5-5v16l-5-5H3Z '+(silent?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q7 7 0 14')+'"/></svg>'
}
$('#sound').onclick=()=>{silent=!silent;soundIcon();unlock();tone(430)};soundIcon()
document.onvisibilitychange=()=>{if(document.hidden&&!paused)pause()};
window.onpagehide=stopMic;
function hint(msg){s.msg=msg;s.until=s.t+1.25;note.textContent=msg}
function win(){if(s.win)return;s.win=1;tone(523);hint('✦　'+names[m][s.n]+' tamamlandı')}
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
act.onclick=()=>{unlock();paused=false;if(s.done)reset();else ui()};
alt.onclick=()=>{unlock();paused=false;if(s.done)select((m+1)%5);else reset(s.n)};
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
function echoY(){return [[111,281,152],[310,122,270,176],[95,249,130,305,180]][s.n][s.count]}
function step(dt,power){
 if(s.done)return;s.t+=dt;
 if(s.win){s.win-=dt;if(s.win<=0){if(s.n===names[m].length-1){s.win=0;s.done=true;stopMic();ui()}else reset(s.n+1)}return}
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
   const points=[wet,shards,clouds][n];
   if(n===0){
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
   if(s.count&&n===2){c.translate(360,0);c.scale(-1,1)}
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
     c.globalAlpha=.29;c.strokeStyle=col;c.lineWidth=.85;c.stroke();
     const f=(j*.12+3+t*.42*s.sign%1)%1;
     disc(d*(.66*f+.34*f*f*(3-2*f)),j*87*f*(1-f),1.85,col,.88);
   }c.restore();
   for(let i=s.count+1;i<fields[n].length;i++){
     const [x,y,k]=fields[n][i];ellipse(x,y,19,19,k>0?tint:'#ff7d80',.37,1.6)
   }
   glow(u,v,87,to,.42);
   for(let j=0;j<24;j++){const a=t*.2+j*tau/24;disc(u+54*cos(a),v+54*sin(a),1.2,to,.64)}
   ellipse(u,v,38,38,to,.9,2);
   for(let j=0;j<3;j++)ellipse(u,v,46,46,to,.88,2,t*.4+j*tau/3,0,1.28);
   ellipse(u,v,42,42,'#ffecbd',1,4,0,0,tau*s.charge/.53);
   line(u-8,v,u+8,v,to,.9,2);if(pol>0)line(u,v-8,u,v+8,to,.9,2);
   for(let j=1;j<=3;j++)ellipse(s.mx,s.my,20+12*j,20+12*j,col,.23);
   pearl(s.mx,s.my,23,col);ellipse(s.mx,s.my,32,32,col,.92,5,t,0,4.6);
   glow(s.x,s.y,27,'#ffe6cd',.72);pearl(s.x,s.y,12,'#ffe6cd')
 }
 if(m===3){
   const h=55-7*n,x=s.gate,y=echoY()??s.y;
   for(let k=0;k<29;k++){
     c.beginPath();
     for(let u=-80;u<450;u+=5){
       const d=(u-76)/150;
       c.lineTo(u,s.y+(y-s.y)*clamp(d,0,1)+sin(.027*u-2*t+.078*k)*(16+abs(d)*20)+(k-14)*1.8)
     }
     c.strokeStyle=k<15?'#46fddd':'#b880ff';c.globalAlpha=.12;c.lineWidth=1;c.stroke()
   }
   glow(x,y,148,'#5bdbca',.18);
   for(let j=19;j>=0;j--){
     const r=h+j*3.3+sin(t*2+j*.22)*3;
     ellipse(x+j*2.7,y,17+j*.88,r,j<9?'#68ffdd':'#bd8aff',j===0?.95:.23,j===0?3:1,-.15)
   }
   for(const a of [-1,1])glow(x+8*a,y+h*a,19,'#acffed',.74);
   for(let j=0;j<19;j++)disc(76-j*5,s.y+j*s.vy*.005+sin(t*5+j*.32)*j*.47,7-j*.34,tint,.75-j*.035);
   glow(76,s.y,41,tint,.54);pearl(76,s.y,13,'#edffe4');
   for(let j=0;j<48;j++){const r=(3+abs(sin(t*4+j*.4))*(4+abs(s.vy)*.08))*sin(Math.PI*j/48);line(62+j*5,415-r,62+j*5,415+r,tint,.66,2)}
 }
 if(m===4){
   const pts=[wet,shards,clouds][n];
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
   glow(x,y,59,col,.55*(1-q));ellipse(x,y,21+q*53,21+q*53,col,1-q,2)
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

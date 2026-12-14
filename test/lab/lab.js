const $=s=>document.querySelector(s),canvas=$('canvas'),c=canvas.getContext('2d'),act=$('#act'),alt=$('#alt'),note=$('#status');
const modes=[
 ['Gravity','#c4acff','Gezegen geçişi','Küreyi diğer gezegene doğru fırlat. Kesik çizgi uçuş yönünü gösterir.','Yörüngeden çık','M4 23Q-2 15 14 7T28 9Q34 17 18 25T4 23M11 16a5 5 0 1 0 10 0a5 5 0 1 0-10 0'],
 ['Momentum','#ffa787','Enerji aktarımı','İlk bilyeyi sola çekip bırak. Son bilye altın yaya kadar yükselsin.','Çek ve bırak','M3 4H29M6 4V20M16 4V20M26 4V20M2 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0M22 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0'],
 ['Polar','#85dcff','Manyetik rota','Mıknatısı sürükle. İnciyi altın halkada tut. Kırmızı alan iter, mavi çeker.','Kutbu değiştir','M5 5V18a11 11 0 0 0 22 0V5H20V18a4 4 0 0 1-8 0V5ZM5 11H12M20 11H27'],
 ['Echo','#7cebd7','Ses kapıları','Basılı tutarak yüksel, bırakarak alçal. Küreyi titreşen kapıların ortasından geçir.','Basılı tut','M3 13V19M9 7V25M16 3V29M23 9V23M29 13V19'],
 ['Liquid','#77dfff','Son damla','Kabı eğmek için basılı tut. Akış sürerken bırak, bardağı altın aralıkta doldur.','Eğ ve dök','M16 3C12 10 6 14 6 20A10 10 0 0 0 26 20C26 14 20 10 16 3ZM11 20Q11 24 16 25']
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
const names=[['İlk sıçrama','Ters dönüş','Dar yörünge'],['İlk çarpışma','Yüksek yay','Hassas vuruş'],['Çekim','Ters alan','Denge'],['İlk nefes','Derin ses','Yankı'],['İlk ölçü','Yarım kadeh','İnce ayar']];
function reset(n=0){
 held=false;s={n,t:0,x:90,y:265,vx:0,vy:0,a:0,flight:false,trail:[],pull:0,age:0,mx:128,my:208,sign:n===1?-1:1,charge:0,gate:370,count:0,run:false,tilt:0,drops:[],amount:0,win:0,msg:'',until:0};
 if(m===0){s.home=n%2?[257,105]:[103,333];s.dest=n%2?[103,333]:[257,105];s.a=n%2?0:Math.PI}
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
alt.onclick=()=>{if(paused){paused=false;reset(s.n)}else if(s.done)select((m+1)%5);else if(m===3)listen();else reset(s.n)};
function hint(msg){s.msg=msg;s.until=s.t+1.25;note.textContent=msg}
function win(){if(s.win)return;s.win=1;tone(523);hint('✦　'+names[m][s.n]+' tamamlandı')}
function press(){
 unlock();if(paused){pause();return}if(s.done){reset();return}if(s.win)return;
 held=true;
 if(m===0&&!s.flight){s.flight=true;s.age=0;const d=s.n===1?-1:1;s.vx=-sin(s.a)*d*203;s.vy=cos(s.a)*d*203;tone(247)}
 if(m===2){s.run=true;s.sign*=-1;ui();tone(s.sign>0?492:311)}
 if(m===3)s.run=true
}
function release(){if(held&&m===1&&!s.run&&s.pull>.04){s.run=true;s.age=0}held=false}
act.onpointerdown=e=>{s.pointer=e.pointerId;act.setPointerCapture(e.pointerId);press()};
act.onpointerup=act.onpointercancel=act.onlostpointercapture=release;
function drag(e){
 const r=canvas.getBoundingClientRect(),z=min(r.width/360,r.height/450);
 const x=(e.clientX-r.left-r.width/2)/z+180,y=(e.clientY-r.top-r.height/2)/z+225;
 if(m===2){s.run=true;s.mx=clamp(x,25,335);s.my=clamp(y,28,420)}
 if(m===1&&!s.run)s.pull=clamp((s.start-x)/84,0,1.12)
}
canvas.onpointerdown=e=>{
 if(paused||s.done||s.win)return;
 canvas.setPointerCapture(e.pointerId);unlock();held=true;
 if(m===0||m===3)press();
 const r=canvas.getBoundingClientRect();s.start=(e.clientX-r.left-r.width/2)/min(r.width/360,r.height/450)+180;
 drag(e)
};
canvas.onpointermove=e=>{if(held&&canvas.hasPointerCapture(e.pointerId))drag(e)};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=release;
const targets=[[260,120],[226,350],[270,210]],angles=[.47,.91,.68],fills=[.36,.62,.48];
function echoY(){return [[111,281,152],[310,122,270,176],[95,249,130,305,180]][s.n][s.count]}
function step(dt,power){
 if(s.done)return;s.t+=dt;
 if(s.win){s.win-=dt;if(s.win<=0){if(s.n===2){s.done=true;stopMic();ui()}else reset(s.n+1)}return}
 if(s.msg&&s.t>s.until){s.msg='';ui()}
 const n=s.n;
 if(m===0){
 if(!s.flight){
 s.a+=dt*(n===1?-1:1)*(1+n*.22);s.x=s.home[0]+83*cos(s.a);s.y=s.home[1]+83*sin(s.a)
 }else{
 s.age+=dt;const dx=s.dest[0]-s.x,dy=s.dest[1]-s.y,r=hypot(dx,dy);
 if(r<61-n*7){win();return}
 const k=115000/(r*r*r);
 s.vx+=dx*k*dt;s.vy+=dy*k*dt;s.x+=dt*s.vx;s.y+=dt*s.vy;
 if(s.age>2.25||s.x<0||s.x>360||s.y<0||s.y>450){s.flight=false;s.trail=[];hint('Yolu hedefe çevirip tekrar dene')}
 }
 }
 if(m===1){
 if(!s.run&&held&&s.pointer!=null&&act.hasPointerCapture(s.pointer))s.pull=min(1.12,s.pull+dt*.73);
 if(s.run){
 const old=s.age;s.age+=dt;
 if(old<.44&&s.age>=.44)tone(319+180*s.pull);
 if(s.age>=1.42){
 const d=s.pull-angles[n];s.run=false;s.pull=0;
 if(abs(d)<.14-n*.025)win();else hint(d<0?'Biraz daha fazla ger':'Daha az ger')
 }
 }
 }
 if(m===2){
 if(!s.run)return;
 const dx=s.mx-s.x,dy=s.my-s.y,d=max(40,hypot(dx,dy)),force=s.sign*min(520,2100000/(d*d));
 s.vx+=(force*dx/d-3.8*s.vx)*dt;s.vy+=(force*dy/d-3.8*s.vy)*dt;
 s.x=clamp(s.x+s.vx*dt,16,344);s.y=clamp(s.y+s.vy*dt,16,434);
 const [x,y]=targets[n];
 s.charge=clamp(s.charge+dt*(hypot(x-s.x,y-s.y)<35-5*n?1:-1.8),0,1);
 if(s.charge>=.8)win()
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
 s.tilt=clamp(s.tilt+dt*(held?1.25:-2.6),0,1);
 if(s.tilt>.35){
 s.charge+=dt*(s.tilt-.35)*65;
 if(s.charge>=1){s.charge--;s.drops.push({x:165,y:147,v:0,u:67+65*s.tilt})}
 }
 for(const q of s.drops){q.v+=dt*724;q.y+=q.v*dt;q.x+=q.u*dt}
 s.drops=s.drops.filter(q=>{if(q.y<397-115*s.amount)return true;s.amount+=.009;if(Math.round(s.amount*1000)%45===0)tone(410+s.amount*420,.018);return false});
 const tol=.085-n*.02;
 if(s.amount>fills[n]+tol){reset(n);hint('Taştı · Biraz daha erken bırak');return}
 if(!held&&!s.drops.length&&s.tilt===0&&abs(s.amount-fills[n])<=tol)win()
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
 const [x,y]=s.home,[X,Y]=s.dest,R=61-n*7;
 ellipse(x,y,83,83,tint,.57);ellipse(X,Y,R,R,'#ffde95',.94,1.6);
 for(const [u,v,r,col] of [[x,y,54,tint],[X,Y,32,'#ffbaae']]){
 pearl(u,v,r,col);ellipse(u,v,r*1.38,r*.37,col,.76,2,-.39,0,Math.PI);ellipse(u,v,r*1.55,r*.43,'#fff',.55,.7,-.39,0,Math.PI)}
 if(!s.flight){
 const d=n===1?-1:1,dx=-sin(s.a)*d,dy=cos(s.a)*d;
 const good=(X-s.x)*dx+(Y-s.y)*dy>0&&abs((X-s.x)*dy-(Y-s.y)*dx)<R;
 for(let i=1;i<23;i++)disc(s.x+dx*i*13,s.y+dy*i*13,good?2:1.25,good?'#ffda82':'#fff',1-i/25);
 if(good)glow(X,Y,R,'#ffdf95',.45)
 }
 s.trail.push([s.x,s.y]);if(s.trail.length>22)s.trail.shift();
 s.trail.forEach(([u,v],i)=>disc(u,v,i*.26,tint,i/28));pearl(s.x,s.y,9,'#fff5cb')
 }
 if(m===1){
 c.save();c.translate(27,54);c.scale(.85,.85);
 const L=116,a=angles[n],w=.14-n*.025;
 const arc=(r,col,b)=>ellipse(260,97,r,r,col,.86,b,0,Math.PI/2-a-w,Math.PI/2-a+w);
 line(66,96,294,96,tint,.8,3);arc(L,'#ffd680',9);arc(L,'#fff',2);
 ellipse(260,97,L,L,tint,.35,1,0,.53,Math.PI/2);
 for(let j=0;j<5;j++){
 const origin=100+j*40;
 let theta=j===0?-s.pull:0;
 if(s.run)theta=j===0?-s.pull*max(0,cos(min(.44,s.age)*Math.PI/.88)):j===4?s.pull*sin(max(0,s.age-.44)*Math.PI/.98):0;
 const x=origin+L*sin(theta),y=97+L*cos(theta);
 line(origin,97,x,y,tint,.8);pearl(x,y,20,j===4?'#ffdc90':tint);
 if(s.run)glow(x,y,42,'#ffba68',max(0,1-abs(s.age-.44-j*.018)*11))
 }
 for(let j=0;j<38;j++)line(66+j*6,350,66+j*6,350-(j%5?8:18),j/37<s.pull/1.12?tint:'#61505d',1,2);
 line(66+(a-w)*198,362,66+(a+w)*198,362,'#ffd785',1,3);c.restore()
 }
 if(m===2){
 const [u,v]=targets[n],col=s.sign===1?tint:'#ff7d80';
 const angle=Math.atan2(s.y-s.my,s.x-s.mx),d=hypot(s.y-s.my,s.x-s.mx);
 c.save();c.translate(s.mx,s.my);c.rotate(angle);
 for(let j=-6;j<=6;j++){
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(d*.2,j*32,d*.8,j*32,d,0);c.globalAlpha=.31;c.strokeStyle=col;c.lineWidth=.9;c.stroke()
 }c.restore();
 ellipse(u,v,35-5*n,35-5*n,'#ffdd85',.92,2);ellipse(u,v,42,42,'#ffecbd',1,4,0,0,tau*s.charge/.8);
 for(let j=1;j<=4;j++)ellipse(s.mx,s.my,24+16*j,24+16*j,col,.27);
 pearl(s.mx,s.my,23,col);ellipse(s.mx,s.my,32,32,col,.9,4,t,t*.0,4.6);
 pearl(s.x,s.y,11,'#ffe6cd')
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
 const a=s.tilt*.93;c.save();c.translate(165,147);c.rotate(a);
 c.beginPath();c.arc(-67,0,67,0,Math.PI);c.closePath();c.fillStyle='#a8eaff22';c.globalAlpha=1;c.fill();c.save();c.clip();c.rotate(-a);
 c.fillStyle='#2bdee599';c.fillRect(-220,max(0,26-a*75),320,180);c.restore();
 ellipse(-67,0,67,67,'#b9efff',.92,2,0,0,Math.PI);ellipse(-67,0,67,10,'#fff',.82,1.4);c.restore();
 for(const q of s.drops){glow(q.x,q.y,11,tint,.48);disc(q.x,q.y,4,tint);disc(q.x-1,q.y-1,1.6,'white')}
 const y=397-115*s.amount;
 c.fillStyle='#33dbff65';c.globalAlpha=1;c.fillRect(161,y,118,397-y);
 ellipse(220,y,59,6,tint,1,1.6);ellipse(220,280,60,10,'#bdefff',.73,2);
 for(const x of [160,280])line(x,280,x,397,'#defaff',.86,2);ellipse(220,397,60,9,'#bbf8ff',.9,2,0,0,Math.PI);
 const r=397-fills[n]*115;line(151,r,289,r,'#ffc359',.34,230*(.085-n*.02));line(151,r,289,r,'#ffde96',1,2)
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

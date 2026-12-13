import { randomStream } from '../core/physics.js';
import { clamp } from '../core/input.js';

const tau=Math.PI*2, sin=Math.sin, cos=Math.cos;
const rng=randomStream(441);
const dust=Array.from({length:165},()=>[rng(),rng(),rng(),rng()*tau]);
const spectrum=['#ff817f','#ffae78','#ffe496','#79ffdb','#83cfff','#9395ff','#d79dff'];
function stops(gradient,colors) {
  colors.forEach((v,i)=>gradient.addColorStop(i/(colors.length-1),v));
  return gradient;
}
function fade(c,x,y,u,v,...colors) {
  return stops(c.createLinearGradient(x,y,u,v),colors);
}
function path(c,points,fill,stroke,w=1) {
  c.beginPath();
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  if(fill){ c.closePath(); c.fillStyle=fill; c.fill(); }
  if(stroke) { c.strokeStyle=stroke; c.lineWidth=w; c.stroke(); }
}
function disc(c,x,y,r,fill,stroke,w=1,start=0,end=tau) {
  c.beginPath();c.arc(x,y,r,start,end);
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
}
function glow(c,x,y,rx,ry,color,alpha=1) {
  c.save();
  c.translate(x,y);c.scale(rx,ry);
  c.globalAlpha*=alpha;
  const g=stops(c.createRadialGradient(0,0,0,0,0,1),[color+'ee',color+'66',color+'15',color+'00']);
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function glint(c,x,y,size,tint='#fff7df') {
  c.save();c.translate(x,y);c.scale(size,size);
  c.fillStyle=tint;c.beginPath();
  c.moveTo(0,-1.3);
  for(let j=0;j<4;j++) {
    c.quadraticCurveTo(0,0,j%2 ? 1.3 : .84,0);
    c.rotate(Math.PI/2);
  }
  c.fill();c.restore();
}
function specks(c,w,h,t) {
  c.save();
  for (const [u,v,r,k] of dust) {
    let x=(u-.5)*w, y=((v+t*.003*(.6+r))%1-.5)*h;
    c.globalAlpha=(.47+.25*sin(k+t))*Math.min(1,(h/2-Math.abs(y))*.031);
    if (r>.962) glint(c,x,y,2.7+r,'#fff4ce');
    else disc(c,x,y,.3+1.13*r*r,r>.88?'#ffe1b9':'#cec9f5');
  }
  c.restore();
}
function shaft(c,x,y,angle,len,color,wide,divergence,alpha) {
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha*=alpha;
  const g=fade(c,0,0,len,0,color+'ff',color+'c0',color+'62',color+'00');
  path(c,[0,-wide,len,-wide-divergence,len,wide+divergence,0,wide],g);
  c.restore();
}
// Glass geometry in local prism units. Distinct faces, bevels and internal reflections.
function prism(c,t,beams=true) {
  c.save();c.lineJoin='round';
  const pulse=sin(t*1.3);
  const A=[-11,-105], B=[-118,77], C=[91,77], D=[19,-114], E=[123,54];
  glow(c,-25,17,210,165,'#ff9957',.14);
  glow(c,39,10,157,138,'#b987ff',.14);
  path(c,[...A,...D,...E,...C],fade(c,0,-98,87,63,'#fff5d6','#b09cbd','#4a466b','#ffcd9c','#7371bc'),'#ffebd5',1.1);
  path(c,[...A,...D,-85,56,...B],fade(c,-82,-62,-5,19,'#fff3df90','#ffd79c0b'));
  path(c,[...B,-85,55,...E,...C],fade(c,-90,62,85,73,'#ffd5a5','#b186bb','#ffd3b5','#a393f8'),'#f4d7eb',1.2);
  path(c,[...A,...B,...C],fade(c,-94,17,59,64,'#ffb87b','#95584d','#462c46','#201c36','#413452','#8988bb'),'#fff0d9',2);
  path(c,[-11,-90,-105,69,80,69],fade(c,0,-97,0,67,'#ffefcb','#c67b6d','#ffc69144','#422f56aa','#201c39cc'),'#ffe0b9b0',1);
  path(c,[...A,-11,-90,80,69,...C],fade(c,0,-96,70,63,'#ffffff','#ffa78390','#ffdcbb','#a77daf','#fff3ff'));
  path(c,[...B,-105,69,80,69,...C],fade(c,-112,69,91,73,'#fff9d7','#f59959','#ffd589','#fe9979','#fff0e3','#b5affe'));
  path(c,[-11,-96,-10,-82,-98,65,-110,72],fade(c,-6,0,-92,0,'#fff8ef','#fff1bd55','#fc9c53'));
  path(c,[-95,64,-6,-84,20,-32],fade(c,-48,-8,10,34,'#f8c18651','#ffb78500'));
  path(c,[11,-58,77,66,-39,65],fade(c,57,34,-7,55,'#c7a6ff42','#e4b3ff00'));
  path(c,[...D,15,-97,108,56,...E],fade(c,11,-110,126,60,'#fff9c5','#ffb56a','#fef1d288','#e39ab6','#e4ffff'));
  path(c,[12,-80,-66,54,97,55],null,'#ffc6a659',.9);
  path(c,[-105,69,-85,55,104,55,80,69],null,'#fff3cc66',1.3);
  path(c,[...C,...E,...D,...A,...B,...C],null,'#fff4d9',1.4);
  path(c,[-9,-98,88,74,-114,74,-10,-101],null,'#fffff899',.9);
  c.globalCompositeOperation='lighter';
  if(beams){
    const entry=-7+1.7*pulse, exit=7+2*pulse;
    const mid=Math.atan2(exit-entry,110);
    shaft(c,-68,entry,Math.PI+.116,480,'#ffad65',12,17,.09);
    shaft(c,-68,entry,Math.PI+.116,480,'#ffbb7c',4,8,.34);
    shaft(c,-68,entry,Math.PI+.116,480,'#ffe2ac',2,2,.76);
    shaft(c,-68,entry,Math.PI+.116,480,'#fffeef',1,1,1);
    shaft(c,-68,entry,mid,143,'#ffc591',7,7,.34);
    path(c,[-68,entry,51,exit],null,'#fff7db',2.3);
    for(let i=0;i<7;i++){
      const a=-.31+i*.115+.021*sin(t*.81);
      const color=spectrum[i];
      shaft(c,49,exit,a,415,color,3,35,.16);
      shaft(c,49,exit,a,420,color,1,19,.27);
      shaft(c,49,exit,a,399,color,.85,6,.57);
      shaft(c,49,exit,a,400,color,.45,1,.53);
      for(let j=0;j<7;j++) {
        let d=(j*43+16*t+i*85)%301;
        disc(c,49+d*cos(a),exit+d*sin(a)+3*sin(i*j),.8,color+'90');
      }
    }
    glow(c,-68,entry,63,55,'#ff8c43',.86);
    glow(c,-68,entry,26,19,'#fff8b7',1);
    glow(c,52,exit,50,42,'#ffc7ab',.81);
    glow(c,52,exit,18,16,'#fff8e9',1);
    glint(c,-68,entry,15);
  }
  glow(c,-10,-104,49,46,'#ffae69',.65);
  glow(c,-107,72,42,34,'#ff9549',.5);
  glow(c,88,73,36,35,'#d6b0ff',.39);
  glint(c,-10,-104,7+pulse*2);glint(c,89,76,6);glint(c,-115,76,5);
  c.restore();
}

function other(c,id,t,tone) {
  c.save();
  glow(c,0,0,174,155,tone,.21);
  if(id===1) {
    c.rotate(-.34);c.scale(1,.43);
    for(let i=0;i<6;i++)disc(c,0,0,66+i*16,null,tone+'70',1.6);
    c.scale(1,1/.43);
    const ball=(x,y,r,color)=>disc(c,x,y,r,stops(c.createRadialGradient(x-r*.41,y-r*.55,1,x,y,r),['#ffffff',color,'#514792','#231f43']));
    ball(0,-7,55,tone);
    const x=114*cos(t), y=49*sin(t);

    glow(c,x,y,31,31,tone);
    ball(x,y,12,tone);
  }else if(id===2) {
    c.rotate(-.42);
    let x=43+22*sin(t*2);
    for(let i=0;i<25;i++){
      let y=sin(i*42)*42;
      path(c,[x-190+cos(i)*42,y,x,y],null,fade(c,x-155,0,x,0,tone+'00',tone+'b0'),1+i%4);
    }
    glow(c,x,0,90,90,tone,.66);
    disc(c,x,0,43,stops(c.createRadialGradient(x+9,-16,0,x,0,44),['#fff5de',tone,'#ed655d']));
  }else if(id===3) {
    c.rotate(-.52);
    for(let s of [-1,1]) {
      const x=s*(69+10*sin(t*1.2)),color=s<0?tone:'#ff97b7';
      for(let i=0;i<5;i++)disc(c,x,0,40+14*i,null,color+'5c',1.4);
      glow(c,x,0,64,64,color,.64);disc(c,x,0,33,color);
      path(c,[x-12,0,x+12,0],null,'#362b50',4);
      if(s>0)path(c,[x,-12,x,12],null,'#362b50',4);
    }
  }else{
    c.lineCap='round';
    for(let i=-16;i<=16;i++){
      const h=8+Math.pow(cos(i*.22-t*1.5),2)*(100-Math.abs(i)*5);
      path(c,[i*9,h,i*9,-h],null,fade(c,0,-h,0,h,'#fff0d6',tone,'#9373c8'),5);
    }
  }
  c.restore();
}
export function heroArt(c,w,h,t,id,tone) {
  c.save();c.translate(w/2,h*.5);
  specks(c,w,h,t);
  const scale=Math.min(w/425,h/334,1.27);
  c.scale(scale,scale);
  glow(c,0,0,305,174,tone,.10);
  const bob=4*sin(t*1.1);
  glow(c,0,114,139,13,tone,.14+bob*.005);
  glow(c,0,114,86,3,tone,.25);
  c.translate(0,bob);
  if(id===0)prism(c,t);
  else other(c,id,t,tone);
  c.restore();
}

function jewel(c,x,y,r,tint,light) {
  c.save();c.translate(x,y);
  glow(c,0,0,r*3.5,r*3.5,tint,.5+light*.5);
  c.scale(r/16,r/16);
  path(c,[0,-22,16,0,0,22,-16,0],fade(c,-16,-6,16,9,'#fffeef',tint,'#fffcf6',tint),'#fff8ea',1.3);
  path(c,[0,-21,0,4,-15,0],'#ffffff77');
  path(c,[0,4,15,0,0,21],'#25164470');
  path(c,[-16,0,0,4,16,0,0,-22,0,22],null,'#ffffffb0',.8);
  glint(c,0,-21,5);
  c.restore();
}
export function boardArt(c,w,h,g,t,bursts,calm) {
  c.save();c.translate(w/2,h/2);
  specks(c,w,h,t);
  const k=Math.min(w/390,h/390,1.5);
  c.scale(k,k);
  c.translate(0,124);
  const radius=v=>80+211*v;
  const r=radius(g.wave.x),target=radius(g.target);
  const a=g.angle, x=target*sin(a), y=-target*cos(a);
  const tint=['#ffcb88','#a3e5ff','#ff9fb1','#a8ffdd','#c6adff'][g.hits%5];
  const wave=g.lock && !g.cooldown?tint:'#ffd39c';
  glow(c,0,0,200,96,'#ff986a',.17);
  const arc=(size,col,lw,start=-1.39,end=1.39)=>disc(c,0,0,size,null,col,lw,-Math.PI/2+start,-Math.PI/2+end);
  for(let i=0;i<=5;i++)arc(radius(i/5),'#fcdaff12',1);
  for(let i=-30;i<=30;i++){
    const d=i*.041,depth=i%5===0?8:3;
    path(c,[sin(d)*296,-cos(d)*296,sin(d)*(296+depth),-cos(d)*(296+depth)],null,'#eee4ff42',1);
  }
  if(!g.cooldown) {
    arc(target,tint+'46',1.2,-1.18,1.18);
    arc(target,tint+'23',g.tolerance*422,a-.16,a+.16);
    path(c,[0,0,x,y],null,tint+'45',1);
  }
  const light=c.createRadialGradient(0,0,0,0,0,r);
  for(let [fraction,alpha] of [[0,'52'],[.56,'06'],[.84,'11'],[.974,'37'],[1,'77']])light.addColorStop(fraction,wave+alpha);
  c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-Math.PI+.18,-.18);c.fillStyle=light;c.fill();
  arc(r,wave+'16',15);arc(r,wave+'4a',6);arc(r,wave,2);
  const p=r*sin(a),q=-r*cos(a);
  if(!g.cooldown){
    for(let j=-3;j<=3;j++){
      let u=a+j*.016;
      path(c,[0,0,r*sin(u),-r*cos(u)],null,fade(c,0,0,p,q,'#fff4cfaa',spectrum[j+3]+'8a'),j===0?3:1.6);
    }
    glow(c,p,q,26,26,wave);glint(c,p,q,9);
    if(Number.isFinite(g.limit)) {
      disc(c,x,y,34,null,'#ffffff23',2);
      disc(c,x,y,34,null,tint,2,-Math.PI/2,-Math.PI/2+tau*clamp(1-g.age/g.limit));
    }
    jewel(c,x,y,14+g.charge*3+(calm?0:sin(t*3)*.7),tint,g.charge);
    if(g.charge>0)disc(c,x,y,26,null,'white',3,-Math.PI/2,-Math.PI/2+tau*g.charge);
  }
  c.save();c.scale(.31,.31);prism(c,t,false);c.restore();
  glow(c,0,-27,32,32,wave,.69);
  for (const b of bursts) {
    const f=clamp((g.time-b.at)/.8),u=1-(1-f)**3;
    const bx=radius(b.target)*sin(b.a), by=-radius(b.target)*cos(b.a);
    c.save();c.globalAlpha=1-f;
    if(!calm) {
      disc(c,bx,by,22+52*u,null,b.tint,1.5);
      for(let i=0;i<24;i++) {
        const angle=i*2.4,sz=18+(i*19)%60;
        glint(c,bx+u*sz*sin(angle),by+u*sz*cos(angle),2+i%4,b.tint);
      }
    }
    c.fillStyle=b.tint;c.textAlign='center';c.font='700 24px Manrope, sans-serif';
    c.fillText(b.label,bx,by-20*u+6);c.restore();
  }
  c.restore();
}

export function canvasSurface(canvas) {
  const c=canvas.getContext('2d');
  let width,height;
  const resize=()=>{
    const box=canvas.getBoundingClientRect();
    const scale=Math.min(2,window.devicePixelRatio||1);
    width=box.width;height=box.height;
    canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    c.setTransform(scale,0,0,scale,0,0);
  };
  new ResizeObserver(resize).observe(canvas);
  resize();
  return (draw,...args)=>{
    if(!width||!height)resize();
    c.clearRect(0,0,width,height);
    draw(c,width,height,...args);
  };
}

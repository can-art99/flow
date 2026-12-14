import {trace,mirrors,emitters} from '../modes/prism.mjs';
export const memoryPoints=[[61,321],[180,99],[299,321]];
const colors=['#ff555f','#ffb139','#cf73ff'];
export function paint(ctx,g,texture,reduced){
  const w=ctx.canvas.width,h=ctx.canvas.height,z=Math.min(w/360,h/500);
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);
  ctx.setTransform(z,0,0,z,w/2-180*z,h/2-250*z);
  const t=reduced?0:g.t;
  function glow(x,y,r,c,a){
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,c);grad.addColorStop(1,c+'00');
    ctx.fillStyle=grad;ctx.globalAlpha=a;
    ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  function line(x,y,u,v,c,b,a){
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);
    ctx.strokeStyle=c;ctx.lineWidth=b;ctx.globalAlpha=a;ctx.stroke();
  }
  function ray(x,y,u,v,c,a){
    for(const [b,o] of [[18,.055],[9,.12],[4,.32],[2,.92]])line(x,y,u,v,c,b,o*a);
    line(x,y,u,v,'#fff8da',1.05,a);
  }
  function ring(x,y,r,c,a,amount=1,b=1){
    ctx.beginPath();ctx.arc(x,y,r,-Math.PI/2,Math.PI*(amount*2-.5));
    ctx.strokeStyle=c;ctx.globalAlpha=a;ctx.lineWidth=b;ctx.stroke();
  }
  ctx.globalCompositeOperation='lighter';
  glow(182,296,235,'#712153',.42);glow(48,427,125,'#cf4824',.2);
  for(let j=0;j<84;j++){
    const x=(j*137.51)%370,y=530-((j*73+t*(3+j%6))%550);
    ctx.fillStyle=j%2?'#ffdaa2':'#efa0df';ctx.globalAlpha=.35+.24*Math.sin(j+t);
    ctx.fillRect(x,y,j%3?.8:1.45,1.12);
  }
  if(g.n>1){
    const core=(x,y,r)=>{
      if(texture.naturalWidth){
        ctx.save();ctx.translate(x,y);ctx.rotate(g.n===2?(g.level-.5)*1.9:t*.11);
        ctx.globalAlpha=.95;ctx.drawImage(texture,-r,-r,2*r,2*r);ctx.restore();
      }
      glow(x,y,r*.74,colors[(g.n-2)%3],.32);
    };
    function gem(x,y,j,on){
      const c=colors[j];
      glow(x,y,on?80:44,c,on?.96:.37);
      ring(x,y,32,c,on?.98:.4,1,on?2:1);
      for(let k=0;k<4;k++){
        const path=[[0,-24],[17,0],[0,24],[-17,0],[0,-24]];
        ctx.beginPath();ctx.moveTo(x-4,y+2);
        for(const [u,v] of path.slice(k,k+2))ctx.lineTo(x+u,y+v);
        ctx.closePath();ctx.fillStyle=k%2?c:'#fff2ea';ctx.globalAlpha=on?.92:.55;ctx.fill();
        ctx.strokeStyle='#ffebd5';ctx.lineWidth=.8;ctx.stroke();
      }
      if(on)glow(x,y,24,'#fffce9',1);
    }
    if(g.n===5){
      const x=g.surface,y=205;
      const water=ctx.createLinearGradient(0,y,0,485);
      water.addColorStop(0,'#2fbfc9');water.addColorStop(1,'#050925');
      ctx.globalAlpha=.23;ctx.fillStyle=water;ctx.fillRect(-120,y,600,280);
      for(let k=0;k<7;k++){
        ctx.beginPath();
        for(let u=-100;u<468;u+=4)ctx.lineTo(u,y+k*3+Math.sin(t*1.35+u*.046+k*.42)*(2+k*.7));
        ctx.strokeStyle='#a1ffee';ctx.lineWidth=1;ctx.globalAlpha=.55/(1+k*.5);ctx.stroke();
      }
      for(let k=0;k<24;k++)ring(k*59%360,476-(k*103+t*12)%240,1+k%4,'#7ce9ff',.28);
      core(180,53,43);
      for(let k=-5;k<6;k++)line(x,205+k*13,x,211+k*13,'#cbfff8',1,.52);
      ray(180,53,x,y,'#ffd096',1);ray(x,y,g.landing,408,'#6efbfa',1);
      glow(x,y,32,'#8fffea',.83);ring(x,y,13,'#ffffff',.88);
      g.plan.forEach(([j,u],k)=>gem(u,408,j,k<g.i||k===g.i&&g.lock));
      ring(g.target[1],408,39,'#ffffff',.74);
      ring(g.target[1],408,39,'#94fff4',1,g.fill,4);
    }
    if(g.n===6){
      const rgb=['#302939','#ff4b61','#48ff91','#ffe349','#448bff','#ff63ff','#50ffff','#ffffff'];
      const goal=rgb[g.target[1]],mix=rgb[g.bits];
      core(180,229,85);
      ring(180,79,42,goal,.88);glow(180,79,68,goal,.66);
      ctx.fillStyle=goal;ctx.globalAlpha=1;ctx.beginPath();ctx.arc(180,79,23,0,7);ctx.fill();
      if(g.bits)ray(180,228,180,120,mix,1);
      glow(180,230,42,mix,1);ring(180,230,29,mix,1,1,6);
      ring(180,79,47,'#fff8dd',1,g.fill,3);
      emitters.forEach(([u,v],k)=>{
        const on=g.bits&(1<<k),c=rgb[1<<k];
        ray(u,v,180,230,c,on?.95:.08);glow(u,v,54,c,on?.85:.31);
        ring(u,v,32,c,.94,1,on?4:1);ring(u,v,22,c,.76,1,3);
        ctx.fillStyle='#fff';ctx.globalAlpha=1;ctx.font='bold 16px system-ui';ctx.textAlign='center';ctx.fillText(['K','Y','M'][k],u,v+6);
      });
    }
    if(g.n===7){
      const {points}=trace(g.bits);
      for(let k=1;k<points.length;k++){
        const a=points[k-1],b=points[k],f=(t*.77)%1;
        ray(...a,...b,'#ffac56',1);
        glow(a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),12,'#ffdf89',1);
      }
      gem(82,32,1,g.lock);
      mirrors.forEach(([u,v],k)=>{
        const d=g.bits&(1<<k)?25:-25;
        ring(u,v,42,'#cfb6ff',.46);glow(u,v,48,'#8858ff',.47);
        line(u-25,v-d,u+25,v+d,'#809dff',10,.72);
        line(u-25,v-d-2,u+25,v+d-2,'#fffaff',3,1);
        for(const j of [-1,1])glow(u+25*j,v+d*j,13,'#ffc6ff',1);
      });
      glow(4,405,50,'#ff914c',.94);ring(82,32,38,'#fff',1,g.fill,3);
    }
    if(g.n===2){
      const polar=v=>[180+201*Math.sin((v-.5)*1.99),295-201*Math.cos((v-.5)*1.99)];
      core(180,295,113);ray(37,532,180,295,'#ffb874',1);
      line(180-65*Math.cos(g.level-.5),295-65*Math.sin(g.level-.5),180+65*Math.cos(g.level-.5),295+65*Math.sin(g.level-.5),'#fff3be',3,.88);
      const [u,v]=polar(g.level);
      ray(180,295,u,v,'#ffdfb1',1);glow(u,v,13,'#fff7bf',1);
      g.plan.forEach(([j,val],k)=>{
        const [x,y]=polar(g.i===k?g.energy:val);
        gem(x,y,j,g.i>k||g.i===k&&g.lock);
        if(k===g.i){ring(x,y,39,'#fff3e0',.78);ring(x,y,39,colors[j],1,g.fill,4)}
      });
    }
    if(g.n===3){
      core(180,243,84);
      for(let j=0;j<3;j++){
        const [x,y]=memoryPoints[j],on=g.cue===j||g.wait&&g.target[0]===j;
        if(on)ray(180,243,x,y,colors[j],1);
        gem(x,y,j,on);
        ctx.globalAlpha=.9;ctx.fillStyle='#ffefea';ctx.font='14px system-ui';ctx.textAlign='center';ctx.fillText(j+1,x,y+53);
      }
      g.plan.forEach(([j],k)=>ring(135+k*30,442,6,k<g.i?colors[j]:'#fff3dd',k<g.i?1:.48,1,k<g.i?6:1));
    }
    if(g.n===4){
      const r=42+g.phase*150;
      core(180,238,65);
      for(let j=0;j<3;j++){
        const a=j*Math.PI*2/3,x=180+138*Math.sin(a),y=238-138*Math.cos(a);
        if(j<g.i||g.wait&&j===g.i)ray(x,y,180,238,colors[j],1);
        gem(x,y,j,j<g.i||g.i===j&&(g.aligned||g.wait));
      }
      ring(180,238,138,'#ffe7bd',.43,1,2);
      ring(180,238,r,colors[g.i],.24,1,10);
      ring(180,238,r,g.aligned?'#fff':colors[g.i],.98,1,2.5);
      glow(180,238,46+g.i*19,'#ffbb65',.45+g.i*.2);
    }
    if(g.fail)glow(180,240,170,'#ff3159',g.fail);
  }else{
  const cx=172,cy=264+Math.sin(t)*3;
  ray(-125,642,cx,cy,'#ff913b',.48+g.level*.5);
  if(texture.naturalWidth){
    ctx.save();ctx.translate(193,cy+48);ctx.rotate(-.28+.25*(g.level-.5));
    ctx.globalAlpha=.62+.32*g.level;ctx.drawImage(texture,-148,-148,296,296);ctx.restore();
  }else for(const r of [78,87,93])ring(cx,cy,r,'#feb678',.52);
  glow(cx,cy,70,'#ffd698',.27+g.level*.36);
  glow(cx,cy,16,'#fff6df',1);
  for(let j=0;j<3;j++){
    const c=colors[j],a=g.target[0]===j,done=g.plan.slice(0,g.i).some(v=>v[0]===j);
    const x=[60,187,303][j],y=[115,58,123][j]+(g.n===4&&a?85*(g.target[1]-g.energy):0)+Math.sin(t*1.3+j)*2;
    const ratio=a?1+(g.lock?0:g.delta*.94):1;
    const ex=cx+(x-cx)*ratio,ey=cy+(y-cy)*ratio;
    ray(cx,cy,ex,ey,c,a||done?1:.27);
    if(a){
      glow(ex,ey,17,c,1);glow(ex,ey,6,'#ffffff',.97);
      ring(x,y,34,c,.49);ring(x,y,34,g.heat?'#ff382d':'#fff6d6',1,g.fill,3);
      if(!g.lock){
        const sign=g.delta>0?1:-1;
        const yy=y+sign*(44+Math.sin(t*4)*3);
        for(const dx of [-5,5])line(x+dx,yy-sign*4,x,yy,'#ffe9dc',1.6,.95);
      }
    }
    glow(x,y,66,c,a?.41+g.fill*.38:done?.6:.18);
    ctx.save();ctx.translate(x,y);ctx.scale(a?1.12:.86,a?1.12:.86);
    const points=[[0,-23],[17,0],[0,23],[-17,0],[0,-23]];
    for(let k=0;k<4;k++){
      const p=points[k],q=points[k+1];
      const grad=ctx.createLinearGradient(...p,...q);
      grad.addColorStop(0,k%2?c:'#fff7ef');grad.addColorStop(.5,k%2?'#481132':c);grad.addColorStop(1,k%2?'#ffeccd':'#632254');
      ctx.globalAlpha=a||done?.88:.46;ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(-5+Math.sin(t)*3,3);ctx.lineTo(...p);ctx.lineTo(...q);ctx.fill();
      line(...p,...q,'#fff4cd',1,a||done?.9:.5);
      line(...p,-5+Math.sin(t)*3,3,'#fff7f2',.7,.63);
    }
    ctx.restore();
    if(done||a&&g.wait>0){glow(x,y,16,'#fffce7',.87);line(x-20,y,x+20,y,'#ffffff',.7,.8)}
    if(a&&g.wait>0&&!reduced){
      const r=1-g.wait/.46;
      for(let k=0;k<18;k++){
        const d=k*2.4;line(x+Math.cos(d)*(24+r*41),y+Math.sin(d)*(24+r*41),x+Math.cos(d)*(28+r*41),y+Math.sin(d)*(28+r*41),c,2,1-r);
      }
    }
  }
  }
  if(g.ending){
    const f=1-g.wait/1.1;
    glow(180,240,140,'#ffb557',f);
    glow(180,240,55,'#fff8d8',f);
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,d=(j%2?54:94)*f;
      ray(180,240,180+d*Math.cos(a),240+d*Math.sin(a),'#ffe7ae',f);
    }
    if(!reduced)ring(180,240,240*f,'#ffe7c5',1-f);
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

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
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

import {clamp} from '../core/input.js';
export const orbits=[82,124,166];
export const missions=[
  {name:'İlk Yörünge',rings:[1,2,0],danger:[]},
  {name:'Kızıl Geçit',rings:[2,1,0,2],danger:[[1,2.33],[2,4.82]]},
  {name:'Gelgit',rings:[0,2,1,0,2],danger:[[1,1.95],[0,4.7]],moving:true}
];
const tau=Math.PI*2;
const gap=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));

export class Gravity {
  constructor(n=1,zen=false){
    this.n=n;this.zen=zen;
    this.angle=.48;this.r=124;this.velocity=this.time=this.hits=this.misses=0;
    this.cooldown=this.mask=this.perfect=0;
    this.done=false;this.trail=[];this.events=[];
    this.spec=missions[n-1];
    this.danger=zen?[]:this.spec.danger;
    this.stars=this.spec.rings.map((ring,i)=>this.make(ring,i,1.38+i*tau/this.spec.rings.length));
  }
  make(ring,i,a){return {i,a,ring,r:orbits[ring],taken:false}}
  step(dt,input){
    if(this.done)return;
    this.time+=dt;
    this.cooldown=Math.max(0,this.cooldown-dt);
    const drive=clamp(input,-1,1);
    this.velocity+=(drive*117-this.velocity)*(1-Math.exp(-dt*12));
    this.r=clamp(this.r+this.velocity*dt,82,166);
    if(this.r===82||this.r===166)this.velocity=0;
    // Arcade orbit: inner rings run faster. A neutral tilt brakes radial motion.
    this.angle=(this.angle+dt*1.04*Math.pow(124/this.r,1.25))%tau;
    if(!this.trail.length||this.time-this.trail[0].time>=.025){
      this.trail.unshift({a:this.angle,r:this.r,time:this.time});
      if(this.trail.length>19)this.trail.pop();
    }
    for(const [ring,a] of this.danger){
      if(!this.cooldown&&gap(a,this.angle)<.21&&Math.abs(this.r-orbits[ring])<14){
        this.misses++;this.cooldown=1.2;
        this.events.push('miss');
        if(this.misses>=3){this.done=true;return}
      }
    }
    for(let i=0;i<this.stars.length;i++){
      const star=this.stars[i];
      if(star.taken)continue;
      if(this.spec.moving)star.r=orbits[star.ring]+(star.ring===2?-1:1)*10*(1+Math.sin(this.time*1.4+i));
      const error=Math.abs(star.r-this.r);
      if(error>16||gap(this.angle,star.a)*this.r>16)continue;
      if(error<=8)this.perfect++;
      star.taken=true;this.hits++;this.events.push('hit');
      if(this.zen)this.stars[i]=this.make((star.ring+1)%3,i,star.a);
      else if(this.hits===this.stars.length){
        this.mask=1|(this.perfect===this.hits?2:0)|(this.misses===0?4:0);
        this.done=true;
      }
    }
  }
}

// Reject an absent/zero vector. Establish the neutral angle from stable samples.
export class Tilt {
  start=0;count=0;mean=0;last=null;ready=false;value=0;
  push(x,y,z,now){
    const norm=Math.hypot(x,y,z);
    if(!Number.isFinite(norm)||norm<8||norm>11.5||!Number.isFinite(now))return;
    if(this.last!==null&&(now<=this.last||now-this.last>600))return;
    this.last=now;
    if(!this.ready){
      if(!this.count||Math.abs(x-this.mean)>.38){
        this.count=0;this.start=now;this.mean=0;
      }
      this.mean+=(x-this.mean)/++this.count;
      this.ready=this.count>=10&&now-this.start>=420&&Math.abs(this.mean)<5;
    }
    const d=x-this.mean;
    this.value=Math.sign(d)*clamp((Math.abs(d)-.20)/1.85);
  }
  read(now){return this.ready&&now-this.last<=600?this.value:null}
}

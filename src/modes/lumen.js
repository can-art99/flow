import { clamp } from '../core/input.js';
import { spring, randomStream } from '../core/physics.js';

export class Lumen {
  constructor(zen=false, seed=1) {
    this.random=randomStream(seed);
    this.zen=zen;
    this.wave={x:.26,v:0};
    this.time=0;
    this.hits=0;
    this.score=0;
    this.combo=0;
    this.lives=3;
    this.done=false;
    this.events=[];
    this.next();
  }
  next() {
    const n=this.hits;
    const prev=this.target ?? .2;
    let base=n===0 ? .67 : n===1 ? .31 : .14+this.random()*.72;
    if (Math.abs(base-prev)<.245) base=prev>.5 ? .16+this.random()*.09 : .75+this.random()*.09;
    this.base=this.target=base;
    // Keep the full timer ring within a portrait field 390 units wide.
    const maxAngle=Math.asin(Math.min(.83,155/(80+211*(base+.075))));
    this.angle=n===0 ? -.39 : (.18+this.random()*(maxAngle-.18))*(n%2 ? 1 : -1);
    this.age=0;
    this.charge=0;
    this.cooldown=0;
    this.tolerance=this.zen ? .08 : Math.max(.045,.084-n*.0028);
    this.limit=(this.zen || !n) ? Infinity : Math.max(3,7.5-n*.25);
    this.lock=false;
  }
  step(dt, input) {
    if (this.done) return;
    this.time+=dt;
    spring(this.wave,input,dt);
    if(this.cooldown>0) {
      this.cooldown-=dt;
      if(this.cooldown<=0) this.next();
      return;
    }
    this.age+=dt;
    const drift= Math.min(.075,Math.max(0,this.hits-3)*.01);
    this.target=this.base+drift*Math.sin(this.age*1.6);
    const distance=Math.abs(this.wave.x-this.target);
    this.lock=distance<=this.tolerance;
    this.charge=clamp(this.charge+dt*(this.lock ? 1/.48 : -2.9));
    if(this.charge>=1) {
      this.hits++;
      this.combo=Math.min(5,this.combo+1);
      const points=10*this.combo;
      if(!this.zen) this.score+=points;
      this.events.push({type:'hit', points:this.zen ? 0 : points, combo:this.combo});
      this.cooldown=.52;
    } else if (this.age>=this.limit) {
      this.lives--;
      this.combo=0;
      this.events.push({type:'miss'});
      this.done=this.lives<=0;
      this.cooldown=.52;
    }
  }
}

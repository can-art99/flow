export const patterns=[
  [[1,.69]], [[0,.37],[2,.74]], [[2,.52],[0,.28],[1,.81]], [[0,.38],[1,.64],[2,.51]]
];
export class Prism {
  constructor(n,level=.21){
    this.n=n;this.plan=patterns[n-1];this.level=this.input=level;
    this.t=this.i=this.fill=this.heat=this.errors=this.precise=this.samples=0;
    this.wait=0;this.mask=0;this.active=false;this.lock=false;
  }
  get target(){return this.plan[Math.min(this.i,this.plan.length-1)]}
  get energy(){return this.target[1]+(this.n===4?.135*Math.sin(this.t*1.65):0)}
  get delta(){return this.level-this.energy}
  get tolerance(){return [.108,.088,.073,.093][this.n-1]}
  step(dt){
    if(this.mask)return;
    this.t+=dt;
    this.level+=(this.input-this.level)*(1-Math.exp(-22*dt));
    if(this.wait>0){
      this.wait-=dt;
      if(this.wait<=0){
        this.wait=0;this.i++;this.fill=this.heat=0;this.lock=false;
        if(this.i===this.plan.length)this.mask=1|(this.precise>=.8*this.samples?2:0)|(this.errors?0:4);
      }
      return;
    }
    if(!this.active)return;
    const d=Math.abs(this.delta);
    this.lock=d<=this.tolerance;
    if(this.lock){
      this.samples++;if(d<this.tolerance*.65)this.precise++;
      this.fill+=dt/[.56,.7,.82,1.65][this.n-1];
      if(this.fill>=1){this.fill=1;this.wait=.46}
    }else{
      if(this.fill>.02&&this.delta>0)this.heat+=dt;
      if(this.heat>.35){this.errors++;this.fill=this.heat=0}
      this.fill=Math.max(0,this.fill-dt*.32);
    }
    if(this.lock||this.delta<0)this.heat=Math.max(0,this.heat-2*dt);
  }
}

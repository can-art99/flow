export const patterns=[
 [[1,.69]],[[0,.17],[2,.83],[1,.5]],[[2],[0],[1],[0]],[[0],[1],[2]]
];
export const missions=['İlk Işık','Dönen Ayna','Işık Hafızası','Yıldızın Kalbi'];
export class Prism {
 constructor(n,level=.21){
   this.n=n;this.plan=patterns[n-1];this.level=this.input=level;
   this.t=this.i=this.fill=this.heat=this.errors=this.precise=this.samples=0;
   this.wait=this.fail=this.phase=this.lastCue=0;this.mask=0;this.active=false;this.lock=false;
   this.demo=n===3?-.75:4;
 }
 get target(){return this.plan[Math.min(this.i,this.plan.length-1)]}
 get energy(){return this.target[1]+(this.n===2&&this.i===2?.09*Math.sin(this.t*1.6):0)}
 get delta(){return this.level-this.energy}
 get tolerance(){return this.n===1?.09:.061}
 get showing(){return this.n===3&&this.demo<3.28}
 get cue(){return this.showing&&this.demo>=0&&this.demo%.82<.59?this.plan[Math.floor(this.demo/.82)][0]:-1}
 get aligned(){return Math.abs(this.phase-.64)<.095-.012*this.i}
 get ending(){return this.wait>0&&this.i===this.plan.length-1}
 tap(index){
   if(this.wait||this.mask||this.showing||this.fail)return;
   if(this.n===3||this.n===4){
     if(this.n===3?index!==this.target[0]:!this.aligned){
       this.errors++;this.fail=.55;
       if(this.n===3){this.demo=-.85;this.i=0}
       return;
     }
     this.samples++;
     if(this.n===3||Math.abs(this.phase-.64)<.05)this.precise++;
     this.hit();
   }
 }
 hit(){this.fill=1;this.wait=this.i===this.plan.length-1?1.1:.37}
 step(dt){
   if(this.mask)return;
   this.t+=dt;this.fail=Math.max(0,this.fail-dt);
   this.level+=(this.input-this.level)*(1-Math.exp(-22*dt));
   if(this.wait>0){
     this.wait-=dt;
     if(this.wait<=0){
       this.wait=0;this.i++;this.fill=this.heat=this.phase=0;this.lock=false;
       if(this.i===this.plan.length)this.mask=1|(this.precise>=.8*this.samples?2:0)|(this.errors?0:4);
     }
     return;
   }
   if(this.n===3){this.demo+=dt;return}
   if(this.n===4){this.phase=(this.phase+dt/(2.55-.38*this.i))%1;return}
   if(!this.active)return;
   const d=Math.abs(this.delta);
   this.lock=d<=this.tolerance;
   if(this.lock){
     this.samples++;if(d<this.tolerance*.65)this.precise++;
     this.fill+=dt/(this.n===1?.76:this.i===2?1.12:.55);
     if(this.fill>=1)this.hit();
   }else{
     if(this.n===1&&this.fill>.02&&this.delta>0)this.heat+=dt;
     if(this.heat>.35){this.errors++;this.fill=this.heat=0}
     this.fill=Math.max(0,this.fill-dt*.32);
   }
   if(this.lock||this.delta<0)this.heat=Math.max(0,this.heat-2*dt);
 }
}

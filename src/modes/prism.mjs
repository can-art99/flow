export const emitters=[[65,355],[180,407],[295,355]];
export const mirrors=[[82,405],[82,252],[273,252],[273,100],[82,100],[273,405]];
// Direction vectors reflect about either diagonal. Stop on exit or a repeated path.
export function trace(bits){
 let x=0,y=405,dx=1,dy=0;
 const points=[[x,y]],seen=new Set();
 for(;;){
   let dist=dx?dx>0?360-x:x:dy>0?500-y:y,index=-1;
   mirrors.forEach(([u,v],i)=>{
     const d=(u-x)*dx+(v-y)*dy;
     if((u-x)*dy===(v-y)*dx&&d>0&&d<dist){dist=d;index=i}
   });
   x+=dx*dist;y+=dy*dist;points.push([x,y]);
   if(index<0||seen.has(index+','+dx+','+dy))break;
   seen.add(index+','+dx+','+dy);
   const s=bits&(1<<index)?1:-1;
   [dx,dy]=[s*dy,s*dx];
 }
 return {points,success:x===82&&y===0};
}
export const patterns=[
 [[1,.69]],[[0,.17],[2,.83],[1,.5]],[[2],[0],[1],[0]],[[0],[1],[2]],
 [[1,277],[0,80],[2,205]],[[0,3],[2,5],[1,6],[1,7]],[[1]]
];
export const missions=['İlk Işık','Dönen Ayna','Işık Hafızası','Yıldızın Kalbi','Su Altında','Renk Örgüsü','Ayna Geçidi'];
export class Prism {
 constructor(n,level=.21){
   this.n=n;this.plan=patterns[n-1];this.level=this.input=level;
   this.t=this.i=this.fill=this.heat=this.errors=this.precise=this.samples=0;
   this.wait=this.fail=this.phase=this.lastCue=0;this.mask=0;this.active=false;this.lock=false;
   this.bits=n===7?13:0;this.moves=0;
   this.demo=n===3?-.75:4;
 }
 get surface(){return 94+172*this.level}
 get landing(){
   const a=Math.atan2(this.surface-180,152);
   return this.surface+203*Math.tan(Math.asin(Math.sin(a)/1.333));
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
   if(this.n===6||this.n===7){
     if(!Number.isInteger(index)||index<0||index>=(this.n===6?3:6))return;
     this.bits^=1<<index;this.moves++;return;
   }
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
   if(this.n>=5){
     if(this.n===5&&!this.active)return;
     const err=this.n===5?Math.abs(this.landing-this.target[1]):0;
     this.lock=this.n===5?err<16-this.i*2:this.n===6?this.bits===this.target[1]:trace(this.bits).success;
     if(this.lock){
       this.samples++;
       if(err<8)this.precise++;
       this.fill+=dt/(this.n===5?.68:.48);
       if(this.fill>=1){
         if(this.n===6&&this.moves>3||this.n===7&&this.moves>6)this.errors++;
         this.moves=0;this.hit();
       }
     }else{
       if(this.fill>.35)this.errors++;
       this.fill=0;
     }
     return;
   }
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

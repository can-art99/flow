import {Lumen} from './lumen.js';
import {spring} from '../core/physics.js';
import {clamp} from '../core/input.js';

export const names={focus:'LUMEN',trace:'Işık İzi',pulse:'Rezonans',split:'Kırılma'};
export function trialAt(hits){
  if(hits<3)return 'focus';
  if(hits<7)return ['trace','focus','pulse','trace'][hits-3];
  return ['split','trace','pulse','focus'][(hits-7)%4];
}
export function instruction(g){
  if(g.cooldown)return g.combo?'✦  Tamamlandı':'Tekrar dene';
  const arrow=g.wave.x<g.target?'→':'←';
  if(g.trial==='trace')return g.started?'İzi takip et  ·  %'+Math.round(g.charge*100):'Kristale yaklaş, sonra izle  '+arrow;
  if(g.trial==='pulse')return !g.started?'Ritmi başlatmak için tut  '+arrow:
    (g.lock?'Vuruşu bekle':'Işığı '+(arrow==='→'?'artır':'azalt')+'  '+arrow)+'  ·  '+g.part+'/3';
  if(g.trial==='split')return (g.lock?'Biraz tut':'Sıradaki kristal  '+arrow)+'  ·  '+(g.part+1)+'/3';
  return g.lock?'Biraz tut…':arrow==='→'?'Işığı artır  →':'←  Işığı azalt';
}
export class LumenTrials extends Lumen {
  next(){
    super.next();
    this.trial=trialAt(this.hits);
    this.started=false;
    this.elapsed=this.part=this.matched=this.beat=0;
    this.nodes=[];
    if(this.trial==='focus')return;
    const level=Math.min(1,Math.max(0,(this.hits-7)/24));
    this.tolerance=this.zen ? .105:.096-.022*level;
    this.limit=this.zen?Infinity:(this.trial==='trace'?10:13)-level*3;
    this.period=(this.zen?1.25:1.12)-level*.18;
    const low=this.wave.x>.5;
    this.base=this.target=low ? .29:.71;
    this.sign=low?1:-1;
    this.angle=this.sign*.33;
    this.duration=this.zen?2.2:2.0-.2*level;
    if(this.trial==='split'){
      const levels=low?[.23,.79,.5]:[.79,.23,.5];
      if(this.random()>.5)levels.push(levels.splice(1,1)[0]);
      this.nodes=levels.map((value,i)=>({value,angle:[-.57,0,.57][i]*this.sign}));
      this.activate(0);
    }
  }
  activate(i){
    this.part=i;
    this.target=this.nodes[i].value;
    this.angle=this.nodes[i].angle;
    this.charge=0;this.lock=false;
  }
  track(){
    const u=clamp(this.elapsed/this.duration);
    this.target=this.base+this.sign*.24*Math.sin(Math.PI*u)**2;
    this.angle=this.sign*(.33-.72*u);
  }
  updateTrial(dt){
    if(this.started){
      this.elapsed+=dt;
      if(this.trial==='trace')this.track();
    }
    this.lock=Math.abs(this.wave.x-this.target)<=this.tolerance;
    if(this.trial==='split'){
      this.charge=clamp(this.charge+dt*(this.lock?1/.32:-4));
      if(this.charge<1)return false;
      if(this.part===2)return true;
      this.activate(this.part+1);
      this.events.push({type:'facet'});
      return false;
    }
    if(!this.started){
      this.charge=clamp(this.charge+dt*(this.lock?1/.22:-5));
      if(this.charge>=1){
        this.started=true;this.charge=0;
        this.events.push({type:'cue'});
        if(this.trial==='pulse')this.target=1-this.target;
      }
      return false;
    }
    if(this.trial==='trace'){
      if(this.lock)this.matched+=dt;
      this.charge=clamp(this.matched/(this.duration*.75));
      if(this.elapsed+1e-8<this.duration)return false;
      if(this.matched+1e-8>=this.duration*.75)return true;
      this.started=false;this.charge=this.matched=this.elapsed=0;this.track();
      this.events.push({type:'retry'});
      return false;
    }
    // Count overlap during the last 240 ms, not a single frame at the beat.
    this.beat=clamp(this.elapsed/this.period);
    this.charge=this.beat;
    if(this.lock && this.elapsed>=this.period-.24)this.matched+=dt;
    if(this.beat===1){
      this.elapsed-=this.period;
      this.beat=this.charge=0;
      if(this.matched>=.10){
        if(++this.part===3)return true;
        this.target=1-this.target;
        this.events.push({type:'cue'});
      }else{
        this.events.push({type:'retry'});
      }
      this.matched=0;
    }
    return false;
  }
  step(dt,input){
    if(this.trial==='focus'||this.cooldown>0||this.done)return super.step(dt,input);
    this.time+=dt;this.age+=dt;
    spring(this.wave,input,dt);
    if(this.updateTrial(dt)){
      this.hits++;
      this.combo=Math.min(5,this.combo+1);
      const points=this.zen?0:10*this.combo;
      this.score+=points;
      this.events.push({type:'hit',points,combo:this.combo});
      this.cooldown=.52;
    }else if(this.age>=this.limit){
      this.lives--;this.combo=0;this.done=this.lives<=0;
      this.events.push({type:'miss'});
      this.cooldown=.52;
    }
  }
}

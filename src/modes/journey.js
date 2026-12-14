import {LumenTrials} from './lumenTrials.js';
import {spring} from '../core/physics.js';
import {clamp} from '../core/input.js';

const chapters=[
 ['İlk Işık','f'],['İkiz Parıltı','ff'],['Işık Merdiveni','fff'],
 ['İlk İz','t'],['Geri Dönüş','tt'],['Dalga','ftt'],
 ['İlk Vuruş','p'],['Yankı','pp'],['Nabız','tpp'],
 ['Üç Renk','s'],['Ters Sıra','ss'],['Tayf','sts'],
 ['İlk Ayna','m'],['Yansıma','mm'],['İki Yüz','mfm'],
 ['Geçiş','ftp'],['Prizma','smt'],['Gece Ritmi','ptms'],
 ['Şafak','smptf'],['Yıldızın Doğuşu','ftpsm']
];
const kinds={f:'focus',t:'trace',p:'pulse',s:'split',m:'mirror'};
export const stages=chapters.map(([title,sequence],i)=>({n:i+1,title,steps:[...sequence].map(code=>kinds[code])}));
export const goals={focus:'Halkayı kristalde tut',trace:'Hareketli kristali takip et',pulse:'3 vuruşu yakala',split:'3 kristali sırayla yak',mirror:'Yansıyan ışığı kristale ulaştır'};

// The incoming ray runs up to a horizontal mirror then reflects down.
export function reflection(value,angle){
  const distance=80+211*value, edge=157;
  return {x:195+distance*Math.sin(angle),y:319-(edge-Math.abs(edge-distance))*Math.cos(angle),
    mx:195+edge*Math.sin(angle),my:319-edge*Math.cos(angle)};
}
export class Journey extends LumenTrials{
  constructor(n){
    super(true,n);
    this.stage=stages[n-1];
    this.journey=true;this.zen=false;this.clean=true;
    this.samples=this.precise=this.mask=0;
    this.next();
  }
  next(){
    super.next();
    if(!this.stage)return; // Lumen constructor
    const {steps,n}=this.stage;
    this.trial=steps[this.hits];
    const flip=(this.hits+n)%2===0;
    this.sign=flip?1:-1;
    this.limit=Infinity;
    this.tolerance=Math.max(.067,.113-n*.0023);
    this.angle=this.sign*.36;
    this.nodes=[];
    this.base=this.target=flip?.26:.72;
    if(this.trial==='focus')this.base=this.target=[.63,.29,.79,.46,.68][(this.hits+n-1)%5];
    if(this.trial==='trace')this.duration=n<6?3:2.35;
    if(this.trial==='pulse')this.period=n===7?1.65:n===8?1.38:1.18;
    if(this.trial==='split'){
      const order=[[.77,.25,.5],[.24,.76,.48],[.47,.21,.78]][(n+this.hits)%3];
      this.nodes=order.map((value,i)=>({value,angle:(i-1)*.54*this.sign}));
      this.activate(0);
    }
    if(this.trial==='mirror'){
      this.angle=.52*this.sign;
      this.base=this.target=flip?.61:.84;
    }
  }
  step(dt,input){
    if(this.done)return;
    this.time+=dt;this.age+=dt;
    spring(this.wave,input,dt);
    if(this.cooldown>0){
      this.cooldown-=dt;
      if(this.cooldown<=0)this.next();
      return;
    }
    const delta=Math.abs(this.target-this.wave.x),inside=delta<=this.tolerance;
    const hold=this.trial==='focus'||this.trial==='mirror';
    if(this.lock&&!inside && (hold||this.trial==='split') && this.charge>.28)this.clean=false;
    const scoring=this.trial==='pulse'&&this.started?this.elapsed>=this.period-.24:
      this.trial==='trace'&&this.started?true:inside;
    if(scoring){
      this.samples+=dt;
      if(delta<=this.tolerance*.65)this.precise+=dt;
    }
    const before=this.events.length;
    let hit;
    if(hold){
      this.lock=inside;
      this.charge=clamp(this.charge+dt*(inside?1/.48:-3));
      hit=this.charge===1;
    }else hit=this.updateTrial(dt);
    if(this.events.length>before&&this.events.at(-1).type==='retry')this.clean=false;
    if(!hit)return;
    this.hits++;
    this.combo=Math.min(5,this.hits);
    this.events.push({type:'hit'});
    this.cooldown=.48;
    if(this.hits===this.stage.steps.length){
      this.mask=1|(this.precise>=.8*this.samples?2:0)|(this.clean?4:0);
      this.done=true;
    }
  }
}

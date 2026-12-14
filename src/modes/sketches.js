// Touch prototypes. Angles in radians, vertical positions in scene units.
export const sketches={
  momentum:[
    ['İlk İtki',[1,3,5]],
    ['Süzülüş',[1.4,4.2,5.5,2.3]],
    ['Hassas Fren',[2,3.45,5.8,1.3,4.45]]
  ],
  polar:[
    ['İki Kutup',[1,-1,1]],
    ['Çift Çekim',[-1,-1,1,-1]],
    ['Alan Değişimi',[1,-1,-1,1,-1,1]]
  ],
  echo:[
    ['İlk Nefes',[110,205,130]],
    ['Gelgit',[84,215,150,92]],
    ['Dalga Boyu',[200,100,170,78,225,148]]
  ]
};
export class Sketch {
  constructor(mode,n){
    this.mode=mode;this.n=n;
    [this.title,this.targets]=sketches[mode][n-1];
    this.i=0;this.errors=0;this.precise=0;this.mask=0;
    this.angle=0;this.v=0;this.y=150;this.pole=-1;
    this.x=312;this.held=false;this.flash=0;
    this.speed=56+12*n;this.radius=mode==='momentum'?.63-.09*n:54-6*n;
  }
  get target(){return this.targets[this.i]}
  gate(i){return this.mode==='polar'?150-73*this.targets[i]:this.targets[i]}
  press(){
    if(this.mask)return;
    if(this.mode==='momentum')this.v=Math.min(5.6,this.v+2.8);
    if(this.mode==='polar')this.pole*=-1;
    this.held=true;
  }
  release(){this.held=false}
  hit(error){
    if(error<this.radius*.55)this.precise++;
    this.flash=.42;
    if(++this.i===this.targets.length)
      this.mask=1|(this.precise>=Math.ceil(this.i*.65)?2:0)|(this.errors===0?4:0);
  }
  step(dt){
    if(this.mask)return;
    this.flash=Math.max(0,this.flash-dt);
    if(this.mode==='momentum'){
      const before=this.v;
      this.v*=Math.exp(-2.6*dt);
      this.angle+=(before-this.v)/2.6;
      const d=this.target-this.angle;
      const error=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));
      if(this.v<.38&&error<=this.radius)this.hit(error);
      else if(before>=.38&&this.v<.38)this.errors++;
      return;
    }
    if(this.mode==='polar'){
      this.v+=((150-73*this.pole-this.y)*56-12*this.v)*dt;
    }else{
      this.v+=((this.held?-105:71)-this.v)*dt*8;
    }
    this.y=Math.max(36,Math.min(264,this.y+this.v*dt));
    this.x-=this.speed*dt;
    if(this.x<=74){
      const error=Math.abs(this.gate(this.i)-this.y);
      if(error<=this.radius){
        this.hit(error);this.x+=180;
      }else{
        this.errors++;this.flash=0;this.x=254;
      }
    }
  }
}

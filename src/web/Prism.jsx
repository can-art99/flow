import React,{useEffect,useRef,useState} from 'react';
import {Prism,mirrors,emitters,missions as titles} from '../modes/prism.mjs';
import {paint,memoryPoints} from './glass.mjs';
import './prism.css';

const info=['Işığı kristale ulaştır ve halkayı doldur.','Aynayı sağa sola çevir. Beyaz halkalı kristali ışında tut.','Parlayan kristalleri sırayla izle. Sonra aynı sırayla dokun.','Genişleyen halka altın çemberle buluştuğunda dokun. Üç isabetle yıldızı uyandır.','Işının suya giriş noktasını kaydır. Kırılan ışını beyaz halkalı kristalde tut.','Kırmızı, yeşil ve mavi ışıkları dokunarak aç veya kapat. Üstteki hedef rengi oluştur.','Aynalara dokunarak yönlerini değiştir. Soldan gelen ışığı yukarıdaki kristale ulaştır.'];
export default function Glass({initial,save,next,menu,map,sound,warning,preview}){
  const canvas=useRef(null),game=useRef(null),audio=useRef(null),handler=useRef(null);
  const [pause,setPause]=useState(false),[muted,mute]=useState(!sound);
  const [hud,update]=useState({n:initial,msg:'Işığı artır →'});
  if(!game.current)game.current=new Prism(initial);
  handler.current={save,next,muted};
  function unlock(){
    try{
      if(!audio.current)audio.current=new (window.AudioContext||window.webkitAudioContext)();
      audio.current.resume().catch(()=>{});
    }catch{}
  }
  function sing(index,full){
    const a=audio.current;if(!a||handler.current.muted)return;
    const f=[392,523.25,659.25][index];
    for(const [i,k] of (full?[1,1.5,2,3.007,4.023]:[.5,1]).entries()){
      const o=a.createOscillator(),v=a.createGain(),t=a.currentTime+i*.032;
      o.frequency.value=f*k;v.gain.setValueAtTime(.0001,t);
      v.gain.exponentialRampToValueAtTime((full?.082:.035)/(i+1),t+.017);
      v.gain.exponentialRampToValueAtTime(.0001,t+(full?1.48:.34));
      o.connect(v);v.connect(a.destination);o.start(t);o.stop(t+1.6);
    }
  }
  useEffect(()=>()=>{audio.current?.close().catch(()=>{})},[]);
  useEffect(()=>{
    if(pause){audio.current?.suspend().catch(()=>{});return}
    const c=canvas.current,ctx=c.getContext('2d'),img=new Image();
    img.src='prism.webp';
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function resize(){
      const d=Math.min(2,window.devicePixelRatio||1);
      c.width=c.clientWidth*d;c.height=c.clientHeight*d;
    }
    const ro=new ResizeObserver(resize);ro.observe(c);resize();
    let last=performance.now(),frame,carry=0,key='',tone=-1000;
    function tick(now){
      const g=game.current;
      if(now-last>=1000/50){
        carry+=Math.min(.1,(now-last)/1000);last=now;
        const lock=g.lock,wait=g.wait,cue=g.cue;
        while(carry>=1/120){g.step(1/120);carry-=1/120}
        if(g.cue>=0&&g.cue!==cue)sing(g.cue,true);
        if(!lock&&g.lock&&now-tone>350){sing(g.target[0],false);tone=now}
        if(!wait&&g.wait>0)sing(g.target[0],true);
        if(g.mask){
          handler.current.save(g);
          if(g.n===7){handler.current.next();return}
          const fresh=new Prism(g.n+1,g.input);
          fresh.active=false;fresh.previous=g.mask;game.current=fresh;
        }else{
          paint(ctx,g,img,reduced);
          const msg=g.ending?['Çekirdek uyandı','Işık yön buldu','Dizi tamamlandı','✦  Yıldız doğdu','Derinlik aydınlandı','Beyaz ışık oluştu','Geçit açıldı'][g.n-1]:
            g.n>=5&&g.wait?'✦  Tamam':
            g.n===7?'Aynaları çevir · Kristale ulaş':
            g.n===6?'Işıkları karıştır · '+['Sarı','Eflatun','Camgöbeği','Beyaz'][g.i]:
            g.n===5?(g.lock?'Burada tut':'Suya giriş noktasını kaydır'):
            g.fail?(g.n===3?'Tekrar izle':'Sonraki halkayı bekle'):
            g.n===4?(g.wait?'✦  İsabet':g.aligned?'Şimdi dokun':'Halkalar çakışınca dokun'):
            g.n===3?(g.showing?'Işık sırasını izle':'Aynı sırayla kristallere dokun'):
            g.n===2?(g.wait?'✦  İsabet':g.lock?'Işını hedefte tut':'Aynayı çevir · Halkayı hedefle'):
            g.wait?'✦  Kristal yandı':g.lock?(g.n===4?'Işığı takip et':'Burada tut'):g.delta>0?'←  Işığı azalt':'Işığı artır  →';
          const fraction=Math.round(100*(g.i+g.fill)/g.plan.length);
          const prev=g.t<1.25?g.previous:0;
          const id=[msg,g.n,fraction,prev,g.i].join('/');
          if(key!==id){key=id;update({n:g.n,msg,fraction,prev,i:g.i})}
        }
      }
      frame=requestAnimationFrame(tick);
    }
    function hide(){if(document.hidden)setPause(true)}
    document.addEventListener('visibilitychange',hide);
    frame=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(frame);ro.disconnect();document.removeEventListener('visibilitychange',hide)};
  },[pause]);
  const slider=useRef(null),drag=useRef(null);
  function adjust(value){
    const g=game.current;g.active=true;g.input=Math.max(0,Math.min(1,value));
    slider.current.value=Math.round(g.input*1000);slider.current.style.setProperty('--p',g.input*100+'%');
  }
  function move(e){
    const d=drag.current;if((game.current.n>2&&game.current.n!==5)||!d||d.id!==e.pointerId)return;
    if(game.current.n===5)return adjust(d.start+(e.clientX-d.x)/(172*Math.min(canvas.current.clientWidth/360,canvas.current.clientHeight/500)));
    if(game.current.n===2)return adjust(d.start+(e.clientX-d.x)/canvas.current.clientWidth);
    adjust(d.start+(d.y-e.clientY)/Math.max(180,canvas.current.clientHeight*.62));
  }
  const g=game.current;
  return <div className={"glass mode"+hud.n}>
    <header><b>LUMEN</b>{preview&&<small>Ön izleme</small>}<button aria-label={muted?'Sesi aç':'Sesi kapat'} onClick={()=>{unlock();mute(!muted)}}>{muted?'× ♫':'♫'}</button><button aria-label="Mola" onClick={()=>setPause(true)}>❚❚</button></header>
    <div className="stripe">{Array.from({length:20},(_,j)=><i key={j} style={{'--p':(j<hud.n-1?100:j===hud.n-1?hud.fraction||0:0)+'%'}}/>)}</div>
    <div className="meta">0{hud.n} / 20　 {titles[hud.n-1]} <span>{hud.prev?'✓ '+[1,2,4].map(b=>hud.prev&b?'◆':'').join(''):(hud.i||0)+' / '+g.plan.length}</span></div>
    <canvas ref={canvas} onPointerDown={e=>{unlock();
        const live=game.current;
        if(live.n>=6){
          const b=canvas.current.getBoundingClientRect(),z=Math.min(b.width/360,b.height/500);
          const j=(live.n===6?emitters:mirrors).findIndex(([x,y])=>Math.hypot((e.clientX-b.left-b.width/2)/z+180-x,(e.clientY-b.top-b.height/2)/z+250-y)<51);
          if(j>=0&&!live.wait){live.tap(j);sing(j%3,false)}
          return;
        }
        if(live.n===4){live.tap();if(live.wait)sing(live.target[0],true);return}
        if(live.n===3){
          const b=canvas.current.getBoundingClientRect(),z=Math.min(b.width/360,b.height/500);
          const j=memoryPoints.findIndex(([x,y])=>Math.hypot((e.clientX-b.left-b.width/2)/z+180-x,(e.clientY-b.top-b.height/2)/z+250-y)<49);
          if(j>=0&&!live.showing&&!live.wait){live.tap(j);sing(j,true)}
          return;
        }
        e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,start:g.input}}}
      onPointerMove={move} onLostPointerCapture={()=>drag.current=null}/>
    <div className="message">{warning||hud.msg}</div>
    <div className="rail" style={{display:hud.n<3||hud.n===5?'flex':'none'}}><span>{hud.n===5?'←':hud.n===2?'↶':'☼'}</span><input type="range" min="0" max="1000" ref={slider} defaultValue={Math.round(g.input*1000)} style={{'--p':g.input*100+'%'}} aria-label={hud.n===5?'Giriş noktası':hud.n===2?'Ayna açısı':'Sanal parlaklık'} onPointerDown={unlock} onInput={e=>adjust(+e.target.value/1000)} /><span>{hud.n===5?'→':hud.n===2?'↷':'☀'}</span></div>
    <small>{hud.n===1?'Sanal parlaklık':hud.n===2?'Ayna açısı':hud.n===5?'Giriş noktası':hud.n===6?'Kırmızı  ·  Yeşil  ·  Mavi':hud.n===7?'Yön değiştirmek için aynaya dokun':''}</small>
    {hud.n===3&&<button disabled={g.showing||!!g.wait} onClick={()=>{unlock();g.demo=-.45;g.i=0}}>Yeniden izle</button>}
    {hud.n===4&&<button onClick={()=>{unlock();if(!g.wait){g.tap();if(g.wait)sing(g.target[0],true)}}}>✦　Işık gönder</button>}
    {pause&&<section><b>{titles[g.n-1]}</b><p>{info[g.n-1]}</p>
      <button onClick={()=>{unlock();setPause(false)}}>Devam et</button>
      <button onClick={()=>{unlock();game.current=new Prism(g.n);update({n:g.n,msg:info[g.n-1]});adjust(.21);game.current.active=false;setPause(false)}}>Baştan</button>
      <button onClick={map}>Bölümler</button><button onClick={menu}>Ana menü</button></section>}
  </div>
}

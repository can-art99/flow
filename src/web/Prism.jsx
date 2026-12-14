import React,{useEffect,useRef,useState} from 'react';
import {Prism} from '../modes/prism.mjs';
import {paint} from './glass.mjs';
import './prism.css';

const titles=['İlk Işık','İkiz Parıltı','Işık Merdiveni','İlk İz'];
export default function Glass({initial,save,next,menu,map,sound,warning}){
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
        const lock=g.lock,wait=g.wait;
        while(carry>=1/120){g.step(1/120);carry-=1/120}
        if(!lock&&g.lock&&now-tone>350){sing(g.target[0],false);tone=now}
        if(!wait&&g.wait>0)sing(g.target[0],true);
        if(g.mask){
          handler.current.save(g);
          if(g.n===4){handler.current.next();return}
          const fresh=new Prism(g.n+1,g.input);
          fresh.active=true;fresh.previous=g.mask;game.current=fresh;
        }else{
          paint(ctx,g,img,reduced);
          const msg=g.wait?'✦  Kristal yandı':g.lock?(g.n===4?'Işığı takip et':'Burada tut'):g.delta>0?'←  Işığı azalt':'Işığı artır  →';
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
    const d=drag.current;if(!d||d.id!==e.pointerId)return;
    adjust(d.start+(d.y-e.clientY)/Math.max(180,canvas.current.clientHeight*.62));
  }
  const g=game.current;
  return <div className="glass">
    <header><b>LUMEN</b><button aria-label={muted?'Sesi aç':'Sesi kapat'} onClick={()=>{unlock();mute(!muted)}}>{muted?'× ♫':'♫'}</button><button aria-label="Mola" onClick={()=>setPause(true)}>❚❚</button></header>
    <div className="stripe">{Array.from({length:20},(_,j)=><i key={j} style={{'--p':(j<hud.n-1?100:j===hud.n-1?hud.fraction||0:0)+'%'}}/>)}</div>
    <div className="meta">0{hud.n} / 20　 {titles[hud.n-1]} <span>{hud.prev?'✓ '+[1,2,4].map(b=>hud.prev&b?'◆':'').join(''):(hud.i||0)+' / '+g.plan.length}</span></div>
    <canvas ref={canvas} onPointerDown={e=>{unlock();e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:e.pointerId,y:e.clientY,start:g.input}}}
      onPointerMove={move} onLostPointerCapture={()=>drag.current=null}/>
    <div className="message">{warning||hud.msg}</div>
    <div className="rail"><span>☼</span><input type="range" min="0" max="1000" ref={slider} defaultValue={Math.round(g.input*1000)} style={{'--p':g.input*100+'%'}} aria-label="Sanal parlaklık" onPointerDown={unlock} onInput={e=>adjust(+e.target.value/1000)} /><span>☀</span></div>
    <small>Sanal parlaklık</small>
    {pause&&<section><b>{titles[g.n-1]}</b><p>{g.n===4?'Işığın ucunu hareketli kristalde tut.':'Işığı parlayan kristale ulaştır ve halka dolana kadar sabit tut.'}</p>
      <button onClick={()=>{unlock();setPause(false)}}>Devam et</button>
      <button onClick={()=>{unlock();game.current=new Prism(g.n);adjust(.21);game.current.active=false;setPause(false)}}>Baştan</button>
      <button onClick={map}>Bölümler</button><button onClick={menu}>Ana menü</button></section>}
  </div>
}

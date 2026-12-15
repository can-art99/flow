import SketchGame from './SketchGame';
import {sketches} from '../src/modes/sketches';
import ProgressStrip from './ProgressStrip';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {AppState, Platform, Pressable, StatusBar, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {SafeAreaProvider, SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import * as Brightness from 'expo-brightness';
import * as Haptics from 'expo-haptics';
import Storage from '@react-native-async-storage/async-storage';
import {LumenTrials, names, instruction} from '../src/modes/lumenTrials.js';
import {Clock} from '../src/core/physics.js';
import {clamp} from '../src/core/input.js';
import {LightSession} from './light.mjs';
import {Journey,goals,stages} from '../src/modes/journey';
import {complete,journeyKey} from '../src/core/journey';
import {Levels,Result,num,summary} from './Journey';
import GravityGame from './Gravity';
import Scene from './Scene';
import Lab from './Lab';
import Home from './Home';
import Controls from './Controls';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {makeSoundBank} from './sound';

const amber='#ffd29f',ink='#faf8ff';
const recordKey=real=>real?'flow.lumen.device.1':'flow.lumen.touch.1';
function Button({label,onPress,primary=false}) {
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={({pressed})=>[s.button,primary && s.primary,pressed && {opacity:.72}]}>
    <Text style={[s.action,primary && {color:'#291b1e'}]}>{label}</Text>
  </Pressable>;
}
export default function App(){
  return <GestureHandlerRootView style={{flex:1}}><SafeAreaProvider><StatusBar barStyle="light-content"/><Game/></SafeAreaProvider></GestureHandlerRootView>;
}
function Game(){
  const {width,height}=useWindowDimensions();
  const insets=useSafeAreaInsets();
  const size=Math.max(120,Math.min(width,460,height-insets.top-insets.bottom-308));
  const [phase,setPhase]=useState('loading');
  const [data,setData]=useState({}), [tab,setTab]=useState(0);
  const pending=useRef(Promise.resolve());
  const [storageIssue,issue]=useState('');
  const lab=useRef(Array.from({length:5},()=>[]));
  function saveLab(i,n){
    if(!Number.isInteger(i)||!lab.current[i]||!Number.isInteger(n)||n<0||n>=10||lab.current[i].includes(n))return;
    lab.current[i].push(n);
    const json=JSON.stringify(lab.current);
    pending.current=pending.current.then(()=>Storage.setItem('flow.lab.1',json)).catch(()=>issue('Bölüm kaydedilemedi.'));
  }
  const [loaded,ready]=useState(false);
  useEffect(()=>{
    let active=true;
    Storage.multiGet([journeyKey,'flow.lab.1']).then(([[,raw],[,levels]])=>{
      if(!active)return;
      const saved=JSON.parse(raw??'{}');
      if(!saved||typeof saved!=='object'||Array.isArray(saved)||['lumen','gravity',...Object.keys(sketches)].some(k=>k in saved&&!Array.isArray(saved[k])))throw Error();
      if(levels){
        const list=JSON.parse(levels);
        if(Array.isArray(list)&&list.length===5&&list.every(Array.isArray))lab.current=list;
      }
      setData(saved);ready(true);
    }).catch(()=>{if(active)issue('Kayıt okunamadı. Yolculuk için yeniden başlat.')})
      .finally(()=>{if(active)setPhase('home')});
    return ()=>{active=false};
  },[]);
  const total=summary(data).total;
  function reward(g){
    const updated=complete(data,'lumen',stages.length,g.stage.n,g.mask);
    const after=summary(updated).total;
    g.reward=[[10,'Ay ışığı teması'],[20,'Kutup ışığı izi'],[35,'Cam akoru'],[50,'Yıldız tacı']].find(([k])=>total<k&&k<=after)?.[1];
    persist(updated);
  }
  function persist(updated){
    setData(updated);
    pending.current=pending.current.then(()=>Storage.setItem(journeyKey,JSON.stringify(updated)))
      .then(()=>issue('')).catch(()=>issue('İlerleme yalnızca bu oturumda saklandı.'));
  }
  const saveSketch=useCallback(g=>persist(complete(data,g.mode,sketches[g.mode].length,g.n,g.mask)),[data]);
  const saveOrbit=useCallback(g=>persist(complete(data,'gravity',3,g.n,g.mask)),[data]);
  const [real,setReal]=useState(false);
  const [best,setBest]=useState(0);
  const [warning,setWarning]=useState('');
  const [view,draw]=useState(null);
  const [light]=useState(()=>new LightSession(Brightness,Platform.OS));
  const current=useRef(null),token=useRef(0);
  const live=useRef(false),alive=useRef(true),bestRef=useRef(0);
  const [supported,setSupported]=useState(false);
  const [sound,enableSound]=useState(true), [haptic,enableHaptic]=useState(true);
  const bank=useRef(null);
  useEffect(()=>{
    bank.current=makeSoundBank();
    let valid=true;
    Storage.multiGet(['flow.sound','flow.haptic']).then(([[,audio],[,vibration]])=>{
      if(valid){enableSound(audio!=='off');enableHaptic(vibration!=='off')}
    }).catch(()=>{});
    return ()=>{valid=false;bank.current?.dispose();bank.current=null};
  },[]);
  const setSound=on=>{
    enableSound(on);
    if(on)bank.current?.play('select');else bank.current?.stop();
    Storage.setItem('flow.sound',on?'on':'off').catch(()=>{});
  };
  const setHaptic=on=>{
    enableHaptic(on);
    if(on)Haptics.selectionAsync().catch(()=>{});
    Storage.setItem('flow.haptic',on?'on':'off').catch(()=>{});
  };
  const play=useCallback(name=>{if(sound)bank.current?.play(name)},[sound]);
  const send=useCallback((id,value)=>{
    if(!live.current || token.current!==id || !Number.isFinite(value))return;
    const run=current.current;
    run.level=clamp(value);
    run.touched=true;
    light.adjust(run.level);
  },[light]);

  useEffect(()=>{
    let valid=true;
    bestRef.current=0;setBest(0);
    Storage.getItem(recordKey(real)).then(saved=>{
      if(!valid)return;
      bestRef.current=Math.max(bestRef.current,Number(saved)||0);
      setBest(bestRef.current);
    }).catch(()=>{});
    return ()=>{valid=false};
  },[real]);

  function stop(next='pause') {
    token.current++;live.current=false;bank.current?.stop();
    light.end().catch(()=>{
      if(alive.current)setWarning('Parlaklık geri yüklenemedi. Telefonundan kontrol et.');
    });
    setPhase(next);
  }
  useEffect(()=>{
    alive.current=true;
    Brightness.isAvailableAsync().then(ok=>{if(alive.current)setSupported(ok)}).catch(()=>{});
    const listener=AppState.addEventListener('change',state=>{
      if(state!=='active'){if(light.run)stop();else bank.current?.stop()}
    });
    return ()=>{
      alive.current=false;listener.remove();token.current++;live.current=false;
      light.end().catch(()=>{});
    };
  },[light]);

  async function start(zen,resuming=false,n=0){
    if(light.run || AppState.currentState!=='active')return;
    const id=++token.current;
    setWarning('');setPhase('starting');
    if(!resuming)current.current={g:n?new Journey(n):new LumenTrials(zen,Date.now()),level:.26,clock:new Clock()};
    const run=current.current;
    try {
      if(!await light.begin(real,run.level) || id!==token.current)return;
      run.level=light.sample();
      if(run.level===null)throw Error('No data');
      run.touched=false;
      run.initial=run.level;
      run.lastTone=-Infinity;
      run.session=id;
      play('open');
      run.g.wave.x=run.level;run.g.wave.v=0;
      draw({g:{...run.g},value:run.level,ready:false});
      live.current=true;
      setPhase('play');
    } catch {
      if(id===token.current)stop('error');
    }
  }
  useEffect(()=>{
    if(phase!=='play')return;
    let frame,last=performance.now();
    function step(){
      if(!live.current)return;
      const now=performance.now(), elapsed=now-last;
      if(elapsed>=16){
        last=now;
        const run=current.current,{g,clock}=run;
        const value=light.sample();
        if(value===null){stop('error');return}
        if(!run.touched && run.level===value){frame=requestAnimationFrame(step);return}
        const wasLocked=g.lock;
        if(run.touched)clock.advance(elapsed/1000,dt=>g.step(dt,value));
        else {g.wave.x=value;run.level=value}
        if(g.trial!=='pulse' && !wasLocked && g.lock && !g.cooldown && now-run.lastTone>320){
          play('align');run.lastTone=now;
        }
        for(const event of g.events){
          if(event.type==='cue'||event.type==='facet'){
            play(event.type==='cue'?'select':'crystal'+g.part);
            if(haptic)Haptics.selectionAsync().catch(()=>{});
          }
          if(event.type==='retry')play('miss');
          if(event.type==='miss'&&!g.done)play('miss');
          if(event.type==='hit'){
            play('crystal'+g.combo);
            if(haptic)Haptics.selectionAsync().catch(()=>{});
            if(!g.journey && !g.zen && g.score>bestRef.current){
              bestRef.current=g.score;setBest(g.score);
              Storage.setItem(recordKey(real),String(g.score)).catch(()=>{});
            }
          }
        }
        g.events.length=0;
        draw({g:{...g,wave:{...g.wave}},value,ready:run.touched});
        if(g.done&&g.journey){
          reward(g);
          if(g.stage.n===stages.length){
            stop('result');play(total>=35?'chime':'finish');return;
          }
          // Preserve the light session and current gesture across levels.
          const next=new Journey(g.stage.n+1);
          next.wave={...g.wave};
          next.previous=g.mask;
          next.unlock=g.reward;
          run.g=next;
          draw({g:{...next},value,ready:true});
          frame=requestAnimationFrame(step);
          return;
        }
        if(g.done){stop('over');play('end');return}
      }
      frame=requestAnimationFrame(step);
    }
    frame=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(frame);
  },[phase,real,light,play,haptic,data]);

  const home=()=>stop('home');
  const g=view?.g;
  const label=real?'Ekran parlaklığı':'Sanal parlaklık';
  const levels=()=>{if(loaded){stop('levels');play('select')}};
  const launch=n=>start(false,false,n);
  const note=storageIssue||warning;
  if(phase==='loading')return <SafeAreaView style={s.page}/>;
  if(phase==='lab')return <SafeAreaView style={s.page}>
    <Lab key={tab} openLiquid={()=>setTab(5)} mode={tab-1} completed={lab.current} sound={sound} haptic={haptic} onWin={saveLab} home={home}/>
  </SafeAreaView>;
  if(phase==='levels'||phase==='result')return <SafeAreaView style={s.page}>
    {phase==='levels'?<Levels data={data} back={home} launch={launch}/>:<Result g={g} launch={launch} back={levels} home={home}/>}
    {!!note&&<Text style={s.warn}>{note}</Text>}
  </SafeAreaView>;
  const hint=!view?.ready?'Halkayı kristale doğru kaydır':instruction(g).replaceAll('→','↑').replaceAll('←','↓');
  if(Object.keys(sketches).includes(phase))return <SafeAreaView style={s.page}>
    <SketchGame mode={phase} data={data} save={saveSketch} home={home} play={play} haptic={haptic}/>
    {!!note&&<Text style={s.warn}>{note}</Text>}
  </SafeAreaView>;
  if(phase==='gravity')return <SafeAreaView style={s.page}>
    <GravityGame data={data} save={saveOrbit} home={home} play={play} haptic={haptic}/>
    {!!note&&<Text style={s.warn}>{note}</Text>}
  </SafeAreaView>;
  if(phase==='home')return <SafeAreaView style={[s.page,{backgroundColor:'#10101d'}]}>
    <Home {...{data,levels,tab,setTab,lab:lab.current,openDraft:()=>{if(loaded)setPhase('lab')},gravity:()=>{if(loaded)setPhase('gravity')},start,real,setReal,supported,sound,setSound,haptic,setHaptic,play}}/>
    {note?<Text style={s.warn}>{note}</Text>:null}
  </SafeAreaView>;
  return <SafeAreaView style={s.page}>
    <View style={s.top}>
      <Text style={[s.brand,{letterSpacing:2}]}>{phase==='play'?(g.journey?'LUMEN':names[g.trial]):'Flowy'}</Text>
      {phase==='play'?<Pressable accessibilityRole="button" onPress={()=>stop()} style={s.pause}><Text style={s.caption}>Mola  Ⅱ</Text></Pressable>:<Text style={s.caption}>LUMEN</Text>}
    </View>
    {note?<Text style={s.warn}>{note}</Text>:null}
    {phase==='play'&&g?.journey&&<ProgressStrip index={g.stage.n} count={stages.length}
      title={g.stage.title} tint={amber} previous={g.time<1.4?g.previous:0}
      fraction={(g.hits+(g.trial==='pulse'||g.trial==='split'?g.part/3:0))/g.stage.steps.length}/>}
    {phase==='play' && g?<Controls key={current.current.session} initial={current.current.initial} span={Math.max(125,size*.76)}
      session={current.current.session} send={send}
      caption={<Text style={s.note}>{label}</Text>}>
      {g.journey?<Text style={s.action}>{g.unlock&&g.time<1.4?'✦  '+g.unlock:goals[g.trial]}</Text>:
        <><Text style={s.caption}>{g.zen?'ZEN':('REKOR  '+best+'     ·     '+'◆ '.repeat(g.lives))}</Text>
        <Text style={s.score}>{g.zen?g.hits:g.score}</Text>
        <View style={s.timer}>{Number.isFinite(g.limit) && <View style={[s.fill,{width:(clamp(1-g.age/g.limit)*100)+'%'}]}/>}</View></>}
      <Scene size={size} game={g} crystals={total}/>
      <Text numberOfLines={1} adjustsFontSizeToFit style={[s.action,{maxWidth:'95%'}]}>{g.journey&&g.cooldown?'✓':g.trial==='mirror'&&!g.lock?(g.target>g.wave.x?'Aynaya doğru  ↑':'Işığı azalt  ↓'):hint}</Text>
    </Controls>:<View style={s.center}>
      <Text style={s.title}>{{starting:'Hazırlanıyor',pause:'Mola',over:'Tur bitti',error:'Işık kesildi'}[phase]}</Text>
      {phase==='error'?<Text style={s.note}>Parlaklık okunamadı. Ana ekrandan sanal modu seçebilirsin.</Text>:
        phase!=='starting' && (current.current?.g.journey?<Text style={s.note}>{g.stage.title}</Text>:<Text style={s.note}>{current.current?.g.hits} kristal · {current.current?.g.score} puan</Text>)}
      {phase!=='starting' && <View style={s.row}>
        {phase==='pause' && <Button label="Devam et" primary onPress={()=>start(false,true)}/>}
        {phase==='pause'&&g?.journey&&<Button label="Baştan" onPress={()=>launch(g.stage.n)}/> }
        {phase==='over' && <Button label="Tekrar oyna" primary onPress={()=>start(false)}/>}
        {current.current?.g.journey?<Button label="Bölümler" onPress={levels}/>:<Button label="Ana ekran" onPress={home}/>}
      </View>}
    </View>}
  </SafeAreaView>;
}
const s=StyleSheet.create({
  page:{backgroundColor:'#0d0d19',flex:1},
  top:{height:58,paddingHorizontal:24,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
  brand:{color:ink,fontSize:23,fontWeight:'800',letterSpacing:4},
  center:{flex:1,alignItems:'center',justifyContent:'center',gap:10,paddingBottom:12},
  title:{color:ink,fontSize:36,fontWeight:'700',letterSpacing:4},
  caption:{fontSize:14,color:amber,fontWeight:'600',letterSpacing:1.5},
  pause:{paddingVertical:14,paddingLeft:24},
  score:{fontSize:48,fontWeight:'700',color:ink,fontVariant:['tabular-nums']},
  row:{width:'87%',maxWidth:440,flexDirection:'row',alignItems:'center',gap:12,justifyContent:'space-between',marginTop:8},
  action:{fontSize:16,color:ink,fontWeight:'600'},
  button:{flex:1,borderRadius:18,alignItems:'center',justifyContent:'center',height:54,backgroundColor:'#252435'},
  primary:{backgroundColor:amber},
  note:{maxWidth:'86%',color:'#c5c3db',lineHeight:20,fontSize:14,textAlign:'center'},
  warn:{color:'#ffaeab',textAlign:'center',paddingHorizontal:12},
  timer:{height:3,width:'56%'},
  fill:{backgroundColor:amber,height:3},
});

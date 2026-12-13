import React, {useEffect, useRef, useState} from 'react';
import {AppState, Platform, Pressable, StatusBar, StyleSheet, Switch, Text, View, useWindowDimensions} from 'react-native';
import {SafeAreaProvider, SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import * as Brightness from 'expo-brightness';
import * as Haptics from 'expo-haptics';
import Storage from '@react-native-async-storage/async-storage';
import {Lumen} from '../src/modes/lumen.js';
import {Clock} from '../src/core/physics.js';
import {clamp} from '../src/core/input.js';
import {LightSession} from './light.mjs';
import Scene from './Scene';

const amber='#ffd29f',ink='#faf8ff';
const recordKey=real=>real?'flow.lumen.device.1':'flow.lumen.touch.1';
function Button({label,onPress,primary=false}) {
  return <Pressable accessibilityRole="button" onPress={onPress}
    style={({pressed})=>[s.button,primary && s.primary,pressed && {opacity:.72}]}>
    <Text style={[s.action,primary && {color:'#291b1e'}]}>{label}</Text>
  </Pressable>;
}
export default function App(){
  return <SafeAreaProvider><StatusBar barStyle="light-content"/><Game/></SafeAreaProvider>;
}
function Game(){
  const {width,height}=useWindowDimensions();
  const insets=useSafeAreaInsets();
  const size=Math.max(120,Math.min(width,460,height-insets.top-insets.bottom-315));
  const [phase,setPhase]=useState('home');
  const [real,setReal]=useState(false);
  const [best,setBest]=useState(0);
  const [warning,setWarning]=useState('');
  const [view,draw]=useState(null);
  const [light]=useState(()=>new LightSession(Brightness,Platform.OS));
  const current=useRef(null),gesture=useRef(null),token=useRef(0);
  const live=useRef(false),alive=useRef(true),bestRef=useRef(0);
  const [supported,setSupported]=useState(false);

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
    token.current++;live.current=false;gesture.current=null;
    light.end().catch(()=>{
      if(alive.current)setWarning('Parlaklık geri yüklenemedi. Telefonundan kontrol et.');
    });
    setPhase(next);
  }
  useEffect(()=>{
    alive.current=true;
    Brightness.isAvailableAsync().then(ok=>{if(alive.current)setSupported(ok)}).catch(()=>{});
    const listener=AppState.addEventListener('change',state=>{
      if(state!=='active' && light.run)stop();
    });
    return ()=>{
      alive.current=false;listener.remove();token.current++;live.current=false;
      light.end().catch(()=>{});
    };
  },[light]);

  async function start(zen,resuming=false){
    if(light.run || AppState.currentState!=='active')return;
    const id=++token.current;
    setWarning('');setPhase('starting');
    if(!resuming)current.current={g:new Lumen(zen,Date.now()),level:.26,clock:new Clock()};
    const run=current.current;
    try {
      if(!await light.begin(real,run.level) || id!==token.current)return;
      run.level=light.sample();
      if(run.level===null)throw Error('No data');
      run.touched=false;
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
        if(run.touched)clock.advance(elapsed/1000,dt=>g.step(dt,value));
        else {g.wave.x=value;run.level=value}
        for(const event of g.events){
          if(event.type==='hit'){
            Haptics.selectionAsync().catch(()=>{});
            if(!g.zen && g.score>bestRef.current){
              bestRef.current=g.score;setBest(g.score);
              Storage.setItem(recordKey(real),String(g.score)).catch(()=>{});
            }
          }
        }
        g.events.length=0;
        draw({g:{...g,wave:{...g.wave}},value,ready:run.touched});
        if(g.done){stop('over');return}
      }
      frame=requestAnimationFrame(step);
    }
    frame=requestAnimationFrame(step);
    return ()=>cancelAnimationFrame(frame);
  },[phase,real,light]);

  const home=()=>stop('home');
  const drag={
    onStartShouldSetResponder:()=>true,
    onResponderGrant:e=>{gesture.current={y:e.nativeEvent.pageY,level:current.current.level}},
    onResponderMove:e=>{
      const origin=gesture.current;
      if(!origin || !live.current)return;
      const dy=origin.y-e.nativeEvent.pageY;
      if(Math.abs(dy)<2 && !current.current.touched)return;
      const run=current.current;
      run.level=clamp(origin.level+dy/Math.max(145,size*.75));
      run.touched=true;light.adjust(run.level);
    },
    onResponderRelease:()=>{gesture.current=null},
    onResponderTerminate:()=>{gesture.current=null}
  };
  const g=view?.g;
  const label=real?'Ekran parlaklığı':'Sanal parlaklık';
  const displayed=v=>Math.round(real?20+v*45:v*100);
  const hint=!view?.ready?'Yukarı veya aşağı kaydır':g?.cooldown?'✦':g?.lock?'Biraz tut…':g?.wave.x<g?.target?'Işığı artır ↑':'Işığı azalt ↓';
  return <SafeAreaView style={s.page}>
    <View style={s.top}>
      <Text style={s.brand}>Flowy</Text>
      {phase==='play'?<Pressable accessibilityRole="button" onPress={()=>stop()} style={s.pause}><Text style={s.caption}>Mola  Ⅱ</Text></Pressable>:<Text style={s.caption}>LUMEN</Text>}
    </View>
    {warning?<Text style={s.warn}>{warning}</Text>:null}
    {phase==='home'?<View style={s.center}>
      <Scene size={size}/>
      <Text style={s.title}>LUMEN</Text>
      <View style={s.row}>
        <Text style={s.action}>Gerçek ekran parlaklığı</Text>
        <Switch accessibilityLabel="Gerçek ekran parlaklığı" disabled={!supported} value={real}
          onValueChange={setReal} trackColor={{true:amber,false:'#37364a'}}/>
      </View>
      <Text style={s.note}>{!supported?'Cihaz parlaklığı kullanılamıyor. Sanal mod açık.':real?'Kaydırdığında ekran %20–65 arasında değişir. Molada başlangıç ayarına dönülür.':'Sanal modda ekran ayarın değişmez.'}</Text>
      <View style={s.row}>
        <Button label="▶  Oyna" primary onPress={()=>start(false)}/>
        <Button label="∞  Zen" onPress={()=>start(true)}/>
      </View>
    </View>:phase==='play' && g?<View style={s.center} {...drag}>
      <Text style={s.caption}>{g.zen?'ZEN':('REKOR  '+best+'     ·     '+'◆ '.repeat(g.lives))}</Text>
      <Text style={s.score}>{g.zen?g.hits:g.score}</Text>
      <View style={s.timer}>{Number.isFinite(g.limit) && <View style={[s.fill,{width:(clamp(1-g.age/g.limit)*100)+'%'}]}/>}</View>
      <Scene size={size} game={g}/>
      <Text style={s.action}>{hint}</Text>
      <Text style={s.note}>{label}  %{displayed(view.value)}  ·  Hedef  %{displayed(g.target)}</Text>
      <View style={s.rail}>
        <View style={[s.zone,{left:((g.target-g.tolerance)*100)+'%',width:(g.tolerance*200)+'%'}]}/>
        <View style={[s.dot,{left:(view.value*100)+'%'}]}/>
      </View>
    </View>:<View style={s.center}>
      <Text style={s.title}>{{starting:'Hazırlanıyor',pause:'Mola',over:'Tur bitti',error:'Işık kesildi'}[phase]}</Text>
      {phase==='error'?<Text style={s.note}>Parlaklık okunamadı. Ana ekrandan sanal modu seçebilirsin.</Text>:
        phase!=='starting' && <Text style={s.note}>{current.current?.g.hits} kristal · {current.current?.g.score} puan</Text>}
      {phase!=='starting' && <View style={s.row}>
        {phase==='pause' && <Button label="Devam et" primary onPress={()=>start(false,true)}/>}
        {phase==='over' && <Button label="Tekrar oyna" primary onPress={()=>start(false)}/>}
        <Button label="Ana ekran" onPress={home}/>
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
  warn:{color:'#ffaeab',textAlign:'center'},
  timer:{height:3,width:'56%'},
  fill:{backgroundColor:amber,height:3},
  rail:{marginTop:10,width:'78%',height:6,borderRadius:6,backgroundColor:'#363347'},
  zone:{position:'absolute',height:16,top:-5,borderRadius:6,backgroundColor:'#ffd29f77'},
  dot:{position:'absolute',height:20,width:20,top:-7,marginLeft:-10,borderRadius:10,backgroundColor:ink,borderWidth:3,borderColor:amber}
});

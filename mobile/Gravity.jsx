import ProgressStrip from './ProgressStrip';
import React,{useEffect,useRef,useState,useCallback} from 'react';
import {View,Text,StyleSheet,Pressable,AppState,useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useAnimatedSensor,useAnimatedReaction,SensorType,useReducedMotion} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import * as Haptics from 'expo-haptics';
import {Canvas,Circle,Group,Path,RadialGradient,vec} from '@shopify/react-native-skia';
import {Gravity,Tilt,orbits,missions} from '../src/modes/gravity';
import {progress,awards} from '../src/core/journey';
import {Clock} from '../src/core/physics';
import {Sky,num} from './Journey';

const lilac='#c4adff';
function Sensor({tilt}){
  const {sensor}=useAnimatedSensor(SensorType.GRAVITY,{interval:32});
  const push=useCallback((x,y,z,at)=>tilt.push(x,y,z,at),[tilt]);
  useAnimatedReaction(()=>sensor.value,v=>{
    if(v)scheduleOnRN(push,v.x,v.y,v.z,Date.now());
  },[sensor,push]);
  return null;
}
function halo(x,y,r,color){
  return <Circle cx={x} cy={y} r={r}><RadialGradient c={vec(x,y)} r={r} colors={[color,color+'00']}/></Circle>
}
const pt=(a,r)=>[195+r*Math.sin(a),195-r*Math.cos(a)];
const starDust=Array.from({length:96},(_,i)=><Circle key={i} cx={(i*119.75)%390} cy={(i*i*13.97+25)%390} r={.4+i%3*.3} color="#d2c3ff61"/>);
function Orbit({size,g,still}){
  const [x,y]=pt(g.angle,g.r);
  return <Canvas style={{width:size,height:size}} pointerEvents="none">
    <Group transform={[{scale:size/390}]}>
      {starDust}
      {orbits.map((r,i)=><Circle key={i} cx={195} cy={195} r={r} color={Math.abs(g.r-r)<16?'#c1adffba':'#ad94fb6b'} style="stroke" strokeWidth={1.3}/>)}
      {halo(195,195,86,'#9861fd')}
      <Circle cx={195} cy={195} r={42}>
        <RadialGradient c={vec(173,170)} r={74} colors={['#fff1ce','#ffbbca','#ae93ff','#4d377c','#23184d','#9372f4']}/>
      </Circle>
      <Path path="M154 200 Q182 218 199 183 Q214 154 235 184 Q215 164 201 189 Q182 226 154 200" color="#ffddf58a"/>
      <Path path="M157 213 Q185 232 206 199 Q219 179 236 192 Q220 185 207 204 Q186 236 157 213" color="#9baaffad"/>
      <Circle cx={195} cy={195} r={42} color="#efd3ffb0" style="stroke" strokeWidth={1.4}/>
      {halo(168,164,13,'#fff1bd')}
      {g.danger.map(([ring,a],i)=>{
        const r=orbits[ring],path='M'+pt(a-.15,r).join(' ')+' A'+r+' '+r+' 0 0 1 '+pt(a+.15,r).join(' ');
        return <Group key={i}>
          <Path path={path} style="stroke" strokeWidth={14} color="#ff556538"/>
          <Path path={path} style="stroke" strokeWidth={5} color="#ff757d"/>
        </Group>
      })}
      {g.stars.map(star=>{
        if(star.taken)return null;
        const [a,b]=pt(star.a,star.r);
        return <Group key={star.i}>
          {halo(a,b,21,'#ffaf56')}
          <Path path={`M${a} ${b-12} q1 11 11 12 q-10 1 -11 12 q-1 -11 -11 -12 q10 -1 11 -12`} color="#fff9d7"/>
        </Group>
      })}
      {!still&&g.trail.map(({a,r},i)=>{
        const [u,v]=pt(a,r);
        return <Circle key={i} cx={u} cy={v} r={3.6-i*.16} color={i<7?'#d5daff':i<13?'#bba8ffa0':'#aa8fff4f'}/>
      })}
      {halo(x,y,23,g.cooldown?'#ff5969':'#b5b6ff')}
      <Circle cx={x} cy={y} r={8} color={g.cooldown?'#ff8f94':'#fffbe3'}/>
    </Group>
  </Canvas>
}
function Action({label,onPress,main=false,disabled=false}){
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({pressed})=>[s.action,main&&{backgroundColor:lilac},{opacity:disabled?.4:pressed?.65:1}]}>
    <Text style={[s.text,main&&{color:'#25193a'}]}>{label}</Text>
  </Pressable>
}
export default function GravityGame({data,save,home,play,haptic}){
  const {width,height}=useWindowDimensions(),safe=useSafeAreaInsets();
  const size=Math.max(160,Math.min(460,width,height-safe.top-safe.bottom-280));
  const still=useReducedMotion();
  const {next,total}=progress(data,'gravity',missions.length);
  const [mode,set]=useState('select'),[touch,manual]=useState(false);
  const [n,choose]=useState(next);
  const game=useRef(new Gravity(next)),axis=useRef(0),tilt=useRef(new Tilt());
  const [,refresh]=useState(0);
  const g=game.current;
  function start(zen=false,resume=false,stage=n,byHand=touch){
    if(!resume){game.current=new Gravity(stage,zen);choose(stage)}
    axis.current=0;tilt.current=new Tilt();manual(byHand);
    set(byHand?'run':'calibrate');play('open');
  }
  useEffect(()=>{
    if(mode!=='run'&&mode!=='calibrate')return;
    const listener=AppState.addEventListener('change',state=>{if(state!=='active')set('pause')});
    let id,last=performance.now(),since=last,active=true;
    const clock=new Clock();
    const initialGame=game.current;
    function frame(t){
      if(!active)return;
      const input=touch?axis.current:tilt.current.read(Date.now());
      if(mode==='calibrate'){
        if(input!==null){set('run');return}
        if(t-since>3600){set('missing');return}
      }else{
        if(input===null){set('missing');return}
        if(t-last>=16){
          const live=game.current;
          clock.advance((t-last)/1000,dt=>live.step(dt,input));last=t;
          for(const event of live.events){
            play(event==='hit'?'crystal'+(1+(live.hits-1)%5):'miss');
            if(haptic)Haptics.selectionAsync().catch(()=>{});
          }
          live.events.length=0;
          if(live.done){
            if(live.mask){
              save(live);
              if(live.n<missions.length){
                const nextGame=new Gravity(live.n+1);
                nextGame.previous=live.mask;
                nextGame.r=live.r;
                nextGame.angle=live.angle;
                nextGame.velocity=live.velocity;
                nextGame.trail=live.trail.map(p=>({...p,time:p.time-live.time}));
                nextGame.cooldown=0;
                game.current=nextGame;
                choose(nextGame.n);
                id=requestAnimationFrame(frame);
                return;
              }
              play('finish');
            }
            set('end');return;
          }
          refresh(k=>k+1);
        }
      }
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);
    return ()=>{active=false;listener.remove();cancelAnimationFrame(id);if(game.current===initialGame)axis.current=0};
  },[mode,touch,play,haptic,save]);
  const running=mode==='run';
  return <View style={s.page}>
    <Sky opacity={.42}/>
    {!touch&&(running||mode==='calibrate')&&<Sensor tilt={tilt.current}/>}
    <View style={s.top}>
      <Text style={s.brand}>GRAVITY</Text>
      <Pressable hitSlop={10} onPress={()=>running?set('pause'):mode==='select'?home():set('select')}><Text style={s.link}>{running?'Mola  Ⅱ':mode==='select'?'Ana menü':'Bölümler'}</Text></Pressable>
    </View>
    {running&&!g.zen&&<ProgressStrip index={n} count={missions.length} title={g.spec.name}
      previous={g.time<1.4?g.previous:0} tint={lilac} fraction={g.hits/g.stars.length}/>}
    {running?<View style={s.body}>
      {g.zen&&<Text style={s.title}>Zen</Text>}
      <Text style={s.text}>{g.zen?'Yıldızları topla':g.hits+' / '+g.stars.length+' yıldız    '+(n>1?'  '+ '◆ '.repeat(3-g.misses):'')}</Text>
      <Orbit size={size} g={g} still={still}/>
      <Text style={s.note}>{g.cooldown?'Kırmızı yaydan uzaklaş':touch?'Dokunmatik  ·  Basılı tut':'Eğim  ·  Sabit tutarak yörüngeni koru'}</Text>
      <View style={s.row}>
        {[-1,1].map(d=><Pressable key={d} disabled={!touch} onPressIn={()=>{axis.current=d}} onPressOut={()=>{if(axis.current===d)axis.current=0}} style={({pressed})=>[s.pad,pressed&&{backgroundColor:'#7567ad'}]}>
          <Text style={s.text}>{d<0?'←   İçe':'Dışa   →'}</Text>
        </Pressable>)}
      </View>
    </View>:mode==='select'?<View style={s.body}>
      <Text style={s.title}>Yörünge yolu</Text>
      <Text style={s.note}>3 bölümlük taslak   ·   ◆ {total}/9</Text>
      {missions.map((item,i)=><Action key={i} main={n===i+1} disabled={i+1>next} label={num(i+1)+'    '+item.name+'    '+'◆'.repeat(awards(data.gravity?.[i]))} onPress={()=>choose(i+1)}/>)}
      <Text style={s.note}>{[touch?'İçe veya dışa basılı tut. Yıldızları topla.':'Sola eğince içe, sağa eğince dışa kay.','Yıldızları topla, kırmızı yaylara değme.','Hareketli yıldızları yakala.'][n-1]}</Text>
      <View style={s.row}>{['Eğim','Dokunmatik'].map((label,i)=><Pressable key={label} style={[s.pad,touch===!!i&&{borderColor:lilac}]} onPress={()=>manual(!!i)}><Text style={[s.text,{color:touch===!!i?lilac:'#9590a8'}]}>{label}</Text></Pressable>)}</View>
      <Action main label="Başla" onPress={()=>start()}/>
      <Action label="Zen" onPress={()=>start(true)}/>
    </View>:<View style={[s.body,{justifyContent:'center',gap:16}]}>
      <Text style={s.title}>{{calibrate:'Telefonu sabit tut',missing:'Eğim okunamadı',pause:'Mola',end:g.mask?'Bölüm tamamlandı':'Yörünge kayboldu'}[mode]}</Text>
      {mode==='calibrate'&&<Text style={s.note}>Rahat bir açıda dur. Merkez ayarlanıyor.</Text>}
      {mode==='missing'&&<><Action label="Tekrar ölç" onPress={()=>start(false,true)}/><Action main label="Dokunarak devam et" onPress={()=>start(false,true,n,true)}/></>}
      {mode==='pause'&&<Action main label="Devam et" onPress={()=>start(false,true)}/>}
      {mode==='end'&&!!g.mask&&<>
        <Text style={s.title}>{'◆ '.repeat(awards(g.mask))}</Text>
        <Text style={s.note}>Tamamla  ·  Merkezden topla  ·  Çarpma</Text>
        <Action main label={n===missions.length?'Evrenime dön':'Sonraki bölüm'} onPress={()=>n===missions.length?home():start(false,false,n+1)}/>
      </>}
      {mode!=='calibrate'&&<Action label="Tekrar oyna" onPress={()=>start(g.zen)}/>}
      <Action label="Ana menü" onPress={home}/>
    </View>}
  </View>
}
const s=StyleSheet.create({
  page:{flex:1,backgroundColor:'#0c0c1b'},top:{height:56,flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:20},
  brand:{color:'#fff',fontSize:19,fontWeight:'700',letterSpacing:3},link:{color:lilac,fontSize:15,fontWeight:'600'},
  body:{flex:1,alignItems:'center',justifyContent:'space-evenly'},title:{color:'#fff',fontSize:24,fontWeight:'700'},
  note:{color:'#ccc5de',fontSize:14,textAlign:'center',maxWidth:'90%'},text:{color:'#faf7ff',fontWeight:'600',fontSize:16},
  action:{width:'86%',maxWidth:410,height:46,borderRadius:17,backgroundColor:'#27233b',alignItems:'center',justifyContent:'center'},
  row:{width:'86%',maxWidth:410,flexDirection:'row',gap:12},pad:{flex:1,height:49,borderRadius:18,backgroundColor:'#211e35',borderColor:'#403952',borderWidth:1,alignItems:'center',justifyContent:'center'}
});

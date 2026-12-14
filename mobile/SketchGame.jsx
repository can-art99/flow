import React,{useEffect,useRef,useState} from 'react';
import {View,Text,StyleSheet,AppState,Pressable,useWindowDimensions} from 'react-native';
import {SvgXml} from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import {useReducedMotion} from 'react-native-reanimated';
import {Clock} from '../src/core/physics';
import {progress,awards} from '../src/core/journey';
import {Sketch,sketches} from '../src/modes/sketches';
import ProgressStrip from './ProgressStrip';
import {Sky,num} from './Journey';

const guides={
  momentum:['#ffab9c','Her dokunuş hız verir. Işığı parlak yayda durdur.','İtki ver'],
  polar:['#91d9ff','Kutup değiştirerek küreyi açık geçide çek.','Kutbu değiştir'],
  echo:['#80efda','Basılı tutarak yüksel, bırakarak alçal.','Basılı tut']
};
function scene(g,c,still){
  const orbit=g.mode==='momentum',polar=g.mode==='polar';
  const point=a=>[160+111*Math.sin(a),150-111*Math.cos(a)];
  const [x,y]=orbit?point(g.angle):[74,g.y];
  let art='<defs><radialGradient id="mist"><stop stop-color="'+c+'" stop-opacity=".6"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs>';
  const circle=(a,b,r,fill,opacity=1)=>'<circle cx="'+a+'" cy="'+b+'" r="'+r+'" fill="'+fill+'" opacity="'+opacity+'"/>';
  if(orbit){
    art+=circle(160,150,90,'url(#mist)',.45);
    for(const r of [84,111,138])art+='<circle cx="160" cy="150" r="'+r+'" fill="none" stroke="'+c+'" stroke-opacity=".28" stroke-dasharray="'+(r===111?'1 0':'1 5')+'"/>';
    const a=point(g.target-g.radius),b=point(g.target+g.radius);
    for(const w of [19,9,3])art+='<path d="M'+a+' A111 111 0 0 1 '+b+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+(w===3?1:.16)+'" fill="none" stroke-linecap="round"/>';
    art+=circle(...point(g.target),4,'white');
    for(let i=1;i<=14;i++)art+=circle(...point(g.angle-i*g.v*.018),5-i*.29,c,.65-i*.04);
  }else{
    if(polar){
      for(let i=0;i<7;i++)art+='<path d="M4 150 Q160 '+(i*84-102)+' 316 150" fill="none" stroke="'+c+'" opacity=".15"/>';
      for(const side of [-1,1])art+=circle(74,150-128*side,side===g.pole?30:14,'url(#mist)')+'<path d="M67 '+(150-128*side)+' h14 '+(side===1?'m-7 -7 v14':'')+'" stroke="white" stroke-width="2"/>';
    }else{
      for(let i=0;i<54;i++){
        const h=3+Math.abs(Math.sin(i*.32+(still?0:g.x*.035)))*22;
        art+='<path stroke="'+c+'" opacity=".23" d="M'+(i*6)+' '+(150-h)+' v'+h*2+'"/>';
      }
    }
    for(let i=g.i;i<g.targets.length;i++){
      const px=g.x+180*(i-g.i),py=g.gate(i);
      if(px>340)break;
      for(const w of [14,3])art+='<path d="M'+px+' 21 V'+(py-g.radius)+' M'+px+' 279 V'+(py+g.radius)+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+(w===3?.9:.12)+'" stroke-linecap="round"/>';
      art+=circle(px,py,22,'url(#mist)')+'<path d="M'+px+' '+(py-8)+' l5 8 -5 8 -5 -8Z" fill="#fff"/>';
    }
    for(let i=1;i<12;i++)art+=circle(x-i*5,y-i*g.v*.013,6-i*.46,c,.64-i*.05);
  }
  art+=circle(x,y,30,'url(#mist)')+circle(x,y,10,c)+circle(x-1,y-1,7,'#fff');
  if(g.flash&&!still)art+='<circle cx="'+x+'" cy="'+y+'" r="'+(48-g.flash*80)+'" fill="none" stroke="white" opacity="'+g.flash*2+'"/>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300">'+art+'</svg>';
}

export default function SketchGame({mode,data,save,home,play,haptic}){
  const [tone,hint,button]=guides[mode],list=sketches[mode];
  const {done,next}=progress(data,mode,list.length);
  const [state,set]=useState('pick'),run=useRef(null),[,render]=useState(0);
  const still=useReducedMotion(),{width,height}=useWindowDimensions();
  const size=Math.min(440,width-20,Math.max(130,height-320));
  const g=run.current;
  function start(n){
    run.current=new Sketch(mode,n);set('play');play('open');
  }
  useEffect(()=>{
    if(state!=='play')return;
    let frame,last=performance.now(),active=true;
    const clock=new Clock();
    const sub=AppState.addEventListener('change',value=>{
      if(value!=='active'){active=false;run.current.release();set('pause')}
    });
    function loop(){
      if(!active)return;
      const now=performance.now(),dt=now-last;
      if(dt>=1000/45){
        last=now;
        const game=run.current,i=game.i,miss=game.errors;
        clock.advance(dt/1000,t=>game.step(t));
        if(game.previous)game.remaining-=dt;
        if(game.i>i){
          play(game.mask?'finish':'crystal'+Math.min(5,game.i));
          if(haptic)Haptics.selectionAsync().catch(()=>{});
        }else if(game.errors>miss)play('miss');
        if(game.mask){
          save(game);
          if(game.n===list.length){set('end');return}
          const following=new Sketch(mode,game.n+1);
          following.previous=game.mask;following.remaining=1400;
          following.held=game.held;
          run.current=following;
        }
        render(v=>v+1);
      }
      frame=requestAnimationFrame(loop);
    }
    frame=requestAnimationFrame(loop);
    return ()=>{active=false;cancelAnimationFrame(frame);sub.remove()};
  },[state,save,play,haptic,mode]);
  const action=(label,press,primary=false)=><Pressable accessibilityRole="button" onPress={press} style={[s.key,primary&&{backgroundColor:tone}]}><Text style={[s.label,primary&&{color:'#151325'}]}>{label}</Text></Pressable>;
  return <View style={s.page}>
    <Sky opacity={.44}/>
    <View style={s.row}><Text style={[s.label,{color:tone,letterSpacing:3}]}>{mode.toUpperCase()}</Text>
      <Pressable style={{padding:13}} onPress={()=>{if(state==='play'){g.release();set('pause')}else home()}}><Text style={s.label}>{state==='play'?'Mola  Ⅱ':'Ana menü'}</Text></Pressable>
    </View>
    {state==='play'?<>
      <ProgressStrip index={g.n} count={list.length} title={g.title} fraction={g.i/g.targets.length} tint={tone} previous={g.remaining>0?g.previous:0}/>
      <View style={s.center}>
        <Text style={[s.label,{color:tone}]}>{g.i} / {g.targets.length}   {'◆'.repeat(g.i)}{'◇'.repeat(g.targets.length-g.i)}</Text>
        <SvgXml xml={scene(g,tone,still)} width={size} height={size*300/320}/>
        <Text style={s.note}>{hint}</Text>
      </View>
      <Pressable accessibilityRole="button" onPress={mode==='echo'?undefined:()=>{run.current.press();play('select')}} onPressIn={mode==='echo'?()=>run.current.press():undefined} onPressOut={()=>run.current.release()} style={({pressed})=>[s.key,{backgroundColor:tone,opacity:pressed?.78:1}]}>
        <Text style={[s.label,{color:'#10101d'}]}>{button}</Text>
      </Pressable>
    </>:<View style={s.center}>
      <Text style={s.title}>{state==='pick'?'Bölümler':state==='pause'?g.title:'Yolculuk tamamlandı'}</Text>
      <Text style={s.note}>{hint}</Text>
      {(state==='pick'||state==='end')?list.map(([title],i)=>
        <Pressable key={title} disabled={i+1>next} onPress={()=>start(i+1)} style={[s.key,{flexDirection:'row',justifyContent:'space-between',paddingHorizontal:20,opacity:i+1>next?.52:1,borderColor:i+1===next?tone:'transparent',borderWidth:1}]}>
          <Text style={s.label}>{num(i+1)}  ·  {title}</Text>
          <Text style={{color:tone}}>{i<done?'◆'.repeat(awards(data[mode][i])):i+1===next?'Başla':'Kilitli'}</Text>
        </Pressable>):<>
        {action('Devam et',()=>set('play'),true)}
        {action('Tekrar oyna',()=>start(g.n))}
        {action('Bölümler',()=>set('pick'))}
      </>}
    </View>}
    <Text style={s.note}>Dokunmatik taslak  ·  {done} / {list.length} bölüm</Text>
  </View>
}
const s=StyleSheet.create({
  page:{flex:1,paddingBottom:14,gap:9},row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingLeft:22,paddingRight:10},
  key:{height:56,width:'88%',maxWidth:420,alignSelf:'center',alignItems:'center',justifyContent:'center',borderRadius:18,backgroundColor:'#26253c'},
  label:{color:'#fffaff',fontWeight:'600',fontSize:16},center:{flex:1,alignItems:'center',justifyContent:'center',gap:14},
  title:{color:'white',fontSize:24,fontWeight:'700'},note:{color:'#c8c6de',fontSize:14,textAlign:'center',paddingHorizontal:22}
});

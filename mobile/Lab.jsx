import {beginEcho,playbackMode} from './echo.mjs';
import liquid from './LiquidSource';
import {tiles} from './glass.mjs';
import React,{useEffect,useRef,useState} from 'react';
import {AppState} from 'react-native';
import {WebView} from 'react-native-webview';
import {useAudioStream,setAudioModeAsync,requestRecordingPermissionsAsync} from 'expo-audio';
import * as Haptics from 'expo-haptics';
import template from './LabSource';

export default function Lab({mode,openLiquid,completed,sound,haptic,onWin,home}){
  // Freeze the document across save callbacks and microphone state updates.
  const [source]=useState(()=>({html:(mode===4?liquid:template).replace('__CONFIG__',JSON.stringify({mode,completed,sound,haptic,nativeLiquid:true,icons:tiles.slice(1)}))}));
  const view=useRef(null), epoch=useRef(0), live=useRef(false), last=useRef(0), queue=useRef(Promise.resolve());
  function level(v){view.current?.injectJavaScript('window.flowLevel?.('+v+');true;')}
  const {stream}=useAudioStream({channels:1,encoding:'float32',onBuffer:({data})=>{
    if(!live.current||Date.now()-last.current<32)return;
    const pcm=new Float32Array(data);
    if(!pcm.length)return;
    let energy=0;
    for(const x of pcm)energy+=x*x;
    last.current=Date.now();
    level(Math.min(1,Math.sqrt(energy/pcm.length))||0);
  }});
  function stop(){
    epoch.current++;
    live.current=false;
    try{stream.stop()}catch{}
    queue.current=queue.current.then(()=>setAudioModeAsync(playbackMode)).catch(()=>{});
  }
  function start(){
    const id=++epoch.current;
    queue.current=queue.current.then(async()=>{
      if(id!==epoch.current)return;
      const result=await beginEcho({
        permission:requestRecordingPermissionsAsync,
        active:()=>AppState.currentState==='active',
        valid:()=>id===epoch.current,configure:setAudioModeAsync,stream
      });
      if(id!==epoch.current)return;
      if(result!==1){level(result??-1);stop();return}
      last.current=0;
      live.current=true;
    }).catch(()=>{if(id===epoch.current){level(-1);stop()}});
  }
  useEffect(()=>{
    const sub=AppState.addEventListener('change',state=>{
      if(state==='background'||(state==='inactive'&&live.current)){
        stop();view.current?.injectJavaScript('window.flowPause?.();true;');
      }
    });
    return ()=>{sub.remove();stop()};
  },[stream]);
  function receive({nativeEvent}){
    let msg;
    try{msg=JSON.parse(nativeEvent.data)}catch{return}
    const {type,value}=msg||{};
    if(type==='home')home();
    if(type==='liquid'){stop();openLiquid()}
    if(type==='start')start();
    if(type==='stop')stop();
    if(type==='win'&&Array.isArray(value))onWin(...value);
    if(type==='haptic'&&haptic)Haptics.impactAsync(value>=20?Haptics.ImpactFeedbackStyle.Medium:Haptics.ImpactFeedbackStyle.Light).catch(()=>{});
  }
  return <WebView ref={view} source={source} originWhitelist={['*']} scrollEnabled={false}
    onShouldStartLoadWithRequest={({url})=>url==='about:blank'||url==='about:blank#'}
    onMessage={receive} onError={home} onContentProcessDidTerminate={home}
    style={{flex:1,backgroundColor:'#090812'}}/>;
}

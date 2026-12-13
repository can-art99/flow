import React, {useMemo} from 'react';
import {StyleSheet, View} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {fieldLevel,grabOffset,railLevel} from './controls.mjs';
import {Glyph} from './Home';

// The thumb represents the player's command. Device readings never reposition it
// during a drag. Only LightSession.sample drives the ring, score and readout.
export default function Controls({children,initial,span,target,tolerance,send,session,caption}) {
  const level=useSharedValue(initial);
  const width=useSharedValue(0);
  const offset=useSharedValue(0);
  const previousY=useSharedValue(0);
  const gestures=useMemo(()=>{
    function adjust(amount) {
      'worklet';
      if(amount===level.value)return;
      level.value=amount;
      scheduleOnRN(send,session,amount);
    }
    const rail=Gesture.Pan().minDistance(0).maxPointers(1)
      .onBegin(e=>{
        'worklet';
        if(width.value<=32)return;
        offset.value=grabOffset(e.x,width.value,level.value);
        if(!offset.value)adjust(railLevel(e.x,width.value));
      })
      .onUpdate(e=>{
        'worklet';
        if(width.value<=32)return;
        const next=railLevel(e.x,width.value,offset.value);
        adjust(next);
        if(next===0||next===1)offset.value=e.x-16-next*(width.value-32);
      });
    const field=Gesture.Pan().minDistance(3).maxPointers(1)
      .onBegin(e=>{'worklet'; previousY.value=e.absoluteY})
      .onUpdate(e=>{
        'worklet';
        adjust(fieldLevel(level.value,e.absoluteY-previousY.value,span));
        previousY.value=e.absoluteY;
      });
    return {rail,field};
  },[send,session,span,level,offset,width,previousY]);
  const thumb=useAnimatedStyle(()=>({transform:[{translateX:level.value*Math.max(0,width.value-32)}]}));
  const fill=useAnimatedStyle(()=>({width:level.value*Math.max(0,width.value-32)}));
  return <View style={s.body}>
    <GestureDetector gesture={gestures.field}>
      <View collapsable={false} style={s.field}>{children}</View>
    </GestureDetector>
    {caption}
    <View style={s.row}>
      <Glyph name="dim" size={20} color="#ffd59f"/>
      <GestureDetector gesture={gestures.rail}>
        <View collapsable={false} style={s.hit} onLayout={e=>{width.value=e.nativeEvent.layout.width}}>
          <View pointerEvents="none" style={s.track}>
            <Animated.View style={[s.fill,fill]}/>
            <View style={[s.zone,{left:((target-tolerance)*100)+'%',width:(tolerance*200)+'%'}]}/>
            <Animated.View style={[s.thumb,thumb]}/>
          </View>
        </View>
      </GestureDetector>
      <Glyph name="sun" size={23} color="#ffd59f"/>
    </View>
  </View>;
}
const s=StyleSheet.create({
  body:{flex:1,alignItems:'center',paddingBottom:14},
  field:{flex:1,justifyContent:'center',alignItems:'center',width:'100%',gap:8},
  row:{width:'90%',maxWidth:475,flexDirection:'row',alignItems:'center',gap:4},
  hit:{flex:1,height:64,justifyContent:'center',paddingHorizontal:16},
  track:{height:8,borderRadius:6,backgroundColor:'#383548'},
  fill:{height:8,borderRadius:6,backgroundColor:'#edb986'},
  zone:{position:'absolute',height:22,top:-7,borderRadius:10,backgroundColor:'#ffe3ae5c',borderWidth:1,borderColor:'#ffedc0'},
  thumb:{position:'absolute',top:-10,left:-14,height:28,width:28,borderRadius:14,backgroundColor:'#fff',borderWidth:4,borderColor:'#ffdda9',shadowOpacity:.55,shadowRadius:10,shadowColor:'#ffbb69',shadowOffset:{width:0,height:0}}
});

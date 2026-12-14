import React,{useMemo} from 'react';
import {View,StyleSheet} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {fieldLevel} from './controls.mjs';
import {Glyph} from './Home';

export default function Controls({children,initial,span,send,session,caption,left}) {
  const level=useSharedValue(initial),prev=useSharedValue(0);
  const drag=useMemo(()=>Gesture.Pan().minDistance(2).maxPointers(1)
    .onBegin(e=>{'worklet';prev.value=e.absoluteY})
    .onUpdate(e=>{
      'worklet';
      const next=fieldLevel(level.value,e.absoluteY-prev.value,span);
      prev.value=e.absoluteY;
      if(next===level.value)return;
      level.value=next;
      scheduleOnRN(send,session,next);
    }),[session,send,level,prev,span]);
  const thumb=useAnimatedStyle(()=>({transform:[{translateY:-level.value*span}]}));
  const fill=useAnimatedStyle(()=>({height:span*level.value}));
  return <GestureDetector gesture={drag}>
    <View collapsable={false} style={{flex:1,alignItems:'center',justifyContent:'space-evenly'}}>
      <View pointerEvents="none" style={{width:'100%',flexDirection:left?'row-reverse':'row',alignItems:'center'}}>
        <View style={{flex:1,alignItems:'center',justifyContent:'center',gap:9}}>{children}</View>
        <View style={{width:52,alignItems:'center',gap:18}}>
          <Glyph name="sun" size={22} color="#ffdcac"/>
          <View style={[s.track,{height:span}]}>
            <Animated.View style={[s.fill,fill]}/>
            <Animated.View style={[s.thumb,thumb]}/>
          </View>
          <Glyph name="dim" size={18} color="#ffdcac"/>
        </View>
      </View>
      {caption}
    </View>
  </GestureDetector>;
}
const s=StyleSheet.create({
  track:{width:6,borderRadius:3,backgroundColor:'#393647'},
  fill:{position:'absolute',bottom:0,width:6,borderRadius:3,backgroundColor:'#ffd49f'},
  thumb:{position:'absolute',bottom:-12,left:-9,height:24,width:24,borderRadius:12,backgroundColor:'white',borderColor:'#ffdaaa',borderWidth:4,shadowColor:'#ffcc90',shadowRadius:10,shadowOpacity:.8,shadowOffset:{width:0,height:0}}
});

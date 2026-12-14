import React,{useMemo} from 'react';
import {View,StyleSheet} from 'react-native';
import {Gesture,GestureDetector} from 'react-native-gesture-handler';
import Animated,{useAnimatedStyle,useSharedValue} from 'react-native-reanimated';
import {scheduleOnRN} from 'react-native-worklets';
import {fieldLevel,grabOffset,railLevel} from './controls.mjs';
import {Glyph} from './Home';

// The rail shows the command only. The scene uses measured brightness.
export default function Controls({children,initial,span,send,session,caption}) {
  const level=useSharedValue(initial),prev=useSharedValue(0);
  const width=useSharedValue(0),offset=useSharedValue(0);
  const {field,rail}=useMemo(()=>{
    function change(next){
      'worklet';
      if(level.value===next)return;
      level.value=next;
      scheduleOnRN(send,session,next);
    }
    const field=Gesture.Pan().minDistance(2).maxPointers(1)
      .onBegin(e=>{'worklet';prev.value=e.absoluteY})
      .onUpdate(e=>{
        'worklet';
        change(fieldLevel(level.value,e.absoluteY-prev.value,span));
        prev.value=e.absoluteY;
      });
    const rail=Gesture.Pan().minDistance(0).maxPointers(1)
      .onBegin(e=>{
        'worklet';
        if(width.value<=32)return;
        offset.value=grabOffset(e.x,width.value,level.value);
        change(railLevel(e.x,width.value,offset.value));
      })
      .onUpdate(e=>{
        'worklet';
        if(width.value<=32)return;
        const next=railLevel(e.x,width.value,offset.value);
        change(next);
        if(next===0||next===1)offset.value=e.x-16-next*(width.value-32);
      });
    return {field,rail};
  },[session,send,level,prev,span,width,offset]);
  const thumb=useAnimatedStyle(()=>({transform:[{translateX:level.value*Math.max(0,width.value-32)}]}));
  const fill=useAnimatedStyle(()=>({width:level.value*Math.max(0,width.value-32)}));
  return <View style={{flex:1,alignItems:'center'}}>
    <GestureDetector gesture={field}>
      <View collapsable={false} style={{flex:1,width:'100%',alignItems:'center',justifyContent:'center',gap:6}}>{children}</View>
    </GestureDetector>
    {caption}
    <View style={s.line}>
      <Glyph name="dim" size={18} color="#ffdcac"/>
      <GestureDetector gesture={rail}>
        <View collapsable={false} style={s.hit} onLayout={e=>{width.value=e.nativeEvent.layout.width}}>
          <View pointerEvents="none" style={s.track}>
            <Animated.View style={[s.fill,fill]}/>
            <Animated.View style={[s.thumb,thumb]}/>
          </View>
        </View>
      </GestureDetector>
      <Glyph name="sun" size={22} color="#ffdcac"/>
    </View>
  </View>;
}
const s=StyleSheet.create({
  line:{flexDirection:'row',width:'90%',maxWidth:475,alignItems:'center',gap:6},
  hit:{flex:1,height:58,justifyContent:'center',paddingHorizontal:16},
  track:{height:6,borderRadius:3,backgroundColor:'#393647'},
  fill:{height:6,borderRadius:3,backgroundColor:'#ffd49f'},
  thumb:{position:'absolute',top:-10,left:-13,height:26,width:26,borderRadius:13,backgroundColor:'white',borderColor:'#ffdaaa',borderWidth:4,shadowColor:'#ffcc90',shadowRadius:10,shadowOpacity:.8,shadowOffset:{width:0,height:0}}
});

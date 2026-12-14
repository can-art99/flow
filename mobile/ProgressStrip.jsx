import React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import {awards} from '../src/core/journey';

export default function ProgressStrip({index,count,title,fraction,tint,previous}){
  return <View style={s.panel}>
    <View style={s.line}>
      <Text style={[s.index,{color:tint}]}>{String(index).padStart(2,'0')} / {count}</Text>
      <Text numberOfLines={1} adjustsFontSizeToFit style={s.title}>{title}</Text>
      {!!previous&&<Text style={[s.prize,{color:tint}]}>✓  {'◆'.repeat(awards(previous))}</Text>}
    </View>
    <View style={s.line} accessibilityLabel={'Bölüm '+index+' / '+count}>
      {Array.from({length:count},(_,i)=><View key={i} style={[s.part,{backgroundColor:i+1<index?tint:i+1===index?tint+'66':'#ffffff1c'}]}>
        {i+1===index&&<View style={{backgroundColor:tint,width:Math.max(5,100*fraction)+'%',height:3}}/>}
      </View>)}
    </View>
  </View>
}
const s=StyleSheet.create({
  panel:{marginHorizontal:22,gap:8,paddingBottom:6},line:{flexDirection:'row',alignItems:'center'},
  index:{fontSize:13,fontWeight:'700',fontVariant:['tabular-nums']},title:{flex:1,marginHorizontal:12,color:'#f7f4ff',fontSize:15,fontWeight:'600'},
  prize:{fontSize:12,letterSpacing:2},part:{flex:1,marginHorizontal:1,height:3,borderRadius:2,overflow:'hidden'}
});

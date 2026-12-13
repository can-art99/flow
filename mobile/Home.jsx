import React,{memo,useEffect,useRef,useState} from 'react';
import {Animated,Image,Modal,Pressable,StyleSheet,Switch,Text,View,useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useReducedMotion} from 'react-native-reanimated';
import {LinearGradient} from 'expo-linear-gradient';
import {useFonts} from 'expo-font';
import {SvgXml} from 'react-native-svg';
import {icon} from '../src/web/icons';

const ink='#f9f8ff', amber='#ffd59f';
const modes=[
  ['Lumen','IŞIK VE OPTİK','Işık halkasını kristallerle buluştur.',amber,'#493438',require('./art/mode0.jpg')],
  ['Gravity','YER ÇEKİMİ','Telefonu eğ, küreyi yörüngede tut.','#b9a6ff','#2b2548',require('./art/mode1.jpg')],
  ['Momentum','İVME VE HAREKET','Küçük hareketlerle hızını ayarla.','#ff978f','#40272f',require('./art/mode2.jpg')],
  ['Polar','MANYETİZMA','Kutupları değiştir, parçacıkları yönlendir.','#85cef9','#1e3147',require('./art/mode3.jpg')],
  ['Echo','SES VE REZONANS','Sesinle yüksel, sessizlikle alçal.','#72e0cc','#173a39',require('./art/mode4.jpg')]
];
const logo='<svg viewBox="0 0 44 34" fill="none" stroke="#faf8ff" stroke-width="4.2" stroke-linecap="round"><path d="M3 13C14 13 13 3 24 3H40M3 22C16 22 15 12 26 12H35M3 31C17 31 17 21 28 21H30"/></svg>';
export const Glyph=memo(function Glyph({name,size=22,color=ink}){
  return <SvgXml xml={icon(name).replace(/currentColor/g,color)} width={size} height={size}/>;
});
const tap=({pressed})=>({opacity:pressed ? .68 : 1,transform:[{scale:pressed ? .97 : 1}]});
function Toggle({label,value,set,disabled}){
  return <View style={[s.line,{justifyContent:'space-between',minHeight:50}]}>
    <Text style={s.text}>{label}</Text>
    <Switch accessibilityLabel={label} value={value} onValueChange={set} disabled={disabled} trackColor={{true:'#db9f72',false:'#37364a'}}/>
  </View>;
}
function Artwork({source}){
  const still=useReducedMotion();
  const drift=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    if(still)return;
    const motion=Animated.loop(Animated.sequence([1,0].map(toValue=>Animated.timing(drift,{toValue,duration:2700,useNativeDriver:true,isInteraction:false}))));
    motion.start();
    return ()=>motion.stop();
  },[still,drift]);
  return <Animated.View pointerEvents="none" style={[s.art,{transform:[{translateY:drift.interpolate({inputRange:[0,1],outputRange:[-3,3]})}]}]}>
    <Image source={source} style={s.image} resizeMode="stretch" fadeDuration={0}/>
  </Animated.View>;
}
export default function Home({start,real,setReal,supported,sound,setSound,haptic,setHaptic,play}){
  const [index,select]=useState(0);
  const [open,settings]=useState(false);
  const [loaded]=useFonts({Manrope:require('./art/Manrope.ttf')});
  const font=loaded?{fontFamily:'Manrope'}:{fontWeight:'700'};
  const origin=useRef(0);
  const screen=useWindowDimensions(), safe=useSafeAreaInsets();
  const h=screen.height-safe.top-safe.bottom,w=Math.min(510,screen.width);
  const dense=h<645, tile=Math.min(w*.137,h*.081,66),title=Math.min(w*.136,h*.079,66);
  const [name,category,description,tone,,source]=modes[index];
  const move=n=>{const next=(n+modes.length)%modes.length;if(next!==index){play('select');select(next)}};
  return <View style={[s.page,{width:w,paddingTop:dense?4:15,paddingBottom:dense?9:19}]}>
    <View style={[s.line,s.inset]}>
      <SvgXml xml={logo} width={35} height={29}/>
      <Text style={[font,s.brand]}>FLOWY</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={sound?'Sesi kapat':'Sesi aç'} onPress={()=>setSound(!sound)} style={p=>[s.circle,tap(p)]}>
        <Glyph name={sound?'sound':'silent'}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Ayarlar" onPress={()=>settings(true)} style={p=>[s.circle,tap(p)]}><Glyph name="settings"/></Pressable>
    </View>
    <View style={s.stage} onMoveShouldSetResponder={e=>Math.abs(e.nativeEvent.pageX-origin.current)>10}
      onTouchStart={e=>{origin.current=e.nativeEvent.pageX}}
      onResponderRelease={e=>{const dx=e.nativeEvent.pageX-origin.current;if(Math.abs(dx)>38)move(index+(dx<0?1:-1))}}>
      <Artwork source={source}/>
      {[-1,1].map(dir=><Pressable key={dir} accessibilityRole="button" accessibilityLabel={dir<0?'Önceki oyun':'Sonraki oyun'}
        onPress={()=>move(index+dir)} style={p=>[s.arrow,dir<0?{left:9}:{right:9},tap(p)]}><Glyph name={dir<0?'left':'right'} color="#b2afc4"/></Pressable>)}
    </View>
    <View style={[s.line,{justifyContent:'center'}]}>
      <View style={[s.rule,{backgroundColor:tone}]}/><Text style={[font,s.category,{color:tone}]}>{category}</Text><View style={[s.rule,{backgroundColor:tone}]}/>
    </View>
    <View style={{height:title*1.4,justifyContent:'center'}}>
      <Text adjustsFontSizeToFit numberOfLines={1} style={[font,s.title,{fontSize:index===2?w*.078:title,letterSpacing:title*(index===2 ? .05 : .097)}]}>{name.toUpperCase()}</Text>
    </View>
    <Text numberOfLines={1} adjustsFontSizeToFit style={[s.note,s.inset,{fontSize:Math.min(17,w*.038)}]}>{description}</Text>
    <View style={[s.line,s.inset,{height:Math.max(50,Math.min(66,h*.081)),marginTop:dense?14:27}]}>
      {index===0?<><Pressable accessibilityRole="button" onPress={()=>start(false)} style={p=>[s.button,{flex:2},tap(p)]}>
        <LinearGradient colors={['#ffe2b0','#ffbd96']} start={{x:0,y:0}} end={{x:1,y:.8}} style={StyleSheet.absoluteFill}/>
        <Glyph name="play" color="#301d19"/><Text style={[font,s.btnText,{color:'#301d19'}]}>Oyna</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={()=>start(true)} style={p=>[s.button,s.dim,tap(p)]}><Glyph name="zen"/><Text style={[font,s.btnText]}>Zen</Text></Pressable></>:
        <View style={[s.button,s.dim]}><Text style={s.note}>Yakında  ·  Görsel önizleme</Text></View>}
    </View>
    <View style={{height:dense?45:58,alignItems:'center',justifyContent:'center'}}>
      {!index&&<Pressable accessibilityRole="switch" accessibilityState={{checked:real,disabled:!supported}} disabled={!supported}
        onPress={()=>setReal(!real)} style={p=>[s.light,tap(p)]}>
        <Glyph name={real?'sun':'dim'} size={16} color={real?amber:'#b7b5ca'}/>
        <Text style={{fontSize:12,color:real?amber:'#b7b5ca'}}>{real?'Gerçek parlaklık  ·  %20–65':supported?'Sanal parlaklık':'Sanal parlaklık  ·  Cihaz desteği yok'}</Text>
        {supported&&<View style={[s.toggle,real&&{backgroundColor:amber,alignItems:'flex-end'}]}><View style={s.pip}/></View>}
      </Pressable>}
    </View>
    <View style={s.tabs}>
      {modes.map(([label,,,color,bg],i)=><Pressable key={label} onPress={()=>move(i)}
        accessibilityRole="tab" accessibilityState={{selected:i===index}} style={p=>[s.tab,tap(p)]}>
        <View style={[s.tile,{width:tile,height:tile,backgroundColor:i===index?color:bg,borderRadius:tile*.3}]}>
          {i===index&&<View style={[s.rim,{borderColor:color,borderRadius:tile*.3+4}]}/>}
          <Glyph name={label} size={tile*.6} color={i===index?'#231d2a':color}/>
        </View>
        <Text numberOfLines={1} adjustsFontSizeToFit style={[font,{fontSize:Math.min(12,w*.026),color:i===index?color:'#aaa8bf'}]}>{label}</Text>
      </Pressable>)}
    </View>
    <Modal visible={open} transparent animationType="fade" onRequestClose={()=>settings(false)}>
      <View style={s.scrim}>
        <Pressable accessibilityLabel="Kapat" style={StyleSheet.absoluteFill} onPress={()=>settings(false)}/>
        <View style={s.sheet}>
          <Text style={[font,s.brand,{flex:0,marginBottom:14}]}>Ayarlar</Text>
          <Toggle label="Gerçek ekran parlaklığı" value={real} set={setReal} disabled={!supported}/>
          <Text style={[s.note,{textAlign:'left',fontSize:13}]}>{!supported?'Cihaz parlaklığı kullanılamıyor.':"Açıkken kaydırma ekranı %20–65 arasında ayarlar. Molada eski parlaklığa dönülür."}</Text>
          <Toggle label="Ses efektleri" value={sound} set={setSound}/>
          <Toggle label="Titreşim" value={haptic} set={setHaptic}/>
          <Text style={[s.note,{textAlign:'left',marginVertical:14}]}>Alttaki çubuğu sağa sola veya oyun alanını yukarı aşağı kaydır. Halkayı kristalin üzerinde yarım saniye tut.</Text>
          <Pressable accessibilityRole="button" style={[s.button,{height:50,backgroundColor:amber}]} onPress={()=>settings(false)}><Text style={[font,s.btnText,{color:'#301d19'}]}>Tamam</Text></Pressable>
        </View>
      </View>
    </Modal>
  </View>;
}
const s=StyleSheet.create({
  page:{flex:1,alignSelf:'center'},line:{flexDirection:'row',alignItems:'center',gap:11},inset:{marginHorizontal:'6%'},
  brand:{flex:1,fontSize:22,color:ink,letterSpacing:3},circle:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#ffffff15',backgroundColor:'#ffffff06'},
  stage:{flex:1,alignItems:'center',justifyContent:'center',overflow:'hidden'},
  art:{width:'100%',aspectRatio:424/334,maxHeight:'100%'},image:{width:'100%',height:'100%'},
  arrow:{position:'absolute',bottom:'7%',width:50,height:50,justifyContent:'center',alignItems:'center'},
  rule:{height:1,width:24,opacity:.52},category:{letterSpacing:2.7,fontSize:11},title:{textAlign:'center',color:ink},
  note:{color:'#bfbdcf',fontSize:14,lineHeight:21,textAlign:'center'},text:{color:ink,fontSize:16,fontWeight:'600'},
  button:{height:'100%',borderRadius:20,alignItems:'center',justifyContent:'center',gap:9,flexDirection:'row',overflow:'hidden'},
  dim:{flex:1,backgroundColor:'#ffffff09',borderWidth:1,borderColor:'#ffffff18'},btnText:{fontSize:17,color:ink},
  light:{height:44,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7,paddingHorizontal:12},
  toggle:{width:26,height:15,borderRadius:10,backgroundColor:'#424257',padding:2},pip:{width:11,height:11,borderRadius:6,backgroundColor:'#fff'},
  tabs:{width:'92%',alignSelf:'center',flexDirection:'row',justifyContent:'space-between'},
  tab:{alignItems:'center',width:'20%',gap:10},tile:{alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#ffffff0f'},
  rim:{position:'absolute',top:-5,bottom:-5,left:-5,right:-5,borderWidth:1},
  scrim:{flex:1,backgroundColor:'#070611bf',alignItems:'center',justifyContent:'center'},
  sheet:{backgroundColor:'#201f31',borderRadius:26,width:'90%',maxWidth:425,padding:22,borderColor:'#ffffff14',borderWidth:1}
});

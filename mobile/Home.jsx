import {tiles} from './glass.mjs';
import React,{memo,useEffect,useRef,useState} from 'react';
import {Animated,Image,ScrollView,Modal,Pressable,StyleSheet,Switch,Text,View,useWindowDimensions} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useReducedMotion} from 'react-native-reanimated';
import {LinearGradient} from 'expo-linear-gradient';
import {useFonts} from 'expo-font';
import {SvgXml} from 'react-native-svg';
import {progress} from '../src/core/journey';
import {Universe,summary,monogram,num} from './Journey';
import {modeMark} from './brand.mjs';
import {icon} from '../src/web/icons';

const ink='#f9f8ff', amber='#ffd59f';
const modes=[
  ['Lumen','IŞIK VE OPTİK','Işık halkasını kristallerle buluştur.',amber,'#493438',require('./art/scene0.jpg')],
  ['Gravity','YER ÇEKİMİ','Düşüşünü yavaşlat, geçitleri aş.','#b9a6ff','#2b2548',require('./art/scene1.jpg')],
  ['Momentum','İVME VE HAREKET','Bilyeleri ger, enerjiyi aktar.','#ff978f','#40272f',require('./art/scene2.jpg')],
  ['Polar','MANYETİZMA','İnciyi çek veya it, halkaları doldur.','#85cef9','#1e3147',require('./art/scene3.jpg')],
  ['Echo','SES VE REZONANS','Sesinle veya dokunarak yüksel.','#72e0cc','#173a39',require('./art/scene4.jpg')],
  ['Liquid','HÂL DEĞİŞİMİ','Suyu birleştir, buzu sektir, buharı yönlendir.','#77dfff','#16374a',require('./art/scene5.jpg')]
];

export const Glyph=memo(function Glyph({name,size=22,color=ink}){
  return <SvgXml xml={name==='Liquid'?'<svg viewBox="0 0 32 32"><path d="M16 3Q6 14 6 20a10 10 0 0 0 20 0Q26 14 16 3ZM11 20Q11 25 16 25" fill="none" stroke="'+color+'" stroke-width="2.2" stroke-linecap="round"/></svg>':modeMark(name,color)??icon(name).replace(/currentColor/g,color)} width={size} height={size}/>;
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
  const [side,setSide]=useState(0);
  const drift=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    if(still)return;
    const motion=Animated.loop(Animated.sequence([1,0].map(toValue=>Animated.timing(drift,{toValue,duration:2700,useNativeDriver:true,isInteraction:false}))));
    motion.start();
    return ()=>motion.stop();
  },[still,drift]);
  return <View pointerEvents="none" style={s.art} onLayout={({nativeEvent:{layout:{width,height}}})=>setSide(Math.min(width,height*1.19))}>
    <Animated.View style={{width:side,height:side,transform:[{translateY:drift.interpolate({inputRange:[0,1],outputRange:[-3,3]})}]}}>
      <Image source={source} style={s.image} resizeMode="contain" fadeDuration={0}/>
      {[false,true].map(horizontal=><LinearGradient key={String(horizontal)} start={{x:0,y:0}} end={horizontal?{x:1,y:0}:{x:0,y:1}}
        colors={['#10101d','#10101d00','#10101d00','#10101d']} locations={horizontal?[0,.12,.88,1]:[.085,.22,.78,.915]} style={StyleSheet.absoluteFill}/>)}
    </Animated.View>
  </View>;
}
export default function Home({lab,data,levels,tab,setTab,openDraft,gravity,start,real,setReal,supported,sound,setSound,haptic,setHaptic,play}){
  const {done,total,complete}=summary(data);
  const index=tab,select=setTab;
  const [universe,showUniverse]=useState(false);
  const [open,settings]=useState(false);
  const [loaded]=useFonts({Manrope:require('./art/Manrope.ttf')});
  const font=loaded?{fontFamily:'Manrope'}:{fontWeight:'700'};
  const origin=useRef(0);
  const screen=useWindowDimensions(), safe=useSafeAreaInsets();
  const h=screen.height-safe.top-safe.bottom,w=Math.min(510,screen.width);
  const dense=h<645, tile=Math.min(w*.125,h*.081,66),title=Math.floor(Math.min(w*.103,h*.068,46));
  const [name,category,description,tone,,source]=modes[index];
  const move=n=>{const next=(n+modes.length)%modes.length;if(next!==index){play('select');select(next)}};
  return <View style={[s.page,{width:w,paddingTop:dense?4:15,paddingBottom:dense?9:19}]}>
    <View style={[s.line,s.inset]}>
      <SvgXml xml={monogram} width={48} height={36}/>
      <Text style={[font,s.brand]}>Flowy</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={sound?'Sesi kapat':'Sesi aç'} onPress={()=>setSound(!sound)} style={p=>[s.circle,tap(p)]}>
        <Glyph name={sound?'sound':'silent'}/>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Ayarlar" onPress={()=>settings(true)} style={p=>[s.circle,tap(p)]}><Glyph name="settings"/></Pressable>
    </View>
    <View style={s.stage} onMoveShouldSetResponder={e=>Math.abs(e.nativeEvent.pageX-origin.current)>10}
      onTouchStart={e=>{origin.current=e.nativeEvent.pageX}}
      onResponderRelease={e=>{const dx=e.nativeEvent.pageX-origin.current;if(Math.abs(dx)>38)move(index+(dx<0?1:-1))}}>
      {index===0&&universe?<Universe data={data}/>:<Artwork source={source}/>}
      {index===0&&<Pressable accessibilityRole="button" onPress={()=>showUniverse(v=>!v)} style={p=>[{position:'absolute',bottom:'4%',height:50,justifyContent:'center',paddingHorizontal:16},tap(p)]}><Text style={[font,s.note,{color:amber}]}>{universe?'Prizma':'Evrenim'}</Text></Pressable>}
      {[-1,1].map(dir=><Pressable key={dir} accessibilityRole="button" accessibilityLabel={dir<0?'Önceki oyun':'Sonraki oyun'}
        onPress={()=>move(index+dir)} style={p=>[s.arrow,dir<0?{left:9}:{right:9},tap(p)]}><Glyph name={dir<0?'left':'right'} color="#b2afc4"/></Pressable>)}
    </View>
    <View style={[s.line,{justifyContent:'center'}]}>
      <View style={[s.rule,{backgroundColor:tone}]}/><Text style={[font,s.category,{color:tone}]}>{index?category:'EVRENİM  ·  '+done+' / 20  ·  ◆ '+total}</Text><View style={[s.rule,{backgroundColor:tone}]}/>
    </View>
    <View style={{height:title*1.68,justifyContent:'center'}}>
      <Text numberOfLines={1} allowFontScaling={false} style={[font,s.title,{fontSize:title,lineHeight:Math.ceil(title*1.29),letterSpacing:title*.052}]}>{name.toUpperCase()}</Text>
    </View>
    <Text numberOfLines={1} adjustsFontSizeToFit style={[s.note,s.inset,{fontSize:Math.min(17,w*.038)}]}>{index?description:complete?'Yıldızın doğdu. Eksik kristalleri topla.':'Her bölümde yıldızın biraz daha parlasın.'}</Text>
    <View style={[s.line,s.inset,{height:Math.max(50,Math.min(66,h*.081)),marginTop:dense?14:27}]}>
      {index===0?<><Pressable accessibilityRole="button" onPress={levels} style={p=>[s.button,{flex:1.65},tap(p)]}>
        <LinearGradient colors={['#ffe2b0','#ffbd96']} start={{x:0,y:0}} end={{x:1,y:.8}} style={StyleSheet.absoluteFill}/>
        <Text style={[font,s.btnText,{color:'#301d19'}]}>Yolculuk</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={()=>start(false)} style={p=>[s.button,s.dim,tap(p)]}><Text adjustsFontSizeToFit numberOfLines={1} style={[font,s.btnText,{fontSize:15}]}>Sonsuz</Text></Pressable>
      <Pressable accessibilityRole="button" onPress={()=>start(true)} style={p=>[s.button,s.dim,tap(p)]}><Text style={[font,s.btnText]}>Zen</Text></Pressable></>:
        <><Pressable accessibilityRole="button" onPress={openDraft} style={p=>[s.button,{flex:1,backgroundColor:tone},tap(p)]}>
          <Text style={[font,s.btnText,{color:'#141323'}]}>Oyna</Text>
        </Pressable>{index===1&&<Pressable accessibilityRole="button" onPress={gravity} style={p=>[s.button,s.dim,tap(p)]}>
          <Text style={[font,s.btnText]}>Yörünge</Text>
        </Pressable>}</>}
    </View>
    <View style={{height:dense?45:58,alignItems:'center',justifyContent:'center'}}>
      {index>0&&<Text style={s.note}>{lab[index-1].length} / 10 bölüm  ·  Mola ile bölüm seç</Text>}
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
        <View style={{alignItems:'center',justifyContent:'center',width:tile,height:tile}}>
          {i===index&&<View style={{position:'absolute',width:tile+6,height:tile+6,borderRadius:tile*.35,borderColor:color,borderWidth:1.4}}/>}
          <SvgXml xml={tiles[i]} width={tile} height={tile}/>
        </View>
        <Text numberOfLines={1} adjustsFontSizeToFit style={[font,{fontSize:Math.min(12,w*.024),color:i===index?color:'#aaa8bf'}]}>{label}</Text>
      </Pressable>)}
    </View>
    <Modal visible={open} transparent animationType="fade" onRequestClose={()=>settings(false)}>
      <View style={s.scrim}>
        <Pressable accessibilityLabel="Kapat" style={StyleSheet.absoluteFill} onPress={()=>settings(false)}/>
        <ScrollView style={[s.sheet,{maxHeight:'92%'}]} contentContainerStyle={{padding:22}}>
          <Text style={[font,s.brand,{flex:0,marginBottom:14}]}>Ayarlar</Text>
          <Toggle label="Gerçek ekran parlaklığı" value={real} set={setReal} disabled={!supported}/>
          <Text style={[s.note,{textAlign:'left',fontSize:13}]}>{!supported?'Cihaz parlaklığı kullanılamıyor.':"Açıkken kaydırma ekranı %20–65 arasında ayarlar. Molada eski parlaklığa dönülür."}</Text>

          <Toggle label="Ses efektleri" value={sound} set={setSound}/>
          <Toggle label="Titreşim" value={haptic} set={setHaptic}/>
          <Text style={[s.note,{textAlign:'left',marginVertical:14}]}>LUMEN’de alttaki çubuğu sağa sola ya da sahneyi yukarı aşağı kaydır. Işık İzi’nde yolu izle, Rezonans’ta çember kapanırken hedefte ol, Kırılma’da parlayan kristalleri sırayla doldur.</Text>
          <Pressable accessibilityRole="button" style={[s.button,{height:50,backgroundColor:amber}]} onPress={()=>settings(false)}><Text style={[font,s.btnText,{color:'#301d19'}]}>Tamam</Text></Pressable>
        </ScrollView>
      </View>
    </Modal>
  </View>;
}
const s=StyleSheet.create({
  page:{flex:1,alignSelf:'center'},line:{flexDirection:'row',alignItems:'center',gap:11},inset:{marginHorizontal:'6%'},
  brand:{flex:1,fontSize:25,color:ink,letterSpacing:-.7},circle:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#ffffff15',backgroundColor:'#ffffff06'},
  stage:{flex:1,alignItems:'center',justifyContent:'center',overflow:'hidden'},
  art:{width:'100%',height:'100%',alignItems:'center',justifyContent:'center',overflow:'hidden'},image:{width:'100%',height:'100%'},
  arrow:{position:'absolute',bottom:'4%',width:50,height:50,justifyContent:'center',alignItems:'center'},
  rule:{height:1,width:24,opacity:.52},category:{letterSpacing:2.7,fontSize:11},title:{textAlign:'center',color:ink},
  note:{color:'#bfbdcf',fontSize:14,lineHeight:21,textAlign:'center'},text:{color:ink,fontSize:16,fontWeight:'600'},
  button:{height:'100%',borderRadius:20,alignItems:'center',justifyContent:'center',gap:9,flexDirection:'row',overflow:'hidden'},
  dim:{flex:1,backgroundColor:'#ffffff09',borderWidth:1,borderColor:'#ffffff18'},btnText:{fontSize:17,color:ink},
  light:{height:44,flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7,paddingHorizontal:12},
  toggle:{width:26,height:15,borderRadius:10,backgroundColor:'#424257',padding:2},pip:{width:11,height:11,borderRadius:6,backgroundColor:'#fff'},
  tabs:{width:'92%',alignSelf:'center',flexDirection:'row',justifyContent:'space-between'},
  tab:{alignItems:'center',width:'16.6%',gap:10},tile:{alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'#ffffff0f'},
  rim:{position:'absolute',top:-5,bottom:-5,left:-5,right:-5,borderWidth:1},
  scrim:{flex:1,backgroundColor:'#070611bf',alignItems:'center',justifyContent:'center'},
  sheet:{backgroundColor:'#201f31',borderRadius:26,width:'90%',maxWidth:425,borderColor:'#ffffff14',borderWidth:1}
});


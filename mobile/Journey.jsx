import React,{useState} from 'react';
import {View,Text,Image,Pressable,ScrollView,StyleSheet,useWindowDimensions} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {SvgXml} from 'react-native-svg';
import {nebula} from './sky.mjs';
import {stages} from '../src/modes/journey';
import {progress,awards} from '../src/core/journey';

const gold='#ffd5a2',white='#fcf8ff',dim='#b9b7d3';
export const num=n=>String(n).padStart(2,'0');
export const summary=data=>progress(data,'lumen',stages.length);
const sky={uri:nebula};
const wrap=(body,w=360,h=300)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'">'+body+'</svg>';
export const monogram=wrap(`<defs><linearGradient id="a" x2="1" y2="0.6"><stop stop-color="#ffd0a5"/><stop offset=".42" stop-color="#ffaee7"/><stop offset=".7" stop-color="#aa89fa"/><stop offset="1" stop-color="#8ccaff"/></linearGradient></defs>
<path fill="url(#a)" fill-rule="evenodd" d="M7 59 C-3 49 10 35 17 27 C41 -26 67 13 38 27 C61 18 53 53 68 37 C79 23 72 58 90 28 Q103 8 98 42 C83 100 42 51 12 66 Q7 69 7 59Z M37 45 C26 40 49 23 47 34 Q46 43 37 45Z"/>
<path fill="#fff" opacity=".52" d="M9 63 Q19 0 44 5 Q25 9 21 46 Z M10 63 Q35 44 62 57 Q80 64 95 46 Q81 69 58 61 Q30 51 10 63Z"/><circle cx="78" cy="10" r="10" fill="#ffbcab" opacity=".12"/><circle cx="78" cy="10" r="7.5" fill="#ffccb2" opacity=".29"/><circle cx="78" cy="10" r="5.75" fill="#fff4dd"/>`,102,72);
const defs=`<defs>
<radialGradient id="a"><stop stop-color="#fffbe4"/><stop offset=".31" stop-color="#ffcc92"/><stop offset=".84" stop-color="#ec805f"/><stop offset="1" stop-color="#ffdfab"/></radialGradient>
<radialGradient id="b"><stop stop-color="#fffbdb"/><stop offset=".13" stop-color="#ffc183" stop-opacity=".87"/><stop offset=".44" stop-color="#ff9258" stop-opacity=".28"/><stop offset="1" stop-color="#eb745c" stop-opacity="0"/></radialGradient>
</defs>`;
function star(x,y,r){
  return `<g transform="translate(${x} ${y}) scale(${r})"><circle r="2.6" fill="url(#b)"/><path d="M0 -1 Q.1 -.08 .8 0 Q.1 .08 0 1 Q-.1 .08 -.8 0 Q-.1 -.08 0 -1" fill="#fffce6"/></g>`;
}
export function Sky({opacity=.75}){
  return <Image pointerEvents="none" source={sky} resizeMode="cover" style={[StyleSheet.absoluteFill,{width:'100%',height:'100%',opacity}]}/>;
}
export function Universe({data}){
  const {done,complete,total}=summary(data);
  const [size,resize]=useState(270);
  const r=complete?36:6+done*.81;
  let body=defs;
  for(let i=0;i<4;i++){
    const radius=63+i*35;
    body+='<ellipse cx="180" cy="150" rx="'+radius+'" ry="'+radius*.53+'" transform="rotate(-26 180 150)" stroke="#e2caff" stroke-opacity=".24" stroke-width=".8" fill="none"/>';
    for(let j=0;j<5;j++){
      const a=j*Math.PI*.4+i*1.13+.4;
      const x=180+radius*(.899*Math.cos(a)+.232*Math.sin(a)),y=150+radius*(-.438*Math.cos(a)+.476*Math.sin(a));
      body+=i*5+j<done?star(x,y,6):'<circle cx="'+x+'" cy="'+y+'" r="2" fill="#aca0cb" opacity=".62"/>';
    }
  }
  body+='<circle cx="180" cy="150" r="'+(r*3+38)+'" fill="url(#b)"/><circle cx="180" cy="150" r="'+r+'" fill="url(#a)"/>'+star(180,150,r*1.82);
  // Prototype milestones add planets without depending on Lumen completion.
  const planets=progress(data,'gravity',3).done;
  for(let i=0;i<planets;i++){
    const angle=.7+2.4*i, radius=105+i*19;
    const x=180+radius*Math.cos(angle), y=150+radius*.52*Math.sin(angle);
    body+='<circle cx="'+x+'" cy="'+y+'" r="'+(7+i*2)+'" fill="'+['#bba4ff','#9cdeff','#ffc2ad'][i]+'"/><circle cx="'+(x-2)+'" cy="'+(y-2)+'" r="2" fill="#fff"/>';
  }
  if(total>=50)for(let i=0;i<8;i++)body+=star(180+52*Math.cos(i*Math.PI/4),150+52*Math.sin(i*Math.PI/4),4);
  return <View style={s.sky} onLayout={e=>{const {width,height}=e.nativeEvent.layout;resize(Math.min(width,height*1.2))}}>
    <Sky/><LinearGradient pointerEvents="none" colors={['#10101d','#10101d00','#10101d00','#10101d']} locations={[0,.18,.82,1]} style={StyleSheet.absoluteFill}/><SvgXml xml={wrap(body)} width={size} height={size/1.2}/>
  </View>
}
const groups=['İlk ışık','Ritim ve renk','Aynalar','Yıldızın doğuşu'];
export function Levels({data,back,launch}){
  const {total,done,next}=summary(data);
  const [pick,set]=useState(next);
  const {width}=useWindowDimensions(),w=Math.min(width-36,426);
  const [space,measure]=useState(360);
  const row=Math.min(116,Math.max(68,Math.floor((space-8)/4)));
  const band=row-18;
  const reward=[[10,'Ay ışığı teması'],[20,'Kutup ışığı izi'],[35,'Cam akoru'],[50,'Yıldız tacı']].find(([k])=>total<k);
  return <View style={s.page}>
    <Sky opacity={.38}/>
    <View style={s.top}>
      <Pressable accessibilityLabel="Evrene dön" onPress={back} style={s.back}><Text style={[s.text,{fontSize:29}]}>‹</Text></Pressable>
      <Text style={s.cap}>L U M E N</Text>
      <Text style={{color:gold}}>◆ {total}/60</Text>
    </View>
    <Text style={s.title}>Işık yolculuğu</Text>
    <Text style={s.sub}>{done} / 20 bölüm  ·  {done===20?'Yıldız doğdu':'Yıldızı aydınlat'}</Text>
    <ScrollView style={{flex:1,width:w,alignSelf:'center'}} onLayout={e=>measure(e.nativeEvent.layout.height)}
      showsVerticalScrollIndicator contentContainerStyle={{paddingTop:4}}>
      {groups.map((title,i)=>{
        const coords=[0,1,2,3,4].map(j=>[27+(w-54)*j/4,band/2-Math.max(0,(band-60)/2)*Math.sin(j*1.57+i*1.7)]);
        return <View key={title} style={{height:row}}>
          <Text style={s.group}>{num(i+1)}    {title}</Text>
          <View style={{height:band}}>
            <SvgXml width={w} height={band} xml={wrap(defs+'<path d="M'+coords.map(p=>p.join(' ')).join(' L')+'" fill="none" stroke="#8580ab" stroke-dasharray="3 4"/>'+coords.map(([x,y],j)=>(i*5+j<done||i*5+j+1===pick)?'<circle cx="'+x+'" cy="'+y+'" r="29" fill="url(#b)" opacity=".58"/>':'').join(''),w,band)}/>
            {coords.map(([x,y],j)=>{
              const n=i*5+j+1,locked=n>next,active=n===pick;
              return <Pressable key={j} accessibilityRole="button" accessibilityLabel={num(n)+' '+stages[n-1].title} disabled={locked} onPress={()=>set(n)}
                style={{position:'absolute',left:x-24,top:y-band/2,width:48,height:band,alignItems:'center',justifyContent:'center'}}>
                <View style={[s.node,band<60&&{width:32,height:32},active?s.active:locked?s.locked:null]}><Text style={{fontWeight:'700',fontSize:15,color:active?'#321d24':locked?'#89859e':gold}}>{num(n)}</Text></View>
                <Text style={{color:gold,fontSize:9,height:14,marginTop:3}}>{'◆'.repeat(awards(data.lumen?.[n-1]))}</Text>
              </Pressable>
            })}
          </View>
        </View>
      })}
    </ScrollView>
    <View style={{alignItems:'center',paddingVertical:10,gap:7}}>
      <Text style={s.text}>{num(pick)}  ·  {stages[pick-1].title}</Text>
      <Text style={s.sub}>{reward?reward[0]+' ◆   ·   '+reward[1]:'Tüm ödüller açıldı'}</Text>
      <Pressable style={s.cta} onPress={()=>launch(pick)}><Text style={s.dark}>{pick<=done?'Tekrar oyna':'Başla'}</Text></Pressable>
    </View>
  </View>
}
export function Result({g,launch,back,home}){
  const last=g.stage.n===stages.length;
  const tiny=useWindowDimensions().height<730;
  return <View style={[s.page,{justifyContent:'center',alignItems:'center',gap:tiny?6:14}]}>
    <Sky opacity={.6}/>
    <Text style={s.cap}>LUMEN   /   {num(g.stage.n)}</Text>
    <Text style={s.title}>{last?'Yıldız doğdu':'Bölüm tamamlandı'}</Text>
    <Text style={s.sub}>{g.reward?'Açıldı  ·  '+g.reward:g.stage.title}</Text>
    <SvgXml width={tiny?155:280} height={tiny?86:156} xml={wrap(defs+[0,1,2].map(i=>(g.mask&(1<<i))?star(60+80*i,i===1?61:91,i===1?31:22):'<circle cx="'+(60+80*i)+'" cy="'+(i===1?61:91)+'" r="9" fill="none" stroke="#baafd4"/>').join(''),280,156)}/>
    {['Bölümü bitir','Hedefte %80 hassasiyet','Hata yapmadan bitir'].map((label,i)=><Text key={i} style={{color:g.mask&(1<<i)?gold:dim}}>{g.mask&(1<<i)?'◆':'◇'}   {label}</Text>)}
    <Pressable style={s.cta} onPress={()=>last?home():launch(g.stage.n+1)}><Text style={s.dark}>{last?'Evrenime dön':'Devam et  ·  '+stages[g.stage.n].title}</Text></Pressable>
    <View style={{flexDirection:'row',gap:30}}>
      <Pressable style={s.back} onPress={()=>launch(g.stage.n)}><Text style={s.text}>Tekrar oyna</Text></Pressable>
      <Pressable style={s.back} onPress={back}><Text style={s.text}>Bölümler</Text></Pressable>
    </View>
  </View>
}
const s=StyleSheet.create({
  page:{flex:1,backgroundColor:'#0b0b19'},sky:{flex:1,width:'100%',justifyContent:'center',alignItems:'center'},
  title:{color:white,fontSize:28,fontWeight:'700',textAlign:'center',marginVertical:5},
  cap:{letterSpacing:2,color:gold,fontSize:13,fontWeight:'700'},text:{color:white,fontWeight:'600',fontSize:16},
  group:{color:'#e5e0f6',letterSpacing:1,fontSize:13,lineHeight:18,fontWeight:'600',marginLeft:5},
  sub:{fontSize:13,textAlign:'center',color:dim},top:{paddingHorizontal:20,flexDirection:'row',alignItems:'center',justifyContent:'space-between',height:56},
  back:{minWidth:44,minHeight:44,justifyContent:'center'},node:{width:39,height:39,borderRadius:20,borderWidth:1,borderColor:gold,backgroundColor:'#392837',alignItems:'center',justifyContent:'center'},
  active:{backgroundColor:gold,borderColor:white,borderWidth:2},locked:{backgroundColor:'#191828',borderColor:'#393750'},
  cta:{backgroundColor:gold,borderRadius:18,width:'87%',maxWidth:425,height:54,justifyContent:'center',alignItems:'center',marginTop:7},
  dark:{color:'#291825',fontSize:17,fontWeight:'700'}
});

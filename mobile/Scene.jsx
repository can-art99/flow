import React, {memo} from 'react';
import {Canvas, Circle, Group, LinearGradient, Path, RadialGradient, Rect, vec} from '@shopify/react-native-skia';

import {reflection} from '../src/modes/journey';
const amber='#ffd29f', sky='#1c1630';
const spectrum=['#ff9080','#ffbc8d','#ffefae','#98f2c3','#86dffb','#9398ff','#c897fc'];
const colors=[amber,'#a3e5ff','#ff9fb1','#a8ffdd','#c6adff'];
const stars=Array.from({length:60},(_,i)=>(
  <Circle key={i} cx={(i*127.3)%390} cy={(i*i*12.17+47)%390} r={.4+(i%5)*.19} color={i%3?'#eeeaff55':'#ffd8bca0'}/>
));
function Glow({x,y,r,color}) {
  return <Circle cx={x} cy={y} r={r}>
    <RadialGradient c={vec(x,y)} r={r} colors={[color,color+'00']}/>
  </Circle>;
}
const Prism=memo(function Prism({hero}){
  const top=hero?82:287, bottom=hero?277:351, left=hero?76:157, right=390-left;
  return <Group>
    <Group opacity={.18}><Glow x={195} y={hero?205:320} r={hero?180:68} color="#ffb689"/></Group>
    <Path path={`M195 ${top} L${left} ${bottom} H${right}Z`}>
      <LinearGradient start={vec(left,top)} end={vec(right,bottom)}
        colors={['#fff6dd','#ffab75','#593951','#160e26','#b6a5fd']}/>
    </Path>
    <Path path={`M195 ${top} L${left} ${bottom} H${right}Z`} color="#ffedce" style="stroke" strokeWidth={2.6}/>
    <Path path={`M195 ${top+11} L${left+10} ${bottom-5} H${right-10}Z`} color="#ffefda88" style="stroke" strokeWidth={1.3}/>
    {!hero && <Group>
      <Path path="M195 287 L206 286 L242 343 L233 351Z">
        <LinearGradient start={vec(195,287)} end={vec(233,351)} colors={['#fff9dc','#ffaf71','#bf91fc','#fff2dd']}/>
      </Path>
      <Path path="M195 299 L167 346 H223Z">
        <LinearGradient start={vec(167,346)} end={vec(223,346)} colors={['#ffc26b','#683650','#160d27','#9576bd']}/>
      </Path>
      <Glow x={162} y={348} r={11} color="#ffcd94"/>
      <Path path="M149 348 H175 M162 341 V355" color="#fff5dc" style="stroke" strokeWidth={1}/>
    </Group>}
    {hero && <Group>
      <Path path="M195 82 L220 75 L336 256 L314 277 Z">
        <LinearGradient start={vec(195,82)} end={vec(314,277)} colors={['#fff3c2','#f6b991','#826ea4','#fcddc9','#aea6f5']}/>
      </Path>
      {spectrum.map((col,i)=><Path key={i} path={`M246 185 L390 ${132+i*19}`} strokeWidth={7} style="stroke">
        <LinearGradient start={vec(246,185)} end={vec(390,185)} colors={['#fffaef',col,col+'55']}/>
      </Path>)}
      <Path path="M0 154 L139 171 L246 185" color="#ffae6480" strokeWidth={10} style="stroke"/>
      <Path path="M0 154 L139 171 L246 185" color="#fff5d8" strokeWidth={3} style="stroke"/>
      <Glow x={139} y={171} r={37} color="#ffbf82"/>
      <Glow x={246} y={185} r={39} color="#ffeecc"/>
      <Circle cx={139} cy={171} r={5} color="white"/>
      <Circle cx={246} cy={185} r={6} color="white"/>
    </Group>}
    <Glow x={195} y={top} r={17} color="#fff5d9"/>
  </Group>;
});
function arc(radius) {
  return `M ${195-radius} 319 A ${radius} ${radius} 0 0 1 ${195+radius} 319`;
}
const guides=Array.from({length:6},(_,i)=><Path key={i} path={arc(80+42.2*i)} style="stroke" strokeWidth={1} color="#faf0ff18"/>);
function TrialGuide({g,color,x,y}){
  if(g.trial==='trace'){
    const u=g.elapsed/g.duration;
    return <Group>{Array.from({length:21},(_,i)=>{
      const v=i/20, a=g.sign*(.33-.72*v);
      const r=80+211*(g.base+g.sign*.24*Math.sin(v*Math.PI)**2);
      return <Circle key={i} cx={195+r*Math.sin(a)} cy={319-r*Math.cos(a)}
        r={i===20?5:2.4} color={v<u?color:color+'77'}/>;
    })}</Group>;
  }
  if(g.trial==='pulse'){
    return <Group>
      <Circle cx={x} cy={y} r={29+35*(1-g.beat)} style="stroke" strokeWidth={2}
        color={g.beat>.78?'#ffffff':color+'99'}/>
      {[0,1,2].map(i=><Circle key={i} cx={175+20*i} cy={30} r={5} color={i<g.part?color:'#ffffff38'}/>)}
      <Path path={arc(80+211*(1-g.target))} style="stroke" strokeWidth={2} color={color+'44'}/>
    </Group>;
  }
  if(g.trial==='split')return <Group>{g.nodes.map(({value,angle},i)=>{
    if(i===g.part)return null;
    const r=80+211*value, px=195+r*Math.sin(angle), py=319-r*Math.cos(angle);
    return <Group key={i}>
      <Path path={`M${px} ${py-15} l11 15 -11 15 -11 -15Z`} color={i<g.part?color:color+'99'}
        style={i<g.part?'fill':'stroke'} strokeWidth={2}/>
      {Array.from({length:i+1},(_,j)=><Circle key={j} cx={px+8*(j-i/2)} cy={py+24} r={2.5} color={color}/>)}
    </Group>;
  })}</Group>;
  return null;
}
function Field({g,crystals}) {
  const t=80+211*g.target,r=80+211*g.wave.x;
  const dx=Math.sin(g.angle),dy=-Math.cos(g.angle);
  const mirror=g.trial==='mirror';
  const {mx,my}=reflection(g.wave.x,g.angle);
  const target=mirror?reflection(g.target,g.angle):{x:195+t*dx,y:319+t*dy};
  const {x,y}=target;
  const point=mirror?reflection(g.wave.x,g.angle):{x:195+r*dx,y:319+r*dy};
  const {x:px,y:py}=point;
  const direction=g.target>g.wave.x?-1:1;
  const reflected=mirror&&r>157;
  const color=({mirror:'#84f8da',trace:'#86e8ff',pulse:'#d7afff',split:'#ffb493'})[g.trial]??colors[g.hits%5];
  return <Group>
    <Group opacity={.17}><Glow x={195} y={319} r={180} color="#ff945b"/></Group>
    {guides}
    {!mirror&&<Path path={arc(t)} color={color+'59'} style="stroke" strokeWidth={1.2}/>}
    {mirror&&<Group>
      <Path path={`M${mx-68} ${my} h136`} style="stroke" strokeWidth={6} color="#80ede5"/>
      <Path path={`M${mx-68} ${my-3} h136`} style="stroke" strokeWidth={2} color="#ffffff"/>
      <Path path={`M195 319 L${mx} ${my} L${x} ${y}`} style="stroke" strokeWidth={2} color="#7debe955"/>
    </Group>}
    <Path path={arc(r)+' Z'}>
      <RadialGradient c={vec(195,319)} r={r} colors={['#ffbf9822','#ffbf9809','#ffbf9855']}/>
    </Path>
    <Path path={arc(r)} style="stroke" strokeWidth={9} color="#ffbf9829"/>
    <Path path={arc(r)} style="stroke" strokeWidth={2.5} color={g.lock?color:crystals>=10?'#a1dcff':amber}/>
    {!g.cooldown && <Group>
      <TrialGuide g={g} color={color} x={x} y={y}/>
      {spectrum.map((col,i)=><Path key={i} path={`M195 319 ${reflected?'L'+mx+' '+my:''} L${px+(i-3)*1.1} ${py}`} color={col} style="stroke" strokeWidth={1.35}/>)}
      {!g.lock&&Math.abs(g.wave.x-g.target)>.16&&<Path path={`M${px-7} ${py+direction*15} l7 ${direction*6} 7 ${-direction*6}`} style="stroke" color="#fff5e4" strokeWidth={2.8}/>}
      {crystals>=20&&!mirror&&[.28,.4,.55,.66,.82].map((v,i)=><Circle key={i} cx={195+(px-195)*v+4*Math.sin(g.wave.x*5+i)} cy={319+(py-319)*v} r={2} color="#bcffff"/>)}
      <Glow x={px} y={py} r={18} color="#fff1db"/>
      <Glow x={x} y={y} r={38+g.charge*17} color={color}/>
      <Path path={`M${x} ${y-21} l15 21 -15 21 -15 -21Z`}>
        <LinearGradient start={vec(x-15,y)} end={vec(x+15,y)} colors={['#ffffff',color,'#fff6d9',color]}/>
      </Path>
      <Path path={`M${x} ${y-21} v42 l15 -21Z`} color="#392b4955"/>
      <Path path={`M${x-15} ${y} l15 21 15 -21Z`} color="#ff986633"/>
      <Circle cx={x} cy={y} r={28} color={color+'28'} style="stroke" strokeWidth={7}/>
      <Circle cx={x} cy={y} r={29} color={color+'ce'} style="stroke" strokeWidth={1.3}/>
      {g.charge>0 && <Circle cx={x} cy={y} r={25+g.charge*4} style="stroke" color="#fff9ef" strokeWidth={g.charge*4}/>}
    </Group>}
    <Prism hero={false}/>
  </Group>;
}

export default function Scene({size,game,crystals=0}) {
  const s=size/390;
  return <Canvas style={{width:size,height:size}} pointerEvents="none">
    <Group transform={[{scale:s}]}>
      <Rect x={0} y={0} width={390} height={390}>
        <RadialGradient c={vec(195,195)} r={195} colors={[sky,'#0d0d19']}/>
      </Rect>
      {stars}
      {game?<Field g={game} crystals={crystals}/>:<Prism hero/>}
    </Group>
  </Canvas>;
}

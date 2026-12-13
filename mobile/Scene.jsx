import React, {memo} from 'react';
import {Canvas, Circle, Group, LinearGradient, Path, RadialGradient, Rect, vec} from '@shopify/react-native-skia';

const amber='#ffd29f', sky='#18172c';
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
        colors={['#fff6dd','#ffab75','#593951','#211e3b','#b6a5fd']}/>
    </Path>
    <Path path={`M195 ${top} L${left} ${bottom} H${right}Z`} color="#ffedce" style="stroke" strokeWidth={2.6}/>
    <Path path={`M195 ${top+11} L${left+10} ${bottom-5} H${right-10}Z`} color="#ffefda88" style="stroke" strokeWidth={1.3}/>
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
function Field({g}) {
  const t=80+211*g.target,r=80+211*g.wave.x;
  const dx=Math.sin(g.angle),dy=-Math.cos(g.angle);
  const x=195+t*dx,y=319+t*dy;
  const color=colors[g.hits%5];
  return <Group>
    {guides}
    <Path path={arc(t)} color={color+'59'} style="stroke" strokeWidth={1.2}/>
    <Path path={arc(r)+' Z'}>
      <RadialGradient c={vec(195,319)} r={r} colors={['#ffbf9822','#ffbf9809','#ffbf9855']}/>
    </Path>
    <Path path={arc(r)} style="stroke" strokeWidth={9} color="#ffbf9829"/>
    <Path path={arc(r)} style="stroke" strokeWidth={2.5} color={g.lock?color:amber}/>
    {!g.cooldown && <Group>
      {spectrum.map((col,i)=><Path key={i} path={`M195 305 L${195+r*dx+(i-3)*1.1} ${319+r*dy}`} color={col} style="stroke" strokeWidth={1.35}/>)}
      <Glow x={195+r*dx} y={319+r*dy} r={18} color="#fff1db"/>
      <Glow x={x} y={y} r={38+g.charge*17} color={color}/>
      <Path path={`M${x} ${y-21} l15 21 -15 21 -15 -21Z`}>
        <LinearGradient start={vec(x-15,y)} end={vec(x+15,y)} colors={['#ffffff',color,'#fff6d9',color]}/>
      </Path>
      <Path path={`M${x} ${y-21} v42 l15 -21Z`} color="#392b4955"/>
      <Circle cx={x} cy={y} r={29} color={color+'65'} style="stroke" strokeWidth={1.3}/>
      {g.charge>0 && <Circle cx={x} cy={y} r={25+g.charge*4} style="stroke" color="#fff9ef" strokeWidth={g.charge*4}/>}
    </Group>}
    <Prism hero={false}/>
  </Group>;
}

export default function Scene({size,game}) {
  const s=size/390;
  return <Canvas style={{width:size,height:size}} pointerEvents="none">
    <Group transform={[{scale:s}]}>
      <Rect x={0} y={0} width={390} height={390}>
        <RadialGradient c={vec(195,195)} r={195} colors={[sky,'#0d0d19']}/>
      </Rect>
      {stars}
      {game?<Field g={game}/>:<Prism hero/>}
    </Group>
  </Canvas>;
}

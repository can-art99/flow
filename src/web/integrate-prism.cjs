module.exports=s=>"import Glass from './src/web/Prism';\n"+s
.replace("import {Journey,goals,stages} from '../FLOW/src/modes/journey';","import {Journey,goals,stages} from '../FLOW/src/modes/journey'; import {missions as names4} from './src/modes/prism.mjs'; names4.forEach((title,i)=>{stages[i].title=title});")
.replace("const launch=n=>start(false,false,n);",`const launch=n=>n<=7?setPhase('prism'+n):start(false,false,n);
  const linked=useRef(false);
  useEffect(()=>{
    if(loaded&&phase==='home'&&!linked.current){
      linked.current=true;
      const part=new URLSearchParams(location.search).get('prism');if(part==='1'||part==='5')launch(Number(part))
    }
  },[loaded,phase]);`)
.replace("if(phase==='levels'||",`if(phase.startsWith('prism'))return <Glass initial={Number(phase.at(-1))} preview={summary(data).next<Number(phase.at(-1))} save={game=>{if(game.n<=summary(data).next)persist(complete(data,'lumen',20,game.n,game.mask))}}
    next={()=>summary(data).next>=7?launch(8):levels()} map={levels} menu={home} sound={sound} warning={note}/>;
  if(phase==='levels'||`)

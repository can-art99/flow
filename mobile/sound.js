import {createAudioPlayer,setAudioModeAsync} from 'expo-audio';

const files={
  chime:require('./sounds/chime.wav'),
  finish:require('./sounds/finish.wav'),
  select:require('./sounds/select.wav'),open:require('./sounds/open.wav'),
  align:require('./sounds/align.wav'),miss:require('./sounds/miss.wav'),end:require('./sounds/end.wav'),
  crystal1:require('./sounds/crystal1.wav'),crystal2:require('./sounds/crystal2.wav'),
  crystal3:require('./sounds/crystal3.wav'),crystal4:require('./sounds/crystal4.wav'),
  crystal5:require('./sounds/crystal5.wav')
};

export function makeSoundBank(){
  const players=new Map();
  let generation=0;
  const setup=setAudioModeAsync({playsInSilentMode:false,interruptionMode:'mixWithOthers',
    allowsRecording:false,shouldPlayInBackground:false}).catch(()=>{});
  function stop(){
    generation++;
    for(const player of players.values())player.pause();
  }
  return {
    async play(name){
      const ticket=generation;
      try{
        await setup;
        if(ticket!==generation)return;
        let player=players.get(name);
        if(!player){
          player=createAudioPlayer(files[name],{allowsExternalPlayback:false,updateInterval:1000});
          players.set(name,player);
        }else{
          await player.seekTo(0);
        }
        if(ticket===generation)player.play();
      }catch{/* Sound is optional. Keep the game and brightness restoration running. */}
    },
    stop,
    dispose(){stop();for(const player of players.values())player.remove();players.clear()}
  };
}

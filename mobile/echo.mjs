// iOS rejects recording when playsInSilentMode is omitted (defaults to false).
export const captureMode={allowsRecording:true,playsInSilentMode:true,allowsBackgroundRecording:false,shouldPlayInBackground:false};
export const playbackMode={allowsRecording:false,playsInSilentMode:false,allowsBackgroundRecording:false,shouldPlayInBackground:false};

export async function beginEcho({permission,active,valid,configure,stream}){
  const result=await permission();
  if(!valid())return;
  if(!result.granted)return -2;
  // The permission alert can still be dismissing when its promise resolves.
  for(let i=0;i<40&&valid()&&!active();i++)await new Promise(resolve=>setTimeout(resolve,50));
  if(!valid())return;
  if(!active())return -3;
  try{await configure(captureMode)}catch{return -4}
  if(!valid())return;
  if(!active())return -3;
  try{await stream.start()}catch{return -5}
  if(!valid()||!active()){stream.stop();return -3}
  return 1;
}

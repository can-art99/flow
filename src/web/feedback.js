export function preference(key, fallback) {
  try { return localStorage.getItem('flow.1.'+key) ?? fallback; }
  catch { return fallback; }
}
export function save(key, value) {
  try {localStorage.setItem('flow.1.'+key,String(value)); return true;}
  catch {return false;}
}
export class Feedback {
  audio = null;
  sound = preference('sound','yes')==='yes';
  haptic = preference('haptic','yes')==='yes';
  supported = typeof navigator.vibrate==='function';
  unlock() {
    if(!this.sound) return;
    try {
      this.audio ??= new AudioContext();
      if(this.audio.state==='suspended')this.audio.resume().catch(()=>{});
    } catch {this.sound=false;}
  }
  note(hz,duration=.24,offset=0,gain=.06) {
    const ctx=this.audio;
    if(!this.sound || !ctx)return;
    const tone=ctx.createOscillator(), env=ctx.createGain();
    const start=ctx.currentTime+offset;
    tone.frequency.value=hz;
    env.gain.setValueAtTime(0,start);
    env.gain.linearRampToValueAtTime(gain,start+.012);
    env.gain.exponentialRampToValueAtTime(.0001,start+duration);
    tone.connect(env);env.connect(ctx.destination);
    tone.start(start);tone.stop(start+duration+.01);
  }
  cue(event) {
    if(event.type==='hit') {
      const pitch=[392,440,523,587,659][event.combo-1];
      this.note(pitch,.52);this.note(pitch*1.5,.55,.055,.04);this.note(pitch*2,.6,.13,.024);
    }else this.note(146.83,.34);
    if(this.supported && this.haptic) {
      try {navigator.vibrate(event.type==='hit'?12:21);}catch{}
    }
  }
}

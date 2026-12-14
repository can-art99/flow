// Original, deterministic short glass and felt tones. Generated offline on npm ci.
import {mkdirSync, writeFileSync} from 'node:fs';
const dir=new URL('../sounds/',import.meta.url);
mkdirSync(dir,{recursive:true});
const rate=44100, tau=2*Math.PI;
function render(name,seconds,notes,peak){
  const n=Math.floor(seconds*rate),samples=new Float64Array(n);
  for(const [start,hz,volume,decay,bend=0,shimmer=.15] of notes){
    const begin=Math.round(start*rate);
    for(let i=begin;i<n;i++){
      const t=(i-begin)/rate;
      const phase=tau*hz*(t+bend*.043*(1-Math.exp(-t/.043)));
      const body=Math.sin(phase)+.16*Math.sin(phase*2.002)*Math.exp(-15*t);
      const glass=shimmer*(Math.sin(phase*3.013)+.38*Math.sin(phase*5.18))*Math.exp(-23*t);
      const env=(1-Math.exp(-t*370))*Math.exp(-t/decay);
      samples[i]+=volume*env*(body+glass);
    }
  }
  // Small early reflections. Short smooth tail prevents clicks when retriggered.
  let max=0;
  for(let i=0;i<n;i++){
    samples[i]+=.13*(samples[i-1351]||0)+.08*(samples[i-2207]||0);
    samples[i]*=Math.min(1,(n-i)/1600);
    max=Math.max(max,Math.abs(samples[i]));
  }
  const wav=Buffer.alloc(44+n*2);
  wav.write('RIFF');wav.writeUInt32LE(36+n*2,4);wav.write('WAVEfmt ',8);
  wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);
  wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);
  wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(n*2,40);
  for(let i=0;i<n;i++)wav.writeInt16LE(Math.round(samples[i]*peak*32767/max),44+i*2);
  writeFileSync(new URL(name+'.wav',dir),wav);
}
render('select',.17,[[0,494,1,.033,.28],[.024,740,.42,.027]],.17);
render('open',.7,[[0,246.94,1,.15,-.12],[.055,369.99,.75,.11],[.135,554.37,.62,.15],[.19,739.99,.32,.115]],.29);
render('align',.24,[[0,739.99,.7,.048,-.08],[.019,1108.73,.41,.055]],.125);
render('miss',.46,[[0,293.66,.85,.078,.31,.03],[.078,185,1,.101,.14,.02]],.21);
render('end',.88,[[0,369.99,.65,.14],[.105,293.66,.73,.14],[.227,185,1,.17,.03,.03]],.24);
[493.88,554.37,659.25,739.99,987.77].forEach((f,i)=>{
  render('crystal'+(i+1),.76,[[0,f*.5,.7,.1,.08],[.007,f,1,.15,-.023,.26],
    [.062,f*1.5,.41,.14],[.12,f*2,.205,.105],[.184,f*1.002,.16,.12]],.32);
});
render('finish',1.85,[[0,146.83,.85,.35],[.03,293.66,.65,.43],[.10,440,.46,.42],[.19,587.33,.37,.4],[.30,740,.24,.35],[.43,880,.17,.26],[.49,1318,.10,.25]],.33);
render('chime',2.1,[[0,196,.7,.45],[.035,392,.6,.52],[.1,587.33,.51,.5],[.19,784,.37,.4],[.27,988,.21,.37],[.41,1174,.21,.35],[.55,1568,.1,.22]],.32);

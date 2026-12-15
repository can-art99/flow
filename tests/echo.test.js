import {test} from 'node:test';
import assert from 'node:assert/strict';
import {beginEcho,playbackMode} from '../mobile/echo.mjs';

test('iOS capture requires a compatible audio mode and no background recording',async()=>{
 const calls=[];
 const opts={permission:async()=>({granted:true}),active:()=>true,valid:()=>true,
 configure:async mode=>{
 assert.equal(mode.playsInSilentMode,true);
 assert.equal(mode.allowsRecording,true);
 assert.equal(mode.allowsBackgroundRecording,false);
 assert.equal(mode.shouldPlayInBackground,false);
 calls.push('config')},
 stream:{start:async()=>calls.push('start'),stop:()=>calls.push('stop')}};
 assert.equal(await beginEcho({...opts,permission:async()=>({granted:false})}),-2);
 assert.equal(await beginEcho({...opts,valid:()=>false}),undefined);
 assert.deepEqual(calls,[]);
 let checks=0;
 assert.equal(await beginEcho({...opts,active:()=>++checks>1}),1);
 assert.deepEqual(calls,['config','start']);
 assert.equal(playbackMode.allowsRecording,false);
 assert.equal(playbackMode.playsInSilentMode,false);
 const fail=async()=>{throw Error()};
 assert.equal(await beginEcho({...opts,configure:fail}),-4);
 assert.equal(await beginEcho({...opts,stream:{start:fail}}),-5);
 let ok=true;
 assert.equal(await beginEcho({...opts,valid:()=>ok,stream:{...opts.stream,start:async()=>{ok=false}}}),-3);
 assert.equal(calls.at(-1),'stop');
});

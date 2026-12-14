import test from 'node:test';
import assert from 'node:assert/strict';
import {Sketch,sketches} from '../src/modes/sketches.js';
import {complete,progress} from '../src/core/journey.js';
for(const mode of Object.keys(sketches))test(mode+' touch journey',()=>{
  let data={};
  for(let n=1;n<=3;n++){
    const g=new Sketch(mode,n);
    for(let tick=0;tick<120*55&&!g.mask;tick++){
      if(tick%12===0){
        if(mode==='momentum'&&g.v<.35)g.press();
        if(mode==='polar'&&g.pole!==g.target)g.press();
        if(mode==='echo')g.y>g.target?g.press():g.release();
      }
      g.step(1/120);
    }
    assert.ok(g.mask&1,mode+' '+n);
    data=complete(data,mode,3,n,g.mask);
  }
  assert.equal(progress(data,mode,3).done,3);
});

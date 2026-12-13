import test from 'node:test';
import assert from 'node:assert/strict';
import { InputHub, manualLight, screenLight } from '../src/core/input.js';
import { Clock, STEP } from '../src/core/physics.js';
import { Lumen } from '../src/modes/lumen.js';

test('physical source requires driver, fresh data, calibrated sample and cleanup',()=>{
  const hub=new InputHub();
  hub.start(screenLight(),0);
  assert.equal(hub.state,'unavailable');
  let receive,stopped=0;
  const sensor=screenLight({watchBrightness(fn){receive=fn;return ()=>stopped++}});
  hub.start(sensor,0);
  receive(-1,0); receive(NaN,0);
  assert.equal(hub.read(0),null);
  receive(.425,10);
  assert.ok(Math.abs(hub.read(10)-.5)<1e-6);
  receive(.8,20);
  assert.equal(hub.read(20),1);
  assert.equal(hub.read(1521),null);
  assert.equal(hub.state,'stale');
  assert.equal(stopped,1);
  const manual=manualLight();
  hub.start(manual,2000);
  manual.set(.2,2001);
  receive(.45,2002);
  assert.equal(hub.read(30000),.2);
  assert.equal(hub.source.kind,'simulated');
});
test('denied source closes even on synchronous error',()=>{
  const hub=new InputHub();
  let released=false;
  hub.start(screenLight({watchBrightness(fn,fail){fail(); return ()=>released=true;}}),0);
  assert.equal(hub.read(0),null);
  assert.equal(released,true);
});
test('30/60/120 frames produce the same physical response',()=>{
  const run=fps=>{
    const g=new Lumen(), clock=new Clock();
    for(let i=0;i<fps*5;i++) clock.advance(1/fps,dt=>g.step(dt,g.target));
    return [g.wave,g.hits,g.score];
  };
  assert.deepEqual(run(30),run(120));
  assert.deepEqual(run(60),run(120));
});
function tick(g,seconds,input) {
  for(let i=0;i<seconds/STEP;i++)g.step(STEP,input??g.target);
}
test('first target is untimed, brief crossing cannot score, staying still cannot farm',()=>{
  const g=new Lumen();
  tick(g,40,.9);
  assert.equal(g.lives,3);
  assert.equal(g.score,0);
  tick(g,1,.67);
  assert.equal(g.score,10);
  tick(g,40,.67);
  assert.equal(g.lives,0);
  assert.equal(g.combo,0);
  assert.ok(g.done);
});
test('Zen is untimed and unranked',()=>{
  const g=new Lumen(true);
  tick(g,6);
  tick(g,600,0);
  assert.equal(g.lives,3);
  assert.ok(g.hits>=4);
  assert.equal(g.score,0);
});
test('all targets stay in reach, combo caps at five',()=>{
  const g=new Lumen(false,247);
  for(let i=0;i<18000;i++) {
    g.step(STEP,g.target);
    assert.ok(g.target>0 && g.target<1);
    assert.ok(Math.abs(Math.sin(g.angle)*(80+211*g.target))+35<195);
  }
  assert.ok(g.hits>100);
  assert.equal(g.score,50*g.hits-100);
});

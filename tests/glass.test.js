import test from 'node:test';
import assert from 'node:assert/strict';
import {tiles} from '../mobile/glass.mjs';
import {readFileSync} from 'node:fs';

test('each game has a distinct inline vector with isolated paint references',()=>{
  assert.equal(new Set(tiles).size,6);
  const used=new Set();
  for(const svg of tiles){
    const ids=[...svg.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
    for(const id of ids){assert.ok(!used.has(id));used.add(id)}
    for(const match of svg.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.includes(match[1]));
    assert.doesNotMatch(svg,/<script|<image|href=/);
  }
});
test('mobile launcher icon is an opaque RGB square at store resolution',()=>{
  const png=readFileSync(new URL('../mobile/flow-icon.png',import.meta.url));
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20),png[25]],[1024,1024,2]);
  assert.equal(png.includes(Buffer.from('tRNS')),false);
});

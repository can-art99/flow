export const STEP = 1/120;
export class Clock {
  carry=0;
  advance(seconds, update) {
    this.carry += Math.max(0, Math.min(.1, seconds));
    while (this.carry+1e-10 >= STEP) {
      update(STEP);
      this.carry -= STEP;
    }
  }
}
// Critically damped radial response. Independent of frame rate.
export function spring(body, target, dt, speed=25) {
  const delta = body.x-target;
  const b = body.v+speed*delta;
  const decay = Math.exp(-speed*dt);
  body.x = target+(delta+b*dt)*decay;
  body.v = (body.v-b*speed*dt)*decay;
}
export function randomStream(seed) {
  let state=seed>>>0;
  return () => ((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
}

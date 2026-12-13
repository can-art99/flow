import { clamp, InputHub, manualLight, screenLight } from '../src/core/input.js';

function valid(value) {
  if (!Number.isFinite(value) || value < 0 || value > 1) throw Error('Invalid device reading');
  return value;
}

// Serialize hardware calls. Each run owns its baseline until restoration completes.
// Only confirmed device samples reach InputHub, never an unacknowledged gesture.
export class LightSession {
  constructor(api, os, now = () => performance.now()) {
    this.api = api;
    this.os = os;
    this.now = now;
    this.hub = new InputHub();
    this.pending = Promise.resolve();
    this.run = null;
  }
  async begin(real, initial=.26) {
    if (this.run) throw Error('Session already started');
    const run = this.run = { real, changed:false, desired:null, last:-Infinity, busy:false };
    await this.pending;
    if (this.run !== run) return false;
    if (!real) {
      run.source = manualLight();
      this.hub.start(run.source, this.now());
      run.source.set(initial, this.now());
      return true;
    }
    const api = this.api;
    if (!await api.isAvailableAsync()) throw Error('Brightness unavailable');
    run.automatic = this.os === 'android' && await api.isUsingSystemBrightnessAsync();
    run.original = valid(await api.getBrightnessAsync());
    if (this.run !== run) return false;
    run.source = screenLight({
      watchBrightness: (send,fail) => {
        run.send = send;
        run.fail = fail;
        return () => { run.send = null; };
      }
    });
    this.hub.start(run.source, this.now());
    run.send(run.original, this.now());
    run.last = this.now();
    return true;
  }
  adjust(amount) {
    const run=this.run;
    if (!run?.source || !Number.isFinite(amount)) return;
    if (!run.real) { run.source.set(clamp(amount), this.now()); return; }
    const [low,high]=run.source.range;
    run.desired = low+(high-low)*clamp(amount);
  }
  sample() {
    const run=this.run, now=this.now();
    const value=this.hub.read(now);
    if (value===null || !run?.real || run.busy) return value;
    // Coalesce swipes. Poll slowly when still, at most 25 writes per second.
    if (now-run.last < (run.desired===null ? 400 : 40)) return value;
    const target=run.desired;
    run.desired=null;
    run.last=now;
    run.busy=true;
    this.pending = (async()=>{
      try {
        if (target!==null) {
          run.changed=true;
          await this.api.setBrightnessAsync(target);
        }
        if (this.run!==run) return;
        const actual=valid(await this.api.getBrightnessAsync());
        if (this.run===run) run.send?.(actual,this.now());
      } catch {
        if (this.run===run) run.fail();
      } finally { run.busy=false; }
    })();
    return value;
  }
  end() {
    const run=this.run;
    this.run=null;
    this.hub.stop();
    if (!run?.changed) return this.pending;
    const restore=this.pending.then(async()=>{
      if (run.automatic) await this.api.restoreSystemBrightnessAsync();
      else await this.api.setBrightnessAsync(run.original);
    });
    this.pending=restore.catch(()=>{});
    return restore;
  }
}

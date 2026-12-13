// Hardware is opt-in. No implicit simulation on permission denial or signal loss.
export const clamp = (n, min=0, max=1) => Math.min(max, Math.max(min,n));

export class InputHub {
  constructor() {
    this.session = 0;
    this.stop();
  }
  stop() {
    this.session++;
    const release = this.release;
    this.release = null;
    this.state = 'off';
    this.value = null;
    this.source = null;
    release?.();
  }
  start(source, now, range = source.range) {
    this.stop();
    if (!source.available) { this.state = 'unavailable'; return; }
    const [lo,hi] = range;
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) throw RangeError('Invalid calibration');
    const session = this.session;
    this.source = source;
    this.state = 'waiting';
    this.since = now;
    const fail = () => {
      if (session !== this.session) return;
      this.stop();
      this.state = 'unavailable';
    };
    try {
      const release = source.subscribe((v,t) => {
        if (session !== this.session || !Number.isFinite(v) || !Number.isFinite(t) || t < this.since) return;
        this.since = t;
        this.state = 'active';
        this.value = clamp((v-lo)/(hi-lo));
      }, fail);
      if (session === this.session) this.release = release;
      else release?.();
    } catch { fail(); }
  }
  read(now) {
    if (this.source && now-this.since > this.source.timeout) {
      this.stop();
      this.state = 'stale';
    }
    return this.value;
  }
}

export function manualLight() {
  let push;
  return {
    kind:'simulated', label:'Sanal parlaklık', available:true,
    range:[0,1], timeout:Infinity,
    subscribe(fn) { push=fn; return () => { push=null; }; },
    set(value, time) { push?.(value,time); }
  };
}

// Only native hosts providing a real, read-only subscription can enable this path.
// Host must report normalized screen intensity on the same monotonic clock.
export function screenLight(driver) {
  return {
    kind:'device', label:'Ekran parlaklığı', available:typeof driver?.watchBrightness === 'function',
    range:[0.20,0.65], timeout:1500,
    subscribe(next, fail) {
      return driver.watchBrightness((v,t) => {
        if (Number.isFinite(v) && v>=0 && v<=1) next(v,t);
      }, fail);
    }
  };
}

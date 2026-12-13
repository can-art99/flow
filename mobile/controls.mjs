// All horizontal distances are in points, relative to the stationary hit area.
// These helpers run on the UI thread and in the input regression tests.
export function railLevel(x, width, offset=0) {
  'worklet';
  return Math.min(1, Math.max(0, (x - 16 - offset) / Math.max(1,width - 32)));
}

export function grabOffset(x,width,level) {
  'worklet';
  const offset=x-16-level*(width-32);
  return Math.abs(offset)<=14 ? offset : 0;
}

export function fieldLevel(level,dy,span) {
  'worklet';
  return Math.min(1, Math.max(0,level-dy/span));
}

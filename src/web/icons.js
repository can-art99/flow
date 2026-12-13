const icons={
  settings:'<path d="M3 8h4m4 0h10M3 16h10m4 0h4"/><circle cx="9" cy="8" r="2.3"/><circle cx="15" cy="16" r="2.3"/>',
  sound:'<path d="M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6m2.5-9q6 6 0 12"/>',
  silent:'<path d="M4 9h4l5-4v14l-5-4H4zM17 10l5 5m0-5-5 5"/>',
  left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
  zen:'<path d="M12 12C8 5 2 6 2 12s6 7 10 0 10-6 10 0-6 7-10 0Z"/>',
  play:'<path d="M6 4.6Q6 2.3 8.2 3.7L20 11q1.7 1 0 2L8.2 20.3Q6 21.7 6 19.4Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M9 5v14m6-14v14" stroke-width="3"/>',
  sun:'<circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  dim:'<circle cx="12" cy="12" r="3.5"/><path d="M12 4v.3m0 15.4v.3M4 12h.3m15.4 0h.3M6.4 6.4l.1.1m11 11 .1.1m-11.2 0 .1-.1m11-11 .1-.1"/>',
  cup:'<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3q0 6 5 6m9-6h4q0 6-5 6m-4 3v5m-4 0h8"/>',
  gem:'<path d="M12 1 21 12 12 23 3 12Z" fill="currentColor" stroke="none"/>',
  Lumen:'<path d="m12 4-8.5 15h17zM1 11h7l8 .5 6-2.5m-6 2.5 6 1m-5-.4 5 3.9"/>',
  Gravity:'<circle cx="12" cy="12" r="4.3" fill="currentColor"/><ellipse cx="12" cy="12" rx="11" ry="6.1" transform="rotate(-36 12 12)"/><circle cx="18.8" cy="5" r="1.8" fill="currentColor"/>',
  Momentum:'<circle cx="16.5" cy="10" r="5.2"/><path d="m3 9 6-2m-8 7 8-3m-4 7 7-3"/>',
  Polar:'<g transform="rotate(37 12 12)"><path d="M4 4h5v9a3 3 0 0 0 6 0V4h5v9a8 8 0 0 1-16 0zM4 8h5m6 0h5"/></g>',
  Echo:'<path stroke-width="2" d="M2 11v2m4-6v10m4-14v18m4-15v12m4-10v8m4-5v2"/>'
};
export function icon(key) {
  return '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(key[0]===key[0].toUpperCase()?1.4:1.8)+'">'+icons[key]+'</svg>';
}

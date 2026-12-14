// One vector silhouette for the launcher icon and the mobile header.
const mark='<defs><linearGradient id="ribbon" x1="0%" y1="85%" x2="100%" y2="15%"><stop offset="0%" stop-color="#ffc79e"/><stop offset="33%" stop-color="#ffbde2"/><stop offset="55%" stop-color="#d6adff"/><stop offset="79%" stop-color="#b8e5ee"/><stop offset="100%" stop-color="#9dffcd"/></linearGradient></defs><path fill="url(#ribbon)" d="M0 378 C55 345 60 275 100 191 C166 52 258 0 401 0 H530 L458 73 H340 C226 73 149 135 96 257 C160 153 218 113 329 113 H446 L380 180 H270 C196 180 144 222 101 296 C146 237 214 210 281 210 H361 L303 269 H236 C143 269 130 378 32 378 Z"/>';
export const symbol='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 530 378">'+mark+'</svg>';
export const launcher='<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#100c22"/><g transform="translate(113 240) scale(1.44)">'+mark+'</g></svg>';

const marks={
  Lumen:'<path d="M48 14 86 83H10L28 51 48 47V40L32 43Z M4 47 32 43 28 51 4 55Z M68 39 98 31V38L70 43Z M72 47 98 45V52L74 51Z M76 55 98 61V68L78 59Z"/>',
  Gravity:'<path d="M23 58A29 29 0 0 1 76 34Q55 52 23 64Z M26 69Q56 58 79 40A29 29 0 0 1 26 69Z"/><path fill="none" stroke="currentColor" stroke-width="5" d="M21 55C-24 103 70 55 89 31Q98 18 89 19 M67 24 73 21"/><circle cx="81" cy="19" r="5"/>',
  Momentum:'<circle cx="72" cy="32" r="22"/><path d="M3 65 47 30 49 40Z M0 86 51 45 58 53Z M27 88 63 56 76 58Z"/>',
  Polar:'<g transform="rotate(35 50 50)"><path d="M18 16H38V29H18Z M62 16H82V29H62Z M18 34H38V55A12 12 0 0 0 62 55V34H82V55A32 32 0 0 1 18 55Z"/></g>',
  Echo:'<path d="M6 47 19 38V59L6 68Z M25 33 38 24V69L25 78Z M44 19 57 10V81L44 90Z M63 34 76 25V68L63 77Z M82 47 95 38V58L82 67Z"/>'
};
export function modeMark(name,color){
  if(!Object.hasOwn(marks,name))return null;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="'+color+'">'+marks[name].replace(/currentColor/g,color)+'</svg>';
}

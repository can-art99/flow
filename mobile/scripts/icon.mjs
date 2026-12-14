// Render the exact in-game path using an existing browser. No design duplication.
import {readFileSync,writeFileSync} from 'node:fs';
const glyph=readFileSync(new URL('../Journey.jsx',import.meta.url),'utf8').split('const monogram=wrap(`')[1].split('`,102,72)')[0];
if(!glyph.includes('fill-rule'))throw Error('Check monogram geometry');
writeFileSync(process.argv[2],'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><defs><radialGradient id="bg" cx="38%" cy="36%" r="70%"><stop stop-color="#281a41"/><stop offset="1" stop-color="#0a0918"/></radialGradient></defs><rect width="1024" height="1024" fill="url(#bg)"/><g transform="translate(104 234) scale(8)">'+glyph+'</g></svg>');

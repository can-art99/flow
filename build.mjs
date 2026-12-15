import {readFileSync as read,writeFileSync,mkdirSync} from 'node:fs';
const modules=['core/input','core/physics','modes/lumen','web/icons','web/art','web/feedback','web/app'];
// Standalone, network-free test build. Only local one-line named imports are used.
const bundle=modules.map(path=>read('src/'+path+'.js','utf8')
  .replace(/^import .*;$/gm,'').replace(/^export /gm,'')).join('\n');
const css=read('src/web/style.css','utf8').replace('FONT',read('assets/manrope.woff').toString('base64'));
const doc=read('src/web/page.html','utf8').replace('/*css*/',()=>css)
  .replace('/*bundle*/',()=>"'use strict';\n(()=>{\n"+bundle+'\n})();')
  .replace('</head>',()=>'<!--\n'+read('assets/OFL.txt','utf8')+'\n-->\n</head>');
mkdirSync('dist',{recursive:true});
writeFileSync('dist/classic.html',doc);
// Only approved snapshots feed Pages. Changes under test/ remain isolated.
const game=read('src/web/release/cam.html','utf8')
 .replace('Flowy · Fizik atölyesi','Flowy · Fizik oyunları')
 .replace('Mod seçimine dön</a>', 'Mod seçimine dön</a><a href="classic.html">Klasik Lumen ve Zen</a>');
const liquid=read('src/web/release/liquid.html','utf8').replace('href="cam.html?v=10"','href="./"');
if(!game.includes("location.assign('liquid.html?v=10')")||!liquid.includes('href="./"'))throw Error('Check Pages navigation');
writeFileSync('dist/index.html',game);
writeFileSync('dist/liquid.html',liquid);

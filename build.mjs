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
writeFileSync('dist/index.html',doc);

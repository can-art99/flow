const orb=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#pearl)"/>`;
const star=(x,y,k)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -30C4 -8 7 -5 27 0Q4 4 0 30Q-4 4-27 0C-7-5-4-8 0-30Z"/>`;
const marks=[
 star(45,52,1)+star(72,26,.33)+star(24,75,.2),
 '<g transform="rotate(-24 50 50)"><ellipse cx="50" cy="50" rx="38" ry="12" fill="none" stroke="white" stroke-opacity=".55" stroke-width="3"/>'+orb(50,50,20)+'<path d="M12 50C12 68 88 66 88 50Q76 62 51 60T12 50Z" fill="white"/>'+orb(78,42,5)+'</g>',
 '<g transform="rotate(-21 50 50)"><path d="M12 48L61 31V69L12 54L43 51Z" opacity=".4"/><path d="M22 38L52 29L43 38ZM13 52L46 47V53ZM23 67L46 59L53 66Z"/>'+orb(62,50,20)+'</g>',
 '<g transform="rotate(26 50 50)"><path d="M50 19A31 31 0 0 0 50 81C13 51 87 49 50 19Z"/><path d="M50 19A31 31 0 0 1 50 81C87 49 13 51 50 19Z" opacity=".46"/><path d="M30 40H44M37 33V47" stroke="#215184" stroke-width="4" stroke-linecap="round"/><path d="M56 60H70" stroke="white" stroke-width="4" stroke-linecap="round"/></g>',
 orb(25,50,8)+[0,1,2].map(i=>`<path transform="translate(${38+i*12} 50) scale(${.55+i*.24})" d="M0 -31C27 -18 27 18 0 31Q19 0 0 -31Z" opacity="${1-i*.12}"/>`).join(''),
 '<path d="M18 42Q34 65 59 45Q75 33 82 43C84 98 13 95 18 42Z" opacity=".58"/><path d="M18 42C41 25 53 73 82 43C79 86 20 93 18 42Z"/><path d="M22 43Q31 36 47 48T78 48" stroke="white" fill="none" stroke-width="3"/>'+orb(56,29,8)+orb(72,18,4)
];
const colors=['ffd695 c47851 552837','dabaff 905cdb 36245e','ffab92 e45462 632d4b','9fd9ff 468dea 1e396e','89ffde 14a99c 133e59','93eeff 427bc6 273575'];
export const tiles=marks.map((mark,i)=>{
 const [a,b,c]=colors[i].split(' ');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
 <defs>
 <linearGradient id="body" x2="40%" y2="100%"><stop stop-color="#${a}"/><stop offset=".38" stop-color="#${b}"/><stop offset="1" stop-color="#${c}"/></linearGradient>
 <linearGradient id="glass" x2="30%" y2="100%"><stop stop-color="#fff"/><stop offset=".65" stop-color="#fff"/><stop offset="1" stop-color="#${a}"/></linearGradient>
 <radialGradient id="pearl" cx="33%" cy="22%" r="85%"><stop stop-color="white"/><stop offset=".52" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#${a}"/></radialGradient>
 <linearGradient id="edge" x2="12%" y2="100%"><stop stop-color="#fff" stop-opacity=".89"/><stop offset=".53" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#${a}" stop-opacity=".88"/></linearGradient>
 </defs>
 <rect x="2" y="2" width="96" height="96" rx="30" fill="url(#body)" stroke="url(#edge)" stroke-width="2"/>
 <path d="M5 47V33Q6 5 34 5H65Q91 5 94 29Q46 16 5 47" fill="white" opacity=".12"/>
 <path d="M9 75Q60 91 92 60Q92 94 64 94H36Q15 94 9 75" fill="#${a}" opacity=".18"/>
 <g fill="url(#glass)">${mark}</g></svg>`.replace(/#(body|glass|edge|pearl)\)/g,'#$1'+i+')').replace(/id="(body|glass|edge|pearl)"/g,'id="$1'+i+'"');
});

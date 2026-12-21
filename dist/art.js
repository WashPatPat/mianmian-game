const svg=(v,body,cls='')=>`<svg class="${cls}" viewBox="${v}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,fill='none',stroke='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const el=(x,y,a,b,c,s='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const group=(t,b)=>`<g transform="${t}">${b}</g>`;
const grad=(id,a,b)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const both=fn=>fn()+group("translate(300 0) scale(-1 1)",fn());
const daisy=(x,y,r,c='#fffefa',s='#b57a32')=>group(`translate(${x} ${y}) scale(${r/20})`,rep(6,i=>group('rotate('+60*i+')',el(0,-11,6.9,10,c,s,1.3)))+el(0,0,8,8,'#ffc439',s,1.8)+el(-2,-3,3,2,'#fff6a4'));
function sheep(){
const ink='#71432f',wool='#fffef4',shadow='#f6e4c6', skin='#ffe0b6',cheek='#ff9e94';
const line=(d,f,s=ink,w=4)=>path(d,f,s,w);
const foot=()=>line("M95 254Q90 270 95 284Q113 291 119 282L123 253","#88503a")+line("M95 255L95 270Q105 274 121 270L123 250",skin);
const ear=()=>line("M65 106C36 94 9 111 7 129C6 147 31 168 65 135Z",skin)+line("M47 116Q12 118 21 137Q31 150 52 128","#ffaaa2","#ec9278",2);
const horn=()=>line("M79 92C42 115 17 79 34 50C51 22 92 37 96 68Z","#e59647")+line("M64 90C43 94 37 75 44 63C55 44 79 53 80 70Q79 84 65 80Q54 78 60 69","#ffc56c",ink,3)+line("M33 56L43 64M50 37L55 50M71 37L69 50","none","#ab602e",3)+line("M41 50Q47 42 56 41","none","#ffe8a1",4);
const cloud="M56 163C31 162 22 132 37 116C17 101 33 73 53 73C42 51 63 30 83 37C87 16 111 11 125 21C135 0 169 3 176 19C193 7 219 21 220 40C242 31 263 54 253 74C277 77 283 101 266 116C283 138 265 165 244 164C246 187 216 201 197 186C185 208 159 202 150 192C132 210 110 202 102 189C84 204 52 189 56 163Z";
const eye=()=>el(100,121,12.4,15.8,'#502f26')+el(96,115,4.5,5,'white')+el(104,126,2.4,2.5,'#ffe5b2');
return svg("0 0 300 300",
el(150,281,109,13,"#52873955")+
'<g class="wobble">'+both(foot)+
line("M82 190Q65 194 68 215C47 231 61 253 78 254C76 272 102 282 117 268C128 282 162 286 177 270Q203 283 217 258Q251 258 240 231Q252 209 223 198Q213 173 192 182Z",shadow)+
path("M83 199Q65 193 72 218Q54 236 81 242Q85 263 114 251Q146 273 179 254Q204 267 215 245Q245 248 231 218L212 196Z",wool)+
both(()=>line("M69 211Q43 232 70 243Q98 248 98 219",skin)+line("M59 226Q77 224 80 242Q58 246 59 226","#905139",ink,3))+
line("M91 173L216 173L213 208Q154 232 90 206Z","#ff7962")+
line("M155 200Q176 238 219 230Q213 218 214 205L230 199Q206 179 165 185Z","#f66245")+
line("M148 214v11","none",ink,9)+el(149,231,16,15,'#ffba24',ink,3)+line("M135 234H163M149 236v10","none","#945021",3)+el(144,225,5,3,'#fff499')+
'<g class="head">'+line(cloud,shadow)+group('translate(7 1) scale(.955 .94)',path(cloud,wool))+
both(ear)+both(horn)+
line("M58 121C58 72 100 61 150 61S242 70 242 121C247 165 203 184 150 184S53 165 58 121Z","#f8bd8c")+
path("M61 128C61 87 108 87 144 87Q211 80 236 113C257 204 50 201 61 128",skin)+
both(()=>el(85,145,18,10,cheek)+line("M79 142l-3 5M89 142l-3 5","none","#ffcdc0",3))+
'<g class="eyes">'+both(eye)+'</g><g class="smiling">'+both(()=>line("M87 126Q98 105 112 124","none",ink,6))+'</g>'+
line("M140 133Q150 129 160 133Q157 142 150 142Q143 142 140 133","#78432f",ink,2)+
line("M150 142C144 153 132 148 132 144M150 142C156 153 168 148 168 144","none",ink,3.5)+
line("M70 69C60 49 78 32 99 39C99 20 125 14 139 29C154 12 184 17 187 36C208 27 235 44 227 64Q243 88 216 95Q195 101 185 83C175 103 146 104 135 88C122 105 92 98 92 83Q67 94 70 69",shadow)+
path("M72 64Q65 38 102 42Q106 15 139 32Q161 10 185 39Q219 28 225 57C242 86 203 98 186 73Q164 103 136 76Q110 99 92 74Q71 83 72 64",wool)+
line("M129 57C125 35 161 30 162 51C163 64 143 70 143 55","none","#e5bb89",4)+
group("rotate(12 217 54)",line("M219 58Q214 26 236 23Q243 40 219 58M221 58Q245 35 253 50Q245 66 221 58","#97ce50","#6b8738",3)+daisy(216,57,23,"#fffafe",ink))+
'</g></g>',"sheep")
}
const icons={
胡萝卜:`<g transform="rotate(38 32 33)"><path fill="#7ccc48" d="M29 23C10 19 15 6 26 13C20 -1 39 -2 36 12C48 2 54 17 36 22Z"/><path fill="#ff9136" d="M16 27C16 14 47 14 47 27C47 37 37 61 31 61S16 34 16 27Z"/><path fill="#f36e29" stroke="none" d="M39 20Q51 25 32 59Q29 60 26 54Q40 39 39 20"/><path d="M18 30h8M43 38h-8M24 47h5"/><path stroke="#ffdb88" stroke-width="4" d="M24 24l5 -1"/></g>`,
草莓:`<path fill="#ff5065" d="M10 21Q16 11 32 15Q54 10 56 29C56 39 40 59 31 59Q23 59 11 42Q4 29 10 21Z"/><path fill="#d73150" stroke="none" d="M52 22C53 41 32 56 22 51Q32 65 48 42Q58 29 52 22Z"/><path fill="#72c94c" d="M30 11C22 0 15 5 21 13Q7 13 7 21L24 20Q20 25 26 30L36 21Q42 26 49 24L44 17L54 17Q51 8 39 12C48 4 34 0 30 11Z"/><path stroke="#ffe8a0" stroke-width="3.7" d="M17 30v2M36 31v2M46 29v2M25 39v2M38 41v2M31 49v1"/>`,
雏菊:daisy(32,32,28,'#fffef6','#895027'),
蘑菇:`<path fill="#ffebbc" d="M22 31C19 42 9 59 32 59S45 42 42 31Z"/><path stroke="none" fill="#eab972" d="M20 44L23 34H40L44 44Z"/><path fill="#f8543d" d="M5 31Q10 5 32 5Q54 5 59 31Q62 40 32 40Q2 40 5 31"/><g stroke="none" fill="#fff5d5"><circle cx="31" cy="16" r="7"/><circle cx="15" cy="29" r="5"/><circle cx="47" cy="28" r="6"/></g><path d="M28 49v2M36 49v2"/>`,
四叶草:`<path fill="#65be4a" d="M33 31Q36 50 25 58L31 61Q42 51 36 32Z"/><g fill="#81cf48">${rep(4,i=>group('rotate('+i*90+' 32 31)',`<path d="M32 31C-2 35 -1 11 13 14C10 0 34 1 32 31Z"/><path stroke="#dafa85" stroke-width="3" d="M21 21L27 27"/>`))}</g>`,
蓝莓:`<path fill="#87c946" d="M35 23Q10 23 11 4Q28 2 35 23Q42 2 57 8Q55 26 35 23Z"/>${[[42,31],[20,33],[35,45]].map(([x,y])=>el(x,y,14,14,'#7780ec','#453c76',3)+el(x-4,y-5,5,3,'#bccaff')+path('M'+(x+2)+' '+(y+2)+'l2 -4 1 4 4 2 -4 1 -2 4 -1 -4 -4 -2Z','#44367f')).join('')}`,
铃铛:`<g transform="rotate(16 32 32)"><circle fill="#ffb622" cx="32" cy="49" r="9"/><path fill="#f96956" d="M32 15Q9 -6 13 14Q8 28 32 18Q57 28 51 15Q55 -6 32 15Z"/><path fill="#ffca26" d="M12 42C21 39 8 16 32 16S43 39 52 42Q59 50 49 50H15Q5 49 12 42Z"/><path d="M14 42H50"/><path stroke="#fff6a2" stroke-width="5" d="M23 32q0 -7 6 -8"/></g>`,
毛线球:`<path d="M36 49Q56 49 58 58" fill="none"/><circle cx="30" cy="31" r="25" fill="#ff9dc6"/><path stroke="#be4678" fill="none" d="M9 18Q39 26 39 54M6 26Q26 31 30 55M6 35Q17 38 22 53M17 20Q22 10 35 7M25 24Q33 13 45 12M32 30Q42 20 51 19M37 37Q48 33 54 24M39 46Q50 42 53 38"/>`,
牛奶:`<path fill="#fff" d="M21 14V6H45V14L52 25V56H13V25Z"/><path fill="#82cdff" d="M21 14V6H45V14ZM13 25H40L34 14H21ZM40 25L45 14L52 25V56H40Z"/><path fill="#ff7788" stroke="none" d="M26 49Q11 35 22 34Q25 34 26 37C32 28 41 38 26 49Z"/>`,
星星:`<path fill="#ffce35" d="M26 11Q32 -3 38 11L43 21L55 23Q66 25 56 35L48 42L49 53Q50 63 40 57L32 52L21 58Q11 62 14 51L16 41L7 33Q-1 23 11 22L23 20Z"/><path stroke="#fff899" stroke-width="4" d="M29 19l3 -6"/><path d="M25 34v3M39 34v3"/>`
};
const names=Object.keys(icons);
const art=Object.values(icons).map(b=>svg('0 0 64 64','<g stroke="#733d25" stroke-width="3.2">'+b+'</g>'));

function field(){
let seed=29;
const r=()=>((seed=seed*16807%2147483647)/2147483647);
const cloud=(x,y,s)=>group(`translate(${x} ${y}) scale(${s})`,path("M0 0Q-18 -29 20 -36Q19 -90 71 -79C91 -170 221 -150 219 -59Q274 -88 289 -36Q348 -33 333 0Q211 15 0 0","#fffef1")+path("M-4 0Q20 4 35 -10Q76 -5 83 -16Q160 9 243 -16Q279 0 333 -5Q331 8 315 9L7 9Z","#d8f5ef"));
let mill=group("translate(1374 305)",path("M-47 -5L-71 163H75L49 -5Z","#fff2cf","#ac734a",4)+path("M20 5L27 159H73L48 0Z","#f8d39a")+path("M-67 1Q-70 -13 0 -76Q69 -10 67 1Z","#f88552","#a55232",5)+path("M-16 155V125A16 18 0 0 1 16 125V155Z","#ae6041","#8e603e",3)+path("M-12 79V53Q0 34 12 53V79Z","#82cee1","#ac734a",4)+path("M0 55V79M-12 65H12","none","#ac734a",3)+
'<g class="sails">'+rep(4,i=>group("rotate("+90*i+")",path("M0 0V-131","none","#9b603d",10)+path("M0 -124H31L25 -38L0 -30Z","#fff7d7","#aa6940",4)+path("M1 -94H28M1 -67H27","none","#dfac6f",4)))+el(0,0,15,15,"#ffcf57","#9c5c36",5)+'</g>');
let fence=group("rotate(-9 1300 560)",rep(2,i=>`<rect x="1000" y="${546+i*39}" width="760" height="21" rx="6" fill="#d59150" stroke="#a9653c" stroke-width="3"/><path d="M1000 ${549+i*39}h760" stroke="#ffda87" stroke-width="6"/>`)+rep(8,i=>group("translate("+(1040+i*91)+" 0)",path("M-16 630V529L0 514L16 529V630Z","#f2b96c","#ae673a",4)+path("M-11 621V532L0 521","none","#ffe1a2",6)+el(2,552,4,4,"#ad6634")+el(2,591,4,4,"#ad6634"))));
const bush=(x,y,sc)=>group('translate('+x+' '+y+') scale('+sc+')',path("M0 0Q-43 -68 27 -80Q23 -124 67 -131C64 -232 182 -228 186 -145Q265 -172 252 -79Q345 -116 359 -4Z","#549e4e")+path("M-8 -17Q-28 -74 42 -64Q37 -124 84 -116Q86 -205 163 -176Q180 -163 177 -135Q252 -146 237 -60Q307 -93 354 -5Z","#75bd51")+path("M104 -136q6 -25 29 -25M53 -89l9 -11M194 -110l13 5","none","#b6df63",10));
const foliage=(x,y,scale)=>group(`translate(${x} ${y}) scale(${scale})`,rep(10,i=>group('rotate('+(i*16-73)+')',el(0,-42,15,28+40*r(),i%2?'#439c4e':'#6bbf4e')))+daisy(-45,-49,22,'#fffcee','#dea742')+daisy(14,-79,27,'#fffcee','#dea742')+daisy(57,-29,15,'#ffbac2','#dc773d'));
return `<svg viewBox="0 0 1600 960" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs>${grad("sky","#76d6ff","#e5fbef")}${grad("ground","#c4e86b","#8ed553")}${grad('slope','#b4e85e','#74c855')}</defs><path fill="url(#sky)" d="M0 0H1600V600H0Z"/>`+
cloud(-80,224,1.3)+cloud(407,129,.55)+cloud(1113,175,.68)+cloud(1483,236,1.2)+cloud(269,300,.37)+
path("M0 342Q220 242 465 374Q700 255 1000 378Q1250 279 1600 354V620H0Z","#7ecfa0")+
path("M0 367Q215 261 540 466Q940 387 1600 351V600H0Z","#96d862")+
bush(-42,415,.62)+bush(133,409,.43)+bush(190,422,.36)+mill+bush(1440,448,.8)+bush(1234,453,.36)+
path("M0 418Q250 364 685 477Q1255 451 1600 411V960H0Z","url(#ground)")+
path("M1020 590Q1330 450 1600 455V790H922Z","#aade5c")+
fence+group('translate(1550 -85) scale(-1 1)',fence)+
path("M0 521Q310 529 701 655Q1190 677 1600 526V960H0Z","url(#slope)")+
rep(195,i=>{
const x=Math.floor(1600*r()),y=Math.floor(443+515*r()),s=(y-300)/740;
return group('translate('+x+' '+y+') scale('+s+')',i%4===0?el(0,0,10,5,"#e2f683"):path("M-5 0L-12 -12M0 0L0 -16M5 0L14 -10","none",i%3?"#79bf46":"#d5ee67",5))
})+rep(74,i=>{let x=1600*r(),y=510+440*r();return daisy(x,y,(y-375)*(.011+r()*.02),['#fffde5','#fffedd','#ffbdce','#fff692'][i%4],'#e9ac31')})+
path("M0 824Q217 787 550 960H0ZM1600 810Q1370 785 1024 960H1600Z","#79bf47")+
foliage(38,926,1.66)+foliage(191,979,1.1)+foliage(339,967,.68)+foliage(1579,929,1.86)+foliage(1419,986,1.24)+foliage(1266,979,.72)+'</svg>';
}
const symbols={
sound:'<path d="M5 13H11L20 6V30L11 23H5Z" fill="#fdbb42"/><path d="M24 13Q29 18 24 23M28 8Q38 18 28 28"/>',
mute:'<path d="M5 13H11L20 6V30L11 23H5Z" fill="#fdbb42"/><path d="M25 14L32 22M32 14L25 22"/>',
again:'<path d="M7 14A12 12 0 1 1 7 23M6 6L6 15L15 15" stroke-width="4"/>',
help:'<path d="M11 12C11 3 27 3 25 13Q25 16 20 18Q17 20 17 22" stroke-width="4.4"/><circle cx="17" cy="29" r="2.5" fill="#774123" stroke="none"/>',
undo:'<path d="M14 4L2 15L14 26V20Q26 18 32 31Q34 11 14 11Z" fill="#71d0ff"/><path d="M7 15L12 11" stroke="#defaff"/>',
mix:'<g fill="#96df54"><path d="M3 9Q12 7 20 21L25 22V17L34 25L25 33V28Q17 28 13 20Q9 14 3 15Z"/><path d="M3 22Q10 22 12 18L16 23Q11 29 3 28ZM15 12Q18 7 25 7V3L34 10L25 18V13Q22 13 19 17Z"/></g>',
bag:'<path d="M9 17C10 0 26 0 27 17" stroke-width="4"/><path d="M3 15L8 31H28L33 15Z" fill="#ffad54"/><path d="M3 14H33V19H3Z" fill="#ffd86a"/><path d="M13 23L14 27M22 23L21 27"/>',
x:'<path d="M9 9L27 27M9 27L27 9" stroke-width="4"/>'
};
const icon=k=>svg('0 0 36 36','<g stroke="#794323" stroke-width="2.6">'+symbols[k]+'</g>');


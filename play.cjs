const fs=require("fs"),assert=require("node:assert/strict");
const map=new Map(),queue=[];
class E{
 children=[];classList={toggle(){},remove(){},add(){},contains(){return false}};style={};
 replaceChildren(f){this.children=f.children}
 insertAdjacentHTML(){} setAttribute(){} focus(){} append(e){this.children.push(e)} prepend(){} appendChild(e){this.append(e)} insertBefore(){}
 getBoundingClientRect(){return {x:1,y:1,width:50,height:50}}
 set innerHTML(s){this.markup=s;this.children=Array.from(s.matchAll(/<button/g),()=>new E())}
}
const document={getElementById(id){if(!map.has(id))map.set(id,new E());return map.get(id)},querySelector(id){return this.getElementById(id)},createElement(){return new E()},createDocumentFragment(){return new E()},addEventListener(){}};
const matchMedia=s=>({matches:s.includes('reduce'),addEventListener(){}});
const setTimeout=(f,d)=>{if(d<1000)queue.push(f)};
const run=`
function click(id){
 const b=$('board').children[state.board.findIndex(t=>t.id===id)];
 assert(!b.disabled);b.onclick();while(queue.length)queue.shift()();
}
$('help').onclick();assert(!$('overlay').hidden);$('close').onclick();
for(let i=0;i<5;i++){
 assert.equal(level,i);
 let sequence=state.solution;click(sequence[0]);$('undo').onclick();assert.equal(state.tray.length,0);
 click(sequence[0]);$('bag').onclick();assert.equal(state.reserve.length,1);
 $('reserve').children[0].onclick();assert.equal(state.reserve.length,0);
 sequence.slice(1).forEach(click);assert.equal(state.tray.length+state.board.length,0);
 assert(!$('overlay').hidden);console.log('Pass',i+1,$('counter').textContent);
 document.querySelector('article').children[0].onclick()
}
start(3);
for(let i=0;i<7;i++){const b=state.board.find((p,k)=>!$('board').children[k].disabled&&state.tray.filter(v=>v===p.t).length<2);click(b.id)}
assert(!$('overlay').hidden);bag();assert.equal(state.tray.length,4);assert.equal(state.reserve.length,3);mix();assert.equal(uses.mix,0);assert($('overlay').hidden);console.log('Full tray, reserve, shuffle pass');
`;
eval(['art','levels','game'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n')+'\n'+run)

const fs=require("fs");
const test=`
const assert=require('node:assert/strict');
console.log('assets',sheep().length,field().length,names,art.length);
const tray=[];
for(const t of [0,1,0,2])assert.deepEqual(insertCard(tray,t),[]);
assert.deepEqual(tray,[0,1,0,2]);
assert.deepEqual(insertCard(tray,0),[0,2,4]);
assert.deepEqual(tray,[1,2]);
const six=[0,1,2,0,3,1];
assert.deepEqual(insertCard(six,0),[0,3,6]);
assert.deepEqual(six,[1,2,3,1]);
console.log('PASS append, separated triples and seventh-slot match');
for(let lv=0;lv<5;lv++){
 for(let run=0;run<300;run++){
 let a=deal(lv),ids=a.solution;
 assert.equal(a.total,[16,20,30,38,48][lv]);
 function take(id){
 let p=a.board.find(x=>x.id===id);
 assert(p&&!a.board.some(q=>p.above.includes(q.id)));
 a.board.splice(a.board.indexOf(p),1);
 assert(Number.isInteger(p.t)&&p.t<10);
 insertCard(a.tray,p.t);
 assert(a.tray.length<=6);
 }
 if(run>=200){
 let n=Math.floor(Math.random()*ids.length);
 ids.slice(0,n).forEach(take);
 if(run%2)a.reserve=a.tray.splice(0,3);
 ids=redeal(a,lv)
 }
 ids.forEach(take);
 for(let t of a.reserve){insertCard(a.tray,t);assert(a.tray.length<=6)}
 assert.equal(a.tray.length+a.board.length,0);
 }
 console.log('Level',lv+1,'PASS 200 deals and 100 reshuffles');
}
`;
eval(['art','levels'].map(f=>fs.readFileSync('dist/'+f+'.js','utf8')).join('\n')+'\n'+test)

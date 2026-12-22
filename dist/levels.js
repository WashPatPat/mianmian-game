const plans=[
[[5,4,1],[6,5,1],[3,2]],
[[6,5,1],[5,4],[4,3],[1,2]],
[[6,5],[5,4],[6,5,1],[4,3],[1,2]],
[[6,5],[5,4],[6,5],[5,4],[4,3],[1,2]],
[[6,5,1],[5,4],[6,5],[5,4],[6,5,1],[5,4,1],[3,2]]
];
function shuffled(arr){
 const a=arr.slice();
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function geometry(lv){
 let a=[];
 plans[lv].forEach(([w,h,cut],z)=>{
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 if(cut&&(i===0||i===w-1)&&(j===0||j===h-1))continue;
 let x=i+(6-w)/2,y=j+(5-h)/2;
 a.push({x,y,z,id:a.length})
 }});
 for(let p of a)p.above=a.filter(q=>q.z>p.z&&Math.abs(q.x-p.x)<1&&Math.abs(q.y-p.y)<1).map(q=>q.id);
 return a
}
function route(a){
 const remain=new Set(a.map(p=>p.id)),order=[];
 while(remain.size){
 const free=a.filter(p=>remain.has(p.id)&&!p.above.some(id=>remain.has(id)));
 const p=free[Math.floor(Math.random()*free.length)];
 order.push(p);remain.delete(p.id)
 }
 return order
}
function triples(groups,lv){
 const out=[],pool=shuffled(groups);
 while(pool.length){
 const k=Math.min(pool.length,lv===0?2:lv===1?3:lv+2);
 const batch=pool.splice(0,k), pile=shuffled(batch.flatMap(t=>[t,t,t]));
 const held=[];
 while(pile.length){
 const pick=held.length===6?pile.findIndex(t=>held.filter(u=>u===t).length===2):0;
 if(pick<0)break;
 const t=pile.splice(pick,1)[0];held.push(t);out.push(t);
 if(held.filter(u=>u===t).length===3){for(let i=0;i<3;i++)held.splice(held.indexOf(t),1)}
 }
 if(pile.length){
 // Rebuild a batch if the random order would force a full tray.
 out.splice(out.length-(3*k-pile.length));
 out.push(...shuffled(batch).flatMap(t=>[t,t,t]));
 }
 }
 return out
}
function deal(lv){
 let board=geometry(lv),order=route(board),k=6+lv;
 let seq=triples(Array.from({length:board.length/3},(_,i)=>i%k),lv);
 order.forEach((p,i)=>p.t=seq[i]);
 return {board,tray:[],reserve:[],total:board.length/3,solution:order.map(p=>p.id)}
}
// Return the three pre-removal slot indices, or [] if no triple formed.
function insertCard(tray,t){
 tray.push(t);
 const hits=[];
 tray.forEach((value,i)=>{if(value===t)hits.push(i)});
 if(hits.length!==3)return [];
 for(let i=hits.length-1;i>=0;i--)tray.splice(hits[i],1);
 return hits;
}
function redeal(state,lv){
 let {tray,board,reserve}=state;
 const order=route(board), seq=[];
 const counts=Array(names.length).fill(0);
 [...board.map(p=>p.t),...reserve].forEach(t=>counts[t]++);
 const pending=Array.from(new Set(tray)).sort((a,b)=>tray.filter(t=>t===b).length-tray.filter(t=>t===a).length);
 for(const t of pending){
 let need=3-tray.filter(u=>u===t).length;
 while(need--){seq.push(t);counts[t]--}
 }
 let more=counts.flatMap((n,i)=>Array(n/3).fill(i));
 seq.push(...triples(more,Math.max(0,lv-1)));
 order.forEach((p,i)=>p.t=seq[i]);
 state.reserve=seq.slice(board.length);
 return order.map(p=>p.id)
}

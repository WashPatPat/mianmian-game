const $=id=>document.getElementById(id);
const slots=[];
$('scene').innerHTML=field();
$('pal').insertAdjacentHTML('beforeend',sheep());
$('goal').insertAdjacentHTML('beforeend',art[9]);
$('help').innerHTML=icon('help');$('restart').innerHTML=icon('again');
for(let i=0;i<7;i++){let s=document.createElement('div');s.className='slot';slots.push(s);$('tray').append(s)}
const leaf=svg('0 0 40 40',path("M37 32Q6 37 3 14Q22 8 32 23Q17 11 24 1Q38 5 37 32","#a9e542","#804323",3));
let level=0,state,uses,historyStack=[],audioCtx,sound=true,lock=false,delay,hideNote,emotion,oldFocus;
const saveKey='wool-progress', lastLevel=4;
const validLevel=n=>Number.isInteger(n)&&n>=0&&n<=lastLevel;
let saved=false,readOnly=false;
function loadProgress(){
 const fresh={version:1,current:0,highest:0,completed:false};
 try{
  let data;
  try{data=JSON.parse(localStorage.getItem(saveKey))}catch{}
  if(data?.version===1&&validLevel(data.current)&&validLevel(data.highest)&&
     data.current<=data.highest&&typeof data.completed==='boolean'&&
     (!data.completed||data.highest===lastLevel)){
   saved=true;
   return data;
  }
  // Leave newer formats untouched if an older game copy is opened.
  if(Number.isInteger(data?.version)&&data.version>1)readOnly=true;
  const legacy=localStorage.getItem('wool-lv');
  if(/^[0-4]$/.test(legacy))fresh.current=fresh.highest=Number(legacy);
 }catch{readOnly=true}
 return fresh;
}
const progress=loadProgress();
level=progress.current;
try{sound=localStorage.getItem('wool-audio')!=='off'}catch{}
function checkpoint(current,completed=false){
 if(saved&&current===progress.current&&(!completed||progress.completed))return;
 progress.current=current;
 progress.highest=Math.max(progress.highest,current);
 progress.completed ||= completed;
 saved=false;
 if(readOnly)return;
 try{
  localStorage.setItem(saveKey,JSON.stringify(progress));
  saved=true;
 }catch{}
}
function statusText(){
 return (saved?'已自动存档':'本次未能存档')+' · '+(progress.completed?'已全通关':'已解锁第 '+(progress.highest+1)+' 关');
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
function saveSound(){try{localStorage.setItem('wool-audio',sound?'on':'off')}catch{}}
function play(notes){
 if(!sound)return;
 try{
 audioCtx??=new (window.AudioContext||window.webkitAudioContext)();audioCtx.resume();
 notes.forEach((f,i)=>{
 const a=audioCtx,o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.085;
 o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.08,t+.09);
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.11,t+.009);g.gain.exponentialRampToValueAtTime(.001,t+.24);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.25)
 })
 }catch{}
}
function updateSound(){$('sound').innerHTML=icon(sound?'sound':'mute');$('sound').title=sound?'关闭音效':'开启音效';$('sound').setAttribute('aria-label',$('sound').title)}
updateSound();
$('sound').onclick=()=>{sound=!sound;saveSound();updateSound();play([610,830])};
function say(s){$('toast').textContent=s;$('toast').hidden=false;clearTimeout(hideNote);hideNote=setTimeout(()=>$('toast').hidden=true,1350)}
function talk(s){
 $('pal').classList.remove('happy');void $('pal').offsetWidth;$('pal').classList.add('happy');$('speech').textContent=s;
 clearTimeout(emotion);emotion=setTimeout(()=>{$('pal').classList.remove('happy');$('speech').textContent=state.tray.length>=5?'小心，格子快满啦！':'凑齐 3 张一样的牌吧！'},1450)
}
function burst(elm,count=14,hearts=false){
 if(reduced)return;
 const b=elm.getBoundingClientRect();
 for(let i=0;i<count;i++){
 const e=document.createElement('div'),a=Math.random()*Math.PI*2,r=28+Math.random()*80;
 e.className='fx';e.style.cssText='top:'+ (b.top+b.height*(hearts?.28:.5))+'px;left:'+(b.left+b.width/2)+'px;width:'+(14+Math.random()*14)+'px';
 e.innerHTML=hearts?svg('0 0 32 32',path("M16 29C-18 6 10 -4 16 10C22 -4 50 6 16 29","#ff7590","#fff",2)):svg("0 0 32 32",path("M16 1L20 12L31 16L20 20L16 31L12 20L1 16L12 12Z",['#ffd328','#ff9086','#fdfede','#b4ea3f'][i%4],"#fff",1.5));
 document.body.append(e);
 e.animate([{transform:'scale(.4)'},{opacity:1,offset:.36},{transform:'translate('+Math.cos(a)*r+'px,'+((hearts?-85:0)+Math.sin(a)*r)+'px) rotate('+Math.cos(a)*80+'deg) scale(.7)',opacity:0}],{duration:500+Math.random()*350,easing:'ease-out'}).onfinish=()=>e.remove()
 }
}
$('pal').onclick=()=>{talk('咩～ 再摸摸我！');play([650,950,810]);burst($('pal'),8,true)};
function start(lv){
 level=lv;checkpoint(lv);state=deal(lv);historyStack=[];uses={undo:3,mix:1,bag:1};lock=false;
 clearTimeout(emotion);$('pal').classList.remove('happy');$('speech').textContent='凑齐 3 张一样的牌吧！';
 $('level').innerHTML=leaf+'第 '+(lv+1)+' 关'+leaf;
 closeDialog();render(true);
}
function piece(t){return '<div class="piece" aria-label="'+names[t]+'">'+art[t]+'</div>'}
function render(animate=false){
 let {board,tray,reserve,total}=state;
 const live=new Set(board.map(p=>p.id));
 const frag=document.createDocumentFragment();
 board.forEach(p=>{
 const b=document.createElement('button'),covered=p.above.some(id=>live.has(id));
 b.className='tile'+(covered?' blocked':'');b.disabled=covered;
 b.setAttribute('aria-label',names[p.t]+(covered?'（被遮挡）':''));
 b.style.cssText='left:'+((p.x+.017)*100/6)+'%;top:'+((p.y+.018)*20)+'%;z-index:'+p.z;
 b.innerHTML=art[p.t];b.onclick=()=>take(p.id,b);
 frag.appendChild(b);
 if(animate&&!reduced)b.animate([{opacity:0,transform:'translateY(-12px) scale(.8)'},{opacity:1,transform:'none'}],{duration:260,delay:12*(p.x+p.y+p.z),fill:'backwards'})
 });
 $('board').replaceChildren(frag);
 slots.forEach((s,i)=>s.innerHTML=i<tray.length?piece(tray[i]):'');
 $('tray').classList.toggle('warn',tray.length>=5);
 document.querySelector('main').classList.toggle('storing',!!reserve.length);
 $('reserve').innerHTML=reserve.map(t=>'<button class="piece" aria-label="取回'+names[t]+'">'+art[t]+'</button>').join('');
 Array.from($('reserve').children).forEach((b,i)=>b.onclick=()=>take(i,b,true));
 let done=total-(board.length+tray.length+reserve.length)/3;
 $('counter').textContent=done+' / '+total+' 组';$('bar').style.width=done/total*100+'%';
 for(const [k,label] of Object.entries({undo:'撤回',mix:'洗牌',bag:'暂存'})){
 $(k).innerHTML=icon(k)+label+'<i>'+uses[k]+'</i>';$(k).disabled=!uses[k]
 }
 if(!$('pal').classList.contains('happy'))$('speech').textContent=tray.length>=5?'小心，格子快满啦！':'凑齐 3 张一样的牌吧！'
}
function take(id,elem,fromBag=false){
 if(lock||!$('overlay').hidden||elem.disabled)return;
 const {board,tray,reserve}=state;
 const index=fromBag?id:board.findIndex(p=>p.id===id);
 if(index<0)return;
 const src=elem.getBoundingClientRect();
 historyStack.push({board:board.slice(),tray:tray.slice(),reserve:reserve.slice()});
 if(historyStack.length>3)historyStack.shift();
 const t=fromBag?reserve.splice(index,1)[0]:board.splice(index,1)[0].t;
 const where=insertCard(tray,t),matched=where!==-1;
 // Save before the animation timers, even when the last card came from reserve.
 const won=!board.length&&!reserve.length&&!tray.length;
 if(won)checkpoint(Math.min(level+1,lastLevel),level===lastLevel);
 const target=matched?where+2:tray.lastIndexOf(t);
 const temp=tray.slice();if(matched)temp.splice(where,0,t,t,t);
 state.tray=temp;render();state.tray=tray;
 const dst=slots[target].getBoundingClientRect();
 if(!reduced){
 let fly=slots[target].firstChild;
 fly.animate([{transform:'translate('+(src.x-dst.x)+'px,'+(src.y-dst.y)+'px) scale('+(src.width/dst.width)+')'},{transform:'translate(0,0) scale(1)'}],{duration:160,easing:'ease-out',fill:'backwards'})
 }
 play([460+target*45]);
 const end=()=>{lock=false;if(won){play([523,659,784,1047]);popup('won')}else if(tray.length>=7){play([400,340,260]);popup('lost')}};
 if(matched){
 lock=true;
 setTimeout(()=>{
 talk(['好棒呀！','咩～ 太厉害啦！','又收集了一组！'][Math.floor(Math.random()*3)]);play([660,830,990]);burst(slots[where+1]);
 if(!reduced)slots.slice(where,where+3).forEach(s=>s.firstChild.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(.1)',opacity:0}],{duration:170,fill:'forwards'}));
 setTimeout(()=>{render();end()},reduced?10:175)
 },reduced?5:155)
 }else if(tray.length>=7){lock=true;setTimeout(end,170)}
}
function undo(){
 if(lock||!uses.undo)return;
 if(!historyStack.length)return say('先取一张牌，就可以撤回啦');
 uses.undo--;Object.assign(state,historyStack.pop());closeDialog();render();play([550,430])
}
function mix(){
 if(lock||!uses.mix)return;
 if(state.board.length+state.reserve.length<2)return say('剩下的牌不用洗啦');
 uses.mix--;historyStack=[];redeal(state,level);render(true);play([370,450,630]);talk('换个顺序试试看！')
}
function bag(){
 if(lock||!uses.bag)return;
 if(!state.tray.length)return say('收纳槽里还没有牌哦');
 uses.bag--;historyStack=[];state.reserve=state.tray.splice(0,3);closeDialog();render();play([440,590]);say('点暂存的牌，就能取回来')
}
$('undo').onclick=undo;$('mix').onclick=mix;$('bag').onclick=bag;
$('help').onclick=()=>popup('help');$('restart').onclick=()=>popup('restart');
function closeDialog(){$('overlay').hidden=true;document.querySelector('#world').inert=false;oldFocus?.focus()}
function popup(type){
 if(lock)return;
 const final=level===lastLevel,exit=type==='restart'||type==='help',canUndo=uses.undo&&historyStack.length;
 let [title,info,buttons]=({
 help:['怎么玩？','点击没被遮住的亮色牌，凑齐 3 张相同的牌就会自动消除。下层牌露出来后也能点。<br>清空所有牌就过关，7 格占满就输了。<br><br>撤回可退一步，洗牌会重排剩余图案。暂存可移出左侧最多 3 张，点它们就能取回。洗牌或暂存后，撤回记录会清空。',[['知道啦',closeDialog]]],
 restart:['重新开始？','本关会重新发牌，道具也会恢复。',[['重新发牌',()=>start(level)],['继续游戏',closeDialog]]],
 won:[final?'五关全过啦！':'第 '+(level+1)+' 关完成！',final?'绵绵送你一朵小雏菊，明天也来玩呀！':'收集了 '+state.total+' 组，绵绵开心得跳起来了！',[[final?'从第一关再玩':'挑战下一关',()=>start(final?0:level+1)],...(final?[['再玩最后一关',()=>start(lastLevel)]]:[])]],
 lost:['收纳槽满啦',uses.bag||canUndo?'用一次道具就能继续。':'别灰心，先找能凑齐的三张吧！',[...(uses.bag?[['暂存三张，继续玩',bag]]:[]),...(canUndo?[['撤回一步',undo]]:[]),['再试一次',()=>start(level)]]]
 })[type];
 if(type==='won')info+='<br>'+(saved?(final?'已自动存档 · 重玩保留全通关记录':'已自动存档 · 下次继续第 '+(progress.current+1)+' 关'):'本次未能存档，刷新可能丢失进度');
 if(type==='help')info+='<br><br>'+statusText()+'<br>只在本浏览器保存关卡，重新打开会重新发牌。';
 let box=document.querySelector('article');oldFocus=document.activeElement;
 $('toast').hidden=true;$('overlay').hidden=false;$('world').inert=true;
 box.className=type==='won'?'happy':'';
 box.innerHTML=(exit?'<button class="cream round" id="close" aria-label="关闭">'+icon('x')+'</button>':'')+(type==='help'?'<div class="sample">'+piece(1).repeat(3)+'</div>':sheep())+'<h2 id="title">'+title+'</h2><p>'+info+'</p>';
 if(exit)$('close').onclick=closeDialog;
 buttons.forEach(([label,fn],i)=>{let b=document.createElement('button');b.className='cream'+(!i?' primary':'');b.textContent=label;b.onclick=fn;box.append(b);if(!i)b.focus()})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('overlay').hidden&&$('close'))closeDialog()});
const returning=saved||level>0;
start(level);
say(!saved?'本次未能存档，可继续玩':(progress.completed?'已全通关 · ':'已自动存档 · ')+(returning?'继续':'开始')+'第 '+(level+1)+' 关');


const portrait=matchMedia('(max-aspect-ratio: 1/1)');
function alignSheep(){
 if(portrait.matches)document.querySelector('header').prepend($('pal'));
 else $('world').insertBefore($('pal'),document.querySelector('main'));
}
alignSheep();portrait.addEventListener('change',alignSheep);


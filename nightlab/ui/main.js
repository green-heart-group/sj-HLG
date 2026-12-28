import {Lab} from './lab.js'
import {Viewer,modelFor} from './inspect.js'
import {createArchive,icon as artIcon,escText as H,mapKeys,siteKeys,actionKeys,dutyKeys,dutyNames} from './archive.js'
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const $=id=>document.getElementById(id);
const root=$('viewport'), world=$('world'), main=$('main'), modal=$('dialog'),banner=$('phase');
const paths={
 pen:'M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20L3 21ZM14 6L18 10M4 16L8 20M13 21H22',
 eye:'M1 12Q12 -3 23 12Q12 27 1 12ZM7 12A5 5 0 1 1 17 12A5 5 0 1 1 7 12M11 12A1 1 0 1 1 13 12A1 1 0 1 1 11 12',
 sound:'M3 9H7L13 4V20L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20',quiet:'M3 9H7L13 4V20L7 15H3ZM17 9L23 15M17 15L23 9',
 help:'M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M9 9A3 3 0 1 1 14 11Q12 12 12 14M12 17V17.1',
 full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',pause:'M7 4H10V20H7ZM14 4H17V20H14Z',close:'M5 5L19 19M5 19L19 5',
 book:'M3 5Q6 2 12 5Q17 2 21 5V21Q16 18 12 21Q6 18 3 21ZM12 5V21M6 9H9M15 9H18M6 13H9M15 13H18',
 box:'M3 8L6 5H18L21 8V20H3ZM9 5V3H15V5M3 11H9M15 11H21M9 9H15V14H9Z',
 moon:'M20 17A10 10 0 0 1 7 3A10 10 0 1 0 20 17ZM15 4V10M12 7H18',
 bell:'M3 18H21C16 14 21 4 12 4C3 4 8 14 3 18ZM10 21Q12 23 14 21M12 2V4',
 time:'M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M12 5V12L17 15',
 repeat:'M3 12A9 9 0 1 1 6 19M3 6V12H9',star:'M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z',arrow:'M4 12H21M15 6L21 12L15 18',
 hand:'M6 12L5 5Q6 2 8 5L10 11L10 3Q12 1 13 4L14 10L16 4Q19 3 19 6L17 12L21 9Q23 9 22 12L17 20L9 22L3 15Q0 11 3 11Z'
}
const ico=(id)=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"></path></svg>`;
const mark=(id="eye")=>`<span class="mark">${ico(id)}</span>`
const button=(t,key,extra='',p='',title='')=>`<button class="btn ${extra}" data-do="${key}" data-p="${p}" title="${title}">${t}</button>`
const cls=['#f4a47c','#98dad4','#e9cd86','#e89c94','#a3cde6','#b0d4a3','#d3b8e3']
const letters='SPECIAL'
const cardcol=['#93e0cd','#f6cf89','#a3d4ee','#ff9d7e','#bcc6f0','#d6b9e9']
const ic=(i,cl='')=>`<span class="ill ${cl}" style="--pos:${i%3*50}% ${Math.floor(i/3)*50}%"></span>`
const prop=(n,cl='')=>`<span class="itemimg ${cl}" style="background-position:${n%3*50}% ${Math.floor(n/3)*100}%"></span>`
const yes=(k)=>!!(S.b.mask&(1<<k))
const sum=a=>a.reduce((v,t)=>v+t,0)
const used=i=>[i*2,i*2+1].reduce((v,k)=>v+(yes(k)?D.perks[k][1]:0),0)
const targetOf=i=>['前门讲台','中排实验台','皂化池','年级主任','随身'][i]
const brief=['推桌隔离 · 正面牵制','看破线路 · 关闭电闸','闭气入水 · 强行救援','递交作业 · 拖住主任','双重操作 · 留牌点灯','连续换位 · 抢先下钩','巧妙调包 · 二次机会']
const why=['生命上限、推开重物','场景线索、辨识意图','体力上限、理智余量','交涉和拖延','实验操作和反应点灯','移动、防御与下钩','起手换牌与失误补救']
const techpic=[0,1,2,3,4,5,6,7,8]
const positions=[7.6,27.3,50.1,70.5,93.6];
let stealthOn=false, closeView='',collection=[],arrival=null,arrivalTime=0,inspector=null,viewItem='',wasBag=false,bagOffset=0,waitInventory=false,loopUntil=0
let S,D,old=null,modalName='',modalArg=0,filter=null,page=0,hidden=false,frozen=false,lock=false,focus=true,game=null,live=false,loading=null,ready=false,broken=false,toastTimer,screenScale=1,turnTime=0,now=0,prevTime=performance.now(),pausedAt=0,lookBack=false,shade=0,roll=0,seqAni=0,volBefore=55,focusHover=null;
const shortAct=a=>typeof a==='string'?a:a?Object.keys(a)[0]:'';
const post=(cmd,p=0,more={})=>window.ipc.postMessage(JSON.stringify({cmd,p,...more}))
const call=(cmd,p=0,q=null)=>{
 if(lock)return;lock=true;post(cmd,p,{q,seq:S?.seq});
}
const toast=(s)=>{clearTimeout(toastTimer);$('toast').textContent=s;$('toast').className='on';toastTimer=setTimeout(()=>$('toast').className='',2700)}
const resize=()=>{
 const w=innerWidth,h=innerHeight;screenScale=Math.min(w/1600,h/900);
 root.style.transform='scale('+screenScale+')';root.style.left=(w-1600*screenScale)/2+'px';root.style.top=(h-900*screenScale)/2+'px'
}
window.addEventListener('resize',resize);resize()
const archive=createArchive({root,post,notify:toast,opened(){releaseDrag();post('editing',true);post('pause',true)},closed(){post('editing',false);post('pause',hidden);if(live)placeHotspots()},apply(){
 if(!S)return;const savedAt=modal.querySelector('.bagitems')?.scrollTop
 render();if(live)placeHotspots();if(modalName)show(modalName,modalArg)
 const wrap=modal.querySelector('.bagitems');if(wrap&&savedAt)wrap.scrollTop=savedAt
}})
window.hlgTexts=archive.reply
window.hlgAskExit=archive.requestExit
const txt=id=>archive.text(id)
const print=id=>H(txt(id))
const ed=(id,label='改描述')=>`<button class="editpen" data-do="archive" data-key="${id}" title="在物品编辑台中编辑这条描述　F2">${ico('pen')}${label}</button>`
const keyOfSite=n=>n===2&&S.g?.pool?(S.g.pool===1?'site.pool.saved':'site.pool.late'):siteKeys[n]
function pickKey(){
 if(!modalName&&selectedAction>=0&&live)return objectKey(S.offers[selectedAction])
 const active=[...document.querySelectorAll('#dialog [data-key]:hover,main [data-key]:hover')].at(-1)
 if(modalName==='inspect')return active?.dataset.key?.startsWith('guide.')?active.dataset.key:viewItem
 if(active)return active.dataset.key
 if(modalName==='skill')return 'tech.'+S.g.t[modalArg]
 if(modalName==='perks')return 'perk.'+modalArg*2
 if(S.screen==='map')return mapKeys[S.node]
 if(S.screen==='build')return 'bio.'+S.b.style
 return undefined
}
const tools=(lab=false)=>`<div class="tools">${lab?'<button data-do="bag" title="背包  B" class="long">'+ico('box')+'背包</button><button data-do="history" title="行动记录  J" class="long">'+ico('book')+'记录</button>':''}<button data-do="archive" title="物品编辑台　F2" class="${lab?'':'long'}">${ico('pen')}${lab?'':'修改描述'}</button><button data-do="mute" title="声音  M">${ico(S.vol?'sound':'quiet')}</button><button data-do="help" title="玩法  F1">${ico('help')}</button><button data-do="full" title="全屏  F11">${ico('full')}</button><button data-do="menu" title="暂停与设置  Esc">${ico('pause')}</button></div>`
const head=(title,sub)=>`<div class="header">${mark()}<h1>${title}</h1><div class="small">${sub}</div></div>${tools()}`;
const back=`<div class="wallpaper"></div><canvas width="1600" height="900" id="rain"></canvas><div class="atmos"></div>`
function title(){
 return `<div class="scene title">${back}
 <div class="topline">${mark()}<div class="brand">理工恐怖故事</div></div>
 <img class="brush" src="titlebrush.png" alt="请把手拿开">
 <div class="subtitle"><span>第九节</span>化学实验室</div>
 <div class="tagline">晚自习已经结束。<br>实验楼里，还有一个人没签退。</div>
 <div class="titlemenu">
 ${S.resume?'<button data-do="resume">继续夜间值日<i>Enter</i></button>':''}
 <button data-do="start">新建学生档案${S.resume?'':'<i>Enter</i>'}</button>
 <button data-do="help">值日须知<i>F1</i></button><button data-do="exit">离开游戏</button>
 </div>
 <div class="footnote"><button class="filing" data-do="shelf" title="查看已解锁的结局">结局档案 <span class="seal-row">${S.ends.map(n=>'<i class="'+(n?'yes':'')+'"></i>').join('')}</span> ${S.ends.filter(Boolean).length} / 6　›</button>
 <span class="right">HLG　/　化学实验室　0.6.1</span></div>
 ${tools()}</div>`
}
const hero=()=>`<div class="bust ${S.b.avatar?'female':''}"></div>`
function build(){
 const b=S.b,n=b.style;
 return `<div class="scene build">${back}${head("学生档案","高三（一）班　/　夜间值日人员登记")}
 <div class="setup"><div class="papercol"><h2>选择起点<span>数字 1 – 7</span></h2>
 ${D.names.map((name,j)=>`<button class="arch ${n==j?'on':''}" data-do="style" data-p="${j}" style="--t:${cls[j]}"><strong>${letters[j]}</strong><div><b>${name}</b><i>${brief[j]}</i></div></button>`).join('')}
 </div>
 <div class="profile">
 <div class="headshot">${hero()}<div class="number">NO. 017</div><div class="stamp">在籍</div></div>
 <div class="fl"><h2>${S.bname}</h2>${button('切换形象','face')}</div>
 <p class="edscroll" data-key="bio.${n}">${print('bio.'+n)}</p>
 <div class="statsline">${S.max.map((v,i)=>`<span>${['生命','体力','理智'][i]} <strong>${v}</strong></span>`).join('')}</div>
 </div>
 <div class="papercol stats"><h2>人物属性<span style="color:var(--gold)">待分配　${S.points} / 19</span></h2>
 ${D.sk.map((t,i)=>`<div class="stat" style="--t:${cls[i]}"><div><b>${t}</b><span>${why[i]}</span></div>
 <button class="pm" data-do="less" data-p="${i}" ${b.a[i]<=1?'disabled':''}>−</button><strong>${b.a[i]}</strong><button data-do="more" data-p="${i}" class="pm" ${b.a[i]==5?'disabled':''}>＋</button>
 <div class="bars">${[0,1,2,3,4].map(k=>'<i class="'+(k<b.a[i]?'yes':'')+'"></i>').join('')}</div></div>`).join('')}
 </div>
 <div class="papercol overview"><h2>常驻特长<span>占用同类属性容量</span></h2>
 <div class="perkset">${D.perks.map(([n,p,q],i)=>yes(i)?`<button class="effect" style="width:100%" data-do="perks" data-p="${i>>1}" title="${print('perk.'+i)}" data-key="perk.${i}">${artIcon('p'+i,'perkmini')}<label style="color:${cls[i>>1]}">${letters[i>>1]}</label><span>${n}</span><small>占 ${p} 点</small></button>`:'').join('')||'还没有装备特长'}</div>
 ${button('查看效果与换装   P','perks','',n%7)}<h2>行动牌构成<span>每轮 ${S.apMax} 点</span></h2>
 <div class="handcount">${D.cards.map((n,i)=>`<span>${n}<b style="color:${S.cards[i]?cardcol[i]:'#677471'}">${S.cards[i]}</b></span>`).join('')}</div>
 </div></div>
 <div class="enterbar difficulty">${button('回标题','title')}
 <div class="modes">${['常规','紧迫','绝境'].map((n,i)=>`<button class="${S.difficulty===n?'chosen':''}" data-do="difficulty" data-p="${i}"><b>${n}</b><small>${['3 轮救援','2 轮救援','入场即追踪'][i]}</small></button>`).join('')}</div>
 <p>${S.difficulty}　·　每轮 ${S.apMax} 点，行动与反应共用<br>${b.nightmare?'两轮内救人，初始怒气和压力各 2 格。':b.hard?'两轮内救人，入场压力 1 格。':'三轮内救人。先减去一点，再分配给另一项属性。'}</p>
 ${button('前往实验楼　→','go','primary')}</div></div>`
}
function rollLine(t){
 if(!t)return ''
 return `<em class="diceface ${t.ok?'ok':'no'}">D100　${t.roll} ${t.ok?'≤':'>'} ${t.pct}</em><span>${H(t.note)}</span>`
}
function map(){
 const p=S.node,r=S.road,door=p===4,stock=p>0&&p<4,carrying=S.gear===p&&stock,first=stock&&!r.visited[p]
 const item=stock?D.goods[p]:D.places[p]
 const mainAction=door?'enter':stock&&!carrying?'pick':'node'
 const useful=door?r.door:first?r.at:null
 const sub=door?(r.alarm?'主任已记住你的动静。':'推门失手将被追踪，怒气 +2。'):first?'静取失手仍有物资，但会发出一次响动。':stock?'已打开，换回这件物品不用再掷骰。':'每件物资只检定一次。可跳过取物，直接去门口。'
 const what=door?'推门进入':stock&&!carrying?((S.gear?'换成':'取走')+item):'走到教室门口'
 return `<section class="scene map">${back}${head('实验楼一层','选地点移动　/　额外物资只能带一件')}
 <div class="map-intel">
 <div><span>${ico('box')}${S.gear?'已带上　'+D.goods[S.gear]:'额外物资　空'}</span>
 <span class="${r.alarm?'alerted':''}">${ico('sound')}响动 ${r.noise}　${r.alarm?'已惊动主任':'两次引来追踪'}</span>
 ${r.listen===1?'<span class="ok">听清了脚步　开门 ＋16</span>':''}</div>
 ${r.last?`<div class="lastdoor">${H(r.last.label)}　${rollLine(r.last)}</div>`:''}
 </div>
 <div id="propmap"></div>
 ${D.places.map((loc,i)=>`<button data-do="node" data-p="${i}" data-key="${mapKeys[i]}" class="place ${i===p?'chosen':''} ${i===4?'goal':''}" style="left:${positions[i]}%">
 <span class="pin"></span><b data-index="0${i+1}">${loc}</b><i>${i===0?'起点':i===4?'进入教室':i===S.gear?'已携带':D.goods[i]}</i></button>`).join('')}
 <div class="mapmark" id="mapplayer" style="left:${positions[p]}%">${hero()}</div>
 <div class="mapbar ${door?'bydoor':''}">${artIcon(archive.get(mapKeys[p]).pic,'bigitem')}
 <div class="maptext" data-key="${mapKeys[p]}"><h2>${item}${ed(mapKeys[p])}</h2><p class="edscroll">${print(mapKeys[p])}</p></div>
 <div class="maproll"><div class="actions">
 ${door?`<button class="btn" data-do="listen" ${r.listen?'disabled':''} title="${r.at.why}"><b>${r.listen?'已经听过':'隔门听声　'+r.at.pct+'%'}</b><small>${r.listen?r.listen===1?'已看清巡视方向':'惊动了门里的人':'成功后开门 ＋16'}</small></button>
 <button class="btn" data-do="enter" data-p="1" title="${r.quietDoor.why}"><b>屏息推门　${r.quietDoor.pct}%</b><small>体力 −2　成功可潜行一步</small></button>`:''}
 <button class="btn ${door?'hot':'primary'}" data-do="${mainAction}" data-p="${mainAction==='node'?4:0}" title="${H(useful?.why||'')}"><b>${what}${useful?'　'+useful.pct+'%':''}</b><small>${door?'无声进入　Enter':first?r.at.why:carrying?'已放进背包':p?'无需掷骰':'移动不耗行动点'}</small></button></div>
 <div class="doorhint">${sub}${door?'　每次响动让开门 −7。':''}</div>
 </div></div></section>`
}
const phaseName={Play:'你的行动',Teacher:'主任行动',Catch:'你的反应',Follow:'跟步机会',Retry:'重掷机会',Shout:'你的反应',Done:'本局结束'}
const pad=n=>String(n).padStart(2,'0')
const dueColor=()=>S.g.pool===1?'var(--teal)':S.g.pool===-1||S.left<=1?'var(--red)':'var(--gold)'
const rescueLine=()=>S.g.pool===1?'学长已脱险':S.g.pool===-1?'救援已截止':S.left===1?'救援最后一轮':'救援还剩 '+S.left+' 轮'
const shortSite=i=>['讲台','中排','池边'][i]
function horizon(){
 const g=S.g,steps=Math.min(4,g.mind,g.soap?g.sp:50)
 return Array.from({length:Math.max(1,steps)},(_,k)=>{
  let turn=g.turn+k,deadline=!g.pool&&turn===S.limit,mind=Math.max(0,g.mind-k-1),sp=g.soap?Math.max(0,g.sp-k-1):g.sp
  let next=S.outlook?.[k]||'',event=[]
  const canRead=S.read
  if(!next&&k<g.daze)next='停手'
  if(!next)next=!canRead&&!g.seen?'巡向未知':'待你决定'
  if(g.turn+k===2&&!g.seen&&k>=g.daze)event.push('第二遍点名')
  if(g.daze&&k===g.daze)event.push('灯火熄灭，恢复行动')
  if(k===1&&S.lightsOut)event.push('恢复供电')
  if(k===1&&g.tech)event.push('补 1 张技巧')
  if(deadline)event.push('轮末救援截止')
  else if(!g.pool&&turn<S.limit)event.push('救援期内')
  if(!sp||!mind)event.push(!sp?'体力耗尽':'理智耗尽')
  const hit=/抓捕|疾追|喝止/.test(next),recovery=k===g.daze&&k>0,
    badge=!sp?'体力耗尽':!mind?'理智耗尽':deadline?'救援截止':recovery?'恢复行动':S.lightsOut&&k===1?'来电':k===1&&g.tech?'补技巧':g.soap?'体力→'+sp:'理智→'+mind
  return {k,turn,deadline,mind,sp,next,event,badge,hit,recovery}
 })
}
function forecast(){
 const g=S.g,rows=horizon()
 return `<button class="timeline" data-do="forecast" title="展开回合推演　T" style="--due:${dueColor()}">
 <span class="timehead">${ico('time')}<b>回合预告</b><i>${g.phase==='Follow'?'若你不跟步':['Catch','Retry','Shout'].includes(g.phase)?'反应后重算':'主任 · 若你原地等候'}</i><em>T　›</em></span>
 <span class="deadline"><strong>${rescueLine()}</strong>${!g.pool?'<small>含本轮</small><span class="tracks">'+Array.from({length:S.limit},(_,i)=>'<i class="'+(i<S.left?'on':'')+'"></i>').join('')+'</span>':g.id?'<small>身份已核实</small>':g.book?'<small>待核实身份</small>':'<small>可继续调查</small>'}</span>
 <span class="future">${rows.map(r=>`<span class="tstep ${r.k?'':'now'} ${r.hit?'danger':''}"><small>${r.k?'第 '+pad(r.turn)+' 轮':'本轮'}</small><span class="${r.next==='待你决定'||r.next==='巡向未知'?'undecided':''}">${r.k>0&&r.next===rows[r.k-1].next&&['待你决定','巡向未知'].includes(r.next)?'—':r.next}</span><i class="${r.deadline||!r.mind||!r.sp?'urgent':r.recovery?'regen':''}">${r.badge}</i></span>`).join('')}</span>
 ${rows.length<4?'<span class="dangerline">再不撤离就来不及了</span>':''}
 </button>`
}
function timelinePage(){
 const g=S.g
 const note=g.phase==='Follow'?'放弃这次跟步':g.phase==='Shout'?'回应这声喝止':g.phase==='Catch'?'先决定怎么应对抓捕':g.phase==='Retry'?'先决定是否重掷':'原地等待，不出牌，也不跟步'
 return `<div class="timeread"><h3>${rescueLine()}</h3><span>${!g.pool?'第 '+S.limit+' 轮结束时，水面会安静下来。':'可继续调查，也可以从已打开的出口离开。'}</span></div>
 <div class="sched"><div class="shead"><b>轮次</b><b>主任行动</b><b>轮末理智</b><b>轮末体力</b><b>重要变化</b></div>
 ${horizon().map(r=>`<div><b>${r.k?'第 '+pad(r.turn)+' 轮':'本轮'}</b><span style="color:${r.hit?'var(--red)':r.k<g.daze?'var(--teal)':'inherit'}">${r.next}</span><span>${r.mind} / ${S.max[2]}</span><span>${r.sp} / ${S.max[1]}</span><span style="color:${r.deadline||!r.sp||!r.mind?'var(--red)':'var(--gold)'}">${r.event.join(' · ')||'—'}</span></div>`).join('')}</div>
 <section class="timefoot"><p>${g.phase==='Play'||g.phase==='Teacher'?'假设你'+note:'当前需要'+note}。遇到必须由你决定的反应，主任之后的行动要等你选好再算。</p>
 <p>轮末扣 1 理智，皂化另扣 1 体力。表中只计固定消耗，不含燃灯、恐慌或受伤。第二遍点名后，即使没照面，主任也会开始追踪。</p>
 <p>${g.daze?'灯火会挡到第 '+(g.turn+g.daze-1)+' 轮结束，第 '+(g.turn+g.daze)+' 轮主任恢复行动。':!S.read&&!g.seen?'回讲台查阅值日须知，或装备洞察特长，就能看清未发现你时的巡视路线。':S.intent+'。'}${g.noted?'　'+dutyNames[g.rule]+'　'+(g.spare?'今夜已用。':'还可以用一次。'):''}</p></section>`
}
const visibleOffer=(o,i)=>{
 const silent=!!(stealthOn&&o.sneak&&o.act!=='Hide'),test=silent?o.sneak:o.test
 const title=silent&&o.act==='Hook'?'悄悄下钩':o.name
 return {...o,i,silent,check:test,name:title}
}
const allOffers=()=>S.offers.map(visibleOffer)
const getOffer=i=>S.offers[i]?visibleOffer(S.offers[i],i):null
function preview(o){
 const q=o.check
 if(shortAct(o.act)==='Go'&&(S.g.watch.about_to_enter||S.g.quiet&&S.g.seen&&!S.g.watch.wet&&!S.g.daze)){
  if(!q)return '普通移动已受屏息掩护，不需要再花体力。'
  return '普通移动已隐蔽。额外花 1 体力再试，'+q.pct+'% 降低压力，失败会暴露。'
 }
 if(!q)return (o.remembered?'已记住位置，必成。':o.covered?'隐蔽中，不会被发现。':'')+o.desc
 const sp=q.cost?'体力 −1。':''
 const rate=q.search!==null?'隐蔽 '+q.pct+'%，查明 '+q.search+'%。':q.label+' '+q.pct+'%。'
 if(o.act==='Hook')return rate+sp+'下钩 '+S.odds+'%。'+(o.warn?'潜行失手会被没收。':'')
 if(o.act==='Hide')return rate+sp+'藏到轮末，可避开抓捕。'
 return rate+sp+(q.search!==null?'同一骰，先看隐蔽线。':q.cost?'失手会被追踪，动作仍执行。':'失手耗牌，下次查同一处必成。')
}
function previewFull(o){
 const q=o.check
 if(!q)return preview(o)
 return preview(o)+'\n'+q.why+(q.perk?'　'+q.perk:'')+(S.g.watch.stress>=4?'　手抖 −10':'')+'\n'+(o.silent&&o.act==='Hook'&&o.warn?'成功时绕过没收，仍须按下钩成功率救人。':o.desc)
}
function apMeter(){
 const g=S.g,can=g.phase==='Play'&&!g.daze&&!g.watch.wet&&g.sp>1&&g.ap>0
 const key=g.daze?'灯光掩护':g.watch.wet?'湿衣':g.sp<=1?'体力不足':stealthOn?'已选潜行':'潜行'
 return `<div class="spend"><span>行动点</span><i class="gems">${[0,1].map(i=>'<i class="'+(g.ap>i?'lit':'')+'"></i>').join('')}</i><strong>${g.ap} / ${S.apMax}</strong>${g.phase==='Play'?`<button data-do="stealth" class="${stealthOn?'selected':''}" ${can?'':'disabled'} title="切换下一次潜行动作。花 1 体力检定，失败仍行动，但主任会察觉。">${ico('moon')} ${key} <i>S</i></button>`:g.phase==='Teacher'?'<em>保留至反应</em>':'<em>等待选择</em>'}</div>`
}
const offers=()=>allOffers().filter(o=>!filter||o[filter.k]===filter.v&&(filter.at===undefined||o.target===filter.at))
function objectKey(o){
 const g=S.g,act=shortAct(o.act)
 if(act==='Go'||act==='Duck')return keyOfSite(o.target)
 if(act==='Hook'||act==='Retry')return g.rod_lost?'gear.rod.lost':g.tied?'gear.rod.ready':'gear.rod'
 if(act==='Spare')return dutyKeys[g.rule]
 return ({Return:'gear.handwriting',Bottle:'gear.tear.sealed',Ash:'gear.ash',Hide:'status.cover',Muffle:'site.bag',Notice:'site.sign',Study:'site.log',Identify:'site.roll',GetBook:'gear.book',GetClip:'gear.clip',Tie:'gear.hook',Bait:'gear.clip',Light:'gear.lamp',Provoke:'site.plate',Block:'site.bag',Drink:'gear.milk',Open:'gear.key',Power:'site.bench',Blackout:'site.switch',Dive:'site.pool',Submit:'site.work',Excuse:'site.leave',Guard:'site.bag',Take:g.guard?'site.bag':'wxh.act',Leave:g.pos===2?'site.back':'site.desk'})[act]||''
}
const phaseColor=()=>S.g.phase==='Play'?'var(--teal)':S.g.phase==='Teacher'?'var(--red)':'var(--gold)'
function advice(){
 const g=S.g
 if(g.phase==='Teacher')return g.daze?'灯光挡住了他。他在本轮不能再出牌。':!g.ap?'行动点已经用尽，只能使用免费的反应。':'主任只会用手上剩余的牌。你还可以用留牌反应。'
 if(g.phase==='Shout'||g.ap===0&&g.phase==='Catch')return S.hint
 if(g.phase==='Play'&&g.ap===0)return S.hint
 if(g.phase==='Play'&&g.watch.about_to_enter&&g.watch.hidden)return '屏息进门成功。普通移动仍然隐蔽，不必再花体力。'
 if(stealthOn)return '下次带百分比的潜行动作消耗 1 体力。再按 S 取消。'
 if(g.phase==='Follow')return '趁他走远，打出留下的移动牌，跟到他刚才站的位置。'
 if(g.phase==='Catch')return S.offers.some(o=>o.act==='Light')?'抓捕已经花掉处置。此时点灯，他无法掐火。':g.guard?'书包已经架好，格挡不用再花牌。':'用留牌躲闪、格挡或交涉。你选好以前时间会停住。'
 if(g.phase==='Retry')return '重掷会替换刚才的骰点。选收线，本轮将不能再下钩。'
 if(filter&&offers().length===0){
   if(filter.k==='target'&&filter.v<=2&&Math.abs(g.pos-filter.v)===2)return '先移动到中排，才能走到另一端。'
   if(filter.k==='cost')return ['本轮没有可达的相邻位置。','中排可取物，池边能救人。主任靠近时也可以试试点灯。','讲台可查须知与点名册，中排可检查实验台。','靠近主任可以划火柴，或敲响搪瓷盘。','保留防御，被抓时可以格挡。'][filter.v]
   return '这个目标暂时没有可用的行动。点「全部」看其他选择。'
 }
 if(filter)return '点右侧行动出牌。右键或 Esc 取消筛选。'
 if(g.pool===0&&g.pos===2&&!g.rod_lost&&!g.busy&&g.cards[1]&&(!g.hand||g.daze||g.pos!==g.wxh||g.sub||(yes(12)&&!g.lucky)))return '引魂钓成功率 '+S.odds+'%。'+(S.odds===100?'不用掷骰。':'目标 '+S.threshold+'，失败下轮有加成。')
 return S.hint
}
function choices(){
 const g=S.g,list=offers(),pages=Math.max(1,Math.ceil(list.length/5));page=Math.min(pages-1,page)
 const phase=g.phase,primary=phase==='Play',wait=phase==='Teacher'
 const title=filter?(filter.k==='cost'?D.cards[filter.v]+(filter.at!==undefined?' · '+['讲台','中排','池边','主任','自己'][filter.at]:'牌'):targetOf(filter.v)):primary?'可用行动':wait?'主任行动':phase==='Catch'?'应对抓捕':phase==='Shout'?'回应喝止':phase==='Follow'?'跟步机会':'是否重掷'
 const available=list.slice(page*5,page*5+5)
 return `${apMeter()}<div class="bh"><h3>${title}</h3>${filter?'<button class="right" data-do="clear">全部　×</button>':''}${pages>1?`<div class="pg"><button data-do="prev">‹</button> ${page+1}/${pages} <button data-do="next">›</button></div>`:filter?'':`<span class="right">${primary?'点击出牌　↑↓':wait?'结算中':'选一项反应'}</span>`}</div>
 <div class="opts">${available.map((o,i)=>`<button data-do="offer" data-key="${objectKey(o)}" title="${H(previewFull(o))}" data-p="${o.i}" class="opt ${o.silent?'slink':''} ${o.warn?'warn':''}" style="--t:${o.warn?'var(--red)':cardcol[o.cost]}"><small>${D.cards[o.cost]||({Retry:'重试',Trade:'转换'}[o.act]||'无需牌')}</small><b>${o.name}</b><i>${primary?(o.check?o.check.pct+'%':o.remembered?'必成':o.act==='Hook'&&!o.warn?S.odds+'%':'›'):o.i+1}</i></button>`).join('')||`<div class="reflect" style="--t:${phaseColor()}">${ico(wait?'eye':'hand')}${wait?(g.daze?'他被火光逼退了':g.hand&&!g.foot?'他还在观察你':!g.foot?'他没牌了':'注意他的脚步'):filter?'没有对应动作':g.ap===0?'行动点用尽':'可以结束本轮'}</div>`}</div>
 ${!g.ap&&S.canPush?`<button class="clutch" data-do="clutch">舍弃技巧　强撑一步 ↗</button>`:''}<div class="asideinfo"><small id="tipname">${primary?'行动提示':wait?'回合结算':'反应提示'}</small><p id="tiptext">${advice()}</p></div>`
}
function cardDeck(){
 let g=S.g;
 const cards=Array.from({length:8},(_,j)=>{
 let special=j>=5,i=special?j-5:j,ti=g.t[i],x=special?ti===undefined?null:techpic[ti]:i;
 if(x===null)return '<div class="card blank">'+ico('star')+'下轮补牌</div>';
 let n=special?+(!g.tech):g.cards[i],name=special?D.tc[ti][0]:D.cards[i];
 let action=special?'skill':'card',active=filter?.k==='cost'&&i===filter.v&&!special;
 const rx=!['Play','Teacher'].includes(g.phase)
 const respond=rx&&(special?ti===3&&g.phase==='Retry'&&S.offers.some(o=>o.act==='Retry'&&o.desc.includes('再试一次')):S.offers.some(o=>o.cost===i))
 const responseIndices=respond?allOffers().filter(o=>special?o.act==='Retry':o.cost===i).map(o=>o.i+1):[]
 const binding=rx?responseIndices.join('/'):g.phase==='Teacher'?'':special?'QWE'[i]:i+1
 let label=respond?'可反应':special?(g.tech?'技巧已用':ti===3?'失手时启用':'技巧'):(n?D.sub[i]:S.cards[i]?'本轮用完':'特长替换');
 return `<button class="card ${special?'tech':''} ${n&&(!rx||respond)?'':'empty'} ${respond?'canreply':''} ${active?'selected':''}" data-key="${special?'tech.'+ti:actionKeys[i]}" data-p="${i}" data-do="${action}" style="--t:${special?'#9cdbc6':cardcol[i]};--lag:${j*44}ms"><div class="graphic">${ic(x)}</div>${binding?'<i>'+binding+'</i>':''}${special?'':'<span class="copies">×'+n+'</span>'}<span class="cardtit">${name}</span><span class="effectname">${label}</span></button>`;
 });
 return `<div class="hand-label">行动牌<small>${g.phase==='Play'?'每次出牌 1 点　/　留点才能反应':g.phase==='Teacher'?'等待主任出牌':'点亮牌反应　/　数字对应右侧选项'}</small></div><div class="hand-label b">技巧牌<small>牌堆 ${g.deck.length}　每轮限一张</small></div>
 <div class="hand-deck fixed">${cards.slice(0,5).join('')}</div><div class="hand-deck tactics">${cards.slice(5).join('')}</div>
 <div class="endbox">
 ${g.phase==='Play'?`<button class="finish" data-do="end">${ico('bell')}<div><b>结束我的回合</b><small>${g.ap?'留 '+g.ap+' 点反应':'无点可留'}　Space</small></div></button>`:g.phase==='Teacher'?`<button class="finish wait" data-do="skip">${ico('eye')}<div><b>主任行动中</b><small>点此跳过过场</small></div></button>`:`<button disabled class="finish reply">${ico('time')}<div><b>等待你的反应</b><small>请在右侧选择</small></div></button>`}
 </div><div class="handfoot">F1 说明　　F2 改描述　　Esc 返回</div>`
}
function scaleBar(v){return `<span class="six">${Array.from({length:6},(_,i)=>'<i class="'+(i<v?'lit':'')+'"></i>').join('')}</span>`}
function lab(){
 const g=S.g,playing=g.phase==='Play',wait=g.phase==='Teacher',reaction=!playing&&!wait
 const color=phaseColor(),phaseClass=playing?'play':wait?'observe':'respond'
 const w=g.watch
 const effects=[w.hidden&&['cover','隐蔽'],w.wet&&['soaked','湿衣'],w.stress>=4&&['uneasy','手抖'],g.guard&&['guard','架防'],g.quiet&&['quiet','屏息'],g.steal&&['steal','顺手牵羊'],g.sub&&['sub','调包'],S.lightsOut&&['dark','断电']].filter(Boolean)
 const things=playing?`<button data-do="readwall" class="noticeHit" id="noticeHit" aria-label="看墙上的告示" title="靠近看看"></button>
 <button data-do="lookprop" data-p="0" class="smallFocus" id="bookspot" data-key="gear.book" aria-label="看备课笔记">${ico('eye')}</button>
 <button data-do="lookprop" data-p="1" class="smallFocus" id="clipspot" data-key="gear.clip" aria-label="看试管夹">${ico('eye')}</button>
 <button class="object bad" data-do="obj" data-p="2" data-key="${keyOfSite(2)}" id="poolspot">皂化池</button><button class="object" data-do="obj" data-p="1" data-key="site.bench" id="table">实验台</button><button class="actorZone" id="actorZone" data-do="obj" data-p="3" data-key="site.wxh" aria-label="主任"></button>`:''
 const label=g.daze?'受灯火压制':g.phase==='Shout'?'拍桌喝止':w.hidden&&g.seen?'在搜你上次的位置':g.phase==='Catch'?'正在抓捕':g.seen?g.pos===g.wxh?'盯着你':'追踪中':'未发现你'
 const sub=g.pool===0?(g.rod_lost?'接回备用钩':g.tied?'钓线已备好':'池边救人'):g.id?'从出口离开':g.book?(g.pos===0?'调查点名册':'回讲台核实身份'):g.found?(g.pos===1?'取走笔记':'回中排取笔记'):'查阅中排笔记'
 return `<div class="scene lab ${phaseClass} ${w.stress>=4?'tremble':''}">
 <div class="atmos"></div>
 <div class="hud">${hero()}<button class="who" data-do="bag" data-key="${g.soap?'status.soap':'bio.'+g.b.style}"><b>${S.bname}</b><i style="color:${g.soap?'var(--red)':''}">${g.soap?'皂化中':'高三（一）班'}</i></button>
 ${['生命','体力','理智'].map((n,i)=>{const m=[g.hp,g.sp,g.mind][i];return `<div class="meter" style="--t:${[cardcol[3],cardcol[1],cardcol[0]][i]};--v:${Math.max(0,100*m/S.max[i])}%"><div class="readout"><span>${n}</span><b>${m}/${S.max[i]}</b></div><i><i></i></i></div>`}).join('')}</div>
 <button data-do="levels" class="stressbar ${w.stress>=4?'raised':''}" title="${H(w.why_stress||'查看压力与怒气　H')}"><span>${w.stress>=4?'手抖':'压力'} <b>${w.stress}/6</b></span>${scaleBar(w.stress)}</button>
 <div class="phase-id" style="--t:${color}">${mark(playing?'time':wait?'eye':'hand')}<small>第 ${pad(g.turn)} 轮</small><b>${phaseName[g.phase]}</b></div>
 ${things}
 <button class="mob" data-do="obj" data-p="3" data-key="site.wxh" aria-label="年级主任当前状态"><span class="bh"><b><span class="eyelid">WXH</span>年级主任</b><span>${shortSite(g.wxh)}</span></span><span class="watchstate ${g.seen?'seen':''}">${ico('eye')}${label}</span>
 <span class="angerrow" title="${H(w.cause||'主任怒气')}"><span>怒气</span>${scaleBar(w.anger)}<b>${w.anger}/6</b></span>
 <span class="fl">${['巡视','处置'].map((n,i)=>{let k=i?g.hand:g.foot&&g.phase!=='Catch';return '<i data-key="'+(i?'wxh.act':'wxh.walk')+'" class="'+(k?'':'spent')+'">'+n+'<em>'+(g.daze?'封锁':!i&&g.phase==='Catch'?'停步':k?'可用':'已耗')+'</em></i>'}).join('')}</span></button>
 <button data-do="levels" class="risklink">压力与追踪　H ›</button>
 <div class="buffs">${effects.map(([id,n])=>`<button data-do="bag" data-key="status.${id}">${n}</button>`).join('')}</div>
 ${forecast()}
 <div id="decide">${choices()}</div>
 ${playing?`<div class="navway">${[0,1,2].map(i=>`<button class="${g.pos===i?'now':''}" data-do="obj" data-p="${i}" data-key="${keyOfSite(i)}">${g.pos===i?'◆ ':''}${D.sites[i]}</button>`).join('<i></i>')}<button class="spin" data-do="turn" title="按 R 转身">${ico('repeat')}<span id="spin">${lookBack?'转回来':'回头看'}</span></button><button class="lean" data-do="lookprop" data-p="0">看桌面 V</button></div>`:''}
 ${playing?`<div class="taskline">${g.noted&&!g.spare?`<button data-do="bag" data-key="${dutyKeys[g.rule]}">${ico('book')}${dutyNames[g.rule]}</button>`:''}<button data-do="bag">${ico(g.pool===0?'hand':'star')}${sub}</button></div>`:''}
 <button class="receipt" data-do="history" title="打开值日记录　J"><small id="readname">${w.test&&!g.last.includes('D100')?'D100':reaction?'反应':wait?'主任':'现场'}</small>${w.test&&!g.last.includes('D100')?`<strong class="verdict ${w.test.ok?'pass':'miss'}">${w.test.roll} ${w.test.ok?'≤':'>'} ${w.test.pct}</strong>`:''}<p id="readtext">${H(g.last)}</p>${ico('book')}</button>
 <div class="handbox ${S.fresh||S.cmd==='enter'||S.cmd==='retry'?'deal':wait?'fold':''}">${cardDeck()}</div>
 ${tools(true)}
 <div id="nearControls"></div><div id="pickupCue"></div>
 </div>`
}
function result(){
 const g=S.g;
 return `<section class="scene result">${back}${tools()}
 <div class="result-info"><div class="labelf">值日记录　 / 　结局 0${g.result}　 · 　第 ${g.turn} 轮</div><h2>${S.endname}</h2><p class="resultcopy">${S.ending}</p>
 <div class="tally">${['生魂之泪','备课笔记','核实身份'].map((n,i)=>{let done=[g.pool===1,g.book,g.id][i];return '<span class="'+(done?'yes':'')+'">'+(done?'◆':'◇')+'　'+n+'</span>'}).join('')}</div>
 <div class="small">${S.bname}　 / 　生命 ${g.hp}　　体力 ${g.sp}　　理智 ${g.mind}　　本局 ${g.score} 分</div>
 <div class="btnrow">${button('原配置重来','retry','primary')}${button('重选物资','again')}${button('重新车卡','start')}</div>
 <button class="link" data-do="history">回看出牌记录</button><button class="link" data-do="shelf" data-p="${g.result-1}">结局档案</button><button class="link" data-do="title">回到标题</button></div></section>`
}

const helpPages=[
 [["最后一排","你本来只是来领作业。池水里却有一只手在敲搪瓷。常规有三轮救人，紧迫和绝境只有两轮。救人后还可以查证学长的身份。",8],
 ["走廊与门缝","取物失手仍然拿得到，但会惊动门里的人。听门成功有助于开门。屏息推门花 2 体力，成功后第一步可以保持隐蔽。",0],
 ["行动点和手牌","每轮只有 2 点。点右侧动作，或先选一张行动牌再点目标。打出一张行动牌花 1 点，走一个相邻区域也要 1 点。留牌时记得留点。",2]],
 [["留一手","空格结束自己的回合。主任行动时仍可拿剩下的点数和牌躲闪、格挡或跟步。反应不会限时。轮末还有点数时，压力自动减 1。",4],
 ["一轮一次处置","没收器具、掐火柴、喝止和抓捕共用一次处置。可以先递出废夹诱敌。主任越生气，追得越快。按 H 看怒气和压力的具体影响。",6],
 ["灯火与代价","有灯芯预留时，留 1 点和一张操作给抓捕反应。灯油只够驱离一次。怒气达 3 格或身处绝境时只多停手一轮，其余情况多停手两轮。",1]],
 [["构筑与强撑","七项属性合计 19 点。每项点数也是同类特长的容量。技巧每轮限一张。每局可舍弃一次技巧强撑一步，额外得 1 点，失去 2 体力、增加 2 压力和 1 怒气。",2],
 ["隐蔽和调查","按 S 选潜行，下一次可潜行的动作额外花 1 体力。掷 D100，不高于隐蔽线就成功。受压调查会显示第二条线，同一骰再看是否查明。再查失手的同一处必成。",5],
 ["救人的骰子","D6 加敏捷、钓竿 2 点和备线 3 点。常规与紧迫目标 10，绝境 11。稳过时不掷骰。抓捕用 D10 或 D12 减去防御骰 D（2 加敏捷），格挡再加四面。",7]],
 [["理智与压力","每轮末理智减 1。皂化时体力也减 1。压力 4 格时手抖，6 格时恐慌，理智立刻减 2。生命、体力、理智任一归零都会失败。每次行动后自动保存。",5],
 ["按键","1 至 5 选牌，Q W E 看技巧。↑ ↓ 选行动，Enter 出牌，反应按数字。B 背包，J 记录，R 回头，T 推演，V 看桌面，Esc 返回。",0],
 ["检查与编辑","背包点图标检视实物。拖动转动，滚轮放大，F 翻面。F2 改描述或打包分享。M 静音，F11 全屏，Esc 设置里可单独调低尖叫。",8]]
]
const btns=(...args)=>'<div class="btnrow">'+args.join('')+'</div>'
const tips={
 rod:['水池边　·　操作 1 点','先在中排备线，下钩额外加 3。贴身时先耗掉处置，否则钩子会被收走。'],
 rodLost:['钓钩缺失','钓竿还在，钩子被收走了。用调查把备用钩接上，仍可以下钩。'],
 hook:['任意位置　·　调查 1 点','在被没收后接回引魂钓。追踪中有调查风险，必要时先找掩护。'],
 lamp:['贴近主任　·　看行动提示','他有处置就会掐掉火柴。抓捕已耗掉处置，留好行动点，有灯芯预留就能反应点灯。'],
 empty:['已用尽','灯油只够驱离一次。之后还可以躲闪、架防或用请假条。'],
 sealed:['自动生效','水滴的声音消失了，不再持续增加压力。瓶口已封死，不能再点灯。'],
 note:['随身线索','没有使用费用。把校服上的学号和前门讲台的记录对照。'],
 copy:['前门讲台　·　调查 1 点','带着抄下的学号，核对点名册。若正被追踪，先看右侧动作的成功率。'],
 clip:['池边　·　操作 1 点','当主任和你都在池边，先把它递进水里，逼他收走。这轮他就不能再没收钩子。'],
 milk:['随身　·　操作 1 点','能同时处理皂化和压力。走廊只够拿一件物资，最好在需要多项恢复时再喝。'],
 key:['池边　·　操作 1 点','用它开后门。转动钥匙以后，仔细听一听。离开还需要一张移动和一个行动点。'],
 tear:['随身　·　被动生效','学长已经脱险。被追踪时，这滴水每轮都会带来压力。可以用剩余的酒精灯瓶封住它，代价是再也不能点灯。'],
 book:['身份线索　·　讲台核对','留意封面上的数字。可以把学号抄下来，带着抄件去核对点名册。'],
 ash:['随身　·　用过的火柴','一小截焦黑的木头。讲台的金属罐散发着同样的气味。']
}
function itemsArrived(s,prior){
 if(!prior)return
 const a=s.g,b=prior.g,ids=[]
 if(s.cmd==='pick'&&s.gear!==prior.gear)ids.push(['','gear.clip','gear.milk','gear.key'][s.gear])
 if(s.cmd==='act'&&a&&b&&s.screen==='lab'&&!s.looped){
   if(!b.book&&a.book)ids.push('gear.book')
   if(!b.clip&&a.clip)ids.push('gear.clip')
   if(b.pool===0&&a.pool===1)ids.push('gear.tear')
   if(!b.watch.sealed&&a.watch.sealed)ids.push('gear.tear.sealed')
   if(!b.watch.returned&&a.watch.returned)ids.push('gear.handwriting')
   if(!b.watch.ash&&a.watch.ash)ids.push('gear.ash')
   if(!b.rod_lost&&a.rod_lost)ids.push('gear.hook')
 }
 if(!ids.length)return
 collection=ids.filter(id=>modelFor[id]);wasBag=false;waitInventory=true
 arrivalTime=performance.now()+(s.reduce?230:s.cmd==='pick'?1130:ids.length>1?1660:1460)
 if(window.hlgVerify)nextInspection()
}
function nextInspection(){
 waitInventory=false
 if(!collection.length)return
 const id=collection.shift();arrival=id;show('inspect',id)
}
function endInspection(){
 inspector?.close();arrival=null;viewItem='';modalName='';modal.className='';modal.innerHTML=''
 if(collection.length){nextInspection();return}
 if(wasBag){wasBag=false;show('bag');if(modal.querySelector('.bagitems'))modal.querySelector('.bagitems').scrollTop=bagOffset}
}
function showItem(id){
 const desc=archive.get(id),kind=modelFor[id],info=tips[kind]
 viewItem=id;modal.className='open'
 modal.innerHTML=`<div class="cabinet" data-key="${id}">
 <div class="viewer"><div class="model-light"></div><div id="modelMount"></div>
 <span class="viewStamp">${ico('eye')} 物件检视　/　${String(archive.entries().indexOf(desc)+1).padStart(2,'0')}</span>
 <div class="inspectZoom"><button data-do="zoomOut" title="缩小">−</button><span id="zoomLabel">100%</span><button data-do="zoomIn" title="放大">＋</button></div>
 <div class="viewerTools"><span>拖动旋转　·　滚轮缩放　·　右键平移</span><button data-do="flipItem">翻面　F</button><button data-do="resetItem">复位　R</button></div>
 </div>
 <div class="filecopy"><div class="indexlabel">${ico('box')}${arrival?'新获得':'随身物品'} <span>${H(desc.cat)}</span></div>
 <h2>${H(desc.name)}</h2>
 <p class="droptext">${print(id)}</p>${ed(id,'修改这条描述')}
 <div class="usage" data-key="guide.${kind.toLowerCase()}"><h3>${H(info[0])}${ed('guide.'+kind.toLowerCase(),'')}</h3><p class="edscroll">${print('guide.'+kind.toLowerCase())}</p></div>
 <button class="acceptItem" data-do="close">${collection.length?'收起并查看下一件':wasBag?'回到背包':'收进背包'}<span>Enter　↵</span></button>
 </div></div>`
 try{
   if(!inspector)inspector=new Viewer(game?.tex||{})
   inspector.show($('modelMount'),kind,S.reduce)
   for(const p of modal.querySelectorAll('.filecopy p')){
     if(p.scrollHeight<=p.clientHeight+2)continue
     p.tabIndex=0;p.classList.add('longtext')
     const hint=document.createElement('span');hint.className='longread';hint.textContent='向下滚动 ↓'
     if(p.closest('.usage'))p.parentElement.querySelector('h3').append(hint)
     else modal.querySelector('.filecopy>.editpen').after(hint)
     p.addEventListener('scroll',()=>{
        const last=p.scrollTop+p.clientHeight>=p.scrollHeight-2
        p.classList.toggle('bottomtext',last);hint.textContent=last?'向上滚动 ↑':'向下滚动 ↓'
     })
   }
 }catch(err){
   report('Object '+kind+' '+String(err));console.error(err)
   $('modelMount').innerHTML=artIcon(desc.pic,'fallbackView')
 }
}
function panel(title,body,cl=''){
 modal.innerHTML=`<section class="dlg ${cl}"><div class="bh"><h2>${title}</h2><button class="close" data-do="close">返回　Esc　${ico('close')}</button></div>${body}</section>`;modal.className="open"
}
function show(name,p=0){
 modalName=name;modalArg=p;
 const g=S.g,b=S.b;
 if(name==='inspect'){showItem(p);return}
 if(name==='levels'){
 const w=g.watch
 panel('压力与追踪',`<div class="detaillevels">
 <section><h3>我的压力　${w.stress}/6　${scaleBar(w.stress)}</h3>
 <p>${H(w.why_stress||'呼吸还算平稳。')}<br>达到 4 格，潜行与受压调查降低 10 个百分点。满 6 格时理智 −2，压力回落到 2。</p>
 <p>被近身盯住、受伤、惊动主任或强撑都会增加压力。隐蔽成功可以减 1。结算时还有行动点，自动再减 1。</p>
 <p>${g.pool===1&&!w.sealed?'生魂之泪仍在滴水。主任追踪时，水声和近身只计一次压力。':'体力至少要留 1 点。潜行失手仍会执行原动作，但会暴露行踪。'}</p></section>
 <section><h3>主任怒气　${w.anger}/6　${scaleBar(w.anger)}</h3>
 <p>${H(w.cause||'冷静巡视中。')}<br>主任记住你就会一直追。隐蔽只保本轮，他会先查你上次露面的地方。</p>
 <p>2 格　隔着桌子听到你翻找，可能先喝止。<br>4 格　一次巡视可以追过两个区域。<br>5 格　抓捕改掷 D12，喝止可扣 2 理智。</p>
 <p>追踪中拖到轮末、故意挑衅或强行救人会激怒他。隐藏踪迹或按规矩回应，可以降低怒气。</p></section></div>
 <div class="tipbar">D100 掷点不高于成功率就通过。手抖、距离、属性和特长都已计入。悬停可查看单项加值。</div>`,'wide')
 }else if(name==='clutch'){
 panel('强撑一步',`<p>舍弃一张技巧，换回 1 点行动。体力 −2、压力 +2、怒气 +1，并暴露位置。每局一次。</p>
 <div class="trickrow">${g.t.map((i,k)=>`<button data-do="pushask" data-p="${k}">${ic(i,'techart')}${D.tc[i][0]}</button>`).join('')}</div>`,'compact')
 }else if(name==='pushask'){
 panel('舍弃「'+D.tc[g.t[p]][0]+'」？',`<p>本轮技巧机会也会用掉。行动点 +1，体力 −2，怒气 +1，并暴露位置。</p>
 <p style="margin-top:16px;color:var(--red)">${g.watch.stress>=4?'压力 +2 会引发恐慌，理智 −2。'+(g.mind<=2?'你会立刻失去理智。':''):'压力 +2。每局只能强撑一次。'}</p>
 ${btns(button('取消','close'),button('强撑一步','forcepush','hot'))}`,'compact')
 }else if(name==='menu'){
 panel('值日设置',`<div class="optsline"><h3>声音</h3><div class="tinybtns">${button('−','down')}<label class="numeral">${S.vol} %</label>${button('＋','up')}${button(S.vol?'静音 M':'开声音','mute')}</div></div>
 <div class="optsline"><h3>主任的尖叫</h3><div class="tinybtns">${button('−','cryDown')}<label class="numeral">${S.cryVol} %</label>${button('＋','cryUp')}${button(S.cryVol?'关闭':'开启','cryMute')}</div></div>
 <div class="optsline"><h3>渲染精度</h3><div class="tinybtns">${['流畅','标准','高清'].map((t,i)=>button(t,'detail',i===S.detail?'on':'',i)).join('')}</div></div>
 <div class="optsline"><h3>画面</h3><div class="tinybtns">${button('减弱动效　'+(S.reduce?'开':'关'),'reduce',S.reduce?'on':'')}${button('全屏 F11','full')}</div></div>
 <div style="margin-top:24px" class="small">游戏自动保存最近一次行动。重新进门会保留人物和物资，重新洗牌。</div>
 ${btns(button('物品编辑台 F2','archive'),button('游玩说明','help'),S.screen==='lab'?button('重新进门','restart'):button('返回标题','title'),button('继续','close','primary'))}
 ${btns(S.screen==='lab'?button('返回标题','title'):'',button('退出游戏','exit','hot'))}`,"compact")
 }else if(name==='perks'){
 panel('特长换装',`<div class="perkgrid"><aside>${Array.from(D.sk,(s,i)=>`<button class="${i===p?'on':''}" data-do="perks" data-p="${i}" style="--t:${cls[i]}"><b>${letters[i]}　${s}</b><span>${used(i)} / ${b.a[i]}</span></button>`).join('')}</aside>
 <div><p class="small">同类容量等于属性点。可以先卸下已装特长，腾出容量再选另一张。</p>
 ${[0,1].map(k=>{let i=p*2+k,[title,cost,desc]=D.perks[i],on=yes(i);
 return `<div class="perkentry" data-key="perk.${i}" style="--t:${cls[p]}"><div class="bh"><h3>${artIcon('p'+i,'perkmini')}${title}　<span class="small">${cost} 点${D.sk[p]}</span>${ed('perk.'+i,'')}</h3>
 ${on||used(p)+cost<=b.a[p]?button(on?'卸下':'装上','perk',on?'on':'primary',i):'<span class="small">容量不足</span>'}</div><p class="edscroll">${print('perk.'+i)}</p></div>`}).join('')}
 </div></div>${btns(button('自动搭配','preset'),button('完成','close','primary'))}`,'wide')
 }else if(name==='help'){
 panel('夜间值日须知',`<div class="manual">${['第一次进门','留牌与反应','车卡与判定','操作与存档'].map((t,i)=>button(t,'help',p===i?'on':'',i)).join('')}</div>
 ${helpPages[p].map(([t,d,i])=>`<div class="sparse">${ic(i)}<div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}
 ${btns(button('上一页','help','',(p+3)%4),button(p===3?'明白了':'下一页',p===3?'close':'help','primary',(p+1)%4))}`,'wide')
 }else if(name==='skill'&&g&&p<g.t.length){
 let i=g.t[p],valid=S.valid[p],can=g.phase==='Play'&&!g.tech;
 panel('技巧手牌',`<div class="row gap">${ic(techpic[i],"sidepic techart")}<div class="skillview" data-key="tech.${i}"><h2>${D.tc[i][0]}${ed('tech.'+i,'')}</h2><p class="edscroll" style="margin-top:14px">${print('tech.'+i)}</p></div></div>
 <p class="small">${valid?'每轮限用一张，下一轮才补牌。':!can?'当前阶段不能使用技巧。':i===3?'救援失手时自动询问。要保留本轮的技巧机会。':'现在没有合适的目标，或已有相同效果。'}</p>
 ${S.canPush?`<button class="buyAP" data-do="pushask" data-p="${p}">舍弃这张牌强撑　+1 行动　/　体力 −2　压力 +2　怒气 +1</button>`:''}
 ${btns(g.turn===1&&g.swap>0&&g.phase==='Play'?button('换一张 ×'+g.swap,'swap'):'',can?button('弃牌','discard'):'',button('保留','close'),valid?button('使用技巧','trick','primary'):'')}`,'compact')
 }else if(name==='bag'||name==='objects'){
 const inventory=name==='bag',view=(key,tag,dim=false)=>{
  let a=archive.get(key);if(!a)return ''
  const art=artIcon(a.pic,'itemimg')
  return `<div class="invrow ${dim?'read':''}" data-key="${key}">${modelFor[key]?`<button class="viewicon" title="转动物品" data-do="viewItem" data-key="${key}">${art}${ico('eye')}</button>`:art}<div><h3>${H(a.name)}${tag?'<small>'+H(tag)+'</small>':''}</h3><p>${print(key)}</p></div>${ed(key,'')}</div>`
 }
 let left=[],right=[]
 if(inventory){
  left.push(view(g?.rod_lost?'gear.rod.lost':g?.tied?'gear.rod.ready':'gear.rod'))
  if(g?.rod_lost)left.push(view('gear.hook'))
  if(!g?.watch.sealed)left.push(view(g?.watch.spent_lamp?'gear.lamp.empty':'gear.lamp'))
  left.push(view('gear.note'))
  if(g?.watch.ash)left.push(view('gear.ash'))
  if(g?g.clip:S.gear===1||yes(13))left.push(view('gear.clip'))
  if(g?g.milk:S.gear===2)left.push(view('gear.milk'))
  if(S.gear===3)left.push(view(g?.opened?'gear.key.used':'gear.key'))
  if(g?.pool===1)left.push(view(g.watch.sealed?'gear.tear.sealed':'gear.tear'))
  if(g?.book)left.push(view(g.watch.returned?'gear.handwriting':g.id?'gear.book.checked':'gear.book'))
  if(g?.noted)left.push(view(dutyKeys[g.rule],g.spare?'已用':'临时校规',g.spare))
  if(g)for(let [id,ok] of [['cover',g.watch.hidden],['soaked',g.watch.wet>0],['uneasy',g.watch.stress>=4],['pursuit',g.seen],['soap',g.soap],['fire',g.daze>0],['guard',g.guard],['dark',S.lightsOut],['quiet',g.quiet],['steal',g.steal],['sub',g.sub]])if(ok)right.push(view('status.'+id,'当前状态'))
  D.perks.forEach(([_,cost],i)=>{if(yes(i))right.push(view('perk.'+i,letters[i>>1]+' '+cost))})
 }else{
  archive.entries().filter(a=>a.cat==='实验室'&&(!a.id.startsWith('site.pool')||a.id===keyOfSite(2))).forEach(a=>left.push(view(a.id)))
  for(const a of archive.entries().filter(a=>a.cat==='行动牌'||a.cat==='技巧牌'))right.push(view(a.id,a.id.startsWith('wxh.')?'主任':a.cat))
 }
 panel(inventory?'随身物品与人物':'场景图鉴与卡牌',`<nav class="baghead">${button('随身物品','bag',inventory?'on':'')}${button('场景图鉴','objects',inventory?'':'on')}<span>点图标可转动实物，铅笔改描述</span>${button(ico('pen')+' 物品编辑台　F2','archive')}</nav>
 <div class="columns"><section><h3>${inventory?'随身携带':'实验室物件'}</h3></section><section><h3>${inventory?S.bname+'　/　'+(S.difficulty):'行动牌与技巧牌'}</h3></section></div>
 <div class="columns bagitems"><section>${left.join('')}</section><section>${inventory?'<p class="attrlist">'+b.a.map((x,i)=>'<span style="color:'+cls[i]+'">'+letters[i]+x+'</span>').join('　')+'</p>':''}${right.join('')||'<p class="small">本局未装备常驻特长。</p>'}</section></div>`,'bagview')
 }else if(name==='shelf'){
 const opened=S.ends[p]>0,clues=['那件校服上的学号究竟是谁的？','池水里的东西，也许想跟你一起走。','迟到的证人带走了一本笔记。','门开着。你本来就可以离开。','不要让泡沫爬到指尖。','下课铃最后一次响起。']
 const [n,d]=D.stories[p]
 panel('结局档案　/　'+S.ends.filter(Boolean).length+' 个已解锁',`<div class="shelf"><aside>${D.stories.map(([title],k)=>`<button data-do="shelf" class="${k===p?'on':''}" data-p="${k}"><i>${pad(k+1)}</i><b>${S.ends[k]?title:'未解锁'}</b><span>${S.ends[k]?'× '+S.ends[k]:'◇'}</span></button>`).join('')}</aside>
 <section><div class="filehead">${artIcon(opened?['p14','o2','o8','o15','p5','p3'][p]:'o0')}<div><small>夜间值日　/　档案 ${pad(p+1)}</small><h3>${opened?n:'封存记录'}</h3></div></div>
 <p>${opened?H(d):clues[p]}</p><div class="filefoot"><span>${opened?'已达成 '+S.ends[p]+' 次':'只留下了这句话。'}</span><span>最高得分　${S.best}</span></div></section></div>`,'wide')
 }else if(name==='forecast'){
 panel('回合预告　/　未来四轮',timelinePage(),'wide forecastpage')
 }else if(name==='history'){
 let n=Math.ceil(g.log.length/7);panel('值日记录　/　最近的在前',`<section class="notebook">${[...g.log].reverse().slice(7*p,7*p+7).map(s=>{let [n,...rest]=s.split('   ');return '<div class="row"><b>'+H(n)+'</b><p>'+H(rest.join('　'))+'</p></div>'}).join('')}</section>${btns('<span class="small">'+(p+1)+' / '+n+'</span>',p>0?button('较新记录','history','',p-1):'',p<n-1?button('较早记录','history','',p+1):'',button('返回','close','primary'))}`,'wide')
 }else if(name==='risk'){
 let choice=getOffer(p);panel(choice.name,'<p>'+H(previewFull(choice))+'</p>'+btns(button('先等等','close'),button('确认执行','confirm','hot')),'compact')
 }else if(name==='overwrite'||name==='restart'){
 const re=name==='restart';panel(re?'回到实验室门口？':'开始新一局？',`<p>${re?'保留当前人物和所带物资，重新洗牌，从第一轮开始。':'当前尚未完成的进度会被替换，已解锁的结局不受影响。'}</p>${btns(button('取消','close'),button(re?'重新入场':'进入走廊',re?'retry':'new','hot'))}`,'compact')
 }
}
function closeModal(){if(modalName==='inspect'){endInspection();return}modalName='';modal.innerHTML='';modal.className=''}
function aimedCostAt(cost,target){
 const possible=allOffers().filter(o=>o.cost===cost&&o.target===target)
 if(possible.length===1){offer(possible[0].i);return}
 filter={k:'cost',v:cost};page=0
 if(possible.length)filter.at=target
 redisplay()
 if(!possible.length)toast(cost===0&&target<3&&Math.abs(S.g.pos-target)===2?'两处不相邻。请先走到中排。':'这里暂时用不了这张牌。可以换一个目标。')
}
function filterBy(k,v){
 if(S.g?.phase!=='Play')return;
 if(k==='target'&&filter?.k==='cost'){aimedCostAt(filter.v,v);return}
 if(k==='cost'&&filter?.k==='target'){aimedCostAt(v,filter.v);return}
 filter=filter?.k===k&&filter.v===v?null:{k,v};page=0;redisplay()
}
function redisplay(){
 if(S.screen!=='lab')return;
 selectedAction=-1;hovered=null;main.querySelectorAll('.card.aiming').forEach(b=>b.classList.remove('aiming'));$('decide').innerHTML=choices();main.querySelectorAll('[data-do=card]').forEach(el=>el.classList.toggle('selected',filter?.k==='cost'&&filter.v===+el.dataset.p));
 main.querySelectorAll('[data-do=obj]').forEach(el=>el.classList.toggle('active',filter?.k==='target'&&filter.v===+el.dataset.p||filter?.at===+el.dataset.p));
}
function animateRibbon(out=false){
 const g=S.g,details=out?g.ap?'留了 '+g.ap+' 点　 ·　 可出牌反应':'行动点已用尽　 ·　 等他出手':S.fresh&&old?.g?.t.length<g.t.length?'行动牌已刷新　 ·　 补到「'+D.tc[g.t.at(-1)][0]+'」':S.fresh?'行动牌已刷新　 ·　 保留全部技巧':g.watch.test?.label==='无声进门'?g.watch.test.line||('进门 D100　'+g.watch.test.roll+' / '+g.watch.test.pct+'　·　'+g.watch.test.note):'池子里还有人　 ·　 注意他的手';
 const token=++seqAni;
 banner.innerHTML=`<div class="ribbon" style="--wash:${out?'#67281ee6':'#103835ed'};--t:${out?'#ffb092':'#9de4cd'}">${ico(out?'eye':'bell')}<div><b>${out?'你的回合结束　/　主任行动':'第 '+('0'+g.turn).slice(-2)+' 轮开始　/　你的行动'}</b><span>${details}</span></div></div>`
 setTimeout(()=>{if(token===seqAni)banner.innerHTML=''},1530)
}
const oldpos=[0,0];
function fx(){
 const act=shortAct(S.act),g=S.g;
 if(!g)return;
 if(S.looped){
  const token=++seqAni;loopUntil=performance.now()+(S.reduce?350:1320)
  banner.innerHTML=`<section class="loopDoor"><i></i><b>第 01 轮</b><span>门外，还是这间教室。</span></section>`
  setTimeout(()=>{if(seqAni===token)banner.innerHTML=''},1660)
  return
 }
 if(old?.g?.watch&&g.watch.shocks>old.g.watch.shocks){
  const a=document.createElement('div');a.className='shockAlert';a.textContent='恐慌　/　理智 −2'
  main.appendChild(a);setTimeout(()=>a.remove(),1650)
 }
 if(g.watch.test&&S.cmd==='act'&&act!=='Hide'&&!g.last.includes('D100')){
   const q=g.watch.test,flash=document.createElement('div');flash.className='checkresult'
   flash.innerHTML='<b>'+q.label+'</b>'+rollLine(q)
   main.appendChild(flash);setTimeout(()=>flash.remove(),2170)
 }
 if(Number.isInteger(S.cry)){
  const wave=document.createElement('div')
  wave.className='shout';wave.innerHTML=ico('sound')+(g.phase==='Shout'?'桌子猛地一震，喝声直钻耳膜。':['一声短啸。他注意到了我。','主任喉中传出尖叫。','尖叫被火光截断。'][S.cry])
  main.appendChild(wave);setTimeout(()=>wave.remove(),1600)
 }
 if(act==='End'||S.fresh||['enter','retry'].includes(S.cmd)){animateRibbon(act==='End');return}
 banner.innerHTML='';
 const k=g.watch.test?.note.includes('调查失败')?-1:act==='Light'?0:act==='Hook'||act==='Retry'?1:act==='Bait'?2:['Notice','Identify','Submit','Excuse'].includes(act)?3:-1;
 if(k!==-1){
 let mask=document.createElement('div');mask.className='held'+(k===0?' lit':'');
 mask.style.backgroundPosition=(k%2?'100%':'0%')+' '+(k>1?'100%':'0%');main.appendChild(mask);
 if(S.reduce)setTimeout(()=>mask.remove(),610)
 }
 if(g.die&&['Hook','Retry','Take','Guard'].includes(act)){
 let d=document.createElement('div');d.className='die';
 d.innerHTML='<b>'+g.die+'</b>'+(g.op_die?'防御　/　攻击 '+g.op_die:'救援骰 D6');
 main.appendChild(d);
 if(!S.reduce){let n=0;let clock=setInterval(()=>{d.firstChild.textContent=1+Math.floor(Math.random()*6);if(++n===6){clearInterval(clock);d.firstChild.textContent=g.die}},43)}
 setTimeout(()=>d.remove(),1400)
 }
}
function lookAt(k){
 if(!game?.loaded||!live||S.g.phase!=='Play'||waitInventory)return
 closeView=k;lookBack=false;post('facing',false);game.examineAt(k);post('tap')
 drawNear()
}
function drawNear(){
 const n=$('nearControls'),scene=main.querySelector('.lab')
 if(!n||!scene)return
 scene.classList.toggle('inscene',!!closeView)
 if(!closeView){n.innerHTML='';return}
 const rules=closeView==='rules',book=closeView==='book',g=S.g
 const named=book?'备课笔记':'废试管夹'
 const want=book?g.book&&!g.watch.returned?'Return':g.found?'GetBook':'Study':g.shelf?'GetClip':'Return'
 const index=S.offers.findIndex(o=>o.act===want)
 const available=g.pos===1&&index>=0
 n.innerHTML=`<div class="closeLook">${rules?'':`<button data-do="lookprop" data-p="${book?1:0}">${book?'← 左侧桌面':'右侧桌面 →'}</button>
 ${available?`<button class="desktake" data-do="atdesk" data-p="${index}">${S.offers[index].name}　·　1 点</button>`:
 `<span>${g.pos!==1?'走到中排后可操作':!g.ap?'本轮没有行动点了':g.book&&g.watch.returned&&book?'纸页在轻轻抖动':!book&&g.clip?'背包里已有一把':'桌面上留着一道痕迹'}</span>`}`}
 <button data-do="backView">回到原位　Esc</button></div>`
}
function placeHotspots(){
 if(!game||!game.loaded||!S.g||S.g.phase!=='Play'||!$('poolspot'))return
 const attention=$('noticeHit')
 if(attention&&!closeView){
  let [x,y,d]=game.project(-3.2,1.807,-5.326)
  let edge=game.project(-2.802,1.807,-5.326),w=clamp(2*(edge[0]-x),70,240)
  // Clip the interactive area to the visible part of the wall sign. Small
  // head movements must not put its centre behind the pursuit card.
  const left=x-w*.5, right=x+w*.5, top=y-w*.625, bottom=y+w*.625
  const tucked=left<286&&top<296
  const x0=tucked&&top<296&&right>204?Math.max(left,188):left
  const y0=tucked?Math.max(top,right>204?256:294):top
  const vis=bottom-y0, canSee=d>0&&d<1&&x>14&&x<1175&&!lookBack&&vis>14
  const sizeY=Math.max(32,vis),sizeX=Math.max(35,right-x0)
  attention.style.cssText='left:'+Math.round(x0+sizeX*.5)+'px;top:'+Math.round(y0+sizeY*.5)+'px;width:'+Math.round(sizeX)+'px;height:'+Math.round(sizeY)+'px;display:'+(canSee?'block':'none')
  attention.classList.toggle('urgent',!!S.g.watch.echo)
  attention.classList.toggle('offset',tucked)
 }
 for(const [kind,id]of [['book','bookspot'],['clip','clipspot']]){
  const btn=$(id),prop=game.goods.props[kind];if(!btn)continue
  const [x,y,d]=game.project(...prop.a.p)
  btn.style.cssText='left:'+(x+(kind==='book'?53:38))+'px;top:'+(y-19)+'px;display:'+(d>0&&d<1&&x>50&&x<1160&&y>182&&y<559&&prop.want&&!game.taking&&!lookBack&&S.g.pos===1?'grid':'none')
 }
 let positions=[['poolspot',game.project(.83,1.37,-4.15)],['table',game.project(1.43,1.295,-1.62)]];
 for(let [id,[x,y,d]] of positions){
 const v=$(id);v.hidden=game.taking||(!S.reduce&&main.querySelector('.held')&&performance.now()/1000-game.event<1.27)||d>1||d<0||x<100||x>1150||y<72||y>579;
 v.style.display=v.hidden?'none':'flex';v.style.left=Math.round(x+(id==='table'?22:59))+'px';v.style.top=Math.round(y-21)+'px';
 }
 const it=$('actorZone'),a=game.actor.position,q=game.project(a.x,1.51,a.z),b=game.project(a.x,.75,a.z);
 const h=clamp(b[1]-q[1],50,365),w=h*.62;
 it.style.display=q[2]<1&&q[2]>0?'block':'none';it.style.left=(q[0]-w/2)+'px';it.style.width=w+'px';it.style.top=(q[1]-h*.36)+'px';it.style.height=h*1.41+'px'
}
function report(s){post('flag',s)}
function init3D(){
 if(loading)return loading;
 loading=(async()=>{try{
 game=new Lab(world);await game.load();ready=true;
 if(S?.screen==='lab'){mountWorld();game.change(S);game.draw();placeHotspots();}
 if(S?.screen==='map'){mountWorld();game.mapChange(S);game.drawMap(S)}
 report('Three.js WebGL2   ·   3D scene + 2 baked light maps ready')
 }catch(e){console.error(e);broken=true;report('WebGL error: '+e.message);toast('无法启动 3D 渲染，请切换至流畅画质后重启游戏。')}
 })();return loading
}
function mountWorld(){
 const canvas=game?.renderer?.domElement,host=S.screen==='map'?$('propmap'):world
 if(canvas&&host&&canvas.parentNode!==host)host.appendChild(canvas)
}
function render(){
 selectedAction=-1;hovered=null;root.className=S.screen+(S.reduce?' reduce':'');
 live=S.screen==='lab';world.style.display=live?'block':'none';
 main.innerHTML=({title,build,map,lab,result})[S.screen]();
 mountWorld();if(closeView)drawNear()
 if(S.screen==='map'&&ready){game.mapChange(S);game.drawMap(S)}
 if(!live){banner.innerHTML='';seqAni++}
}
function receive(v){
 lock=false;old=S;S=v;
 if(v.defs){D=v.defs;archive.init(D,tips)}
 if(!D)return;
 if(old&&old.screen!==S.screen){clearTimeout(toastTimer);$('toast').className='';$('toast').textContent=''}
 const adjustment=['volume','detail','reduce','preset','perk','cry'].includes(S.cmd);
 if(!adjustment){filter=null;page=0;stealthOn=false;closeView='';closeModal()}
 S.looped=S.screen==='lab'&&S.cmd==='act'&&!!old?.g&&S.g.watch.loops>old.g.watch.loops
 if(S.vol>0)volBefore=S.vol;
 const animMap=S.cmd==='node'&&old?.screen==='map';
 if(!adjustment&&lookBack)post('facing',false)
 lookBack=adjustment?lookBack:false;
 render();
 if(!broken&&(S.screen==='build'||S.screen==='map'||S.screen==='lab'))init3D();
 if(S.screen==='lab'){
 if(!adjustment){
  if(game){game.change(S);game.lookBehind=false;}
  const act=shortAct(S.act)
  turnTime=S.g.phase==='Teacher'?({End:1.57,Tick:1.28,Light:1.78}[act]||1.06):0;
  if(S.reduce&&turnTime)turnTime=act==='End'?1.31:.8;
  fx();
 }else if(game){game.size(S.detail);game.s=S}
 if(!ready){
 const loading=document.createElement('div');loading.id='labloading';loading.innerHTML='<b>正在打开实验室…</b><p>装入教室、光照与角色</p>';main.appendChild(loading);
 init3D().then(()=>{if(broken){loading.innerHTML='<b>无法加载 3D 实验室</b><p>请确认 WebView2 和显卡支持 WebGL 2。进门进度已经保存。</p><div class="btnrow">'+button('回到标题','title')+button('重新加载','reload3d','primary')+'</div>'}else loading.remove()});
 }
 }else if(animMap){
 let marker=$('mapplayer');marker.style.left=positions[old.node]+'%';marker.offsetWidth;marker.style.left=positions[S.node]+'%';
 }
 if(adjustment&&modalName)show(modalName,modalArg);
 if(S.msg)toast(S.msg);if(S.restoredSave)toast('上次存档无法读取，原文件已单独保留。');if(S.writeErr)toast('当前进度未能保存到本机。');
 if(S.cmd==='init'&&typeof window.hlgVerify==='function')queueMicrotask(()=>window.hlgVerify({state:()=>S,scene:()=>game,viewer:()=>inspector,load:init3D,send:post,play:act,editor:archive}))
 if(!adjustment)itemsArrived(S,old)
}
window.hlgReceive=receive;
window.hlgFocus=v=>{focus=v}
function act(a,stealth=false){
 if(waitInventory||modalName==='inspect')return
 closeModal();if(!lock){lock=true;post('act',0,{seq:S.seq,act:a,stealth})}
}
function offer(i){
 const o=getOffer(i);if(!o)return
 if(o.warn){show('risk',i);return}
 act(o.act,o.silent)
}

function perform(k,p=0){
 if(lock||performance.now()<loopUntil)return;
 if(waitInventory){nextInspection();return}
 if(k==='zoomIn'||k==='zoomOut'){inspector?.adjust(k==='zoomIn'?1.23:.813);return}
 if(k==='resetItem'){inspector?.reset();return}
 if(k==='flipItem'){inspector?.move(Math.PI,0);return}
 if(k==='readwall'){lookAt('rules');return}
 if(k==='lookprop'){lookAt(p===1?'clip':'book');return}
 if(k==='backView'){lookAt('');return}
 if(k==='atdesk'){lookAt('');offer(p);return}
 if(k==='reload3d'){world.replaceChildren();broken=false;ready=false;loading=null;game=null;call('resume');return}
 if(k==='archive'){archive.open(p||pickKey());return}
 if(k==='stealth'){
  const g=S.g
  if(!g||g.phase!=='Play')return
  if(!g.ap||g.sp<2||g.daze||g.watch.wet){toast(!g.ap?'没有行动点。':g.daze?'他已停手，不必潜行。':g.watch.wet?'湿衣留下水迹，暂时无法潜行。':'至少留 1 体力。');return}
  stealthOn=!stealthOn;redisplay();return
 }
 if(k==='forcepush'){act({Push:modalArg});return}
 if(k==='turn'){if(!game)return;game.turn();lookBack=game.lookBehind;post('facing',lookBack);if($('spin'))$('spin').textContent=lookBack?'转回来':'回头看';return;}
 if(k==='full'||k==='exit'){post(k);return}
 if(k==='close'){post('tap');closeModal();return}
 if(k==='mute'){call('volume',S.vol===0?volBefore:0);return;}
 if(k==='cryMute'){call('cry',S.cryVol===0?78:0);return}
 if(k==='cryDown'||k==='cryUp'){call('cry',clamp(S.cryVol+(k==='cryUp'?10:-10),0,100));return}
 if(k==='up'||k==='down'){call('volume',clamp(S.vol+(k==='up'?10:-10),0,100));return;}
 if(k==='more'||k==='less'){call('edit',p,k==='less'?-1:1);return;}
 if(k==='go'){if(S.points){toast('剩下 '+S.points+' 点。请分配完再出发。');return}if(S.resume){show('overwrite');return}}
 if(k==='new'){call('go');return}
 if(k==='skip'){if(S.g.phase==='Teacher')turnTime=.001;return}
 if(k==='prev'||k==='next'){page=(page+(k==='prev'?-1:1)+Math.ceil(offers().length/5))%Math.ceil(offers().length/5);redisplay();return;}
 if(k==='clear'){filter=null;page=0;redisplay();return;}
 if((k==='card'||k==='skill')&&S.g?.phase!=='Play'){
  const list=S.offers.map((o,i)=>({...o,i})).filter(o=>k==='skill'?S.g.t[p]===3&&o.act==='Retry'&&o.desc.includes('再试一次'):o.cost===p)
  if(list.length===1){offer(list[0].i);return}
  if(list.length>1){toast('请选择向哪一侧躲闪。');return}
  if(k==='skill'){show('skill',p);return}
  if(S.g.phase!=='Teacher')toast('这张牌不能应对眼下的情况。')
  return
 }
 if(k==='card'||k==='obj'){
 if(S.g.phase!=='Play')return;
 if(k==='card'&&!S.g.ap){toast(S.canPush?'行动点用完。可用技巧强撑一次。':'没有行动点了。');return}
 if(k==='card'&&!S.g.cards[p]){toast('本轮没有可用的'+D.cards[p]+'牌。');return}
 post('tap');filterBy(k==='card'?'cost':'target',p);return;}
 if(k==='offer'){offer(p);return;}
 if(k==='confirm'){const o=getOffer(modalArg);act(o.act,o.silent);return}
 if(k==='end'){if(S.g.phase==='Play')act('End');return}
 if(['trick','discard','swap'].includes(k)){act({[k[0].toUpperCase()+k.slice(1)]:modalArg});return}
 if(['menu','perks','help','bag','objects','history','restart','skill','forecast','shelf','levels','clutch','pushask'].includes(k)){post('tap');show(k,p);return}
 call(k,p)
}
function point(e){const r=root.getBoundingClientRect();return [(e.clientX-r.left)/screenScale,(e.clientY-r.top)/screenScale]}
let drag=null,ghost=null,armed=false,origin=null;
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('button[data-do]');if(e.button!==0||waitInventory){return}
 origin=b;
 if(!waitInventory&&b?.dataset.do==='card'&&!modalName&&S.g.phase==='Play'&&S.g.cards[+b.dataset.p])drag={i:+b.dataset.p,point:point(e)};
})
function detail(text,head){
 if(!$('tiptext'))return
 $('tiptext').textContent=text||advice()
 $('tipname').textContent=head||(S.g.phase==='Play'?'行动提示':S.g.phase==='Teacher'?'回合结算':'反应提示')
 $('tiptext').classList.toggle('tight',!!text&&Array.from(text).length>33)
}
let hovered=null,selectedAction=-1
document.addEventListener('pointermove',e=>{
 if(!S||archive.active())return;let [x,y]=point(e),el=e.target.closest('[data-key],button[data-do]');
 root.style.setProperty('--vx',((x-800)*-.006)+'px');root.style.setProperty('--vy',((y-450)*-.006)+'px')
 if(!live||modalName||waitInventory)return;
 if(game){
   if(el?.dataset.do==='readwall'||el?.classList.contains('smallFocus'))game.aim.copy(game.pointer)
   else if(!closeView&&(x>1200||y>533||y<90))game.look(0,0)
   else game.look((x-690)/700,(y-390)/480)
 }
 if(hovered!==el){
 const isOffer=el?.dataset.do==='offer'
 if(selectedAction>=0&&!isOffer&&!drag){hovered=el;return}
 if(selectedAction>=0&&isOffer){main.querySelector('.opt.keyfocus')?.classList.remove('keyfocus');selectedAction=-1}
 hovered=el;
 main.querySelectorAll('.card.aiming').forEach(b=>b.classList.remove('aiming'))
 if(el?.dataset.do==='offer'&&S.offers[+el.dataset.p]){
 const it=getOffer(+el.dataset.p); detail(preview(it),objectKey(it)?'出牌预览　·　F2 改物品描述':'出牌预览')
 if(it.cost<5)main.querySelector('[data-do="card"][data-p="'+it.cost+'"]')?.classList.add('aiming')
 }
 else if(el?.dataset.do==='stealth')detail('下个可潜行的动作消耗 1 体力。成功后藏到轮末，失手引来追踪。','潜行　S')
 else if(el?.dataset.key&&archive.get(el.dataset.key))detail(txt(el.dataset.key),archive.get(el.dataset.key).name+'　·　F2 修改')
 else if(el?.dataset.do==='end')detail(S.g.ap?'反应也要花行动点。轮末若仍留有点数，压力自动降低 1。':'没有剩余点数，只能使用免费的反应。','本轮留 '+S.g.ap+' 点')
 else detail();
 }
 if(drag){
 if(!ghost&&Math.hypot(x-drag.point[0],y-drag.point[1])>12){ghost=document.createElement('div');ghost.className='ghost';ghost.textContent=D.cards[drag.i];root.appendChild(ghost)}
 if(ghost){ghost.style.left=x+'px';ghost.style.top=y+'px';
 document.querySelectorAll('button[data-do=obj],button[data-do=offer]').forEach(h=>{let k=+h.dataset.p;h.classList.toggle('hover',h.dataset.do==='obj'?S.offers.some(o=>o.target===k&&o.cost===drag.i):S.offers[k]?.cost===drag.i)})
 }
 }
})
function browseOptions(by){
 const opts=offers();if(!opts.length)return
 let n=opts.findIndex(o=>o.i===selectedAction)
 if(n<0)n=by>0?page*5:Math.min(page*5+4,opts.length-1)
 else n=(n+by+opts.length)%opts.length
 if(page!==Math.floor(n/5)){page=Math.floor(n/5);redisplay()}
 main.querySelector('.opt.keyfocus')?.classList.remove('keyfocus')
 const choice=opts[n];selectedAction=choice.i
 main.querySelector('.opt[data-p="'+choice.i+'"]')?.classList.add('keyfocus')
 main.querySelectorAll('.card.aiming').forEach(b=>b.classList.remove('aiming'))
 if(choice.cost<5)main.querySelector('[data-do="card"][data-p="'+choice.cost+'"]')?.classList.add('aiming')
 detail(preview(choice),'出牌预览　·　Enter 确认')
}
function releaseDrag(){drag=null;ghost?.remove();ghost=null;origin=null;document.querySelectorAll('.hover').forEach(el=>el.classList.remove('hover'))}
document.addEventListener('pointercancel',releaseDrag);window.addEventListener('blur',releaseDrag)
document.addEventListener('contextmenu',e=>{e.preventDefault();if(closeView){lookAt('');return}if(modalName)closeModal();else if(filter)perform('clear')})
document.addEventListener('pointerup',e=>{
 if(e.button!==0)return;const b=e.target.closest('button[data-do]');
 if(ghost&&drag){
 const i=drag.i,k=b?.dataset.do,m=+b?.dataset.p;
 const valid = S.offers.map((o,j)=>({...o,j})).filter(o=>o.cost===i&&((k==='obj'&&o.target===m)||(k==='offer'&&m===o.j)));
 releaseDrag();
 if(k==='obj'){aimedCostAt(i,m);return}
 if(valid.length===1)offer(valid[0].j);
 else {filter={k:'cost',v:i};page=0;redisplay();toast(valid.length?'请选择一种具体的行动。':'请把牌拖到发光的标记或右侧动作上。')}
 return}
 const ok=b===origin;releaseDrag();if(b&&ok&&!b.disabled)dispatchButton(b,e);
})
function dispatchButton(b,e){
 const key=e.target.closest('[data-key]')?.dataset.key||b.dataset.key;
 if(b.dataset.do==='viewItem'&&!e.shiftKey&&key){bagOffset=modal.querySelector('.bagitems')?.scrollTop||0;wasBag=true;show('inspect',key);return}
 if(b.dataset.do==='archive'||e.shiftKey&&key){perform('archive',key);return}
 perform(b.dataset.do,+(b.dataset.p||0))
}
document.addEventListener('click',e=>{if(e.detail===0){const b=e.target.closest('button[data-do]');if(b&&!b.disabled)dispatchButton(b,e);}})
function esc(){
 if(closeView&&!modalName){lookAt('');return}
 if(modalName)closeModal();
 else if(selectedAction>=0){selectedAction=-1;redisplay()}
 else if(filter)perform('clear');
 else if(['result','build'].includes(S.screen))call('title');
 else show('menu')
}
document.addEventListener('keydown',e=>{
 if(performance.now()<loopUntil||!S||e.isComposing||e.repeat||e.altKey||e.metaKey||e.ctrlKey||archive.active())return;
 if(waitInventory){e.preventDefault();if(['Enter',' ','Escape'].includes(e.key))nextInspection();return}
 if(e.key==='F2'){e.preventDefault();perform('archive',pickKey()||viewItem);return}
 const k=e.key.toLowerCase(),n=Number(k)-1;
 if(k==='tab')return;
 e.preventDefault();
 if(k==='escape')return esc()
 if(modalName==='inspect'){
  if(k==='enter'||k===' ')return perform('close')
  if(k==='f')return perform('flipItem')
  if(k==='r')return perform('resetItem')
  if(k==='='||k==='+')return perform('zoomIn')
  if(k==='-')return perform('zoomOut')
  if(k==='arrowleft'||k==='arrowright')inspector?.move(k==='arrowleft'?-.46:.46,0)
  if(k==='arrowup'||k==='arrowdown')inspector?.move(0,k==='arrowup'?-.41:.41)
  return
 }
 if(closeView){if(k==='v')lookAt('');return}
 if(k==='f11')return perform('full')
 if(k==='m')return perform('mute')
 if(k==='f1')return modalName==='help'?closeModal():show('help')
 if(modalName){
 if(k==='h'&&modalName==='levels')return closeModal()
 if((k==='b'&&(modalName==='bag'||modalName==='objects'))||(k==='j'&&modalName==='history'))return closeModal();
 if(modalName==='shelf'&&(k==='arrowdown'||k==='arrowup'))return show('shelf',(modalArg+(k==='arrowdown'?1:5))%6)
 if(modalName==='forecast'&&k==='t')return closeModal()
 if(modalName==='help'&&(k==='arrowleft'||k==='arrowright'))show('help',(modalArg+(k==='arrowleft'?3:1))%4);
 if(k==='enter'&&modalName==='risk')return perform('confirm')
 if(k==='enter'&&modalName==='overwrite')return perform('new')
 if(k==='enter'&&modalName==='skill'&&S.valid[modalArg])return perform('trick')
 return
 }
 if(S.screen==='title'&&k==='enter')return perform(S.resume?'resume':'start');
 if(S.screen==='build'){
 if(n>=0&&n<7)return perform('style',n);
 if(k==='p')return show('perks',S.b.style%7);
 if(k==='enter')return perform('go')
 }
 if(S.screen==='map'){
 if(n>=0&&n<5)return perform('node',n);
 if(k==='b')return show('bag')
 if(k==='l'&&S.node===4)return perform('listen')
 if(k==='s'&&S.node===4)return perform('enter',1)
 if(['enter',' '].includes(k))return perform(S.node===4?'enter':S.node&&S.node!==S.gear?'pick':'node',4)
 }
 if(S.screen==='result'){if(k==='j')return show('history');if(k==='enter')return perform('again');}
 if(!live)return;
 if(k==='b')return show('bag')
 if(k==='j')return show('history')
 if(k==='t')return show('forecast')
 if(k==='h')return show('levels')
 if(!ready)return;
 if(S.g.phase==='Teacher'){if(k===' ')perform('skip');return}
 if(k==='arrowdown'||k==='arrowup')return browseOptions(k==='arrowdown'?1:-1)
 if(k==='enter'&&selectedAction>=0)return offer(selectedAction)
 if(S.g.phase!=='Play'){if(n>=0&&n<S.offers.length)return offer(n);return}
 if(k==='v')return lookAt('book')
 if(k==='s')return perform('stealth')
 if(k==='r')return perform('turn');
 if(n>=0&&n<5)return perform('card',n)
 if(k===' ')return perform('end')
 if(k==='enter'&&offers().length===1)return offer(offers()[0].i)
 if((k==='arrowleft'||k==='arrowright')&&offers().length>5)return perform(k==='arrowleft'?'prev':'next')
 if(['q','w','e'].includes(k)&&'qwe'.indexOf(k)<S.g.t.length)return perform('skill','qwe'.indexOf(k))
})
function weather(t){
 const cv=$('rain');if(!cv||S.reduce||S.screen==='build')return;
 let c=cv.getContext('2d');c.clearRect(0,0,1600,900);c.lineWidth=.9;
 c.strokeStyle='#d0ebe545';c.beginPath()
 if(S.screen!=='map')for(let i=0;i<203;i++){
 let q=i*121%713;let y=((i*213112%1051)+(t*(413+q)))%965-36;let x=(i*17219)%1750-y*.133;let d=5+i%13;
 c.moveTo(x,y);c.lineTo(x-d*.128,y+d);}
 c.stroke();
 for(let i=0;i<26;i++){
 let b=(t*.9+i*.4783)%1,x=362+i*863%1400,y=694+i*147%215;
 if(S.screen==='map'){x=80+i*337%1370;y=591+i*197%51;}
 c.beginPath();c.strokeStyle='rgba(128,201,207,'+(.22-b*.219)+')';c.ellipse(x,y,4+b*26,1+b*3.3,0,0,Math.PI*2);c.stroke()}
}
let lastRender=0;
function draw(t){
 requestAnimationFrame(draw);
 const dt=Math.min(.125,(t-prevTime)/1000);prevTime=t;
 if(!S||!focus||hidden||archive.active()||window.hlgVerify)return;
 if(modalName==='inspect'){if(t-lastRender>19){lastRender=t;inspector?.draw()}return}
 if(waitInventory&&t>=arrivalTime){nextInspection();return}
 if(live&&ready&&!modalName&&!waitInventory&&!closeView&&turnTime>0&&!lock){turnTime-=dt;if(turnTime<=0&&S.g.phase==='Teacher'){turnTime=0;act("Tick")}}
 if(t-lastRender<(live?(S.detail===0?32:16):37))return;
 lastRender=t;
 if(!modalName){if(live&&ready){game.draw();placeHotspots()}else if(!live){weather(t/1000);if(S.screen==='map'&&ready)game.drawMap(S)}}
}
document.addEventListener('visibilitychange',()=>{hidden=document.hidden;post('pause',hidden||archive.active())})
window.addEventListener("error",e=>report("JS "+e.message))
requestAnimationFrame(draw);post('init')


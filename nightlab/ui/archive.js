import author from '../content/authored.json'
// One human-readable index, one set of stable keys. Text never changes rules or save games.
export const escText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const mapKeys=['map.stairs','gear.clip.map','gear.milk.map','gear.key.map','map.door']
export const actionKeys=['move','use','look','strike','defend'].map(n=>'action.'+n)
export const siteKeys=['site.desk','site.bench','site.pool','site.wxh','gear.note']
export const dutyKeys=['duty.seal','duty.water','duty.checkout']
export const dutyNames=['封存试剂','复核水位','提前签退']
const categories=['随身物品','实验室','走廊','行动牌','技巧牌','常驻特长','人物','值日须知','状态','物品讲解']
const H=escText
const has=(m,k)=>Object.prototype.hasOwnProperty.call(m,k)
export function icon(x,cl=''){
 if(typeof x==='number')return `<span class="itemimg ${cl}" style="background-position:${(x%3)*50}% ${~~(x/3)*100}%"></span>`
 const n=+x.slice(1)
 if(x[0]==='o'||x[0]==='p')return `<span class="itemimg sheet ${x[0]==='p'?'talents':'objects'} ${cl}" style="background-position:${(n%4)*100/3}% ${~~(n/4)*100/3}%"></span>`
 return `<span class="ill ${cl} ${x.startsWith("t")?"techart":""}" style="--pos:${(n%3)*50}% ${~~(n/3)*50}%"></span>`
}
function defaults(D,guides){
 const rows=[];
 const add=(id,name,category,pic,desc,loc)=>rows.push({id,name,cat:categories[category],pic,desc,loc})
 const inv=(id,n,i,d,w='背包')=>add('gear.'+id,n,0,i,d,w)
 inv('rod','引魂钓',3,'站在池边可以下钩。钓竿提供 2 点加值。先调查实验台，备好钓线再出手。','背包 · 尚未备线')
 inv('rod.ready','引魂钓 · 已备线',3,'钓线已经收紧。除了钓竿的 2 点，挂钩法还能给救援加 3 点。','背包 · 学会挂钩法后')
 inv('rod.lost','引魂钓 · 缺钩',3,'主任收走了钓钩。花一张调查牌接上备用钩，就能继续救人。','背包 · 钩子被收走后')
 inv('hook','备用钩',3,'夹在袖口的备用钩还能救急。接好它也就备好了钓线。','背包 · 钩子被收走后')
 inv('lamp','自制酒精灯',2,'先消耗主任的处置再点灯。灯油只够驱离一次，生魂之泪也可以装进灯瓶里。')
 inv('lamp.empty','酒精灯 · 油尽',2,'放到耳边摇一摇，空瓶里也有脚步声。','背包 · 点燃后')
 inv('tear.sealed','封存的生魂之泪','o2','火光熄了。水滴不再敲打我的掌心。','背包 · 装入灯瓶后')
 inv('handwriting','学号抄件','o0','便签背面的字还没有干。用这个号码核对点名册。','背包 · 归还笔记后')
 inv('ash','熄灭的火柴','o10','火焰早就灭了，灰烬还在发烫。','背包 · 划过火柴后')
 inv('note','便签一',0,'「要看清那一截袖子上的学号。」')
 inv('clip','废试管夹',1,'把废夹伸进池子，骗主任把它收走。他这轮就不能再没收钓钩。','背包 · 持有时')
 inv('milk','牛奶',4,'解除皂化，恢复 8 生命、2 体力，压力降低 2。','背包 · 持有时')
 inv('key','后门钥匙',5,'站在池边，用一张操作牌打开后门。离开还需一张移动。','背包 · 开门前')
 inv('key.used','后门钥匙 · 已开锁',5,'钥匙还湿着。后门已开，可以从池边离开。','背包 · 开门后')
 inv('tear','生魂之泪','c8','学长留下的水滴，摸上去还是温的。','背包 · 学长脱险后')
 inv('book','备课笔记',0,'字迹在慢慢变淡。回到前门讲台，翻开点名册核实学号。','背包 · 核对前')
 inv('book.checked','备课笔记 · 已核对',0,'点名册上也有这个学号。签名处的墨迹还没有干。','背包 · 核对后')
 const obj=(id,n,i,d,w='场景图鉴')=>add('site.'+id,n,1,i,d,w)
 obj('desk','前门讲台',0,'桌上摊着值日须知和点名册。这道门一直能推开。','讲台标记 · 场景图鉴')
 obj('bench','中排实验台','c2','试管架旁压着一本备课笔记。登记簿的背面画着挂钩法。','实验台标记 · 场景图鉴')
 obj('pool','后排皂化池','c8','池沿露出一截校服。水面下传来的敲击声，越来越轻。','皂化池标记 · 场景图鉴')
 obj('pool.saved','皂化池 · 已救出','c8','水里只剩下一截白线。校服袖口的水还在往地上滴。','皂化池标记 · 学长脱险后')
 obj('pool.late','皂化池 · 来迟','c8','指节敲击搪瓷的声音消失了。水面平得像一张白纸。','皂化池标记 · 错过救援后')
 obj('wxh','年级主任 WXH','c6','他把两手背在身后，手里的点名册纹丝不动。唯一不对劲的是他的嘴。','主任标记 · 场景图鉴')
 obj('roll','点名册',0,'第十七行的名字被水浸透。拿到备课笔记以后，再来核对。')
 obj('sign','值日须知',0,'今夜只有一条临时规定。先查阅，就能看清巡视方向。')
 obj('log','实验登记簿',0,'实验日期停在上个星期。纸页背面的线条像是一张救人用的图。')
 obj('matches','火柴',2,'盒子里传出砂纸的摩擦声。主任会用嘴里的手捻灭火柴。')
 obj('plate','搪瓷盘','c3','敲一下，声音会沿着长桌传过去。他得来制止你。')
 obj('bag','书包','c4','把书包挡在胸前，给自己多留一点退路。')
 obj('leave','请假条',0,'班主任的签名还在。真正被抓住时才用得上。')
 obj('work','作业收交表',0,'最后一栏留给年级主任签字。')
 obj('switch','暗闸','c1','几根电线藏在中排桌底。知道线路走向的人，可以让整间教室暗下来。')
 obj('ruler','水位尺','c8','刻度一直在上升。复核水位时，他得自己按住这把量尺。')
 obj('seal','试剂封条',1,'红线在瓶口绕了三圈。主任要停下来逐项核对。')
 obj('back','后门',5,'安全出口的灯是红的。门锁可以用门卫值班台的钥匙打开。')
 obj('bottle','玻璃瓶','c1','轻轻推一下，它就会沿桌边滚向另一头。')
 obj('junk','调包用的杂物','t4','缠在钓竿上的碎布和线头，摸起来像一段松开的钓线。')
 D.desc.forEach((d,i)=>add(mapKeys[i],i>0&&i<4?D.goods[i]+' · 走廊':D.places[i],2,[0,1,4,5,2][i],d,'走廊 · '+D.places[i]))
 const base=['换位到相邻区域。留到主任行动时，可以躲开抓捕。','拿东西、操作器具或救人。用实验委员特长，每轮可多拿一张。','检查实验台，阅读须知，查验笔记或接上备用钩。','近身点灯，或敲响搪瓷盘引开主任的手。','可以提前举起书包，也可以留到主任抓你时格挡。']
 D.cards.forEach((n,i)=>add(actionKeys[i],n,3,'c'+i,base[i],'手牌 · 指向行动牌'))
 add('wxh.walk','巡视',3,'c0','主任可以移动一个区域。追踪时，他会去你最后出现的位置。','主任 · 巡视')
 add('wxh.act','处置',3,'c6','没收器具、掐灭火柴和抓捕共用这张牌。耗掉后，同一轮不能再用。','主任 · 处置')
 D.tc.forEach(([n,d],i)=>add('tech.'+i,n,4,'t'+i,d,'技巧手牌 · 查看详情'))
 D.perks.forEach(([n,_,d],i)=>add('perk.'+i,n,5,'c'+(i>>1),d,'车卡与背包 · '+D.sk[i>>1]))
 D.names.forEach((n,i)=>add('bio.'+i,n,6,'c'+i,D.bios[i],'学生档案 · 自述'))
 add('bio.7','自选特长生',6,'c2','比起照着班主任的安排，我还是更愿意自己试试。','学生档案 · 自定义属性')
 const duties=['在中排交出一张防御牌，请主任检查试剂封条。他将耗掉巡视，留在原处。','在池边交出一张调查牌，请主任核对水位。他就没有处置来收走钓钩了。','救援有了结果后，回讲台用一张操作牌签退，立即补一张移动。']
 duties.forEach((d,i)=>add(dutyKeys[i],dutyNames[i],7,[1,'c8',0][i],d,'背包 · 翻阅须知后'))
 ;[['soap','皂化','泡沫已经爬上手背。每轮末体力减 1，喝牛奶可以解除。'],['fire','灯火驱离','本轮他无法行动。怒气达到 3 格或处于绝境时，额外停手一轮，否则额外停手两轮。'],['guard','架防','本轮的防御骰增加四面。抓捕时可以直接用书包格挡。'],['dark','断电','复电会拖住主任。下一轮灯光就会恢复。'],['quiet','屏息','本轮潜行 +25。被追踪时移动可以暂时隐蔽，下一轮主任仍会追来。'],['steal','顺手牵羊','进入中排时顺手取走夹子和笔记，备好钓线。'],['sub','调包','主任这次只能拿到杂物。下钩仍然有效。']].forEach(([id,n,d],i)=>add('status.'+id,n,8,'c'+[8,1,4,6,5,2,3][i],d,'当前状态 · 背包'))
 for(const [id,n,p,d] of [
 ['cover','隐蔽','p11','本轮避开抓捕和没收。原地调查不会受追踪干扰。移动或公开出声会暴露位置。'],
 ['soaked','湿衣','p4','水声暴露了行踪。直到下轮结束都无法潜行或点灯。'],
 ['uneasy','手抖','p5','压力达到 4 格时，潜行与受压调查的成功率降低 10 个百分点。'],
 ['pursuit','追踪','p14','被主任记住后，走远也甩不掉他。隐蔽能让他搜向你上次出现的位置。']
 ])add('status.'+id,n,8,p,d,'当前状态 · 背包')
 const references={'gear.note':'o0','gear.hook':'o1','gear.tear':'o2','site.bag':'o3','site.desk':'o4','site.bench':'o5','site.pool':'o6','site.pool.saved':'o2','site.pool.late':'o6','site.wxh':'o7','site.roll':'o8','site.sign':'o9','site.log':'o8','site.matches':'o10','site.plate':'o11','site.switch':'o12','site.ruler':'o13','site.seal':'o14','site.back':'o15','site.bottle':'o14','site.leave':'p7','site.work':'p6','site.junk':'t4','map.stairs':'p11','map.door':'o15','duty.seal':'o14','duty.water':'o13','duty.checkout':'o8','wxh.walk':'p14','wxh.act':'p15','status.fire':'p9','status.guard':'o3','status.quiet':'p4','status.dark':'o12','status.soap':'p5','bio.7':'o0'}
 for(const a of rows){
  if(has(author.entries,a.id))a.desc=author.entries[a.id]
  a.base=a.desc
  if(a.id.startsWith('perk.'))a.pic='p'+a.id.slice(5)
  else if(a.id.startsWith('bio.')&&a.id!=='bio.7')a.pic='p'+(+a.id.slice(4)*2)
  else a.pic=references[a.id]??a.pic
 }
 const types=['rod','rodLost','hook','lamp','empty','sealed','note','copy','clip','milk','key','tear','book','ash']
 const ids=['rod','rod.lost','hook','lamp','lamp.empty','tear.sealed','note','handwriting','clip','milk','key','tear','book','ash']
 for(const [k,type] of types.entries()){
    const old=rows.find(a=>a.id==='gear.'+ids[k])
    rows.push({id:'guide.'+type.toLowerCase(),cat:categories[9],name:old.name+' · 讲解',loc:'检视物品 · 适用情形',desc:guides[type][1],base:guides[type][1],pic:old.pic})
 }
 return rows
}

export function createArchive({root,post,notify,apply,opened,closed}){
 const host=document.createElement('div');host.id='archive';root.appendChild(host)
 const q=s=>host.querySelector(s)
 let returnFocus=null,portableCount=0;let index=[],source=new Map(),saved=Object.create(null),draft={},selected='',needle='',group='',dirtyOnly=false,pending='',mode='',imported=null,leaveOnSave=false,quit=false,path='',ready=false,err=''
 const text=id=>saved[id]??source.get(id)?.desc??''
 const current=id=>draft[id]??source.get(id)?.desc??''
 const dirty=()=>index.filter(a=>current(a.id)!==text(a.id))
 const changed=()=>index.filter(a=>current(a.id)!==a.desc)
 const valid=()=>dirty().every(a=>current(a.id).trim()&&Array.from(current(a.id)).length<=240)
 const active=()=>host.classList.contains('active')
 function init(D,guides){
  if(index.length)return;
  index=defaults(D,guides);source=new Map(index.map(a=>[a.id,a]));selected=index[0].id
  dispatch('load')
 }
 function dispatch(op,entries){
  if(pending)return;pending=op;post('texts',op,{entries,...(op==='save'?{expected:saved}:{})})
  if(active())indicate()
 }
 function open(id){
  if(!index.length||active())return;
  const direct=source.has(id)
  if(direct)selected=id;
  group='';needle='';dirtyOnly=false;draft={...saved};mode='';imported=null;leaveOnSave=false;opened()
  host.classList.add('active')
  host.innerHTML=`<section class="editor" role="dialog" aria-label="物品编辑台"><header>
  <div class="seal-stamp">校<br>对</div><div><h2>物品编辑台</h2><small>人类接入  /  MCP　·　文字可随游戏一起分发</small></div>
  <button data-a="import">导入 JSON</button><button data-a="export">导出文字</button><button class="sharebtn" data-a="publish" title="导出当前游戏和文案，包含草稿，排除存档">打包分享</button><button class="edreturn" data-a="close">返回游戏　Esc</button></header>
  <section class="desk"><aside>
   <input type="search" id="lookup" autocomplete="off" placeholder="搜索名称、内容或编号" aria-label="查找条目">
   <div class="edfilter"><select id="category" aria-label="分类"><option value="">所有分类</option>${categories.map(c=>'<option>'+c+'</option>').join('')}</select><button data-a="changed">只看修改</button></div>
   <div id="listcount"></div><div id="entries"></div></aside>
   <article><section class="edhead" id="entryhead"></section>
   <div class="edline"><label for="descinput">修改描述</label><span id="count"></span></div>
   <textarea id="descinput" spellcheck="false" aria-label="修改描述" placeholder="输入希望在游戏中看到的文字"></textarea>
   <div class="edline"><span>原始文案</span><button data-a="restore">恢复这条原文</button></div><div id="original"></div>
   <div class="previewbox"><small>游戏内预览</small><p id="edpreview"></p></div>
   </article></section>
   <footer><div><span id="editstatus"></span><small id="editpath"></small></div>
   <button data-a="reset">全部恢复原文</button><button data-a="discard">撤回本条</button><button class="edsave" data-a="save">保存修改　Ctrl S</button></footer>
   <div id="edcover"></div></section>`
  q('#lookup').oninput=e=>{needle=e.target.value.trim().toLowerCase();list(true)}
  q('#category').onchange=e=>{group=e.target.value;list(true)}
  q('#descinput').oninput=e=>{
   if(!ready||mode||pending)return;
   draft[selected]=e.target.value;indicate();list()
  }
  list();select(selected,true)
  if(!pending)dispatch('load')
  if(direct)q('#descinput').focus()
  else q('#lookup').focus()
 }
 function requestExit(){
  post('exit-seen')
  if(!active()){post('exit');return}
  if(pending==='import'||pending==='export'||pending==='publish'){notify('请先完成文件操作。');return}
  quit=true
  if(pending==='save'){leaveOnSave=true;return}
  if(mode==='preview'||mode==='reset'){overlay('');quit=false;return}
  if(dirty().length){overlay('leave');return}
  leave()
 }
 function close(){
  if(pending&&pending!=='load')return;
  if(mode){quit=false;overlay('');return}
  if(dirty().length){overlay('leave');return}
  leave()
 }
 function leave(){
  host.classList.remove('active');host.innerHTML='';closed();if(quit)post('exit');quit=false;draft={};imported=null;leaveOnSave=false;mode=''
 }
 function indicator(a){return current(a.id)!==text(a.id)?'未存':current(a.id)!==a.desc?'已改':''}
 function list(fresh=false){
  const matches=index.filter(a=>(!group||group===a.cat)&&(!dirtyOnly||indicator(a))&&(!needle||[a.name,a.desc,a.loc,a.id,current(a.id)].join('  ').toLowerCase().includes(needle)))
  const box=q('#entries'),top=box.scrollTop;
  q('#listcount').textContent=matches.length+' / '+index.length+' 条'
  box.innerHTML=matches.map(a=>`<button data-a="select" data-key="${a.id}" class="${a.id===selected?'pick':''}"><span>${H(a.name)}<small>${H(a.loc)}</small></span><i>${indicator(a)}</i></button>`).join('')||'<p class="emptylist">没有匹配的描述</p>'
  box.scrollTop=fresh?0:top
  if(fresh&&matches.length&&!matches.some(a=>a.id===selected))select(matches[0].id,false)
 }
 function select(id,reveal){
  if(!source.has(id))return;
  selected=id;const row=source.get(id)
  q('#entryhead').innerHTML=icon(row.pic)+`<div><small>${row.cat}　/　${H(row.loc)}</small><h3>${H(row.name)}</h3><code>${row.id}</code></div>`
  q('#descinput').value=current(id)
  q('#original').textContent=row.desc
  q('#entries .pick')?.classList.remove('pick')
  const focus=q('[data-key="'+id+'"]');focus?.classList.add('pick')
  if(reveal)focus?.scrollIntoView({block:'nearest'})
  indicate()
 }
 function indicate(){
  const s=current(selected),n=Array.from(s).length,unsaved=dirty()
  q('#count').textContent=n+' / 240 字'
  q('#count').className=n>240||!s.trim()?'edwarn':''
  q('#edpreview').textContent=s
  q('#descinput').readOnly=!!pending||!ready
  q('#editstatus').textContent=err||(!ready?'正在读取描述…':pending?'正在处理…':!valid()?'请检查空白或超过 240 字的描述':unsaved.length?unsaved.length+' 条未保存，切换条目会保留草稿':'本机修改 '+changed().length+' 条'+(portableCount?'　/　随包文案 '+portableCount+' 条':'　/　已保存'))
  q('#editstatus').className=err||!valid()?'edwarn':''
  q('#editpath').textContent=path?'%LOCALAPPDATA%\\HLG-NightLab-25D\\'+(path.endsWith('.bak')?'descriptions.json.bak':'descriptions.json'):'本机单独存储，重新开局不会清空'
  q('#editpath').title=path
  for(const op of ['restore','discard','reset','save','import','export','publish']){
   q('[data-a="'+op+'"]').disabled=!!pending||!ready||(op==='save'&&(!unsaved.length||!valid()))||((op==='export'||op==='publish')&&!valid())||(op==='reset'&&!changed().length)||(op==='discard'&&s===text(selected))||(op==='restore'&&s===source.get(selected).desc)
  }
 }

 function overlay(kind){
  if(kind&&!mode)returnFocus=document.activeElement
  mode=kind;let cover=q('#edcover');cover.classList.toggle('on',!!mode)
  host.querySelectorAll('.editor>header,.editor>.desk,.editor>footer').forEach(el=>el.inert=!!mode)
  if(!mode){cover.innerHTML='';if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});returnFocus=null;return}
  const isImport=mode==='preview',isReset=mode==='reset'
  const rows=isImport?index.filter(a=>has(imported,a.id)&&imported[a.id]!==current(a.id)):[]
  cover.innerHTML=`<div class="edask">
  <h3>${isImport?'导入预览':isReset?'全部恢复原始文案？':'还有 '+dirty().length+' 条描述未保存'}</h3>
  <p>${isImport?'以下 '+rows.length+' 条会替换草稿。未列出的条目保持原样，保存后才写入游戏。':isReset?'所有已修改的条目将先在草稿中还原。保存后才会生效。':'保存后立刻在游戏中生效。你也可以放弃本次修改。'}</p>
  ${isImport?'<div class="diffs">'+rows.map(a=>'<p><b>'+H(a.name)+'</b><small>'+H(current(a.id))+'</small>'+H(imported[a.id])+'</p>').join('')+'</div>':''}
  <div><button data-a="cancel">${mode==='leave'?'继续编辑':'取消'}</button>${mode==='leave'?'<button data-a="forget">放弃本次修改</button>':''}
  <button class="edsave" data-a="accept" ${(mode==='leave'&&!valid()||isImport&&!rows.length)?'disabled':''}>${isImport?'应用到草稿':isReset?'恢复全部':quit?'保存并退出':'保存并返回'}</button></div></div>`
  cover.querySelector('button').focus({preventScroll:true})
 }
 function save(exit=false){
  if(pending||!ready||!dirty().length)return
  if(!valid()){const a=dirty().find(a=>!current(a.id).trim()||Array.from(current(a.id)).length>240);if(a)select(a.id,true);notify('请填写 1 至 240 字的描述。');return}
  leaveOnSave=exit
  const entries=Object.fromEntries(Object.entries(saved).filter(([key])=>!source.has(key)))
  for(const a of changed())entries[a.id]=current(a.id)
  dispatch('save',entries)
 }
 function reply(r){
  if(!r||r.op!==pending)return;
  pending=''
  if(r.cancel){if(active())indicate();return}
  if(!r.ok){
   quit=false;leaveOnSave=false;err=r.error||'处理失败，请重试'
   if(r.op==='load'){ready=false;path=r.path||''}
   notify(err);if(active())indicate()
   return
  }
  err=r.warning||'';if(err)notify(err)
  if(r.op==='load'||r.op==='save'){
   const prior=JSON.stringify(index.map(a=>text(a.id)))
   if(r.op==='load'){
     portableCount=0
     for(const a of index){
       a.desc=a.base
       if(r.package&&has(r.package,a.id)&&typeof r.package[a.id]==='string'&&r.package[a.id].trim()){
          a.desc=r.package[a.id];portableCount++
       }
     }
   }
   ready=true;saved=Object.assign(Object.create(null),r.entries||{});path=r.path||''
   if(active()){draft={...saved};list();select(selected,true)}
   if(r.op==='save'||prior!==JSON.stringify(index.map(a=>text(a.id))))apply()
   if(r.op==='save'){notify('描述已保存，即刻生效。');if(leaveOnSave)leave()}
  }else if(r.op==='export')notify('全部描述已导出为 JSON。')
  else if(r.op==='publish')notify('已生成游戏分享包。解压整个文件夹即可游玩。')
  else if(r.op==='import'&&active()){
    imported=Object.fromEntries(Object.entries(r.entries||{}).filter(([key,v])=>source.has(key)&&typeof v==='string'))
    if(!Object.keys(imported).length)notify('没有找到本作使用的条目编号。')
    else overlay('preview')
  }
  if(active())indicate()
 }
 host.addEventListener('click',e=>{
  e.stopPropagation();const b=e.target.closest('button[data-a]');if(!b||b.disabled)return
  const op=b.dataset.a
  if(mode&&!b.closest('#edcover'))return
  if(op==='close'){close();return}
  if(op==='select'){select(b.dataset.key,false);return}
  if(op==='changed'){dirtyOnly=!dirtyOnly;b.classList.toggle('pick',dirtyOnly);list(true);return}
  if(pending||!ready)return
  if(op==='save'){save();return}
  if(op==='import'){dispatch('import');return}
  if(op==='export'||op==='publish'){dispatch(op,Object.fromEntries(index.map(a=>[a.id,current(a.id)])));return}
  if(op==='reset'){overlay('reset');return}
  if(op==='cancel'){quit=false;overlay('');return}
  if(op==='forget'){leave();return}
  if(op==='restore')draft[selected]=source.get(selected).desc
  if(op==='discard')draft[selected]=text(selected)
  if(op==='accept'){
    const last=mode;overlay('')
    if(last==='leave'){save(true);return}
    if(last==='reset')draft={}
    if(last==='preview'){const first=index.find(a=>has(imported,a.id)&&current(a.id)!==imported[a.id]);Object.assign(draft,imported);if(first)selected=first.id}
  }
  list();select(selected,true)
 })
 for(const kind of ['pointerdown','pointerup','pointermove','contextmenu'])host.addEventListener(kind,e=>e.stopPropagation())
 document.addEventListener('keydown',e=>{
  if(!active())return
  e.stopImmediatePropagation()
  if(e.isComposing||e.keyCode===229)return
  if(e.key==='Escape'||e.key==='F2'){e.preventDefault();if(!e.repeat)close()}
  if(e.ctrlKey&&e.key.toLowerCase()==='s'){e.preventDefault();if(!mode)save()}
  if(e.ctrlKey&&e.key.toLowerCase()==='f'){e.preventDefault();if(!mode){q('#lookup').focus();q('#lookup').select()}}
  if(e.key==='Tab'){
    let scope=mode?q('#edcover'):host,items=[...scope.querySelectorAll('button:enabled, input, select, textarea')].filter(el=>el.offsetParent);
    if(!items.length)return;
    let at=items.indexOf(document.activeElement)
    if(at<0||at===0&&e.shiftKey||at===items.length-1&&!e.shiftKey){e.preventDefault();items[e.shiftKey?items.length-1:0].focus()}
  }
 },true)
 return {init,open,close,requestExit,active,reply,text,entries:()=>index,get:id=>source.get(id)}
}

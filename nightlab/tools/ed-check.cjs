const run=require('./review.cjs')
const path=require('node:path'),fs=require('node:fs')
const child=require('node:child_process'),readline=require('node:readline')
const assert=require('node:assert/strict')
const proof=path.resolve(__dirname,'..','bake')
const dir=fs.mkdtempSync(path.join(proof,'check-text-'))
const typed='好像有人咬住了钓线。\n<涟漪 & " " > <b>别松手</b> ✧'
const a2='我在灯底刻了一只眼睛。'
const changed='校门已经锁上，带上它就能从池边离开。'
let gold={},tick,catalogue={}
async function tests(p,shot,err){
 let current,reply,savedNow=0,restored=0,flags=[]
 let exe=process.env.HLG_QA_EXE || path.resolve(__dirname,'../target/x86_64-pc-windows-msvc/release/HLG.exe')
 let en=child.spawn(exe,['--stdio'],{windowsHide:true,env:{...process.env,HLG_CHECK_ROOT:dir}})
 const read=readline.createInterface({input:en.stdout})
 en.stderr.on('data',s=>console.log('ENGINE',s.toString().slice(-320)))
 en.on('exit',code=>{if(code)console.error('bad exit',code)})
 let send=Promise.resolve()
 function delay(ms){return new Promise(r=>setTimeout(r,ms))}
 read.on('line',line=>{let s=JSON.parse(line);send=send.then(async()=>{await p.evaluate(s=>s.op?window.hlgTexts(s):window.hlgReceive(s),s);if(!s.op){current=s}else{reply=s;if(s.op==='save'&&s.ok)savedNow++;if(s.op==='load'&&s.ok)restored++}}).catch(e=>console.error(e.message))})
 await p.exposeFunction('host',s=>{let x=JSON.parse(s);if(x.cmd==='flag'){flags.push(x.p);return}if(['pause','tap','exit','full','facing','editing','exit-seen'].includes(x.cmd))return;
  if(x.cmd==='texts'&&x.p==='export'){catalogue=x.entries;fs.writeFileSync(path.join(proof,'editor-index.json'),JSON.stringify({name:'HLG',version:1,entries:x.entries},null,2));return p.evaluate(()=>window.hlgTexts({op:'export',ok:true,path:'mock.json'}))}
  if(x.cmd==='texts'&&x.p==='import'){return p.evaluate(changed=>window.hlgTexts({op:'import',ok:true,path:'mock.json',entries:{'gear.key.map':changed,'x.undefined':'unused'}}),changed)}
  en.stdin.write(s+'\n')
 })
 await p.addInitScript(()=>{window.ipc={postMessage:s=>window.host(s)}})
 async function expect(fn,ms=7000){
  let end=Date.now()+ms
  while(!(await fn())){if(Date.now()>end)throw Error('timeout '+fn+' latest '+[current?.screen,current?.cmd,current?.g?.turn,current?.g?.phase,current?.g?.pos,current?.g?.last,JSON.stringify(reply||{}).slice(-250)]);await delay(50)}
 }
 const key=async k=>{await p.keyboard.press(k);await delay(155)}
 const grab=async n=>{await delay(230);await shot('ed_'+n)}
 const click=async s=>{await p.locator(s).first().click({timeout:5000});await delay(155)}
 const act=a=>click('[data-a="'+a+'"]')
 const go=(a,i)=>click('[data-do="'+a+'"]'+(i===undefined?'':'[data-p="'+i+'"]'))
 const text=s=>p.locator(s).first().textContent()
 const find=async id=>{await p.fill('#lookup',id);await delay(80);await click('#entries button[data-key="'+id+'"]')}
 const edit=async t=>{await p.locator('#descinput').fill(t);await delay(60)}
 const readSaved=()=>JSON.parse(fs.readFileSync(path.join(dir,'descriptions.json'),'utf8')).entries
 try{
 await p.goto('https://game.invalid/');await expect(()=>restored===1)
 await go('archive');await grab('start')
 await act('export');await expect(()=>Object.keys(catalogue).length>70)
 assert.equal(+((await text('#listcount')).split(' ')[0]),Object.keys(catalogue).length)
 await find('gear.rod');await edit(typed)
 await find('gear.lamp');await edit(a2);await key('Escape');await grab('dirty')
 await act('cancel');await key('Control+s');await expect(()=>savedNow===1)
 assert.deepEqual(readSaved(),{'gear.rod':typed,'gear.lamp':a2})
 await act('close')
 const beforeReload=restored;await p.reload();await expect(()=>restored>beforeReload)
 await go('start');await go('perks',4)
 await click('[data-key="perk.8"].editpen');assert.equal(await text('#entryhead code'),'perk.8');await key('Escape');await key('Escape')
 await go('go');await go('node',3);await delay(850)
 await click('.maptext .editpen');assert.equal(await text('#entryhead code'),'gear.key.map')
 await act('import');await expect(()=>p.locator('#edcover .diffs').isVisible());await grab('import')
 await act('accept');await act('save');await expect(()=>savedNow===2)
 assert.equal((await text('.maptext p')),changed)
 assert.equal(readSaved()['gear.key.map'],changed)
 assert.equal(JSON.parse(fs.readFileSync(path.join(dir,'descriptions.json.bak'),'utf8')).entries['gear.rod'],typed)
 await key('Escape');await go('node',4);await go('enter');await expect(()=>flags.some(x=>x.includes('baked')),30000)
 await delay(1630);await key('t');await grab('forecast');await key('t')
 await go('bag');assert.equal(await text('.invrow[data-key="gear.rod"] p'),typed)
 assert.equal(await p.locator('.invrow[data-key="gear.rod"] p b').count(),0);await grab('bag')
 await click('[data-key="gear.rod"].editpen');assert.equal(await text('#entryhead code'),'gear.rod')
 await edit('文'.repeat(241));assert.equal(await p.locator('[data-a="save"]').isDisabled(),true)
 await act('discard');await edit('文'.repeat(240));assert.equal(await p.locator('[data-a="save"]').isDisabled(),false)
 await act('discard');await act('restore');await key('Control+s');await expect(()=>savedNow===3);await key('Escape')
 assert.equal(await text('.invrow[data-key="gear.rod"] p'),catalogue['gear.rod'])
 await click('.baghead [data-do="objects"]');await grab('objects');await key('Escape')
 await p.locator('[data-do="skill"][data-p="0"]').hover();await key('F2')
 assert.equal(await text('#entryhead code'),'tech.'+current.g.t[0]);await key('Escape')
 await click('[data-do="skill"][data-p="0"]');await click('.skillview .editpen')
 await edit('桌脚下的速记签。');await key('Escape');await act('accept');await expect(()=>savedNow===4)
 assert.equal(await text('.skillview p'),'桌脚下的速记签。');await key('Escape')
 await key('F2');await act('reset');await act('accept');await act('save');await expect(()=>savedNow===5)
 assert.deepEqual(readSaved(),{});await key('Escape')
 assert.equal(current.g.turn,1);assert.equal(current.g.phase,'Play')
 await go('end');await key('F2');await delay(2810);assert.equal(current.g.phase,'Teacher')
 await key('Escape');await expect(()=>current.g.phase!=='Teacher');assert.ok(['Follow','Catch','Play'].includes(current.g.phase))
 console.log(JSON.stringify({catalogue:Object.keys(catalogue).length,saves:savedNow,loads:restored,escaped:true,bak:true,paused:true,errors:err,flags}))
 }catch(e){await shot('ed_issue');throw e}
 finally{en.kill()}
}
run(tests).catch(e=>{console.error(e);process.exitCode=1})


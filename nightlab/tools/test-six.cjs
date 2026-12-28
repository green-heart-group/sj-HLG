const run=require('./review.cjs')
const path=require('path'),fs=require('fs')
const child=require('node:child_process'),readline=require('node:readline')
const assert=require('node:assert/strict')
let current,evt=0,photos=[],report=[]
const proof=path.join(__dirname,'..','bake')
async function tests(p,shot,err){
 let exe=process.env.HLG_QA_EXE || path.resolve(__dirname,'../target/x86_64-pc-windows-msvc/release/HLG.exe')
 let en=child.spawn(exe,['--stdio'],{windowsHide:true})
 const read=readline.createInterface({input:en.stdout})
 en.stderr.on('data',s=>console.log('ENGINE',s.toString().slice(-320)))
 en.on('exit',(code)=>{if(code)console.error('bad exit',code)})
 let send=Promise.resolve()
 function wait(ms){return new Promise(r=>setTimeout(r,ms))}
 read.on('line',line=>{let s=JSON.parse(line);send=send.then(async()=>{await p.evaluate(s=>s.op?window.hlgTexts(s):window.hlgReceive(s),s);if(!s.op){current=s;evt++}}).catch(e=>console.error(e.message))})
 await p.exposeFunction('host',s=>{let x=JSON.parse(s);if(x.cmd==='flag'){console.log(x.p);report.push(x.p);return}if(['pause','tap','exit','full','facing','editing','exit-seen'].includes(x.cmd))return;en.stdin.write(s+'\n')})
 await p.addInitScript(()=>{window.ipc={postMessage:s=>window.host(s)}})
 async function expect(fn,ms=9000){
  let end=Date.now()+ms
  while(!fn()){if(Date.now()>end)throw Error('timeout '+fn+' latest '+[current?.screen,current?.cmd,current?.g?.turn,current?.g?.phase,current?.g?.pos,current?.g?.last]);await wait(40)}
 }
 const key=async k=>{await p.keyboard.press(k);await wait(195)}
 const grab=async n=>{await wait(190);photos.push(n);await shot(n)
  const clipping=await p.evaluate(()=>{
   const issues=[]
   for(const q of ['.dlg h2','.dlg>.bh','.dlg>.btnrow','.dlg','.editor','.titlemenu','.navway','.taskline','.receipt','.timeline','#decide','.statsline','.setup','.handcount','.tally','.footer','.mapbar','.phase-id','.tools','.edhead','.edask','.hand-deck','.finish']){
    document.querySelectorAll(q).forEach(el=>{
     const b=el.getBoundingClientRect();if(b.width&&b.height&&(b.x<-.5||b.y<-.5||b.right>innerWidth+1||b.bottom>innerHeight+1))issues.push(q+' out of screen '+[b.x,b.y,b.right,b.bottom])
     if(q==='.dlg h2'&&b.height>68)issues.push('oversized title '+b.height)
     if(q==='.dlg'&&el.scrollHeight>el.clientHeight+1)issues.push('dialog overflow: '+el.scrollHeight)
    })
   }
   return issues
  })
  assert.deepEqual(clipping,[],n+' layout')}
 const button=(id,i)=>p.locator('[data-do="'+id+'"]'+(typeof i==='number'?'[data-p="'+i+'"]':'')).first()
 const click=async (id,i)=>{await button(id,i).click({timeout:3500});await wait(205)}
 const play=async a=>{
   let ix=current.offers.findIndex(q=>JSON.stringify(q.act)===JSON.stringify(a))
   assert.ok(ix>=0,'action '+JSON.stringify(a)+' not offered '+JSON.stringify(current.offers))
   let b=button('offer',ix)
   if(!await b.isVisible()){if(await button('next').isVisible())await click('next')}
   await click('offer',ix)
 }
 try{
 await p.goto('https://game.invalid/')
 await expect(()=>current?.screen==='title');await wait(650);await grab('six_title')
 await click('start');await expect(()=>current.screen==='build');await wait(530);await grab('six_build')
 await click('go');await expect(()=>current.screen==='map');await expect(()=>report.some(x=>x.includes('baked')),30000)
 await click('node',1);await wait(950);await grab('six_map')
 await click('pick');await wait(340);await grab('six_collect')
 async function inspect(n) {
    await p.waitForSelector('.modelSurface',{timeout:5100});await wait(650)
    await grab('six_'+n)
    const box=await p.locator('.modelSurface').boundingBox()
    await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down()
    await p.mouse.move(box.x+box.width*.67,box.y+box.height*.57,{steps:8});await p.mouse.up()
    await p.mouse.wheel(0,-162);await wait(180);assert.ok((await p.locator('#zoomLabel').textContent())!=='100%')
    await key('r');await key('f');await wait(450);await grab('six_flip'+n)
    await key('Enter')
 }
 await inspect('clip')
 await click('node',4);await wait(970);await grab('six_door')
 await click('listen');await grab('six_listen')
 await click('enter',1);await expect(()=>current.screen==='lab')
 await p.mouse.move(710,350);await wait(4200);await grab('six_start')
 await click('readwall');await wait(900);await grab('six_wall');await key('Escape')
 await wait(780);await click('levels');await grab('six_levels');await key('Escape')
 await key('b');await grab('six_pack')
 await p.locator('[data-do="viewItem"][data-key="gear.lamp"]').click();await inspect('lamp')
 await key("Escape")
 await key('s');await grab('six_stealth');await key('s')
 await play('Notice');await play({Go:1});await wait(1190);await grab('six_middle')
 await key('v');await wait(810);await grab('six_desk')
 await key('Escape');await wait(780)
 await key('Space');await expect(()=>current.g.phase!=='Teacher')
 if(current.g.phase==='Catch'){await wait(1380);await grab('six_catch');await play('Take');await key('Enter')}
 await expect(()=>current.g.phase==='Play'&&current.g.turn===2)
 await wait(1680);await key('s');await grab('six_stealth2')
 await play('Study');console.log(current.g.last,current.g.watch)
 if(current.g.book){await wait(480);await grab('six_lift');await inspect('book')}
 await grab('six_mid2');await key('b');await grab('six_bag');await key('Escape')
 console.log('SUCCESS',photos)
 }catch(e){await shot('six_issue');throw e}
 finally{en.kill();fs.writeFileSync(path.join(proof,'six-check.json'),JSON.stringify({errors:err,photos,report,current},null,2))}
}
run(tests).catch(e=>{console.error(e);process.exitCode=1})

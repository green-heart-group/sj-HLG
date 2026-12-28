const run=require('./review.cjs')
const path=require('path'),fs=require('fs')
const child=require('node:child_process'),readline=require('node:readline')
const assert=require('node:assert/strict')
let current,evt=0,photos=[],report=[]
const proof=path.join(__dirname,'..','bake')
async function tests(p,shot,err){
 let exe=process.env.HLG_QA_EXE || path.resolve(__dirname,'../target/x86_64-pc-windows-msvc/release/HLG.exe')
 const tmp=fs.mkdtempSync(path.join(proof,'check-share-'))
 const bin=path.join(tmp,'HLG.exe'),portable=path.join(tmp,'HLG.texts.json')
 fs.copyFileSync(exe,bin)
 const loader=path.join(path.dirname(exe),'WebView2Loader.dll')
 if(fs.existsSync(loader))fs.copyFileSync(loader,path.join(tmp,'WebView2Loader.dll'))
 const data=JSON.parse(fs.readFileSync(path.join(__dirname,'..','HLG.texts.json'),'utf8'))
 data.entries['guide.key']='在这里翻到背面。'
 fs.writeFileSync(portable,JSON.stringify(data))
 const drafts=[]
 let en=child.spawn(bin,['--stdio'],{windowsHide:true,env:{...process.env,HLG_CHECK_ROOT:tmp}})
 const read=readline.createInterface({input:en.stdout})
 en.stderr.on('data',s=>console.log('ENGINE',s.toString().slice(-320)))
 en.on('exit',(code)=>{if(code)console.error('bad exit',code)})
 let send=Promise.resolve()
 function wait(ms){return new Promise(r=>setTimeout(r,ms))}
 read.on('line',line=>{let s=JSON.parse(line);send=send.then(async()=>{await p.evaluate(s=>s.op?window.hlgTexts(s):window.hlgReceive(s),s);if(!s.op){current=s;evt++}}).catch(e=>console.error(e.message))})
 await p.exposeFunction('host',s=>{let x=JSON.parse(s);if(x.cmd==='texts'&&x.p==='publish'){drafts.push(x.entries);return p.evaluate(()=>window.hlgTexts({op:'publish',ok:true}))}
 if(x.cmd==='flag'){console.log(x.p);report.push(x.p);return}if(['pause','tap','exit','full','facing','editing','exit-seen'].includes(x.cmd))return;en.stdin.write(s+'\n')})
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
    await p.goto('https://game.invalid/');await expect(()=>current?.screen==='title');await wait(650)
    await click('archive');await p.waitForSelector('#descinput:not([readonly])')
    await wait(310);let label=await p.locator('#editstatus').textContent()
    assert.ok(label.includes('随包文案 108'),label);await grab('release_share')
    await key('Escape');await click('start')
    await click('go');await click('node',3);await expect(()=>report.some(x=>x.includes('baked')),42000)
    await click('pick');await p.waitForSelector('.modelSurface')
    const guide=p.locator('.usage .edscroll')
    assert.equal(await guide.textContent(),data.entries['guide.key'])
    await p.mouse.move(23,53);await key('F2')
    assert.equal(await p.locator('#entryhead code').textContent(),'gear.key')
    const longDesc='钥'.repeat(240)
    await p.locator('#descinput').fill(longDesc);await p.locator('[data-a="save"]').click();await wait(350)
    await key('Escape');await p.waitForSelector('.modelSurface')
    await p.locator('.usage .editpen').click()
    await p.waitForSelector('#descinput:not([readonly])')
    assert.equal(await p.locator('#entryhead code').textContent(),'guide.key')
    const long='湿'.repeat(240);await p.locator('#descinput').fill(long);await wait(200)
    await p.locator('[data-a="publish"]').click()
    await expect(()=>drafts.length===1)
    assert.equal(drafts[0]['guide.key'],long)
    assert.equal(Object.keys(drafts[0]).length,108)
    assert.equal(JSON.parse(fs.readFileSync(portable,'utf8')).entries['guide.key'],data.entries['guide.key'])
    await p.locator('[data-a="save"]').click()
    await wait(350);await key('Escape')
    await p.waitForSelector('.modelSurface');assert.equal(await guide.textContent(),long)
    await grab('release_long')
    assert.equal(await p.locator('.filecopy p.longtext').count(),2)
    assert.ok(await p.evaluate(()=>{
       const c=document.querySelector('.filecopy'),g=c.querySelector('.usage'),a=c.querySelector('.acceptItem')
       if(g.getBoundingClientRect().bottom>a.getBoundingClientRect().top||a.getBoundingClientRect().bottom>c.getBoundingClientRect().bottom)return false
       return [...c.querySelectorAll('p.longtext')].every(e=>{e.scrollTop=e.scrollHeight;return e.scrollTop>15})
    }))
    await wait(240);assert.ok((await p.locator('.longread').first().textContent()).includes('向上'))
    await key('F2');await p.waitForSelector('#descinput:not([readonly])')
    await p.locator('[data-a="reset"]').click();await p.locator('[data-a="accept"]').click();await p.locator('[data-a="save"]').click();await wait(350)
    await key('Escape');await wait(250);assert.equal(await guide.textContent(),data.entries['guide.key'])
    await key('Enter');await click('node',4);await click('enter',0)
    await expect(()=>current.screen==='lab');await wait(2150)
    await p.setViewportSize({width:990,height:615});await wait(400)
    await key('b')
    for(const id of ['gear.rod','gear.note','gear.key','gear.lamp']){
       await p.locator('[data-do="viewItem"][data-key="'+id+'"]').click()
       await p.waitForSelector('.modelSurface');await wait(390)
       await grab('release_'+id.slice(5))
       await key('Enter')
    }
    await key('Escape')
    for(let n=1;n<=2;n++){
       await play('Leave');await click('confirm');await expect(()=>current.g.watch.loops===n)
       assert.equal(current.g.turn,1);assert.equal(current.g.result,0)
       assert.equal(current.screen,'lab');assert.equal(current.g.watch.echo,1)
       assert.equal(current.escort,false)
       if(n===1)await grab('release_recur')
       await wait(1640);await click('readwall');await wait(840)
       if(n===2)await grab('release_hint')
       await key('Escape');await wait(680)
    }
    await play('Notice');await play('Leave');await click('confirm')
    await expect(()=>current.screen==='result');assert.equal(current.g.result,4)
    console.log('PASS',JSON.stringify({photos,errors:err,drafts:Object.keys(drafts[0]).length,loops:current.g.watch.loops,res:current.g.result}))
 }catch(e){await shot('release_problem');throw e}finally{en.kill()}
}
run(tests).catch(e=>{console.error(e);process.exitCode=1})

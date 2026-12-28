// On-demand, isolated, muted launch diagnostic. No network or automated gameplay in normal launches.
window.hlgVerify=async function({state,scene,viewer,load,send,play,editor}){
 const report={ok:false,steps:[],frames:[],cries:[],items:[],stepsBehind:[],packages:0}
 let phase='boot'
 const stop=setTimeout(()=>done({error:'timeout '+phase,stack:JSON.stringify(report.steps).slice(-150)}),49000)
 function done(extra){clearTimeout(stop);send('verified',{...report,...extra})}
 function need(cond,why){if(!cond)throw new Error(why)}
 let next,editNext;
 const rx=window.hlgReceive,tx=window.hlgTexts
 window.hlgReceive=s=>{rx(s);if(next){const cb=next;next=null;cb(s)}}
 window.hlgTexts=s=>{tx(s);if(editNext){const cb=editNext;editNext=null;cb(s)}}
 const call=fn=>new Promise((resolve,reject)=>{next=resolve;try{fn()}catch(e){reject(e)}})
 const textOp=fn=>new Promise((resolve,reject)=>{editNext=resolve;try{fn()}catch(e){reject(e)}})
 function elem(sel){const el=document.querySelector(sel);need(el&&!el.disabled,'No control '+sel);return el}
 function click(key,id){elem('[data-do="'+key+'"]'+(id===undefined?'':'[data-p="'+id+'"]')).click()}
 async function menu(key,id){const s=await call(()=>click(key,id));need(!s.msg,key+' '+s.msg);report.steps.push(key);return s}
  function putAway(){
    while(document.querySelector('.acceptItem')){
       need(report.items.length<12,'pickup did not dismiss')
       const v=viewer()
       need(v?.live,'missing inspection renderer')
       const type=v.type
       v.draw()
       const gl=v.r.getContext()
       need(!gl.isContextLost()&&gl.getError()===0&&v.r.info.render.calls>0,'failed model '+type)
       click('zoomIn');v.draw();need(v.zoom>1,'zoom')
       click('flipItem');v.draw();click('resetItem');v.draw()
       need(v.zoom===1,'reset')
       report.items.push(type)
       elem('.acceptItem').click()
    }
 }
 function checkFrame(label){
   const room=scene()
   need(room?.loaded,'3D assets')
   room.draw(room.event+1.4)
   const gl=room.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
   need(!gl.isContextLost(),'Lost WebGL2 context')
   const pixels=new Uint8Array(w*h*4)
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
   const colors=new Set();let lit=0,total=0,max=0
   for(let j=0;j<pixels.length;j+=388){
    colors.add(pixels[j]*65536+pixels[j+1]*256+pixels[j+2])
    const level=(pixels[j]+pixels[j+1]+pixels[j+2])/3
    if(level>15)lit++;total++;max=Math.max(max,level)
   }
   const frame={label,w,h,colors:colors.size,lit:lit/total,max,glError:gl.getError(),calls:room.renderer.info.render.calls}
   report.frames.push(frame)
   need(frame.glError===0&&frame.colors>250&&frame.lit>.08&&max>80,'bad frame '+label)
 }
 try{
  need(state().screen==='title','title')
  if(!document.querySelector('#archive .editor'))click('archive')
  if(document.querySelector('#descinput').readOnly)await textOp(()=>{})
  report.entries=editor.entries().length
  need(report.entries===108,'catalog')
  report.packages=Number(document.getElementById('editstatus').textContent.match(/随包文案 (\d+)/)?.[1]||0)
  phase='editor'
  const edit=elem('#descinput')
  // A share may already contain the previous probe. Saving unchanged text is disabled.
  const first='雨水掠过引魂钓。\n<读写核对>'
  const second='窗外的雨停了。\n<再次读写核对>'
  const original=edit.value
  need(original===editor.text('gear.rod'),'initial description')
  const expected=original===first?second:first
  edit.value=expected
  edit.dispatchEvent(new Event('input',{bubbles:true}))
  const saved=await textOp(()=>elem('#archive [data-a="save"]').click())
  need(saved.ok&&editor.text('gear.rod')===expected,'write item')
  const publish=await textOp(()=>elem('#archive [data-a="publish"]').click())
  need(publish.ok&&publish.entries['gear.rod']===expected,'bundle current copy '+publish.error)
  need(Object.keys(publish.entries).length===report.entries,'all text in share')
  report.exported=true
  elem('#archive [data-a="close"]').click()
  phase='entrance'
  await menu('start');await menu('style',4);await menu('go');await load()
  await menu('node',2);await menu('pick');putAway();await menu('node',4)
  const s=await menu('enter',0)
  need(s.g.turn===1&&s.gear===2&&s.apMax===2,'lab entrance')
  need(document.querySelectorAll('.timeline .tstep').length===4,'forecast')
  checkFrame('arrival')
  const route=['~Notice',{Trick:2},{Go:1,hidden:true},'End','Tick','Tick',{Go:2,hidden:true},'Hook','End','Tick','Tick',{Go:1,hidden:true},'Return','End','Tick','Take','Tick',{Go:0,hidden:true},'Identify','End','Tick','Tick','Leave']
  let rescued=false
  for(const step of route){
    const sneak=step?.hidden||step==='~Notice',a=step?.hidden?{Go:step.Go}:step==='~Notice'?'Notice':step
    const s=state(),id=JSON.stringify(a)
    phase='action '+id
    const res=await call(()=>{
     if(a==='End')return click('end')
     if(a==='Tick')return play('Tick')
     if(a?.Trick!==undefined){click('skill',a.Trick);return click('trick')}
     const i=s.offers.findIndex(x=>JSON.stringify(x.act)===id)
     need(i>=0,'missing '+id)
     if(sneak)click('stealth')
     for(let n=0;n<3&&!document.querySelector('[data-do="offer"][data-p="'+i+'"]');n++)click('next')
     click('offer',i)
     const confirm=document.querySelector('[data-do="confirm"]');if(confirm)confirm.click()
    })
    report.steps.push(a)
    need(JSON.stringify(res.act)===id&&!res.msg&&!res.writeErr,'action '+id+' '+res.msg)
    if(res.cry!==null&&res.cry!==undefined)report.cries.push(res.cry)
    if(res.g.pool===1)rescued=true
    const following=rescued&&(a==='Hook'||a==='Leave'||a?.Go!==undefined)
    need(res.escort===following,'follow condition '+id)
    if(res.escort)report.stepsBehind.push(a)
    if(res.g.phase==='Catch')checkFrame('grab')
    if(a?.Go===2)checkFrame('pool')
    if(a==='Hook')checkFrame('rescued')
    if(a==='Return')checkFrame('desk')
    putAway()
  }
  const last=state()
  need(last.g.result===1&&last.g.id&&last.g.pool===1&&last.screen==='result','result')
  need(report.items.join(',')==='milk,book,clip,tear,copy','model sequence '+report.items)
  need(report.stepsBehind.length===4,'wet footsteps count')
  done({ok:true,ending:last.endname,round:last.g.turn,score:last.g.score})
 }catch(e){done({error:String(e),stack:String(e.stack).slice(0,600)})}
}

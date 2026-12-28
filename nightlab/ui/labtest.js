import {Lab} from './lab.js';
onload=async()=>{
 try{
 const l=new Lab(document.body);
 const gl=l.renderer.getContext();console.log('renderer',gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL));
 await l.load();
 window.mode=k=>{
 const g={turn:3,wxh:k==='a'?1:k==='torch'?1:2,pos:k==='a'?0:k==='b'||k==='off'?1:2,hand:k!=='off',foot:k!=='off',seen:!['a','b','off'].includes(k),phase:k==='grab'?'Catch':'Play',daze:k==='torch'?3:0,shelf:true,pool:0,blackout:k==='off'};
 let s={detail:1,g,act:k==='off'?'Blackout':null,fx:k==='torch'?'Flame':null};l.change(s);l.prev=g;
 l.event-=.84;l.offTurn=3;l.dim=+(k==='off');
 if(['book','clip','rules','lift','take','returned'].includes(k)){
  g.pos=1;l.examineAt(k==='rules'?'rules':k==='clip'||k==='take'?'clip':'book');l.sight=1;
  if(k==='lift'||k==='take'||k==='returned'){l.examineAt('');l.sight=0
    let next={...g,book:k!=='take',shelf:k!=='take'}
    l.change({...s,g:next,act:k==='take'?'GetClip':'GetBook'})
    for(const x of Object.values(l.goods.props))x.time-=k==='returned'?2:.87
  }
 }else {l.examineAt('');l.sight=0}
 l.draw();l.draw();
 }
 window.mode('a');window.ready=true;
 }catch(e){console.error(e.stack);window.failed=true}
}

const fs=require('node:fs'),path=require('node:path')
const pw=require('playwright-core')
const ROOT=path.join(__dirname,'..')
fs.mkdirSync(path.join(ROOT,'bake'),{recursive:true})
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.png':'image/png','.dat':'application/octet-stream','.webp':'image/webp','.otf':'font/otf','.ttf':'font/ttf'}
async function run(fn,opts={}){
 const browser=await pw.chromium.launch({...(process.env.HLG_TEST_BROWSER ? {executablePath:process.env.HLG_TEST_BROWSER} : {channel:'msedge'}),headless:true,args:['--disable-background-networking','--ignore-gpu-blocklist','--enable-webgl','--disable-component-update','--disable-features=CalculateNativeWinOcclusion','--allow-pre-commit-input','--disable-renderer-backgrounding']})
 try{
 const page=await browser.newPage({viewport:{width:opts.width||1600,height:opts.height||900},deviceScaleFactor:1});
 const errors=[];
 page.on('console',v=>{if(v.type()==='error')errors.push(v.text());console.log(v.type(),v.text().slice(0,1800))})
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message,e.stack)})
 await page.route('**/*',r=>{let u=new URL(r.request().url()),part=u.pathname.split('/').pop()||'index.html'
 if(u.hostname!=='game.invalid')return r.abort()
 if(opts.lab&&part==='index.html')return r.fulfill({body:'<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;background:#172937}canvas{width:100vw;height:100vh}</style><script src="./labtest.js"></script>',contentType:'text/html'})
 let f=path.join(ROOT,part==='labtest.js'?'bake':'assets',part)
 if(!fs.existsSync(f)){console.log('missing',f);return r.fulfill({status:404,body:'missing'})}
 return r.fulfill({path:f,contentType:types[path.extname(f)]})})
 let done=false
 const shot=async name=>{await page.screenshot({path:path.join(ROOT,'bake',name+'.png'),timeout:45000})}
 await fn(page,shot,errors);if(errors.length)throw Error(errors[0]);
 }finally{await browser.close()}
}
module.exports=run
if(require.main===module)run(async(p,shot)=>{
 await p.goto("https://game.invalid/")
 await p.waitForFunction(()=>window.ready||window.failed,null,{timeout:45000})
 if(await p.evaluate(()=>!!window.failed))throw Error('failed')
 for(const k of (process.argv.slice(2).length?process.argv.slice(2):['a','b','c','grab','torch','off'])){
 await p.evaluate(v=>window.mode(v),k)
 await p.waitForTimeout(160);await shot('scene_'+k)
 }
},{lab:true}).catch(e=>{console.error(e);process.exitCode=1})

// The distributed game never invokes Node. Rebuild only after editing the UI.
const fs=require('node:fs')
const {execFileSync}=require('node:child_process')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
process.chdir(root)
const version=require('../package.json').devDependencies.esbuild
const exe=process.env.HLG_ESBUILD
const build=exe?null:require('esbuild')
const actual=exe?execFileSync(exe,['--version'],{encoding:'utf8'}).trim():build.version
if(actual!==version)throw Error('Need esbuild '+version+' (found '+actual+')')
if(exe){
  execFileSync(exe,['ui/main.js','--bundle','--target=chrome116','--minify','--outfile=assets/app.js'],{stdio:'inherit'})
}else{
  build.buildSync({entryPoints:['ui/main.js'],bundle:true,target:'chrome116',minify:true,outfile:'assets/app.js'})
}
fs.copyFileSync('ui/app.css','assets/app.css')
console.log('Updated assets/app.js and assets/app.css')

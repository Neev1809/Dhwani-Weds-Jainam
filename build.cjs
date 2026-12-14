const fs=require('node:fs')
const esbuild=require('esbuild')
const events=require('./events.cjs')
const read=f=>fs.readFileSync(f,'utf8')
// Friendly flower names keep the guest links easy to recognise and share.
const groups={rose:[1,2,3],lavender:[1,3],marigold:[2,3],jasmine:[3]}
const paths={}
const dist='dist'
fs.mkdirSync(dist+'/invite',{recursive:true})
// Remove only generated invitation pages so renamed links do not linger locally.
for(const file of fs.readdirSync(dist+'/invite',{recursive:false,withFileTypes:true,throwIfNoEntry:false}) || []){
 if(file.isFile()&&file.name.endsWith('.html')) fs.unlinkSync(dist+'/invite/'+file.name)
}
for(const [name,ids] of Object.entries(groups)){
 paths[name]='/invite/'+name
 const invited=Object.fromEntries(ids.map(i=>[i,events[i]]))
 const bundle=esbuild.buildSync({entryPoints:['app.jsx'],bundle:true,minify:true,write:false,
  define:{INVITED:JSON.stringify(invited)},legalComments:'inline'}).outputFiles[0].text
 new Function(bundle)
 const styles=[...(ids.includes(2)?['garden.css']:[]),'wedding.css','cover.css','events.css'].map(read).join('\n')
 const media='window.weddingArt="/mahal.png";'+(ids.includes(1)?'window.couple="data:image/jpeg;base64,'+fs.readFileSync('sangeet.jpg').toString('base64')+'";':'')
 const html=read('template.html').replace('</style>',()=>styles+'</style>').replace('/*bundle*/',()=>media+bundle)
 fs.writeFileSync(dist+paths[name]+'.html',html)
}
for(const file of ['mahal.png','Mangal-Rang.mp3']) fs.copyFileSync(file,dist+'/'+file)
const landing=read('landing.html')
for(const file of ['index.html','404.html']) fs.writeFileSync(dist+'/'+file,landing)
module.exports=paths

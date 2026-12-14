const fs=require('node:fs')
const crypto=require('node:crypto')
const esbuild=require('esbuild')
const events=require('./events.cjs')
const read=f=>fs.readFileSync(f,'utf8')
const key=process.env.INVITE_KEY || (fs.existsSync('.env.local') && read('.env.local').match(/^INVITE_KEY=([a-f0-9]{64})$/m)?.[1])
if(!key || !/^[a-f0-9]{64}$/.test(key)) throw Error('Set INVITE_KEY before building')
const groups={all:[1,2,3],flowers:[2,3],dance:[1,3],wedding:[3]}
const paths={}
const dist='dist'
fs.mkdirSync(dist+'/invite',{recursive:true})
// Remove only previous invitation pages so rotating the key retires old links.
for(const file of fs.readdirSync(dist+'/invite',{recursive:false,withFileTypes:true,throwIfNoEntry:false}) || []){
 if(/^[\w-]{24}\.html$/.test(file.name)) fs.unlinkSync(dist+'/invite/'+file.name)
}
for(const [name,ids] of Object.entries(groups)){
 const token=crypto.createHmac('sha256',key).update(name).digest('base64url').slice(0,24)
 paths[name]='/invite/'+token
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

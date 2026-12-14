const fs=require('fs'),esbuild=require('esbuild');
const bundle=esbuild.buildSync({entryPoints:['app.jsx'],bundle:true,minify:true,write:false,nodePaths:require('module').globalPaths,legalComments:'inline'}).outputFiles[0].text
new Function(bundle)
function embed(name,file,type){
 return 'window.'+name+'="data:'+type+';base64,'+fs.readFileSync(file).toString('base64')+'";'
}
const art=embed('weddingArt','mahal.png','image/png')
const portrait=embed('couple','sangeet.jpg','image/jpeg')
const track=embed('song','Mangal-Rang.mp3','audio/mpeg')
const html=fs.readFileSync('template.html','utf8').replace('</style>',()=>fs.readFileSync('garden.css','utf8')+fs.readFileSync('wedding.css','utf8')+fs.readFileSync('cover.css','utf8')+fs.readFileSync('events.css','utf8')+'</style>').replace('/*bundle*/',()=>art+portrait+track+bundle)
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',html)
console.log('Built dist/index.html')

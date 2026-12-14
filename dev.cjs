const http=require('node:http'),fs=require('node:fs')
const paths=require('./build.cjs')
const routes=new Map([['/','index.html'],['/mahal.png','mahal.png'],['/Mangal-Rang.mp3','Mangal-Rang.mp3']])
for(const path of Object.values(paths)) routes.set(path,path.slice(1)+'.html')
http.createServer((req,res)=>{
 const path=req.url.split('?')[0]
 const file=routes.get(path)||'404.html'
 const type=file.endsWith('.mp3')?'audio/mpeg':file.endsWith('.png')?'image/png':'text/html; charset=utf-8'
 res.writeHead(routes.has(path)?200:404,{'Content-Type':type,'Cache-Control':'no-store'})
 fs.createReadStream(__dirname+'/dist/'+file).pipe(res)
}).listen(5173,'127.0.0.1',()=>{
 for(const [name,path] of Object.entries(paths)) console.log(name,'http://127.0.0.1:5173'+path)
})

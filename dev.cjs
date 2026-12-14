const http=require('node:http'),fs=require('node:fs')
require('./build.cjs')
http.createServer((req,res)=>{
 if(!['/','/index.html'].includes(req.url)){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'})
 fs.createReadStream(__dirname+'/dist/index.html').pipe(res)
}).listen(5173,'127.0.0.1',()=>console.log('Invitation ready at http://127.0.0.1:5173'))

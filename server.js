const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.md':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{
  let url=decodeURIComponent(req.url.split('?')[0]);
  if(url==='/')url='/index.html';
  const file=path.join(__dirname,url);
  if(!file.startsWith(__dirname)||!fs.existsSync(file)||fs.statSync(file).isDirectory()){res.writeHead(404);return res.end('404 - file tidak ditemukan');}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
}).listen(8765,()=>console.log('Pengadaan Praktis jalan di http://localhost:8765/'));

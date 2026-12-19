// Yalnızca statik dosya okur. Dosya sistemi yazma API'si ve POST uç noktası yoktur.
import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.md':'text/plain; charset=utf-8'};
const server=createServer(async(req,res)=>{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{'Allow':'GET, HEAD'});res.end();return;}
  try{
    let requestPath=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(requestPath.endsWith('/'))requestPath+='index.html';
    const file=path.resolve(root,'.'+requestPath);
    if(!file.startsWith(root)||requestPath.split('/').some(s=>s.startsWith('.'))){res.writeHead(403);res.end();return;}
    if(!(await stat(file)).isFile())throw new Error('missing');
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});
    res.end(req.method==='HEAD'?undefined:await readFile(file));
  }catch{res.writeHead(404);res.end('Dosya bulunamadı.');}
});
server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log(`Alpha demo: http://127.0.0.1:${server.address().port}`));

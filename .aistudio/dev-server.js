import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(); const port=Number(process.env.PORT||3000);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp'};
http.createServer((req,res)=>{ let pathname; try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{res.writeHead(400);return res.end('bad request')} let f=pathname==='/manus-routes.json'?path.join(root,'public','manus-routes.json'):path.join(root,pathname); if(pathname.endsWith('/')) f=path.join(f,'index.html'); if(!f.startsWith(root)){res.writeHead(403);return res.end('forbidden')} fs.readFile(f,(e,b)=>{if(e){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('not found')}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(b)}); }).listen(port,'0.0.0.0',()=>console.log('Static preview listening on '+port));

const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  const requestPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const relative = requestPath === '/' ? '/outputs/phoenixsec-preview.html' : requestPath;
  const target = path.resolve(root, '.' + relative);
  if (!target.startsWith(root)) return res.writeHead(403).end();
  fs.readFile(target,(err,data)=>{ if(err) return res.writeHead(404).end('Not found'); res.writeHead(200,{'Content-Type':types[path.extname(target)] || 'application/octet-stream'});res.end(data); });
}).listen(4173,'127.0.0.1');

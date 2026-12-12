// Tiny static server for dist/. Usage: require('./serve')(port) → server
const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.json':'application/json'};
module.exports=(port,root=path.resolve(__dirname,'../dist'))=>http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));
 if(!f.startsWith(root))return r.writeHead(403).end();if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
 fs.readFile(f,(e,d)=>{if(e)return r.writeHead(404).end('not found');r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'max-age=600'});r.end(d)})}).listen(port);
if(require.main===module){module.exports(+process.argv[2]||8080);console.log('serving dist/ on http://localhost:'+(process.argv[2]||8080))}

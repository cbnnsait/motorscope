import http from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const defaultRoot=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const publicFiles=new Set(['index.html','MotorScope.html','style.css','app.js','signal-utils.js','theme-init.js','downloads.js']);
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json','.bin':'application/octet-stream','.apk':'application/vnd.android.package-archive','.txt':'text/plain; charset=utf-8'};
const reloadScript=`<script>const source=new EventSource('/__dev/events');source.onmessage=event=>{if(event.data==='reload')location.reload()};</script>`;

export async function createDevServer({root=defaultRoot,liveReload=true}={}) {
  root=await realpath(root);
  const clients=new Set(),watchers=[];
  let pending;
  const server=http.createServer(async(req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Cache-Control','no-store');
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return}
    let route;
    try {route=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}
    catch {res.writeHead(400);res.end('Bad request');return}
    if(route==='/__dev/status') {res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({service:'motorscope-dev',liveReload}));return}
    if(route==='/__dev/events'&&liveReload&&req.method==='GET') {
      res.writeHead(200,{'Content-Type':'text/event-stream','Connection':'keep-alive'});
      res.write(': MotorScope live reload\n\n');clients.add(res);
      req.on('close',()=>clients.delete(res));return;
    }
    const name=route==='/'?'index.html':route==='/MotorScope'?'MotorScope.html':route.replace(/^\//,'');
    // Keep the editor, Git data and local tools outside the served website.
    if(!publicFiles.has(name)&&!/^assets\/[a-zA-Z0-9_-]+\.(png|webp|svg)$/.test(name)&&!/^downloads\/(?:manifest\.json|SHA256\.txt|MotorScope-Android-MS-Preview\.apk|[a-f0-9]{16}-\d+\.bin)$/.test(name)) {
      res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');return;
    }
    try {
      const file=await realpath(path.join(root,name));
      if(!file.startsWith(root+path.sep)){res.writeHead(404);res.end();return}
      let data=await readFile(file);
      if(name==='index.html'&&liveReload)data=Buffer.from(data.toString('utf8').replace('</body>',reloadScript+'</body>'));
      res.writeHead(200,{'Content-Type':mime[path.extname(name)]||'application/octet-stream','Content-Length':data.length});
      res.end(req.method==='HEAD'?undefined:data);
    } catch {res.writeHead(404);res.end('Not found')}
  });
  const notify=()=>{
    clearTimeout(pending);
    pending=setTimeout(()=>{for(const client of clients)client.write('data: reload\n\n')},100);
    pending.unref();
  };
  if(liveReload){
    watchers.push(watch(root,(_,name)=>{if(name&&publicFiles.has(String(name)))notify()}));
    watchers.push(watch(path.join(root,'assets'),notify));
  }
  const heartbeat=setInterval(()=>{for(const client of clients)client.write(': keep-alive\n\n')},15000);
  heartbeat.unref();
  server.on('close',()=>{clearTimeout(pending);clearInterval(heartbeat);watchers.forEach(w=>w.close())});
  return {
    server,
    listen(port=5187){return new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',()=>{server.removeListener('error',reject);resolve(server.address())})})},
    close(){for(const client of clients)client.end();clients.clear();return new Promise(resolve=>{server.close(resolve);server.closeAllConnections()})}
  };
}

function openBrowser(url){
  if(process.platform==='win32')spawn('cmd.exe',['/d','/c','start','',url],{windowsHide:true,stdio:'ignore'}).unref();
  else spawn(process.platform==='darwin'?'open':'xdg-open',[url],{stdio:'ignore'}).unref();
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const index=process.argv.indexOf('--port');
  const port=index<0?5187:Number(process.argv[index+1]);
  if(!Number.isInteger(port)||port<1||port>65535)throw Error('Port must be between 1 and 65535');
  console.log('MotorScope dev server starting');
  const app=await createDevServer();
  try {await app.listen(port)}
  catch(error){
    await app.close();
    if(error.code==='EADDRINUSE'){
      const status=await fetch(`http://127.0.0.1:${port}/__dev/status`,{signal:AbortSignal.timeout(2000)}).then(r=>r.json()).catch(()=>null);
      if(status?.service==='motorscope-dev'){
        console.log(`Local: http://127.0.0.1:${port} (already running)`);
        if(process.argv.includes('--open'))openBrowser(`http://127.0.0.1:${port}`);
        process.exit(0);
      }
    }
    throw error;
  }
  console.log(`Local: http://127.0.0.1:${port}`);
  console.log('Kaydedince otomatik yenilenir. Kapatmak icin Ctrl+C.');
  if(process.argv.includes('--open'))openBrowser(`http://127.0.0.1:${port}`);
  for(const event of ['SIGINT','SIGTERM'])process.on(event,()=>app.close().then(()=>process.exit(0)));
}

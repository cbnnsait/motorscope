import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {createDevServer} from '../scripts/dev-server.mjs';
async function cleanupFixture(root){
  const resolved=path.resolve(root),temp=path.resolve(tmpdir())+path.sep;
  assert.ok(resolved.startsWith(temp)&&path.basename(resolved).startsWith('motorscope-'),'Refuse cleanup outside this test fixture');
  await rm(resolved,{recursive:true,force:true});
}

test('dev server serves the website but never Git data, local tools or arbitrary files',async()=>{
  const root=await mkdtemp(path.join(tmpdir(),'motorscope-dev-'));
  await mkdir(path.join(root,'assets'));
  await mkdir(path.join(root,'.git'));
  await mkdir(path.join(root,'.tools'));
  await mkdir(path.join(root,'downloads'));
  await writeFile(path.join(root,'index.html'),'<body>MotorScope</body>');
  await writeFile(path.join(root,'downloads.js'),'/* download controls */');
  await writeFile(path.join(root,'downloads','manifest.json'),'{"version":1}');
  await writeFile(path.join(root,'downloads','private.json'),'not-public');
  await writeFile(path.join(root,'.git','config'),'private-git-config');
  await writeFile(path.join(root,'.tools','local.json'),'local-settings');
  await writeFile(path.join(root,'README.md'),'not-a-web-asset');
  const app=await createDevServer({root});
  try {
    const address=await app.listen(0);const base=`http://127.0.0.1:${address.port}`;
    const response=await fetch(base+'/');
    assert.equal(response.status,200);
    assert.match(await response.text(),/EventSource/);
    assert.equal((await fetch(base+'/__dev/status')).status,200);
    assert.equal((await fetch(base+'/downloads.js')).status,200);
    assert.equal((await fetch(base+'/downloads/manifest.json')).status,200);
    for(const name of ['.git/config','.tools/local.json','README.md','downloads/private.json','%2e%2e%2f.git/config'])assert.equal((await fetch(base+'/'+name)).status,404);
    assert.equal((await fetch(base+'/',{method:'POST',body:'test'})).status,405);
    const head=await fetch(base+'/',{method:'HEAD'});assert.equal(head.status,200);assert.equal(await head.text(),'');
  } finally {await app.close();await cleanupFixture(root)}
});

test('saving a website file notifies connected live-reload clients',async()=>{
  const root=await mkdtemp(path.join(tmpdir(),'motorscope-reload-'));
  await mkdir(path.join(root,'assets'));await writeFile(path.join(root,'index.html'),'<body>Before</body>');
  const app=await createDevServer({root});
  const abort=new AbortController();
  try {
    const address=await app.listen(0);
    const response=await fetch(`http://127.0.0.1:${address.port}/__dev/events`,{signal:abort.signal});
    assert.equal(response.headers.get('content-type'),'text/event-stream');
    const reader=response.body.getReader();await reader.read();
    await writeFile(path.join(root,'index.html'),'<body>After</body>');
    const next=await Promise.race([reader.read(),new Promise((_,reject)=>setTimeout(()=>reject(Error('reload was not delivered')),3000))]);
    assert.match(new TextDecoder().decode(next.value),/data: reload/);
    await reader.cancel();
  } finally {abort.abort();await app.close();await cleanupFixture(root)}
});

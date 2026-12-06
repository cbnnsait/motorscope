import { mkdir, copyFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
await mkdir(path.join(dist,'assets'),{recursive:true});
for(const name of ['index.html','style.css','app.js','signal-utils.js','theme-init.js','downloads.js'])await copyFile(path.join(root,name),path.join(dist,name));
for(const name of await readdir(path.join(root,'assets'))){
  if(/^[a-zA-Z0-9_-]+\.(png|webp|svg)$/.test(name))await copyFile(path.join(root,'assets',name),path.join(dist,'assets',name));
}
await writeFile(path.join(dist,'.nojekyll'),'');
for(const name of ['_headers','_redirects'])await copyFile(path.join(root,name),path.join(dist,name));
await import('./package-downloads.mjs');
await mkdir(path.join(dist,'downloads'),{recursive:true});
for(const name of await readdir(path.join(root,'downloads')))await copyFile(path.join(root,'downloads',name),path.join(dist,'downloads',name));
await import('./single-html.mjs');
await copyFile(path.join(root,'MotorScope.html'),path.join(dist,'MotorScope.html'));
console.log('Yayin paketi: '+dist);

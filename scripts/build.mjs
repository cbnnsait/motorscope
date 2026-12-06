import { mkdir, copyFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dist=path.join(root,'dist');
await mkdir(path.join(dist,'assets'),{recursive:true});
for(const name of ['index.html','style.css','app.js','signal-utils.js','theme-init.js'])await copyFile(path.join(root,name),path.join(dist,name));
for(const name of await readdir(path.join(root,'assets'))){
  if(/^[a-zA-Z0-9_-]+\.(png|webp|svg)$/.test(name))await copyFile(path.join(root,'assets',name),path.join(dist,'assets',name));
}
await writeFile(path.join(dist,'.nojekyll'),'');
await import('./single-html.mjs');
await copyFile(path.join(root,'MotorScope.html'),path.join(dist,'MotorScope.html'));
console.log('Yayin paketi: '+dist);

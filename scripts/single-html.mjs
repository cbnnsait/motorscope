import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
let html=await readFile(path.join(root,'index.html'),'utf8');
// Keep this export independent of adjacent files and external font services.
html=html.replace(/<link[^>]+href="https:\/\/fonts\.[^"]+"[^>]*>/g,'');
for(const name of ['theme-init.js','signal-utils.js','app.js','downloads.js']) {
  const script=(await readFile(path.join(root,name),'utf8')).replace(/<\/script/gi,'<\\/script');
  html=html.replace(new RegExp(`<script src="${name.replaceAll('.','\\.')}"(?: defer)?></script>`),()=>`<script>\n${script}\n</script>`);
}
const css=await readFile(path.join(root,'style.css'),'utf8');
html=html.replace('<link rel="stylesheet" href="style.css">',()=>`<style>\n${css}\n</style>`);
for(const [name,mime] of [['motorscope.png','image/png'],['motor-studio.webp','image/webp']]) {
  const image=await readFile(path.join(root,'assets',name));
  html=html.replaceAll(`assets/${name}`,`data:${mime};base64,${image.toString('base64')}`);
}
await writeFile(path.join(root,'MotorScope.html'),html);
console.log('Tek dosya hazir: MotorScope.html');

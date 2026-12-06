import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
// Explicit input directory when replacing a release; otherwise reuse the checked-in packages.
const output=process.env.MOTORSCOPE_PACKAGE_DIR?path.resolve(process.env.MOTORSCOPE_PACKAGE_DIR):null;
const directory=path.join(root,'downloads');
await mkdir(directory,{recursive:true});
const expected={
  'MotorScope-Kurulum.exe':'eb70376ed5ac33491e8f542a654d9d43dfe76dbf5bc432f6b0fc029cf9d6af9a',
  'MotorScope-Linux-MS-x86_64.tar.gz':'0c69ad42a966d8641a454466cf63034ba10722bb24a63c83b6d2a8f5f63b59f4',
  'MotorScope-Android-MS-Preview.apk':'bb8c170ab717fc75dd5645085ead098013f6b42fde6b6a009e505ecee1941d20'
};
const manifest={version:1,files:{}};
const hashes=[];
const previous=output?null:JSON.parse(await readFile(path.join(directory,'manifest.json'),'utf8'));
for(const [name,expectedHash] of Object.entries(expected)) {
  let data;
  if(output)data=await readFile(path.join(output,name));
  else {
    const info=previous.files[name];
    if(!info)throw Error('Missing checked-in package: '+name);
    const files=info.parts?.length?info.parts.map(part=>part.url):[info.url];
    if(files.some(file=>typeof file!=='string'||path.basename(file)!==file||file.includes('\\')))throw Error('Invalid package path');
    data=Buffer.concat(await Promise.all(files.map(file=>readFile(path.join(directory,file)))));
    if(data.length!==info.bytes)throw Error('Package size differs: '+name);
  }
  const hash=createHash('sha256').update(data).digest('hex');
  if(hash!==expectedHash)throw Error('Release checksum differs: '+name);
  const type=name.endsWith('.apk')?'application/vnd.android.package-archive':name.endsWith('.exe')?'application/vnd.microsoft.portable-executable':'application/gzip';
  const item={name,bytes:data.length,sha256:hash,type,parts:[]};
  // Each static asset stays below hosting limits; the browser downloads the original file.
  if(name.endsWith('.apk')) {
    await writeFile(path.join(directory,name),data);
    item.url=name;
  } else {
    for(let offset=0,index=0;offset<data.length;offset+=8*1024*1024,index++) {
      const chunk=data.subarray(offset,Math.min(offset+8*1024*1024,data.length));
      const part=`${hash.slice(0,16)}-${index}.bin`;
      await writeFile(path.join(directory,part),chunk);
      item.parts.push({url:part,bytes:chunk.length});
    }
  }
  manifest.files[name]=item;
  hashes.push(`${hash}  ${name}`);
}
await writeFile(path.join(directory,'manifest.json'),JSON.stringify(manifest,null,2));
await writeFile(path.join(directory,'SHA256.txt'),hashes.join('\n')+'\n');
console.log('Site download packages verified and prepared.');

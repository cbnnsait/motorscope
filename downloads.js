(()=>{
  const section=document.querySelector('#indir');
  const status=document.querySelector('#download-status');
  let pending=null,active=null;
  const manifest=()=>pending??=fetch(new URL('downloads/manifest.json',location.href),{cache:'no-cache'})
    .then(response=>{if(!response.ok)throw Error('İndirme listesi alınamadı.');return response.json()})
    .catch(error=>{pending=null;throw error});
  const show=message=>{status.textContent=message};
  const amount=bytes=>(bytes/1024/1024).toLocaleString('tr-TR',{maximumFractionDigits:1})+' MB';
  for(const link of document.querySelectorAll('[data-download]')) {
    const name=link.dataset.download;
    link.href=name.endsWith('.apk')?'downloads/'+name:'#indir';
    link.download=name;
    link.addEventListener('click',async event=>{
      if(name.endsWith('.apk')){show('Android APK indiriliyor. İndirmeyi tarayıcınızın indirilenler bölümünden takip edebilirsiniz.');return}
      event.preventDefault();
      if(active){show('Bir indirme hazırlanıyor. Tamamlanınca diğer paketi indirebilirsiniz.');return}
      active=link;
      const label=link.textContent;
      link.setAttribute('aria-disabled','true');
      link.setAttribute('aria-busy','true');
      const controller=new AbortController();
      const cancel=document.querySelector('#download-cancel');
      cancel.hidden=false;cancel.onclick=()=>controller.abort();
      try {
        const info=(await manifest()).files[name];
        if(!info||!info.parts?.length)throw Error('Paket bulunamadı.');
        const pieces=[];let received=0;
        for(const part of info.parts) {
          show(`${name.endsWith('.exe')?'Windows':'Linux'} indiriliyor · ${amount(received)} / ${amount(info.bytes)}`);
          const response=await fetch(new URL('downloads/'+part.url,location.href),{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(60000)])});
          if(!response.ok)throw Error('Paket alınamadı. Lütfen tekrar deneyin.');
          const data=await response.arrayBuffer();
          if(data.byteLength!==part.bytes)throw Error('İndirme eksik kaldı. Lütfen tekrar deneyin.');
          pieces.push(data);received+=data.byteLength;
          link.textContent='İndiriliyor · %'+Math.round(received/info.bytes*100);
        }
        if(received!==info.bytes)throw Error('Dosya boyutu doğrulanamadı.');
        const blob=new Blob(pieces,{type:info.type});
        show('Dosya bütünlüğü kontrol ediliyor…');
        if(!crypto.subtle)throw Error('Güvenli indirme için siteyi HTTPS üzerinden açın.');
        const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
        const hash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
        if(hash!==info.sha256)throw Error('Dosya bütünlüğü doğrulanamadı. Lütfen tekrar deneyin.');
        const url=URL.createObjectURL(blob),save=document.createElement('a');
        save.href=url;save.download=name;document.body.append(save);save.click();save.remove();
        setTimeout(()=>URL.revokeObjectURL(url),120000);
        show('Dosya hazır. Tarayıcınızın indirilenler bölümünden açabilirsiniz.');
      } catch(error){show(error.name==='AbortError'?'İndirme iptal edildi.':error.message)}
      finally{active=null;link.textContent=label;link.removeAttribute('aria-disabled');link.removeAttribute('aria-busy');cancel.hidden=true}
    });
  }
  for(const link of document.querySelectorAll('[data-release]'))link.href='#indir';
})();

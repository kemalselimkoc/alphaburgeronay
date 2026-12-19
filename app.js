(() => {
  'use strict';
  const $=id=>document.getElementById(id), R=window.AlphaReview, items=window.ALPHA_CATALOG;
  const names={all:'Tüm içerikler',post:'Gönderiler',story:'Story’ler',grid:'Üçlü gridler',video:'Videolar'};
  const typeNames={post:'GÖNDERİ · 4:5',story:'STORY · 9:16',grid:'ÜÇLÜ GRID'};
  const statusNames={approved:'✓ Onaylandı',rejected:'↺ Revize istendi',pending:'İnceleme bekliyor'};
  function updateGreeting(){const greeting=window.AlphaWelcome.greeting();$('welcome-salutation').textContent=greeting.salutation;$('welcome-name').textContent=greeting.name;}
  updateGreeting();document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateGreeting();});
  setInterval(updateGreeting,60000);
  let user=null,state={},kind='all',current=null,busy=false,decisionFilter='all',history=[],order=items.map(i=>i.id),drafts={},toastTimer,drag=null,suppressClickUntil=0,animationTimer;
  const storageKey=()=>`alpha-review:alpha-r07:${user}`;
  function message(text){$('toast').textContent=text;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),3200);}
  function save(){try{localStorage.setItem(storageKey(),JSON.stringify(state));}catch{message('Tarayıcı kayıt izni vermedi. Seçimlerin bu oturum boyunca tutulacak.');}}
  function load(){try{return R.clean(JSON.parse(localStorage.getItem(storageKey())||'{}'),items);}catch{return {};}}
  function login(account){
    user=account;state=load();history=[];drafts={};kind='all';order=items.map(i=>i.id);busy=false;
    try{sessionStorage.setItem('alpha-review:session',user);}catch{}
    $('login-screen').hidden=true;$('studio').hidden=false;$('logout').textContent=user[0].toUpperCase();$('logout').title=`${user} hesabından çık`;
    $('account-label').textContent=user==='ömer'?'HOŞ GELDİNİZ, ÖMER BEY · DEMO OTURUMU':'DEMO HESABI · DENEME OTURUMU';
    render();window.scrollTo(0,0);
  }
  $('login-form').addEventListener('submit',e=>{
    e.preventDefault();const password=$('password').value.normalize('NFC'),name=password==='demo'?'demo':'ömer';
    if(password==='ömer'||password==='demo'){$('login-error').textContent='';$('password').value='';login(name);}
    else{$('login-error').textContent='Şifre doğru değil.';$('password').focus();}
  });
  document.querySelectorAll('[data-account]').forEach(button=>button.addEventListener('click',()=>{$('username').value=button.dataset.account;$('password').value=button.dataset.account;$('login-error').textContent='';$('login-form').requestSubmit();}));
  $('toggle-password').addEventListener('click',()=>{const showing=$('password').type==='password';$('password').type=showing?'text':'password';$('toggle-password').textContent=showing?'Gizle':'Göster';$('toggle-password').setAttribute('aria-label',showing?'Şifreyi gizle':'Şifreyi göster');});
  $('logout').addEventListener('click',()=>{
    clearTimeout(animationTimer);document.querySelectorAll('dialog[open]').forEach(d=>d.close());busy=false;drag=null;current=null;
    try{sessionStorage.removeItem('alpha-review:session');}catch{}
    user=null;state={};history=[];$('studio').hidden=true;$('login-screen').hidden=false;$('password').value='';updateGreeting();$('password').focus();
  });
  $('brand-home').addEventListener('click',e=>{e.preventDefault();kind='all';render();});
  function queue(){const sorted=order.map(id=>items.find(i=>i.id===id));return R.filter(sorted,state,kind,'pending');}
  function stats(){
    const counts=R.count(items,state);$('total-reviewed').innerHTML=`${counts.approved+counts.rejected}<span>/${items.length}</span>`;
    $('approved-count').textContent=counts.approved;$('rejected-count').textContent=counts.rejected;$('progress-fill').style.width=`${(counts.approved+counts.rejected)/items.length*100}%`;
    $('decisions-badge').textContent=counts.approved+counts.rejected;
  }
  function render(){
    if(!user)return;stats();const pending=queue();current=pending[0]||null;
    document.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)));
    $('filter-title').firstChild.textContent=names[kind]+' ';$('remaining-count').textContent=kind==='video'?'Yakında':`${pending.length} bekliyor`;
    $('undo-button').disabled=busy||!history.length;$('deck-zone').hidden=!current;$('review-actions').hidden=!current;$('skip-button').hidden=!current;
    $('empty-state').hidden=!!current;
    if(!current){
      const video=kind==='video';$('empty-state').querySelector('h3').textContent=video?'Video seçkisi yakında.':'Hepsine göz attın.';
      $('empty-description').textContent=video?'Bu seçkide müşteriye hazır, revize edilmiş video bulunmuyor. Üretim kareleri ve promptlar onaylanabilir video olarak sunulmadı.':`Bu grupta bekleyen içerik kalmadı. Kararlarından herhangi birini yeniden düzenleyebilirsin.`;
      $('empty-action').textContent=video?'Görsellere dön':'Kararlarıma bak';return;
    }
    const card=$('review-card');card.style.transform='';card.style.opacity='';card.classList.remove('dragging');$('approve-stamp').style.opacity=0;$('reject-stamp').style.opacity=0;
    $('card-title').textContent=current.title;$('card-format').textContent=typeNames[current.kind];$('card-revision').textContent=current.revisionLabel;$('card-new').hidden=!current.isNew;
    $('card-dimensions').textContent=`${current.width} × ${current.height} px${current.kind==='grid'?' · 3 parça':''}`;
    $('image-index').textContent=`${current.code} / R07`;
    const image=$('card-image');image.style.opacity=0;$('asset-loading').textContent='Görsel yükleniyor…';$('asset-loading').hidden=false;
    image.onload=()=>{image.style.opacity=1;$('asset-loading').hidden=true;};
    image.onerror=()=>{$('asset-loading').textContent='Görsel yüklenemedi. Tam boyutta yeniden deneyebilirsin.';};
    image.src=current.preview;image.alt=current.title+' — '+typeNames[current.kind];
    $('grid-detail').hidden=current.kind!=='grid';$('note-field').hidden=!drafts[current.id];$('review-note').value=drafts[current.id]||'';$('add-note').textContent=drafts[current.id]?'Notu düzenle':'+ Revizyon notu';
    $('approve-button').disabled=false;$('reject-button').disabled=false;
    const next=pending[1];if(next){const preload=new Image();preload.src=next.preview;}
  }
  document.querySelectorAll('[data-kind]').forEach(button=>button.addEventListener('click',()=>{if(busy)return;kind=button.dataset.kind;render();}));
  function writeDecision(item,status,note){
    history.push({id:item.id,previous:state[item.id]?{...state[item.id]}:null});if(history.length>200)history.shift();
    state=R.setDecision(state,item.id,status,note);save();stats();
  }
  function decide(status){
    if(!current||busy)return;busy=true;const item=current,note=$('review-note').value.trim();drafts[item.id]=note;
    writeDecision(item,status,note);$('approve-button').disabled=true;$('reject-button').disabled=true;$('undo-button').disabled=true;
    const direction=status==='approved'?1:-1;const card=$('review-card');card.classList.remove('dragging');
    $(status==='approved'?'approve-stamp':'reject-stamp').style.opacity=1;card.style.transform=`translateX(${direction*110}px) rotate(${direction*12}deg)`;card.style.opacity='0';
    animationTimer=setTimeout(()=>{busy=false;render();message(status==='approved'?'Onaylandı · Demo seçimine eklendi':'Revize istendi · Demo seçimine eklendi');},matchMedia('(prefers-reduced-motion: reduce)').matches?0:230);
  }
  $('approve-button').addEventListener('click',()=>decide('approved'));$('reject-button').addEventListener('click',()=>decide('rejected'));
  $('undo-button').addEventListener('click',()=>{
    if(busy||!history.length)return;const previous=history.pop();if(previous.previous)state={...state,[previous.id]:previous.previous};else{state={...state};delete state[previous.id];}
    order=[previous.id,...order.filter(id=>id!==previous.id)];const item=items.find(i=>i.id===previous.id);if(kind!=='all'&&kind!==item.kind)kind=item.kind;save();render();message('Son karar geri alındı.');
  });
  $('skip-button').addEventListener('click',()=>{if(!current||busy)return;const q=queue();if(q.length<2){message('Bu grupta sıradaki son içerik. Kararın hazır olunca seçebilirsin.');return;}order=order.filter(id=>id!==current.id).concat(current.id);render();message('İçerik sıranın sonuna alındı.');});
  $('add-note').addEventListener('click',()=>{$('note-field').hidden=!$('note-field').hidden;if(!$('note-field').hidden)$('review-note').focus();});
  $('review-note').addEventListener('input',()=>{if(current)drafts[current.id]=$('review-note').value;});

  const card=$('review-card');
  function resetDrag(){drag=null;card.classList.remove('dragging');card.style.transform='';$('approve-stamp').style.opacity=0;$('reject-stamp').style.opacity=0;}
  card.addEventListener('pointerdown',e=>{
    if(busy||!current||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0)||e.target.closest('button,a,input,textarea,label'))return;
    drag={x:e.clientX,y:e.clientY,dx:0,dy:0,id:e.pointerId};
  });
  card.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;drag.dx=e.clientX-drag.x;drag.dy=e.clientY-drag.y;
    if(Math.abs(drag.dy)>22&&Math.abs(drag.dy)>Math.abs(drag.dx)*1.2){resetDrag();return;}
    if(Math.abs(drag.dx)<10)return;
    card.classList.add('dragging');if(!card.hasPointerCapture(e.pointerId))card.setPointerCapture(e.pointerId);
    card.style.transform=`translateX(${drag.dx}px) rotate(${drag.dx/27}deg)`;
    $('approve-stamp').style.opacity=drag.dx>0?Math.min(drag.dx/100,1):0;$('reject-stamp').style.opacity=drag.dx<0?Math.min(-drag.dx/100,1):0;
  });
  card.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;const {dx,dy}=drag;drag=null;card.classList.remove('dragging');
    if(Math.abs(dx)>12)suppressClickUntil=Date.now()+500;
    if(Math.abs(dx)>Math.min(100,card.offsetWidth*.23)&&Math.abs(dx)>Math.abs(dy)*1.3)decide(dx>0?'approved':'rejected');else resetDrag();
  });
  card.addEventListener('pointercancel',resetDrag);card.addEventListener('lostpointercapture',()=>{if(drag)resetDrag();});
  document.addEventListener('keydown',e=>{if(!user||busy||document.querySelector('dialog[open]')||e.target.closest('input,textarea,button,a'))return;if(e.key==='ArrowRight'){e.preventDefault();decide('approved');}if(e.key==='ArrowLeft'){e.preventDefault();decide('rejected');}});

  function openOriginal(item,index=0){
    const file=item.files[index];if(!file)return;$('original-title').textContent=item.title+(index?` · ${file.label}`:'');$('original-dimensions').textContent=`${file.width} × ${file.height} px · PNG`;
    $('original-image').src=file.src;$('original-image').alt=item.title+' '+file.label;$('original-scroll').classList.remove('actual');$('original-scroll').scrollTop=0;$('original-scroll').scrollLeft=0;
    $('original-download').href=file.src;$('original-download').download=file.name;$('original-dialog').showModal();
  }
  $('view-original').addEventListener('click',()=>{if(current)openOriginal(current);});
  $('card-image').addEventListener('click',()=>{if(current&&Date.now()>suppressClickUntil&&!busy)openOriginal(current);});
  document.querySelectorAll('[data-file-index]').forEach(button=>button.addEventListener('click',()=>{if(current)openOriginal(current,Number(button.dataset.fileIndex));}));
  $('original-close').addEventListener('click',()=>$('original-dialog').close());$('actual-size-button').addEventListener('click',()=>$('original-scroll').classList.toggle('actual'));

  function element(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;}
  function renderDecisions(){
    const list=$('decision-list');list.replaceChildren();document.querySelectorAll('[data-status]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.status===decisionFilter)));
    const filtered=R.filter(items,state,'all',decisionFilter);if(!filtered.length){list.append(element('p','sidebar-note','Bu görünümde henüz içerik yok.'));return;}
    filtered.forEach(item=>{
      const d=state[item.id],status=d?.status||'pending',entry=element('article','list-item'),imageButton=element('button','list-image'),image=element('img');
      image.src=item.preview;image.alt=item.title;image.loading='lazy';imageButton.setAttribute('aria-label',item.title+' tam boyut');imageButton.append(image);imageButton.addEventListener('click',()=>openOriginal(item));entry.append(imageButton);
      const meta=element('div','list-meta');meta.append(element('h3','',item.title),element('span','',`${typeNames[item.kind]} · R07`),element('span',`status-label ${status}`,statusNames[status]));
      if(d?.note)meta.append(element('p','',d.note));
      const controls=element('div','list-controls');[['approved','✓ Onayla'],['rejected','↺ Revize'],['pending','Geri al']].forEach(([value,label])=>{
        const button=element('button','',label);button.disabled=status===value;button.addEventListener('click',()=>{
          if(value==='pending'){history.push({id:item.id,previous:state[item.id]?{...state[item.id]}:null});state={...state};delete state[item.id];save();}
          else writeDecision(item,value,state[item.id]?.note||'');render();renderDecisions();
        });controls.append(button);
      });meta.append(controls);entry.append(meta);list.append(entry);
    });
  }
  function showDecisions(){decisionFilter='all';renderDecisions();$('decisions-dialog').showModal();}
  $('open-decisions').addEventListener('click',showDecisions);$('empty-action').addEventListener('click',()=>{if(kind==='video'){kind='all';render();}else showDecisions();});
  document.querySelectorAll('[data-status]').forEach(button=>button.addEventListener('click',()=>{decisionFilter=button.dataset.status;renderDecisions();}));
  $('decisions-close').addEventListener('click',()=>$('decisions-dialog').close());
  $('reset-button').addEventListener('click',()=>{
    if(!confirm('Yalnızca bu hesabın tarayıcıdaki demo kararları sıfırlansın mı? Bilgisayardaki görseller etkilenmez.'))return;
    state={};history=[];drafts={};save();render();renderDecisions();message('Bu hesabın demo seçimleri sıfırlandı.');
  });
  function downloadReport(){
    const report=R.exportReport(items,state,user),url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'})),link=element('a');
    link.href=url;link.download=`alpha-${user}-DEMO-kararlar-${new Date().toISOString().slice(0,10)}.json`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
    message('Demo karar dosyası indirildi. Bu dosya otomatik uygulanmaz.');
  }
  $('export-button').addEventListener('click',downloadReport);$('export-modal-button').addEventListener('click',downloadReport);
  $('help-button').addEventListener('click',()=>$('help-dialog').showModal());$('help-close').addEventListener('click',()=>$('help-dialog').close());$('help-start').addEventListener('click',()=>$('help-dialog').close());
  document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}}));
  try{const account=sessionStorage.getItem('alpha-review:session');if(['ömer','demo'].includes(account))login(account);}catch{}
})();

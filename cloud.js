(function(root){
  'use strict';
  const remote=location.origin==='https://kemalselimkoc.github.io';
  const base=remote?'https://alphaburgeronay.kubamaral.chatgpt.site/api/review':'/api/review';
  const key='alpha-review:server-session';
  let token='';try{if(remote)token=sessionStorage.getItem(key)||'';}catch{}
  function setToken(value){token=value;try{if(remote){if(value)sessionStorage.setItem(key,value);else sessionStorage.removeItem(key);}}catch{}}
  async function request(path,options={}){
    let response;
    try{response=await fetch(base+path,{credentials:remote?'omit':'same-origin',cache:'no-store',...options,headers:{'Content-Type':'application/json',...(remote&&token?{Authorization:'Bearer '+token}:{}),...(options.headers||{})}});}catch{throw Object.assign(new Error('Bağlantı yok. Karar kaydedilmedi; tekrar deneyin.'),{code:'NETWORK'});}
    let data;try{data=await response.json();}catch{throw new Error('Onay sunucusundan yanıt alınamadı.');}
    if(!response.ok){if(response.status===401)setToken('');throw Object.assign(new Error(data.error||'Kayıt tamamlanamadı.'),{code:data.code,status:response.status});}
    if(path==='/login'&&remote){if(!data.accessToken)throw new Error('Onay oturumu açılamadı.');setToken(data.accessToken);}
    if(path==='/logout')setToken('');
    return data;
  }
  root.AlphaCloud={login:password=>request('/login',{method:'POST',body:JSON.stringify({password})}),session:()=>request('/session'),logout:()=>request('/logout',{method:'POST',body:'{}'}),load:()=>request('/decisions'),save:(id,status,note,expectedVersion)=>request('/decision',{method:'POST',body:JSON.stringify({mode:'live',id,status,note,expectedVersion})})};
})(window);

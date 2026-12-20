(function(root){
  'use strict';
  const decisions=['approved','rejected'];
  function isValidDecision(value){return value&&decisions.includes(value.status)&&typeof value.note==='string'&&value.note.length<=1000&&typeof value.updatedAt==='string';}
  function clean(saved,items){
    const valid=new Set(items.map(i=>i.id));
    return Object.fromEntries(Object.entries(saved&&typeof saved==='object'&&!Array.isArray(saved)?saved:{}).filter(([id,d])=>valid.has(id)&&isValidDecision(d)));
  }
  function setDecision(state,id,status,note='',now=new Date().toISOString()){
    if(!decisions.includes(status))throw new Error('Geçersiz karar');
    return {...state,[id]:{status,note:String(note).slice(0,1000),updatedAt:now}};
  }
  function count(items,state){return items.reduce((a,i)=>{const status=state[i.id]?.status;a[status==='approved'?'approved':status==='rejected'?'rejected':'pending']++;return a;},{approved:0,rejected:0,pending:0});}
  function filter(items,state,kind='all',status='pending'){
    return items.filter(i=>(kind==='all'||i.kind===kind)&&(status==='all'||(status==='pending'?!state[i.id]:state[i.id]?.status===status)));
  }
  function exportReport(items,state,user,mode='demo'){
    return {schemaVersion:1,mode:mode==='live'?'live':'demo',simulationOnly:mode!=='live',catalogVersion:'alpha-r07',actor:user,exportedAt:new Date().toISOString(),summary:count(items,state),decisions:items.filter(i=>state[i.id]).map(i=>({id:i.id,title:i.title,kind:i.kind,revision:i.revision,...state[i.id],files:i.files.map(f=>({name:f.name,renderRelative:f.renderRelative}))})),pendingIds:items.filter(i=>!state[i.id]).map(i=>i.id)};
  }
  const api={clean,setDecision,count,filter,exportReport};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AlphaReview=api;
})(typeof window==='undefined'?globalThis:window);

const {test}=require('node:test'),assert=require('node:assert/strict'),R=require('../review.js'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../data.js'),'utf8'),context);
const catalog=JSON.parse(JSON.stringify(context.window.ALPHA_CATALOG));
test('Katalogda yalnızca son revizyon: 16 gönderi, 16 story, 4 grid; tüm orijinaller ve önizlemeler var',()=>{
  assert.equal(catalog.length,36);assert.equal(new Set(catalog.map(i=>i.id)).size,36);
  assert.equal(catalog.filter(i=>i.kind==='post').length,16);assert.equal(catalog.filter(i=>i.kind==='story').length,16);assert.equal(catalog.filter(i=>i.kind==='grid').length,4);
  for(const item of catalog){assert.equal(item.revision,'r07');assert.ok(fs.existsSync(path.join(__dirname,'..',item.preview)));assert.equal(item.files.length,item.kind==='grid'?4:1);
    for(const file of item.files){const b=fs.readFileSync(path.join(__dirname,'..',file.src));assert.equal(b.readUInt32BE(16),file.width);assert.equal(b.readUInt32BE(20),file.height);assert.ok(!file.renderRelative.includes('..'));}
  }
});
test('Kararlar bekleyen kuyruğundan çıkar, format filtresi ve sayım tutarlıdır',()=>{
  let state={};state=R.setDecision(state,catalog[0].id,'approved','Logo güzel');state=R.setDecision(state,catalog[1].id,'rejected','Daha açık zemin');
  assert.deepEqual(R.count(catalog,state),{approved:1,rejected:1,pending:34});assert.equal(R.filter(catalog,state,'post','pending').length,14);assert.equal(R.filter(catalog,state,'story','pending').length,16);
  assert.equal(R.filter(catalog,state,'all','rejected')[0].id,catalog[1].id);assert.equal(Object.keys(R.clean(state,catalog)).length,2);
  assert.throws(()=>R.setDecision(state,'x','moved'));
});
test('Eski revizyon ve bozuk tarayıcı verisi aktif kataloğa taşınmaz',()=>{
  const valid=R.setDecision({},catalog[0].id,'approved','')[catalog[0].id];const state={[catalog[0].id]:valid,'post-01-r03':valid,[catalog[1].id]:{status:'approved',note:9}};
  assert.deepEqual(Object.keys(R.clean(state,catalog)),[catalog[0].id]);assert.deepEqual(R.clean([],catalog),{});
});
test('Grid kararı panorama ile üç parçayı aynı sürümde dışa aktarır; rapor daima demo işaretlidir',()=>{
  const grid=catalog.find(i=>i.kind==='grid'),state=R.setDecision({},grid.id,'approved','Üçü de iyi');
  const report=R.exportReport(catalog,state,'demo');assert.equal(report.mode,'demo');assert.equal(report.simulationOnly,true);assert.equal(report.decisions[0].files.length,4);assert.equal(report.decisions[0].revision,'r07');assert.equal(report.pendingIds.length,35);
  assert.equal(report.decisions[0].note,'Üçü de iyi');assert.equal(report.actor,'demo');
});
test('Notlar metindir; rapor aktarım veya çalıştırılacak komut içermez',()=>{
  const state=R.setDecision({},catalog[0].id,'rejected','<img src=x onerror=alert(1)>');
  assert.equal(state[catalog[0].id].note,'<img src=x onerror=alert(1)>');assert.equal(R.setDecision({},'a','approved','x'.repeat(2000)).a.note.length,1000);
  const report=R.exportReport(catalog,state,'alpha');assert.equal(report.simulationOnly,true);assert.ok(!('execute' in report));assert.equal(report.decisions[0].files[0].renderRelative,'Gönderi/Güncel/13.png');
});

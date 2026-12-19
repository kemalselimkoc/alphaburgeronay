const {test}=require('node:test'),assert=require('node:assert/strict'),{greeting}=require('../welcome.js');
test('Selamlama cihazın yerel sabah, öğle, akşam ve gece saatine göre değişir',()=>{
  assert.equal(greeting(new Date(2026,11,21,8,30)).salutation,'Günaydın.');
  assert.equal(greeting(new Date(2026,11,21,14,0)).salutation,'İyi günler.');
  assert.equal(greeting(new Date(2026,11,21,20,30)).salutation,'İyi akşamlar.');
  assert.equal(greeting(new Date(2026,11,21,2,0)).salutation,'İyi geceler.');
});
test('Pazar gündüzünde özel selamlama vardır; akşam ve gece saatleri korunur',()=>{
  assert.equal(greeting(new Date(2026,11,20,10,0)).salutation,'Mutlu pazarlar.');
  assert.equal(greeting(new Date(2026,11,20,16,0)).salutation,'Mutlu pazarlar.');
  assert.equal(greeting(new Date(2026,11,20,20,0)).salutation,'İyi akşamlar.');
  assert.equal(greeting(new Date(2026,11,20,1,0)).salutation,'İyi geceler.');
  assert.equal(greeting(new Date(2026,11,20,10,0)).name,'Hoş geldiniz, Ömer Bey.');
});

(function(root){
  'use strict';
  function greeting(date=new Date()){
    const hour=date.getHours();
    const salutation=hour<5?'İyi geceler.':date.getDay()===0&&hour<18?'Mutlu pazarlar.':hour<12?'Günaydın.':hour<18?'İyi günler.':'İyi akşamlar.';
    return {salutation,name:'Hoş geldiniz, Ömer Bey.'};
  }
  if(typeof module==='object'&&module.exports)module.exports={greeting};else root.AlphaWelcome={greeting};
})(typeof window==='undefined'?globalThis:window);

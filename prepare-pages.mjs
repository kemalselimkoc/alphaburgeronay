import {mkdirSync,cpSync,writeFileSync} from 'node:fs';
const destination=new URL('./_site/',import.meta.url);
mkdirSync(destination,{recursive:true});
for(const name of ['index.html','app.js','cloud.js','review.js','welcome.js','data.js','styles.css','assets'])cpSync(new URL(name,import.meta.url),new URL(name,destination),{recursive:true});
writeFileSync(new URL('.nojekyll',destination),'');
console.log('GitHub Pages: yalnızca panel dosyaları ve görseller hazırlandı.');

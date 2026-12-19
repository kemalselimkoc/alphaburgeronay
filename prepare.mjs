// Geliştirme aracı: yalnızca bu demo klasörüne statik varlıkları kopyalar.
// Masaüstü veya Render klasörüne erişmez. Üretimde çalıştırılması gerekmez.
import {readFile,copyFile,mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url)),project=path.resolve(root,'..');
const series=path.join(project,'seri-07-kofte-revize'),web=path.join(project,'icerik-serisi-web');
const source=JSON.parse(await readFile(path.join(series,'manifest.json'),'utf8'));
async function copy(from,to){await mkdir(path.dirname(path.join(root,to)),{recursive:true});await copyFile(from,path.join(root,to));}
function pngDimensions(buffer){return {width:buffer.readUInt32BE(16),height:buffer.readUInt32BE(20)};}
async function file(from,to,label,renderRelative){await copy(from,to);return {src:to,name:path.basename(to),label,renderRelative,...pngDimensions(await readFile(from))};}
const titles={1:'Elde imza',2:'Tribünün yıldızı',3:'Bulutların üstünde',4:'Malzemeye yakından',5:'Spagetti / 01',6:'Spagetti / 02',7:'Spagetti / 03',8:'Spagetti / 04',9:'Penne / 01',10:'Penne / 02',11:'Penne / 03',12:'Makarnalar bir arada',13:'Köftesiyle Alfa',14:'Isırığı büyüt',15:'Spagetti / Yeni seçki',16:'Penne / Yeni seçki'};
const catalog=[],sequence=[13,14,15,16,...Array.from({length:12},(_,i)=>i+1)];
for(const kind of ['post','story'])for(const n of sequence){
  const id=String(n).padStart(2,'0'),dir=kind==='post'?'gonderiler-1080x1350':'story-1080x1920',target=kind==='post'?'posts':'stories',group=kind==='post'?'Gönderi':'Story';
  const src=source.find(i=>i.id===id),asset=await file(path.join(series,dir,id+'.png'),`assets/${target}/${id}.png`,'Orijinal',`${group}/Güncel/${id}.png`);
  const preview=`assets/previews/${target}/${id}.jpg`;await copy(path.join(web,'previews-v07',dir,id+'.jpg'),preview);
  catalog.push({id:`${kind}-${id}-r07`,code:`${kind==='post'?'P':'S'}${id}`,kind,title:titles[n]+(kind==='story'?' · Story':''),product:src.product,revision:'r07',revisionLabel:n>=13?'YENİ · R07':src.burgerMeat?'REVİZE · R07':'KONTROL EDİLDİ · R07',isNew:n>=13,width:asset.width,height:asset.height,preview,files:[asset]});
}
const grids=[['01-krem-turuncu','Krem & Turuncu'],['02-masanin-alfasi','Masanın Alfası'],['03-nane-mavi','Nane & Mavi'],['04-turuncu-krom','Turuncu & Krom']];
for(const [id,title]of grids){
  const base=path.join(series,'uclu-grid',id),dest=`assets/grids/${id}`,files=[];
  files.push(await file(path.join(base,'panorama-3240x1440.png'),`${dest}/panorama-3240x1440.png`,'Panorama',`Grid/Güncel/${id}/panorama-3240x1440.png`));
  for(const [name,label]of [['01-sol','Sol parça'],['02-orta','Orta parça'],['03-sag','Sağ parça']])files.push(await file(path.join(base,name+'.png'),`${dest}/${name}.png`,label,`Grid/Güncel/${id}/${name}.png`));
  const preview=`assets/previews/grids/${id}.jpg`;await copy(path.join(base,'onizleme.jpg'),preview);
  catalog.push({id:`grid-${id}-r07`,code:`G${id.slice(0,2)}`,kind:'grid',title,product:'mixed',revision:'r07',revisionLabel:id.startsWith('04')?'YENİ · R07':'REVİZE · R07',isNew:id.startsWith('04'),width:files[0].width,height:files[0].height,preview,files});
}
await copy(path.join(project,'logo-dosyalari','alpha-logo-koyu-yazili-seffaf-3000px.png'),'assets/logo.png');
await writeFile(path.join(root,'data.js'),'window.ALPHA_CATALOG = '+JSON.stringify(catalog,null,2)+';\n','utf8');
console.log(`${catalog.length} içerik, ${catalog.reduce((n,i)=>n+i.files.length,0)} tam boy PNG. Masaüstünde işlem yapılmadı.`);

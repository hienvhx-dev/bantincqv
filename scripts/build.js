const fs=require('fs'),out='public';
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+'/data',{recursive:true});
fs.copyFileSync('index.html',out+'/index.html');
const man=[];
for(const f of fs.existsSync('data')?fs.readdirSync('data'):[]){
  const m=f.match(/^(\d{4})-(\d{2})-(\d{2})\.xlsx$/i);
  if(!m){if(/\.xlsx?$/i.test(f))console.warn('Bo qua (ten file sai, can dang YYYY-MM-DD.xlsx):',f);continue}
  fs.copyFileSync('data/'+f,out+'/data/'+f);
  man.push({file:f,month:m[1]+'-'+m[2],date:`${m[3]}/${m[2]}/${m[1]}`});
}
man.sort((a,b)=>b.file.localeCompare(a.file));
fs.writeFileSync(out+'/manifest.json',JSON.stringify(man));
console.log('Build xong:',man.length,'file du lieu');

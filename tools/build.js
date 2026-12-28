// Usage: node tools/build.js [output.html]
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const html=read('index.html')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replace(/<script src="([\w.-]+\.js)"><\/script>/g,(_,name)=>'<script>\n'+read(name)+'\n</script>');
const out=process.argv[2]||path.join(root,'dist','WordBranch.html');
fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});
fs.writeFileSync(out,html);
console.log('Created',out);

// Read selected OOXML parts locally. No macros, relationships to remote files or formulas are executed.
async function office(file) {
  const raw=new Uint8Array(await file.arrayBuffer()), view=new DataView(raw.buffer);
  const u16=p=>view.getUint16(p,true), u32=p=>view.getUint32(p,true);
  let p=raw.length-22;
  while(p>=0 && p>=raw.length-65557 && u32(p)!==0x06054b50)p--;
  if(p<0||u32(p)!==0x06054b50)throw Error('请使用未加密的 .xlsx 或 .docx 文件。');
  const count=u16(p+10),parts=new Map(), decoder=new TextDecoder();
  p=u32(p+16);
  for(let i=0;i<count;i++){
    if(u32(p)!==0x02014b50)throw Error('压缩目录损坏。');
    const n=u16(p+28),path=decoder.decode(raw.subarray(p+46,p+46+n));
    parts.set(path,[u32(p+42),u32(p+20),u16(p+10)]);
    p+=46+n+u16(p+30)+u16(p+32);
  }
  let budget=32*1024*1024;
  async function xml(name){
    if(!parts.has(name))throw Error('未找到可读内容，请另存为 CSV。');
    const [offset,size,method]=parts.get(name);
    const start=offset+30+u16(offset+26)+u16(offset+28);
    let stream=new Blob([raw.subarray(start,start+size)]).stream();
    if(method===8)stream=stream.pipeThrough(new DecompressionStream('deflate-raw'));
    else if(method!==0)throw Error('请将文件另存为 CSV。');
    const reader=stream.getReader(),chunks=[];
    while(true){
      const {done,value}=await reader.read();if(done)break;
      budget-=value.length;if(budget<0){await reader.cancel();throw Error('文档解压后超过 32 MB。')}
      chunks.push(value);
    }
    const text=await new Blob(chunks).text();
    if(/<!DOCTYPE/i.test(text))throw Error('不支持带 DTD 的文件。');
    const doc=new DOMParser().parseFromString(text,'application/xml');
    if(doc.querySelector('parsererror'))throw Error('文档内容无法解析。');
    return doc;
  }
  const nodes=(el,tag)=>Array.from(el.getElementsByTagNameNS('*',tag));
  const txt=el=>nodes(el,'t').map(x=>x.textContent).join('');
  if(/\.docx$/i.test(file.name)){
    const doc=await xml('word/document.xml');
    const rows=nodes(doc,'tr').map(r=>nodes(r,'tc').map(txt));
    if(rows.length)return WB.table(rows);
    const lines=nodes(doc,'p').map(txt).map(s=>s.trim()).filter(Boolean);
    const numbered=[];
    for(const s of lines){
      const m=s.match(/^\d+[.、．]\s*\*?\s*([^/[(（]+).*?(?:\/[^/]+\/|\[[^\]]+\])[,， ]*(.+)$/);
      if(m&&/[\u3400-\u9fff]/.test(m[2]))numbered.push({word:m[1].trim(),meaning:m[2]});
    }
    return numbered.length?numbered:WB.parse(lines.join('\n'));
  }
  const shared=parts.has('xl/sharedStrings.xml')?nodes(await xml('xl/sharedStrings.xml'),'si').map(txt):[];
  const sheets=[...parts.keys()].filter(s=>/^xl\/worksheets\/sheet\d+\.xml$/.test(s)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
  const rows=nodes(await xml(sheets[0]),'row').map(row=>{
    const cells=[];
    for(const c of nodes(row,'c')){
      const ref=(c.getAttribute('r')||'').match(/^[A-Z]+/)?.[0];
      const col=ref?[...ref].reduce((n,ch)=>n*26+ch.charCodeAt(0)-64,0)-1:cells.length;
      if(col>255)continue;
      const v=nodes(c,'v')[0]?.textContent||'',type=c.getAttribute('t');
      cells[col]=type==='s'?shared[Number(v)]||'':type==='inlineStr'?txt(c):v;
    }
    return Array.from(cells,x=>x||'');
  });
  return WB.table(rows);
}

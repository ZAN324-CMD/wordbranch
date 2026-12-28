/* WordBranch: pure vocabulary functions, shared by browser and tests. */
const WB = (() => {
  const clean = s => String(s ?? '').trim().normalize('NFC');
  const fold = s => clean(s).toLowerCase();
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, {granularity:'grapheme'}) : null;
  const chars = s => !segmenter || /^[\x00-\x7F]+$/.test(s)
    ? Array.from(s) : Array.from(segmenter.segment(s), x => x.segment);

  // In lexicographic order a longest common prefix occurs at a neighbour.
  // Sort by grapheme sequence, not locale order (which can ignore punctuation).
  function analyze(entries) {
    const rows = entries.map((item,id) => {
      const units = chars(item.word);
      return {...item,id,units,key:units.map(fold)};
    });
    const single = rows.filter(d => !/\s/u.test(d.word));
    function common(a,b) {
      let i=0;
      if(b) while(i<a.key.length && a.key[i]===b.key[i]) i++;
      return i;
    }
    single.sort((a,b)=>{
      const p=common(a,b);
      if (p===Math.min(a.key.length,b.key.length)) return a.key.length-b.key.length;
      return a.key[p]<b.key[p] ? -1 : 1;
    });
    function finish(d,kind,length,near) {
      d.kind=kind;
      d.prefix=d.units.slice(0,length).join('');
      d.tail=d.units.slice(length).join('');
      d.last=d.units.at(-1);
      d.size=d.units.length;
      d.near=near;
      d.grade=d.level || (d.kind==='end'||d.kind==='edge' ? '辨析词':'识别词');
    }
    single.forEach((d,i)=>{
      const left=common(d,single[i-1]),right=common(d,single[i+1]);
      const p=Math.max(left,right), n=d.units.length;
      const kind=p>=n ? 'edge' : p+1===n ? 'end' : 'short';
      const near=[];
      if(p) for(let j=1;j<=5;j++) {
        for(const r of [single[i+j],single[i-j]]) if(common(d,r)===p) near.push(r.id);
      }
      finish(d,kind,Math.min(p+1,n),near.slice(0,5));
    });
    for(const d of rows){
      if(!d.kind) finish(d,'phrase',d.units.length,[]);
      delete d.key; delete d.units;
    }
    return rows;
  }

  // Parse CSV including escaped quotes and line breaks inside quoted fields.
  function csv(text,sep) {
    let fields=[],row=[],field='',quoted=false;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(quoted){
        if(c!=='"')field+=c;
        else if(text[i+1]==='"'){field+='"';i++}
        else quoted=false;
      }else if(c==='"'&&!field) quoted=true;
      else if(c===sep){row.push(field);field=''}
      else if(c==='\n'){row.push(field);fields.push(row);field='';row=[]}
      else field+=c;
    }
    if(quoted) throw Error('引号没有闭合，请检查 CSV。');
    if(field||row.length) fields.push([...row,field]);
    return fields;
  }
  const headers={
    word:['单词','词条','英文','词汇','英语','词语','原文','词头','word','term','front','english','expression','headword','text'],
    meaning:['意思','中文释义','翻译','中文','含义','释义','解释','meaning','translation','chinese','definition','back','answer','trans'],
    level:['分类','复习类别','分级','级别','类别','level','grade','priority'],
    example:['例句','例子','用法','example','sentence','usage','note','notes','备注'],
    pos:['词性','pos','part of speech'],
    ipa:['音标','phonetic','ipa','pronunciation']
  };
  const mapHeaders=keys=>Object.fromEntries(Object.entries(headers).map(([k,values])=>[k,keys.findIndex(v=>values.includes(fold(v)))]));
  function table(rows) {
    rows=rows.filter(a=>a.some(c=>clean(c)));
    if(!rows.length)return [];
    const h=mapHeaders(rows[0]);
    const hasHeader=h.word>=0 && h.meaning>=0;
    const cols=hasHeader?h:{word:0,meaning:1,level:2,example:3,pos:4,ipa:5};
    return rows.slice(hasHeader?1:0).map(row=>Object.fromEntries(
      Object.entries(cols).map(([k,n])=>[k,row[n]??''])));
  }
  function jsonRows(a) {
    if(a && !Array.isArray(a) && typeof a==='object'){
      const inner=a.words??a.entries??a.data;
      if(Array.isArray(inner)) a=inner;
      else a=Object.entries(a);
    }
    if(!Array.isArray(a))throw Error('JSON 需要词条数组或单词与释义的映射。');
    if(Array.isArray(a[0]))return table(a.filter(Array.isArray));
    return a.map(obj=>{
      if(!obj||typeof obj!=='object')return {};
      const vs=Object.values(obj);
      return Object.fromEntries(Object.entries(mapHeaders(Object.keys(obj))).map(([k,n])=>[k,vs[n]]));
    });
  }
  function parse(text,mode='auto') {
    text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();
    if(mode==='json'||(mode==='auto'&&/^[{[]/.test(text)))return jsonRows(JSON.parse(text));
    text=text.split('\n').filter(s=>!/^#(separator|html|tags|deck|notetype|columns|guid|deck column|notetype column|tags column):/i.test(s)).join('\n');
    const line=text.split('\n').find(s=>s.trim())||'';
    if(mode==='auto')mode=line.includes('\t')?'tab':/^\s*\|/.test(line)?'md':/^(?:"[^"]+"|[^\s,;，]+)[,;，]/.test(line)||/^(word|单词|英文|词条),/i.test(line)?(line.includes(';')&&!line.includes(',')?'semi':line.includes('，')&&!line.includes(',')?'cn':'csv'):'space';
    if(mode==='md')return table(text.split('\n').filter(s=>!/^[\s|:-]+$/.test(s)).map(s=>s.trim().replace(/^\||\|$/g,'').split('|')));
    if(mode==='space')return table(text.split('\n').map(s=>s.trim().split(/\s+[-—–:：]\s+|\s{2,}|\s+(?=[\u3400-\u9fff])/).reduce((a,x,i)=>i?[a[0],(a[1]?a[1]+' ':'')+x]:[x],[])).map(([x,y])=>y?[x,y]:x.replace(/^(\S+)\s+(.+)$/,'$1\t$2').split('\t')));
    return table(csv(text,({tab:'\t',semi:';',cn:'，',csv:','})[mode]||','));
  }
  function normalize(items) {
    const result=new Map();let invalid=0,merged=0;
    const grade={'重点':'重点词','辨析':'辨析词','识别':'识别词','重点词':'重点词','辨析词':'辨析词','识别词':'识别词'};
    if(items.length>50000)throw Error('每本最多 50,000 条，请拆分后导入。');
    for(const raw of items){
      const get=k=>clean(Array.isArray(raw?.[k])?raw[k].join('；'):raw?.[k]);
      const word=get('word'),meaning=get('meaning');
      if(!word||!meaning||word.length>180||meaning.length>4000||/\n/.test(word)||word==='[object Object]'||meaning==='[object Object]'){invalid++;continue}
      const level=Object.hasOwn(grade,get('level'))?grade[get('level')]:'';
      if(result.has(word)){
        const d=result.get(word);
        if(!d.senses.has(meaning))d.senses.add(meaning);
        if(level==='重点词'||!d.level)d.level=level;
        merged++;continue;
      }
      result.set(word,{word,senses:new Set([meaning]),level,example:get('example').slice(0,1500),pos:get('pos').slice(0,80),ipa:get('ipa').slice(0,150)});
    }
    const words=Array.from(result.values(),({senses,...d})=>({...d,meaning:[...senses].join('；')}));
    if(words.some(d=>d.meaning.length>4000))throw Error('合并后的释义过长，请减少重复词条。');
    return {words,invalid,merged};
  }
  return {analyze,parse,normalize,table,fold};
})();
if(typeof module!=='undefined')module.exports=WB;

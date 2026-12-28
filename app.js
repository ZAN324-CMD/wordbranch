'use strict';
const $=id=>document.getElementById(id);
const esc=t=>String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const icons={
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 cards:'M8 7h13v14H8z M5 17H3V3h13v1 M12 12h5 M12 16h3',
 repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h6M12 7v5l3 2',
 star:'M12 2l3.1 6.3 7 1-5 5 1.1 7-6.2-3.4-6.2 3.4 1.1-7-5-5 7-1z',
 stats:'M4 20v-8h3v8z M11 20V4h3v16z M18 20V9h3v11z',
 plus:'M5 12h14 M12 5v14',x:'M6 6l12 12M6 18L18 6',
 book:'M6 3h13v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M4 19q0-2 2-2h13M9 3v6l2-1 2 1V3',
 settings:'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h3m4 0h11M8 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M14 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0 M6 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
 help:'M12 22a10 10 0 1 0 0-20a10 10 0 1 0 0 20M9 9a3 3 0 1 1 5 2.2Q12 12 12 14M12 17h.1',
 upload:'M4 15v4q0 2 2 2h12q2 0 2-2v-4M12 16V3M6 9l6-6 6 6',
 moon:'M20.7 14a9 9 0 0 1-11-11A9.2 9.2 0 1 0 20.7 14z',
 menu:'M3 5h18M3 12h18M3 19h18',
 filter:'M3 4h18l-7 9v6l-4 2v-8z',
 search:'M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6',
 check:'M4 12l5 5L20 6',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',
 audio:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 eye:'M2 12Q12 -4 22 12Q12 28 2 12M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
 hide:'M3 3l18 18M9 5Q17 3 22 12l-3 4M6 7l-4 5q6 10 15 6M10 10a3 3 0 0 0 4 4',
 shuffle:'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18q4 0 6-4M14 9q2-3 5-3h2M18 3l3 3-3 3'
};
function icon(name,size=19){
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="'+icons[name]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon));
$('tree').innerHTML=`<svg viewBox="0 0 460 174" aria-hidden="true">
<g fill="none" stroke="#589e7d" stroke-width="2.2" stroke-linecap="round">
<path d="M-4 145C38 145 27 88 81 87H315M137 87C199 87 180 32 243 32H286M171 87C226 87 203 143 284 143H306"/>
<path d="M41 102Q33 89 32 73 M174 77Q194 39 169 20 M214 120Q194 148 169 151 M383 74Q424 62 429 26 M400 121Q425 101 449 115"/>
</g>
<g fill="#559c73"><path d="M35 88Q8 85 9 52Q39 62 35 88M184 54Q146 50 153 23Q181 30 184 54M200 136Q181 165 151 149Q169 130 200 136M407 63Q439 71 447 46Q425 44 407 63M422 110Q412 84 442 79Q446 99 422 110"/></g>
<g fill="#94bd65"><path d="M36 94Q30 58 58 55Q61 76 36 94M182 44Q173 15 193 8Q209 24 182 44M209 127Q186 126 181 108Q201 103 209 127M423 46Q398 24 415 10Q436 26 423 46M434 109Q456 108 461 132Q437 128 434 109"/></g>
<g fill="#74ae91"><circle cx="181" cy="87" r="5"/><circle cx="130" cy="137" r="3"/><circle cx="76" cy="37" r="4"/><circle cx="225" cy="67" r="3"/></g>
<g fill="#fffefa" stroke="#c3dfd0"><rect x="244" y="12" width="134" height="39" rx="12"/><rect x="275" y="68" width="118" height="39" rx="12"/><rect x="248" y="123" width="152" height="39" rx="12"/></g>
<rect x="62" y="64" width="91" height="46" rx="14" fill="#17664f"/>
<g font-family="Arial" font-weight="bold" font-size="20" text-anchor="middle" fill="#16644f">
<text x="107" y="94" fill="white" font-size="24">acco</text>
<text x="311" y="38">accor<tspan fill="#83918c" font-weight="400">ding</tspan></text>
<text x="334" y="94">account<tspan fill="#c47935">│</tspan></text>
<text x="324" y="149">accounta<tspan fill="#83918c" font-weight="400">nt</tspan></text></g></svg>`;
const kinds={short:'可缩短',end:'末位辨认',edge:'确认词尾',phrase:'短语'};
const titles={learn:'单词学习',review:'待复习',star:'收藏夹',stats:'学习统计'};
const grades=['重点词','辨析词','识别词'];
const storage='wordbranch-1', per=12;
let state={custom:[],current:examples[0].id,marks:{},theme:'day'},memory=false;
try{const data=JSON.parse(localStorage.getItem(storage));if(data?.custom && data.marks)state=data}
catch{memory=true}
let book,rows,view=[],section='learn',mode='全部',letter='',page=0,hide=false;
let filter={},candidate=null,deck=[],wrong=[],qi=0,graded=false;
const books=()=>[...examples,...state.custom];
function persist(){
 try{localStorage.setItem(storage,JSON.stringify(state));memory=false}
 catch{memory=true}
 $('saved').classList.toggle('error',memory);
 $('saved').textContent=memory?'未能保存，请导出备份':'数据保存在此浏览器';
 return !memory;
}
let timer;
function toast(message){
 $('toast').textContent=message;$('toast').hidden=false;
 clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3200);
}
function modal(title,html){
 $('dialogTitle').textContent=title;$('content').innerHTML=html;
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;
}
function closeBox(){$('modal').close()}
function reset(){
 mode='全部';letter='';page=0;filter={};$('search').value='';hide=false;
}
function load(id){
 book=books().find(b=>b.id===id)||examples[0];state.current=book.id;
 rows=WB.analyze(book.words);state.marks[book.id]??={};
 document.documentElement.dataset.theme=state.theme;
 section='learn';reset();persist();render();
}
const mark=d=>state.marks[book.id][d.id]||{};
const grade=d=>mark(d).level||d.grade;
const full=d=>d.kind==='edge'||d.kind==='end';
const sorted=(a,b)=>WB.fold(a.word)<WB.fold(b.word)?-1:WB.fold(a.word)>WB.fold(b.word)?1:0;
function update(d,patch){
 state.marks[book.id][d.id]={...mark(d),...patch};persist();render();
}
function glyph(d){
 if(d.kind==='short')return '<strong>'+esc(d.prefix)+'</strong><span class="suffix">'+esc(d.tail)+'</span>';
 if(d.kind==='edge')return '<span class="boundary">'+esc(d.word)+'</span>';
 if(d.kind==='end')return esc(d.word.slice(0,-d.last.length))+'<span class="last">'+esc(d.last)+'</span>';
 return esc(d.word);
}
const definition=d=>(d.pos?'<em>'+esc(d.pos)+'</em>':'')+esc(d.meaning);
function render(){
 const done=rows.filter(d=>mark(d).status===2).length;
 const pending=rows.filter(d=>mark(d).status===1).length;
 $('pending').textContent=pending||'';
 $('heading').textContent=titles[section];
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===section));
 $('books').innerHTML=books().map((b,i)=>`<button data-book="${i}" class="${b===book?'active':''}"><i>${icon('book',18)}</i><span class="name">${esc(b.name)}</span><span>${b.words.length}</span></button>`).join('');
 $('title').innerHTML='<span>'+esc(book.name)+'</span>'+icon('down',18);
 const n=rows.filter(d=>d.kind==='short').length, p=rows.filter(d=>d.kind==='phrase').length;
 $('metrics').textContent='共 '+rows.length+' 词　·　可缩短 '+n+'　·　需完整辨认 '+(rows.length-n-p)+(p?'　·　短语 '+p:'');
 const pct=Math.round(done/rows.length*100);
 $('meter').style.width=pct+'%';
 $('counts').innerHTML='<span>已掌握 '+done+' / '+rows.length+'</span><b>'+pct+'%</b>';
 const stats=section==='stats';
 for(const id of ['cards','controls','pages'])$(id).hidden=stats;
 $('stats').hidden=!stats;
 if(stats){drawStats();return}
 const options=['全部','可缩短','不可缩短','短语'];
 $('modes').innerHTML=options.map(m=>'<button data-mode="'+m+'" class="'+(m===mode?'active':'')+'">'+m+'</button>').join('');
 const starts=new Set(rows.map(d=>d.word.charAt(0).toUpperCase()));
 const letters=['',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
 if([...starts].some(c=>!/^[A-Z]$/.test(c)))letters.push('#');
 $('letters').innerHTML=letters.map(c=>`<button data-letter="${c}" class="${c===letter?'active':''}" ${c&&c!=='#'&&!starts.has(c)?'disabled':''}>${c||'全部'}</button>`).join('');
 $('filter').classList.toggle('active',Object.values(filter).some(Boolean));
 $('hide').innerHTML=icon(hide?'eye':'hide',16)+(hide?'显示释义':'隐藏释义');
 drawCards();
}
function drawCards(){
 const q=WB.fold($('search').value);
 view=rows.filter(d=>{
   const m=mark(d),w=WB.fold(d.word);
   return (section!=='star'||m.star)&&(section!=='review'||m.status===1)
    &&(!q||w.includes(q)||WB.fold(d.meaning).includes(q))
    &&(!letter||(letter==='#'?!/^[a-z]/.test(w):w.startsWith(letter.toLowerCase())))
    &&(mode==='全部'||(mode==='不可缩短'?full(d):mode===kinds[d.kind]))
    &&(!filter.status||String(m.status||0)===filter.status)
    &&(!filter.grade||grade(d)===filter.grade)
    &&(!filter.length||(filter.length==='long'?d.size>=5:d.size<5))
    &&(!filter.type||filter.type===d.kind);
 });
 if(!filter.order)view.sort(sorted);
 const max=Math.max(1,Math.ceil(view.length/per));
 page=Math.min(max-1,Math.max(0,page));
 $('result').textContent='共 '+view.length+' 个词';
 $('test').disabled=!view.length;
 $('cards').innerHTML=view.slice(page*per,page*per+per).map((d,i)=>{
   const m=mark(d);
   return `<article class="tile" data-id="${d.id}">
    <div class="row top"><span class="seq">${String(page*per+i+1).padStart(2,'0')}</span><span class="badge ${d.kind}">${kinds[d.kind]}</span>
    <button data-do="audio" aria-label="朗读" title="朗读">${icon('audio',18)}</button>
    <button data-do="star" aria-label="收藏" aria-pressed="${!!m.star}" class="${m.star?'lit':''}" title="收藏">${icon('star',18)}</button></div>
    <button class="term" data-do="detail" dir="auto">${glyph(d)}</button>
    <div class="def" dir="auto">${hide?'<button data-do="reveal">点击查看释义</button>':definition(d)}</div>
    <div class="foot"><button class="${m.status===1?'again':''}" data-do="again">${icon('repeat')}待复习</button><button class="${m.status===2?'ok':''}" data-do="ok">${icon('check')}${m.status===2?'已掌握':'掌握'}</button></div>
   </article>`;
 }).join('')||'<div class="empty">这里暂时没有符合条件的词。<button class="outline" data-page="learn">回到全部单词</button></div>';
 $('pages').innerHTML=view.length>per?`<button data-do="prev" aria-label="上一页" ${page===0?'disabled':''}>${icon('left')}</button><input type="number" id="jump" min="1" max="${max}" value="${page+1}" aria-label="跳到页码"> / ${max}<button data-do="next" aria-label="下一页" ${page===max-1?'disabled':''}>${icon('right')}</button>`:'';
}
function drawStats(){
 const count=fn=>rows.filter(fn).length;
 const bars=(label,n)=>`<div class="listline"><div class="between"><span>${label}</span><span>${n} 词</span></div><div class="bar"><div style="width:${100*n/rows.length}%"></div></div></div>`;
 $('stats').innerHTML='<div class="row">'+['未标记','待复习','已掌握'].map((s,i)=>'<div class="panel">'+s+'<b>'+count(d=>(mark(d).status||0)===i)+'</b></div>').join('')+'</div><h3>词形统计</h3>'+Object.entries(kinds).map(([k,label])=>bars(label,count(d=>d.kind===k))).join('')+'<h3>学习分级</h3>'+grades.map(g=>bars(g,count(d=>grade(d)===g))).join('')+'<p>优先使用手动分级或导入的标签。无标签时，需读到词尾的词归入辨析词，其他归入识别词。分级不代表考试频率。</p><div class="actions"><button data-do="focus" class="primary">练习不可缩短长词</button><button data-do="csv" class="outline">导出整本 CSV</button></div>';
}
function options(arr,val){
 return arr.map(([k,s])=>'<option value="'+k+'" '+(val===k?'selected':'')+'>'+esc(s)+'</option>').join('');
}
function filters(){
 modal('筛选与排序',[
 ['grade','学习分级',[['','全部级别'],...grades.map(s=>[s,s])]],
 ['status','掌握情况',[['','全部状态'],['0','未标记'],['1','待复习'],['2','已掌握']]],
 ['type','词形细分',[['','沿用当前分类'],['edge','确认词尾或大小写'],['end','末位辨认']]],
 ['length','词长',[['','不限'],['long','至少 5 个字符'],['small','1–4 个字符']]],
 ['order','顺序',[['','字母顺序'],['original','原词库顺序']]]
 ].map(([id,name,arr])=>'<label>'+name+'<select id="f-'+id+'">'+options(arr,filter[id])+'</select></label>').join('')+'<div class="actions"><button class="outline" data-do="reset">清空筛选</button><button class="primary" data-do="apply">应用</button></div>');
}
function explanation(d){
 const hint={short:'只在本词库中，看到 '+d.prefix+'… 即可区分。',edge:'这个词还是其他词的开头，或存在大小写差异。确认单词到此结束，再核对大小写。',end:'最后一个字符决定区别，注意橙色部分。',phrase:'短语按整体学习，不参与单个词的前缀计算。'}[d.kind];
 return `<div class="big" dir="auto">${glyph(d)}</div><p>${esc(d.ipa)}　${definition(d)}</p>${d.example?'<p>'+esc(d.example)+'</p>':''}<div class="panel">${esc(hint)}</div>`+
 (d.near.length?'<h3>拼写对照</h3>'+d.near.map(i=>`<div class="between listline"><b dir="auto">${glyph(rows[i])}</b><small>${esc(rows[i].meaning)}</small></div>`).join(''):'');
}
function detail(d){
 modal('单词详情',`<div data-id="${d.id}"><button class="outline" data-do="audio">${icon('audio')}朗读</button>${explanation(d)}
 <label>学习分级<select id="level">${options(grades.map(g=>[g,g]),grade(d))}</select></label>
 <div class="actions"><button class="primary" data-do="setLevel">保存分级</button></div></div>`);
}
function speak(d){
 if(!window.speechSynthesis)return toast('浏览器不支持朗读');
 const s=new SpeechSynthesisUtterance(d.word);
 s.lang=/[ぁ-ヿ]/.test(d.word)?'ja-JP':/[一-龥]/.test(d.word)?'zh-CN':'en-US';
 s.rate=.87;s.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('朗读不可用，请检查设备语音包')};
 speechSynthesis.cancel();speechSynthesis.speak(s);
}
function quiz(pool){
 if(!pool.length)return toast('当前没有可测单词，请先调整筛选。');
 const shuffled=pool.slice();
 for(let i=shuffled.length-1;i>0;i--){
  const k=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[k]]=[shuffled[k],shuffled[i]];
 }
 deck=shuffled.slice(0,10);qi=0;wrong=[];ask();
}
function ask(){
 graded=false;
 if(qi>=deck.length){
   modal('自测完成','<div class="panel"><h2>认出 '+(deck.length-wrong.length)+' / '+deck.length+' 个词</h2></div><p>'+ (wrong.length?'待复习　'+wrong.map(d=>esc(d.word)).join(' · '):'全部认出！隔天再测一次，看看还记得多少。')+'</p><div class="actions">'+(wrong.length?'<button class="primary" data-do="retry">重测错词</button>':'')+'<button class="outline" data-do="close">回到词库</button></div>');
   return;
 }
 const d=deck[qi];
 modal('随机自测　'+(qi+1)+' / '+deck.length,`<div data-id="${d.id}"><div class="empty"><div class="big" style="text-align:center" dir="auto">${esc(d.word)}</div><button data-do="audio">${icon('audio')}</button><small>回想释义，再想一个易混词或例句。</small></div><button class="primary" style="width:100%" data-do="answer">查看答案</button></div>`);
}
function rate(status){
 if(graded)return;graded=true;
 const d=deck[qi++]; if(status===1)wrong.push(d);
 update(d,{status});ask();
}
function exportBlob(name,text,type){
 const url=URL.createObjectURL(new Blob([text],{type}));
 const el=document.createElement('a');el.href=url;el.download=name;el.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
}
function csvExport(){
 const out=[['单词','释义','分级','例句','词性','音标','前缀','分类','进度','收藏'],...rows.map(d=>[d.word,d.meaning,grade(d),d.example,d.pos,d.ipa,d.prefix,kinds[d.kind],['未标记','待复习','已掌握'][mark(d).status||0],mark(d).star?'是':'否'])];
 const cell=x=>'"'+String(x??'').replace(/^[\s]*[=+@-]/,s=>"'"+s).replaceAll('"','""')+'"';
 exportBlob(book.name+'.csv','\ufeff'+out.map(r=>r.map(cell).join(',')).join('\r\n'),'text/csv');
}
function manage(){
 modal('词库与数据管理',books().map((b,i)=>`<div class="between listline"><button class="wide" data-book="${i}" style="justify-content:flex-start">${b===book?icon('check'):icon('book')}${esc(b.name)}（${b.words.length}）</button>${i>=examples.length?'<button class="danger" data-remove="'+i+'">删除</button>':'<small>示例</small>'}</div>`).join('')+
 '<div class="actions"><button class="outline" data-do="csv">导出当前词库</button><button class="primary" data-do="import">导入新词库</button></div><h3>本地数据</h3><p class="small">备份包含自建词库和全部学习记录。更换浏览器、移动离线文件或清除网站数据前请备份。</p><div class="actions"><button class="outline" data-do="backup">导出完整备份</button><button class="outline" data-do="restore">恢复备份</button></div><input id="restoreFile" type="file" accept=".json" hidden><p class="warn" id="error"></p>');
}
function restoreData(obj){
 if(obj?.format!=='wordbranch-1'||!Array.isArray(obj.custom))throw Error('请选择词枝导出的完整 JSON 备份。');
 const ids=new Set(examples.map(b=>b.id));
 const custom=obj.custom.map(b=>{
   if(!/^u[0-9a-f-]{8,50}$/.test(b.id)||ids.has(b.id)||typeof b.name!=='string'||!Array.isArray(b.words))throw Error('备份词库格式错误');
   ids.add(b.id);
   const {words}=WB.normalize(b.words);
   if(!words.length||words.length!==b.words.length)throw Error('备份中存在无效词条');
   return {id:b.id,name:b.name.slice(0,60),words};
 });
 const marks={};
 for(const b of [...examples,...custom]){
   const m=marks[b.id]={};
   for(const [k,v] of Object.entries(obj.marks?.[b.id]||{})){
     if(!/^\d+$/.test(k)||+k>=b.words.length)continue;
     m[k]={status:[1,2].includes(v.status)?v.status:0,star:!!v.star,level:grades.includes(v.level)?v.level:''};
   }
 }
 return {custom,marks,current:ids.has(obj.current)?obj.current:examples[0].id,theme:obj.theme==='night'?'night':'day'};
}
function importBox(){
 candidate=null;
 modal('导入词库',`<div class="between"><small>每行一个词条。文件在本机解析。</small><button data-do="template" style="color:var(--green)">下载模板</button></div>
 <label>词库名称<input id="bookName" maxlength="60" placeholder="例如：我的高频词"></label>
 <label>选择文件<input type="file" id="file" accept=".csv,.tsv,.txt,.json,.md,.xlsx,.docx"></label>
 <p class="small">CSV、TSV、TXT、JSON、Markdown、XLSX（首表）或 DOCX（两列表格、规则词表）。文本用 UTF-8 编码，单文件最多 10 MB。</p>
 <label>或粘贴词表<textarea id="paste" placeholder="account    账户&#10;accountant    会计&#10;according to    根据"></textarea></label>
 <label>文本格式<select id="format">${options([['auto','自动识别'],['tab','制表符 / Excel 粘贴'],['csv','逗号 CSV'],['semi','分号'],['space','空格或破折号'],['json','JSON'],['md','Markdown 表格']])}</select></label>
 <small>前两列为单词、释义。短语建议使用制表符。可选列为分级、例句、词性和音标。相同拼写合并，保留大小写。</small>
 <div id="preview"></div><p class="warn" id="error"></p>
 <div class="actions"><button class="outline" data-do="parse" id="parse">预览解析</button><button disabled class="primary" data-do="saveImport" id="saveImport">确认导入</button></div>`);
}
async function preview(){
 const btn=$('parse'), file=$('file').files[0],text=$('paste').value.trim(),fmt=$('format').value;
 btn.disabled=true;$('error').textContent='';$('saveImport').disabled=true;
 try{
   if(file?.size>10*1024*1024||text.length>10000000)throw Error('文件过大，请拆分后导入。');
   if(!text&&!file)throw Error('请选择文件或粘贴词表。');
   const data=file&&/\.(docx|xlsx)$/i.test(file.name)?await office(file):WB.parse(file?await file.text():text,fmt);
   if(btn!==$('parse') || file!==$('file').files[0] || text!==$('paste').value.trim() || fmt!==$('format').value)return;
   const {words,merged,invalid}=WB.normalize(data);
   if(!words.length)throw Error('未提取到有效词条。请核对列名、分隔符与编码。');
   candidate=words;
   $('preview').innerHTML='<div class="panel"><b>识别 '+words.length+' 词 · 合并 '+merged+' · 跳过 '+invalid+'</b>'+words.slice(0,3).map(d=>'<div class="between listline"><b>'+esc(d.word)+'</b><span>'+esc(d.meaning.slice(0,60))+'</span></div>').join('')+'</div>';
   $('saveImport').disabled=false;$('saveImport').scrollIntoView({block:'nearest'});
 }catch(e){if(btn===$('parse'))$('error').textContent=e.message}
 finally{btn.disabled=false}
}
function help(){
 modal('如何用词枝背词',`<div class="panel"><b>把相同的开头一起记</b><p>acco 同时指向三个词。看到 accor… 就能定位 according。看到 accou… 时还要往后读，看看是 account 还是 accountant。</p></div>
 <h3>读懂颜色</h3><p><b style="color:var(--green)">绿色</b>是当前词库内最短的唯一前缀，灰色仍需扫读。<b class="last">橙色末字</b>是最后一处分岔。<b class="last">竖线</b>提醒你确认词尾和大小写。短语单独记忆。</p>
 <h3>固定位置，随机检验</h3><p>每页 12 个词。点单词可看对照和修改分级。先按固定顺序学习，再隐藏释义。随机自测从当前筛选中最多抽 10 个词，没认出的会进入待复习。</p>
 <h3>使用自己的词库</h3><p>导入双列文件或粘贴文本。切换词库时重新计算前缀，筛选时保留整本的计算结果。表外词、词形变化和拼写题都需要读完整词。</p>
 <p class="small">数据仅保存在当前浏览器。朗读使用设备语音服务，部分音色可能需要网络。导出完整备份可以迁移进度。</p><button class="primary" data-do="import">导入词库</button>`);
}
function turn(p){
 page=p;drawCards();$('controls').scrollIntoView({block:'start'});
}
function switchPage(p){
 document.body.classList.remove('open');
 if(p==='quiz')return quiz(section==='stats'?rows:view);
 section=p;reset();render();window.scrollTo(0,0);
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button,[data-do]');if(!b||b.disabled)return;
 const a=b.dataset,d=rows[b.closest('[data-id]')?.dataset.id];
 if(a.book!=null){
   closeBox();document.body.classList.remove('open');load(books()[+a.book].id);window.scrollTo(0,0);return;
 }
 if(a.remove!=null){
   const target=books()[+a.remove];
   if(state.custom.includes(target)&&confirm('删除「'+target.name+'」及其学习记录？此操作不可撤销。')){
     state.custom=state.custom.filter(t=>t!==target);delete state.marks[target.id];load(state.current);manage();
   }
   return;
 }
 if(a.page)return switchPage(a.page);
 if(a.mode){mode=a.mode;filter.type='';page=0;render();return}
 if(a.letter!==undefined){letter=a.letter;page=0;render();return}
 switch(a.do){
  case 'menu':document.body.classList.toggle('open');break;
  case 'theme':state.theme=state.theme==='night'?'day':'night';document.documentElement.dataset.theme=state.theme;persist();break;
  case 'help':case 'legend':help();break;
  case 'close':closeBox();break;
  case 'next':turn(page+1);break;
  case 'prev':turn(page-1);break;
  case 'star':update(d,{star:!mark(d).star});break;
  case 'again':case 'ok':{
    const s=a.do==='ok'?2:1;update(d,{status:mark(d).status===s?0:s});break;
  }
  case 'detail':detail(d);break;
  case 'setLevel':update(d,{level:$('level').value});closeBox();break;
  case 'audio':speak(d);break;
  case 'reveal':b.parentNode.innerHTML=definition(d);break;
  case 'hide':hide=!hide;render();break;
  case 'focus':switchPage('learn');mode='不可缩短';filter.length='long';render();break;
  case 'filter':filters();break;
  case 'apply':
    for(const k of ['grade','status','type','length','order'])filter[k]=$('f-'+k).value;
    if(filter.type)mode='不可缩短';page=0;render();closeBox();break;
  case 'reset':reset();render();closeBox();break;
  case 'answer':
   modal('核对答案　'+(qi+1)+' / '+deck.length,explanation(deck[qi])+'<div class="actions"><button class="outline" data-do="wrong">没认出</button><button class="primary" data-do="correct">认出了</button></div>');break;
  case 'wrong':rate(1);break;
  case 'correct':rate(2);break;
  case 'retry':quiz(wrong);break;
  case 'manage':manage();break;
  case 'csv':csvExport();break;
  case 'backup':exportBlob('wordbranch-backup.json',JSON.stringify({format:storage,...state}),'application/json');break;
  case 'restore':$('restoreFile').click();break;
  case 'import':document.body.classList.remove('open');importBox();break;
  case 'template':exportBlob('wordbranch-template.csv','\ufeff单词,释义,分级,例句,词性,音标\r\naccount,账户,重点词,open an account,n.,\r\naccountant,会计,辨析词,,n.,\r\naccording to,根据,重点词,according to the report,phr.,','text/csv');break;
  case 'parse':preview();break;
  case 'saveImport':{
    if(!candidate)return;
    const name=$('bookName').value.trim()||'我的词库 '+(state.custom.length+1);
    const id='u'+crypto.randomUUID();
    const next={name,id,words:candidate};state.custom.push(next);closeBox();load(id);
    window.scrollTo(0,0);toast(memory?'已临时打开，浏览器空间不足，请导出备份':'已导入 '+rows.length+' 个词');candidate=null;
    break;
  }
 }
});
document.addEventListener('input',e=>{
 const id=e.target.id;
 if(id==='search'){page=0;drawCards()}
 if(['paste','file','format'].includes(id)){
   if(id==='paste')$('file').value='';
   if(id==='file'&&e.target.files[0]){
      $('paste').value='';$('bookName').value=e.target.files[0].name.replace(/\.[^.]+$/,'').slice(0,60);
   }
   candidate=null;$('preview').innerHTML='';$('saveImport').disabled=true;
 }
});
document.addEventListener('change',async e=>{
 if(e.target.id==='jump')turn(Math.floor(Number(e.target.value)||1)-1);
 if(e.target.id==='restoreFile'&&e.target.files[0]){
  try{
   const file=e.target.files[0];if(file.size>32*1024*1024)throw Error('备份超过 32 MB。');
   const restored=restoreData(JSON.parse(await file.text()));
   if(confirm('将用备份替换全部自建词库和学习记录。确定恢复？')){
     state=restored;closeBox();load(state.current);toast(memory?'仅临时恢复，请保留备份文件':'恢复成功');
   }
  }catch(err){if($('error'))$('error').textContent=err.message}
  e.target.value='';
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open')});
load(state.current);


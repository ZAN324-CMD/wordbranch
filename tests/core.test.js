const {test}=require('node:test');
const assert=require('node:assert/strict');
const WB=require('../core.js');
const words=text=>WB.normalize(WB.parse(text)).words;
test('longest neighbour, exact ending, and next letter',()=>{
 const [a,b,c]=WB.analyze(words('according\t根据\naccount\t账户\naccountant\t会计'));
 assert.deepEqual([a.prefix,b.kind,c.prefix],['accor','edge','accounta']);
 assert.deepEqual(b.near,[2]);
});
test('last letter, case, phrases and duplicates',()=>{
 const data=WB.normalize(WB.parse('IT,技术\nit,它\ncap,帽子\ncat,猫\ncat,猫科\ncat food,猫粮'));
 assert.equal(data.merged,1);
 const parsed=WB.analyze(data.words);
 assert.deepEqual(parsed.map(x=>x.kind),['edge','edge','end','end','phrase']);
 assert.equal(parsed[3].meaning,'猫；猫科');
});
test('CSV accepts BOM, quotes, reordered columns and multiline content',()=>{
 const [x]=words('\uFEFFmeaning,word,level,example\r\n"a, b",able,重点,"a ""quote""\nnext"');
 assert.equal(x.word,'able');assert.equal(x.meaning,'a, b');assert.equal(x.level,'重点词');
 assert.equal(x.example,'a "quote"\nnext');
 assert.throws(()=>words('a,"broken'));
});
test('several input formats',()=>{
 for(const input of ['词条\t含义\nword\t单词','word    单词','word — 单词','word 单词','word;单词','{"word":"单词"}','[{"term":"word","definition":"单词"}]','|英文|中文|\n|---|---|\n|word|单词|','#separator:tab\nword\t单词']){
  const [d]=words(input);assert.equal(d.word,'word');assert.equal(d.meaning,'单词');
 }
});
test('NFC, graphemes and punctuation',()=>{
 assert.equal(words('e\u0301,one\né,two').length,1);
 const [x]=WB.analyze(words('🐈‍⬛a,黑猫\n🐈‍⬛b,小猫'));
 assert.equal(x.size,2);assert.equal(x.kind,'end');
});
test('independent prefix scan agrees with optimized algorithm',()=>{
 let list=['a','at','atop','be','bee','heat','hear','IT','it'];
 for(let i=0;i<500;i++)list.push('x'+i.toString(4));
 const result=WB.analyze(list.map(word=>({word})));
 for(const [i,d] of result.entries()){
   const unique=length=>!list.some((w,j)=>j!==i&&w.toLowerCase().startsWith(d.word.slice(0,length).toLowerCase()));
   let n=1;while(n<=d.word.length&&!unique(n))n++;
   assert.equal(d.prefix,d.word.slice(0,n));
   assert.equal(d.kind,n<d.word.length?'short':n===d.word.length?'end':'edge');
 }
});

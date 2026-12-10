// REC-058: catalogue-derived histories page map, not a facsimile transcription.
// Run: node research/rec058_folio_pages.js [--csv]
const assert = require('node:assert/strict');
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const groups=[...Array.from('abcdefg',x=>[x,6]),['history-gg',8],...Array.from('hiklmnopqrst v'.replace(/ /g,''),x=>[x,6]),['x',4]];
const sigs=groups.flatMap(([g,n])=>range(1,n).flatMap(l=>['r','v'].map(s=>g+l+s)));
const nominal=[...range(1,46),...range(49,100),null,null,...range(69,232)];
const plays=[['King John',22],['Richard II',23],['1 Henry IV',26],['2 Henry IV',29],['Henry V',27],['1 Henry VI',24],['2 Henry VI',27],['3 Henry VI',26],['Richard III',32],['Henry VIII',28]].flatMap(([p,n])=>Array(n).fill(p));
const firstErrors=new Map([[37,39],[89,91],[90,92]]);
const lastErrors=new Map([[165,167],[166,168],[216,218]]);
const rows=nominal.map((n,i)=>({position:i+1,reader:i+325,signature:sigs[i],play:plays[i],nominal:n,printed:n===null?null:((i<100?firstErrors:lastErrors).get(n)??n)}));
assert.equal(sigs.length,264);assert.equal(plays.length,264);assert.equal(rows.length,264);
assert.equal(new Set(sigs).size,264);
assert.deepEqual(rows.slice(83,101).map(r=>r.signature),['g6v','history-gg1r','history-gg1v','history-gg2r','history-gg2v','history-gg3r','history-gg3v','history-gg4r','history-gg4v','history-gg5r','history-gg5v','history-gg6r','history-gg6v','history-gg7r','history-gg7v','history-gg8r','history-gg8v','h1r']);
assert.equal(rows[100].printed,69);assert.equal(rows[100].play,'Henry V');
function stats(key){
 const groups=new Map();
 for(const r of rows){const k=key(r);if(k===null)continue; if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r);}
 const histogram={};for(const g of groups.values())histogram[g.length]=(histogram[g.length]||0)+1;
 return {distinct:groups.size,histogram,ambiguousPages:[...groups.values()].filter(g=>g.length>1).reduce((s,g)=>s+g.length,0),groups};
}
const n=stats(r=>r.nominal),p=stats(r=>r.printed),q=stats(r=>r.printed===null?null:r.play+'|'+r.printed);
assert.deepEqual(n.histogram,{1:198,2:32});assert.deepEqual(p.histogram,{1:192,2:32,3:2});
assert.equal(q.distinct,256);
assert.deepEqual(range(1,232).filter(k=>!p.groups.has(k)),[37,47,48,165,166,216]);
assert.deepEqual([...p.groups].filter(([,v])=>v.length===3).map(([k])=>k),[91,92]);
assert.deepEqual(p.groups.get(69).map(r=>r.position),[67,101]);
assert.deepEqual(p.groups.get(91).map(r=>r.position),[87,89,123]);
assert.deepEqual(p.groups.get(92).map(r=>r.position),[88,90,124]);
assert.equal(p.ambiguousPages,70);
assert.equal(rows.filter(r=>r.printed===null).length,2);
if(process.argv.includes('--csv')){
 console.log('position,reader,signature,play,nominal,printed');
 for(const r of rows)console.log([r.position,r.reader,r.signature,r.play,r.nominal??'',r.printed??''].join(','));
}else{
 console.log(JSON.stringify({pages:rows.length,nominal:{distinct:n.distinct,histogram:n.histogram},printed:{distinct:p.distinct,histogram:p.histogram,ambiguousPages:p.ambiguousPages},playAndPrinted:{distinct:q.distinct,histogram:q.histogram},missing:range(1,232).filter(k=>!p.groups.has(k)),examples:[69,91,92].map(k=>[k,p.groups.get(k)])},null,2));
}

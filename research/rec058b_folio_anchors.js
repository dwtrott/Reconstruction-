// REC-058B: manually verified Bodleian transcription markers; positions and signatures are inherited REC-058 model coordinates, not new facsimile observations.
// Run: node research/rec058b_folio_anchors.js
function audit(){
 const rows=[
 {play:"2 Henry IV",label:91,position:87,signature:"history-gg2r",pdfIndex:49},
 {play:"2 Henry IV",label:92,position:88,signature:"history-gg2v",pdfIndex:52},
 {play:"2 Henry IV",label:91,position:89,signature:"history-gg3r",pdfIndex:56},
 {play:"2 Henry IV",label:92,position:90,signature:"history-gg3v",pdfIndex:59},
 {play:"Henry V",label:91,position:123,signature:"i6r",pdfIndex:71},
 {play:"Henry V",label:92,position:124,signature:"i6v",pdfIndex:74}];
 const check=(b)=>{if(!b)throw Error("assertion failed")};
 const groups=(f)=>{const m=new Map();for(const row of rows){const k=f(row);if(!m.has(k))m.set(k,[]);m.get(k).push(row)}return [...m.values()]};
 const result={};
 for(const [name,f] of [["number",r=>r.label],["play_number",r=>r.play+"|"+r.label],["physical",r=>r.signature],["pdf_locator",r=>r.play+"|"+r.pdfIndex]]){
 const g=groups(f);result[name]={keys:g.length,lost:rows.length-g.length,maxMultiplicity:Math.max(...g.map(a=>a.length)),collisionPairs:g.reduce((s,a)=>s+a.length*(a.length-1)/2,0)};
 }
 check(result.number.keys===2&&result.number.lost===4&&result.number.collisionPairs===6);
 check(result.play_number.keys===4&&result.play_number.lost===2&&result.play_number.collisionPairs===2);
 check(result.physical.keys===6&&result.pdf_locator.keys===6);
 check(groups(r=>r.label).every(g=>g.length===3&&g[1].position-g[0].position===2&&g[2].position-g[0].position===36));
 return {rows,result,additionalFixedBits:{number:Math.ceil(Math.log2(result.number.maxMultiplicity)),play_number:Math.ceil(Math.log2(result.play_number.maxMultiplicity))}};
}
console.log(JSON.stringify(audit(),null,2));

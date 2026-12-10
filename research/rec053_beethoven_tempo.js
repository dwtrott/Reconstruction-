// REC-053: Caecilia (1827), p. 158, facsimile in Chailly booklet p. 16;
// comparator: Noorduin (2016), Appendix I p. 298. See accompanying note.
function audit(){
 const rows=[
 ["I opening",88,2,88,2],
 ["II scherzo",116,4,116,6],
 ["II trio",116,4,116,4],
 ["III adagio",60,2,60,2],
 ["III andante",63,2,63,2],
 ["IV opening fanfare",96,6,66,6],
 ["IV allegro ma non troppo",88,2,88,2],
 ["IV allegro assai",80,4,80,4],
 ["IV Turkish march",84,3,84,6],
 ["IV andante maestoso",72,4,72,4],
 ["IV adagio divoto",60,4,60,4],
 ["IV allegro energico",84,6,84,6],
 ["IV allegro ma non tanto",120,4,120,4],
 ["IV prestissimo",132,4,132,4],
 ["IV maestoso",60,2,60,2]
 ];
 // Units are eighth notes per click. Target is the 2016 appendix branch
 // choosing 66 for the fanfare and 116 half for the disputed trio.
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const offsets=rows.map(([name,b,u,t,v])=>t*v/u-b);
 const ratios=rows.map(([name,b,u,t,v])=>t*v/(b*u));
 const changed=rows.filter(([name,b,u,t,v])=>b!==t||u!==v);
 const lo=Math.min(...offsets),hi=Math.max(...offsets);
 const midpoint=(lo+hi)/2, error=(hi-lo)/2;
 const maxerr=c=>Math.max(...offsets.map(x=>Math.abs(x-c)));
 assert(rows.length===15&&changed.length===3,"crosswalk size");
 assert(lo===-30&&hi===84&&midpoint===27&&error===57&&maxerr(midpoint)===57,"offset certificate");
 assert(Math.min(...ratios)===11/16&&Math.max(...ratios)===2,"ratio extrema");
 assert(maxerr(-12)===96,"illustrative negative offset");
 const retain96=offsets.map((v,i)=>i===5?0:v);
 assert(Math.min(...retain96)===0&&Math.max(...retain96)===84,"alternate branch");
 const sec=(b,u,eighthsPerBar)=>6000*eighthsPerBar/(b*u);
 const durations=changed.map(([name,b,u,t,v])=>({name,printedQPM:b*u/2,targetQPM:t*v/2,printed100Bars:sec(b,u,6),target100Bars:sec(t,v,6)}));
 const trio=[{b:116,u:4},{b:160,u:4},{b:116,u:8}].map(({b,u})=>({b,u,bars100:sec(b,u,8)}));
 assert(sec(96,6,6)===62.5&&sec(160,4,8)===75,"duration controls");
 return {rows:rows.length,changed:changed.length,offsets,lo,hi,midpoint,error,minus12error:maxerr(-12),retain96:{midpoint:42,error:42},scale:{factor:43/32,error:21/32},durations,trio};
}
console.log(JSON.stringify(audit(), null, 2));

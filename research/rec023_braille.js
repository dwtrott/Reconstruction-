'use strict';
// Run: node research/rec023_braille.js
function audit(){
  const assert=(condition,message)=>{if(!condition)throw Error(message)};
  // Louis Braille, 1829, pp. 29–32; a,b,c,d dots; f,g horizontal dashes.
  const first=["a","ab","ac","acd","ad","abc","abcd","abd","bc","bcd"];
  const fifth=["f","fg","fb","fbd","fd","ag","acg","cg","c","cd"];
  const labels=["a","é/è","i","o","u/ou","an","in/un","on","eu","oi","b/p","d/t","g/q","j/ch","v/f","z/s","l","m","n/gn","r"];
  const codes=[...first,...fifth];
  const top=s=>s.replace(/[bdg]/g,""), bottom=s=>s.replace(/[acf]/g,"");
  const T=[...new Set(codes.map(top))], B=[...new Set(codes.map(bottom))];
  assert(T.length===4&&B.length===5,"row alphabets");
  for(const t of T)for(const b of B)assert(codes.filter(s=>top(s)===t&&bottom(s)===b).length===1,"Cartesian product");
  const merge=s=>[...new Set(s.replace("f","ac").replace("g","bd"))].sort().join("");
  const erase=s=>s.replace(/[fg]/g,"");
  function groups(input,names,transform){
    const m=new Map();
    input.forEach((s,i)=>{const key=transform(s);if(!m.has(key))m.set(key,[]);m.get(key).push(names[i])});
    const g=[...m.values()];
    return {distinct:g.length,singletons:g.filter(a=>a.length===1).length,collidingPairs:g.reduce((n,a)=>n+a.length*(a.length-1)/2,0),groups:[...m]};
  }
  const scenarios={intact:groups(codes,labels,s=>s),eraseDashes:groups(codes,labels,erase),mergeDashes:groups(codes,labels,merge),eraseTop:groups(codes,labels,bottom),eraseBottom:groups(codes,labels,top)};
  const expected=[[20,20,0],[16,12,4],[12,6,11],[5,0,30],[4,0,40]];
  Object.values(scenarios).forEach((v,i)=>assert([v.distinct,v.singletons,v.collidingPairs].join()===expected[i].join(),"scenario "+i));
  const corrupt=[...codes];corrupt[8]="ac";corrupt[9]="acd";
  const page29html=groups(corrupt,labels,s=>s);
  assert(page29html.distinct===18&&page29html.collidingPairs===2,"HTML discrepancy");
  const distances=[0,0,0];
  for(let i=0;i<20;i++)for(let j=i+1;j<20;j++)distances[Number(top(codes[i])!==top(codes[j]))+Number(bottom(codes[i])!==bottom(codes[j]))]++;
  assert(distances.join()==="0,70,120","pairwise row distance");
  const digits=fifth.map((_,i)=>String((i+1)%10));
  const digitDamage={erase:groups(fifth,digits,erase),merge:groups(fifth,digits,merge),prefixPayload:groups(first,digits,erase)};
  assert(digitDamage.erase.distinct===8&&digitDamage.merge.distinct===8&&digitDamage.prefixPayload.distinct===10,"digit comparisons");
  return {T,B,scenarios,page29html,distances,digitDamage};
}
console.log(JSON.stringify(audit(), null, 2));

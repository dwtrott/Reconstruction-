// REC-097 — retrospective cartouche transfer audit. Run: node research/rec097_cartouches.js
function audit(){
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  // Source: Champollion, Lettre (1822), pp. 8–10, plate I 22,24,25,28.
  // Analytical units, not a modern Egyptological sign catalogue. Single reed and double reed distinguished.
  const data={
    Ptolemy:[["square","P"],["hemisphere","T"],["flower","O"],["lion","L"],["M-unit","M"],["double-reed","AI"],["curved-stroke","S"]],
    Cleopatra:[["quarter-circle","K"],["lion","L"],["single-reed","E"],["flower","O"],["square","P"],["bird","A"],["hand","T"],["mouth","R"],["bird","A"]],
    Alexander:[["bird","A"],["lion","L"],["ring-vase","K"],["curved-stroke","S"],["single-reed","E"],["water","N"],["hand","T"],["mouth","R"],["paired-sceptres","S"]]
  };
  const fit=names=>{const m=new Map();for(const n of names)for(const [s,v] of data[n]){assert(!m.has(s)||m.get(s)===v,"inconsistent shape");m.set(s,v)}return m};
  const predict=(train,test)=>{const m=fit(train);const out=data[test].map(([s])=>m.get(s)||"?");return {pattern:out.join(" "),covered:out.filter(x=>x!=="?").length,total:out.length,errors:out.filter((x,i)=>x!=="?"&&x!==data[test][i][1]).length}};
  const seed=fit(["Ptolemy","Cleopatra"]),all=fit(Object.keys(data));
  const cv=Object.fromEntries(Object.keys(data).map(n=>[n,predict(Object.keys(data).filter(x=>x!==n),n)]));
  const ablation={PtolemyOnly:predict(["Ptolemy"],"Alexander"),CleopatraOnly:predict(["Cleopatra"],"Alexander"),both:predict(["Ptolemy","Cleopatra"],"Alexander")};
  const types=[...seed.keys()].filter(s=>data.Ptolemy.some(([x])=>x===s)&&data.Cleopatra.some(([x])=>x===s));
  const labels=[...new Set(seed.values()),"N"];
  let candidates=0,oneNovel=0,distinctOld=0,template=0;
  for(const x of labels)for(const y of labels)for(const z of labels){
    candidates++;
    if([x,y,z].filter(v=>v==="N").length===1){oneNovel++;if(new Set([x,y,z]).size===3)distinctOld++}
    if(x==="K"&&y==="N"&&z==="S")template++;
  }
  assert(seed.size===12&&new Set(seed.values()).size===11,"seed count");
  assert(all.size===15&&new Set(all.values()).size===12,"extended count");
  assert(types.length===3&&types.every(x=>["square","flower","lion"].includes(x)),"shared types");
  assert(ablation.PtolemyOnly.covered===2&&ablation.CleopatraOnly.covered===5&&ablation.both.covered===6,"ablation");
  assert(ablation.both.pattern==="A L ? S E ? T R ?","pattern");
  assert(cv.Ptolemy.covered===4&&cv.Cleopatra.covered===8&&cv.Alexander.covered===6,"leave-one-out");
  assert(Object.values(cv).every(x=>x.errors===0),"conditional mapping errors");
  assert(candidates===1728&&oneNovel===363&&distinctOld===330&&template===1,"completion counts");
  return {data,seedTypes:seed.size,seedValues:new Set(seed.values()).size,extendedTypes:all.size,extendedValues:new Set(all.values()).size,sharedTypes:types,ablation,leaveOneOut:cv,candidates,oneNovel,distinctOld,template};
}
console.log(JSON.stringify(audit(),null,2));

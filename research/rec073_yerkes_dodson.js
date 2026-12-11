// REC-073: table 15 and independently read last nonzero training block / last observed block.
// Sources: https://www.yorku.ca/pclassic/Yerkes/Law/ (tables 3–15, fig. 5).
// Run: node research/rec073_yerkes_dodson.js
const rows = [
 // set, stimulus, printed trial scores (negative = marked +), detail last-error days,
 // last observed days, printed group mean (negative = marked +)
 ['I',125,[150,-200,-200,-200],[15,20,20,20],[18,20,20,20],-187],
 ['I',300,[80,90,80,70],[8,9,8,7],[11,12,11,10],80],
 ['I',500,[150,130,140,200],[15,13,14,20],[18,16,17,23],155],
 ['II',135,[40,70,150,70],[4,7,15,7],[7,10,18,10],82.5],
 ['II',195,[80,70,60,50],[8,7,6,5],[11,10,9,8],65],
 ['II',255,[30,50,40,80],[3,5,4,8],[6,8,7,11],50],
 ['II',375,[30,90,50,50],[3,9,5,5],[6,12,8,8],55],
 ['II',420,[40,50,30,50],[4,5,3,5],[7,8,6,8],42.5],
 ['III',135,[-300,210],[30,21],[30,24],255],
 ['III',195,[130,110],[13,11],[16,14],120],
 ['III',255,[160,150],[16,15],[19,18],155],
 ['III',375,[160,230],[16,23],[19,26],195],
];
const assert = (ok,msg) => { if(!ok) throw Error(msg); };
const mean = a => a.reduce((s,x)=>s+x,0)/a.length;
let n=0,censored=0;
for(const [set,s,values,last,stop,printed] of rows){
 for(let i=0;i<values.length;i++){
  n++; censored+= +(values[i]<0);
  assert(Math.abs(values[i])===10*last[i], 'last nonzero '+set+s);
  assert(stop[i]-last[i]===(values[i]<0?0:3),'confirmation '+set+s);
 }
 const lower=mean(values.map(Math.abs));
 assert(lower===Math.abs(printed)||(set==='I'&&s===125&&lower===187.5&&printed===-187),'mean '+set+s);
}
assert(n===40&&censored===4,'counts');
const get=(set,s)=>rows.find(r=>r[0]===set&&r[1]===s)[2];
const score=(set,s,cap=Infinity)=>mean(get(set,s).map(v=>{
 assert(v>=0||cap<=-v,'unknown uncapped score');
 return Math.min(Math.abs(v),cap);
}));
const lower=(set,s)=>mean(get(set,s).map(Math.abs));
const levels=[135,195,255,375];
const gaps=levels.map(s=>lower('III',s)-lower('II',s));
assert(JSON.stringify(gaps)==='[172.5,55,105,140]','gaps');
const easy=score('II',375)-score('II',195);
const hard=score('III',375)-score('III',195);
assert(easy===-10&&hard===75&&hard-easy===85,'interaction');
// For additive model a(set)+b(stimulus), optimal uniform cell error = gap range/4.
// Construct predictions using centered gap and symmetric corrections.
function additiveWitness(xs){
 const ds=xs.map(s=>lower('III',s)-lower('II',s));
 const c=(Math.min(...ds)+Math.max(...ds))/2;
 const errors=xs.flatMap((s,i)=>{
   const e=(ds[i]-c)/2;
   const b=lower('II',s)+e;
   return [Math.abs(b-lower('II',s)),Math.abs(b+c-lower('III',s))];
 });
 const bound=(Math.max(...ds)-Math.min(...ds))/4;
 assert(Math.max(...errors)===bound,'sharp witness');
 return bound;
}
assert(additiveWitness(levels.slice(1))===21.25,'complete-cell bound');
assert(additiveWitness(levels)===29.375,'relaxed censor-bound witness');
// Capped outcomes: for all integer caps 111..300, opposite signs survive.
// Analytic proof: easy endpoints all <=90; for hard, both 375 scores >=160,
// while 195 scores are 110 and 130; one strict difference for any cap >110.
for(let cap=111;cap<=300;cap++){
 assert(score('II',375,cap)<score('II',195,cap),'easy cap');
 assert(score('III',375,cap)>score('III',195,cap),'hard cap');
}
const at200=rows.map(([set,s])=>[set,s,score(set,s,200)]);
assert(JSON.stringify(at200.map(r=>r[2]))==='[187.5,80,155,82.5,65,50,55,42.5,200,120,155,180]','200 cap');
console.log({n,censored,gaps,easy,hard,interaction:hard-easy,completeBound:21.25,relaxedBound:29.375,at200});

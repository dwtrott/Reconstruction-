// REC-044C: source page locations and caveats in companion note.
// No dependencies other than Node assert.
const assert=require('node:assert/strict');
const branches=[{name:'p24 prose',c:23,p:148,e:3825},{name:'p75 table',c:23,p:151,e:3935}];
const later=[{c:20.7,p:126,e:3625},{c:19.6,p:121,e:3590}];
for(const x of branches){
  const [y,z]=later;
  for(const k of ['c','p','e']) assert(x[k]>y[k]&&y[k]>z[k]);
  assert(z.e*x.c>x.e*z.c && z.p*x.c<x.p*z.c);
  console.log(x.name,Object.fromEntries(['c','p','e'].map(k=>[k,100*(z[k]/x[k]-1)])),
    {energyPerCent:100*(z.e*x.c/(x.e*z.c)-1),proteinPerCent:100*(z.p*x.c/(x.p*z.c)-1)});
}
// old factors, exact tenths of kcal
assert.equal(41*(151+459)+93*154,39332);
// bounds scaled by 20: macro rounding ±1/2 and energy rounding ±2.5.
const lo=2*39332-(41+41+93),hi=2*39332+(41+41+93);
assert.equal(lo,78489);assert.equal(hi,78839);
assert(lo<=3935*20+50 && hi>=3935*20-50);
assert(lo>3825*20+50);
// robust direction: costs in hundredths of cent, quantities in half units
assert(7175*2250>7875*1965);
assert(243*2350<295*1955);
// printed item costs, cents; order follows Tables 5 and 7.
const s159={meat:[14,5,20,24,14,12,12,20],fish:[15,40],otherAnimal:[5,20,36,22],
 cereals:[5,8,17,36,25,10,26,10],sugar:[22],vegetables:[9,4,15,2,6,12],fruit:[7,7,10]};
const s161={meat:[12,14,20,18,15,25,28],fish:[10,9],otherAnimal:[2,51,51,31],
 cereals:[8,52,12,20,14,5,5],sugar:[33],vegetables:[5,5,5,2,22,5],fruit:[7,3,3]};
const sum=a=>a.reduce((x,y)=>x+y,0);
function totals(s){return [sum([...s.meat,...s.fish,...s.otherAnimal]),sum([...s.cereals,...s.sugar,...s.vegetables,...s.fruit])]}
assert.deepEqual(totals(s159),[259,231]);
assert.deepEqual(totals(s161),[286,206]);
assert.equal(sum(totals(s159)),490);assert.equal(sum(totals(s161)),492);
assert.equal(Math.round(490*10/30),163);assert.equal(Math.round(492*10/34),145);
assert.equal(Math.round(493*10/34),145);
console.log('All assertions passed; candidate item totals 490 and 492–493 cents.');

// REC-065: source transcription audit; no physical or experimental model.
function audit(){
  // All currents in 10^-13 A (0.01 of the later table's displayed unit).
  const scan=[830,700,650,160,140,520,270,140,200,50,3,70,40,110,30,620];
  const text=[...scan]; text[15]=20;
  const rank=(v,i)=>1+v.filter(x=>x>v[i]).length;
  const pairs=[[240,230],[830,830],[160,160],[520,520],[270,270],[200,200],[110,110]];
  const assert=(v,m)=>{if(!v)throw Error(m)};
  assert(pairs.filter(([a,b])=>a===b).length===6,"exact matches");
  assert(pairs.every(([a,b])=>Math.abs(a-b)<=10),"closed rounding overlap");
  assert(rank(scan,15)===4 && rank(text,15)===15,"rank shift");
  assert(scan[15]===31*text[15],"factor");
  // Weight interval from group [665,675], separate [695,705], [645,655].
  // At w, weighted mean interval = [645+50w,655+50w].
  const range=(a,b)=>[(665-(b+5))/(a-b),(675-(b-5))/(a-b)];
  const real=range(700,650), alternate=range(790,650);
  assert(real[0]===.2&&real[1]===.6,"valid weight range");
  assert(Math.abs(alternate[0]-1/14)<1e-12&&Math.abs(alternate[1]-3/14)<1e-12,"alternate range");
  assert((696+646)/2===671,"equal weight interior witness");
  assert((785+645)/2>675,"alternate excludes equal weight");
  assert(20+5<620-5,"digit conflict beyond rounding");
  return {pairs, rankScan:rank(scan,15),rankText:rank(text,15),factor:scan[15]/text[15],real,alternate,scan,text};
}
console.log(JSON.stringify(audit(), null, 2));

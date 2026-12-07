// REC-014; run with node research/rec014_eaton.js
function audit(){
  // Counts and mean durations in months, Eaton section VII.
  const n=[213,71,413,178], t=[54,137,42,80];
  const sum=(a)=>a.reduce((x,y)=>x+y,0);
  const weighted=(ns,ts)=>sum(ns.map((v,i)=>v*ts[i]))/sum(ns);
  const men=weighted(n.slice(0,2),t.slice(0,2)), women=weighted(n.slice(2),t.slice(2));
  const all=weighted(n,t)/12;
  const fromPublishedSexMeans=weighted([284,591],[73,53])/12;
  const excludeMaleProxy=weighted([213,413,178],[54,42,80])/12;
  const maleProxyShare=71/284;
  const maleIncrease=men/54-1;
  const wageLong=(20*10.74+51*8.10)/71;
  const assert=(b,msg)=>{if(!b)throw Error(msg)};
  assert(sum(n)===875,"total records");
  assert(sum([20,22,7,12,10])===71,"Table XVII");
  assert(4*(213*54+71*137)===299*284,"exact male mean");
  assert(100*sum(n.map((v,i)=>v*t[i]))===503*875*12,"exact pooled mean");
  // Even giving all subgroup means half-month rounding tolerance, male mean
  // lower bound exceeds the upper bound of published 73-month mean.
  assert(2*(213*54+71*137)-284 > 147*284,"male rounding disjoint");
  // 4.96 rounded to hundredth: upper 4.965 = 993/200 years.
  assert(200*(2*sum(n.map((v,i)=>v*t[i]))-875)>993*2*875*12,"all rounding disjoint");
  assert(fromPublishedSexMeans.toFixed(2)==="4.96","published sex mean pathway");
  assert(wageLong.toFixed(2)==="8.84","Table XIX wage positive control");
  return {n,t,men,women,all,fromPublishedSexMeans,excludeMaleProxy,maleProxyShare,maleIncrease,wageLong,menRounding:[men-.5,men+.5],allRounding:[all-.5/12,all+.5/12],salmonEmployerReturnFraction:1025/5000};
}
console.log(JSON.stringify(audit(), null, 2));

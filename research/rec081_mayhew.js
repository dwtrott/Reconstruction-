// REC-081 — Mayhew count audit. Run: node research/rec081_mayhew.js
// Historical inputs and provenance: REC-081-mayhew-coster-counts.md.
function audit(){
  const eq=(a,b)=>{if(a!==b)throw Error(`${a} != ${b}`)};
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const markets=[3500,4000,1000,250,100], additions=[1000,1000,2000];
  const channels={unc_pdf_text:{subtotal:9350,workers:11403,people:34209},victorian_london:{subtotal:9350,workers:11403,people:34209},gutenberg:{subtotal:8850,workers:11403,people:28506},tufts:{subtotal:8850}};
  const m=sum(markets), extra=sum(additions);
  eq(m,8850);eq(extra,4000);eq(channels.unc_pdf_text.subtotal-m,500);
  eq(m+extra,12850);eq(channels.unc_pdf_text.subtotal+extra,13350);
  const stalls=3801, eligible=stalls*2/3, workers=eligible*3, people=workers*5/2;
  eq(eligible,2534);eq(workers,7602);eq(people,19005);
  eq(stalls*3,11403);eq(11403*3,34209);eq(11403*5/2,28507.5);
  eq(34209/people,1.8);
  const route=[[9,28,5,7],[37,50,4,14],[90,153,30,40],[75,52,23,15]];
  const totals=route.map(sum);eq(totals.join(","),"49,105,313,165");
  const columns=route[0].map((_,j)=>sum(route.map(x=>x[j])));
  eq(columns.join(","),"211,283,62,76");eq(sum(columns),632);
  const food=sum(columns.slice(0,3));eq(food,556);
  const city=8000, remainder=city-632;
  const bounds=[food,(food+remainder)].map(x=>x*15/2);
  eq(bounds.join(","),"4170,59430");
  // Explicit overlap witnesses: five sets of market attendees, assuming a common frame.
  const nested=markets.map(n=>new Set(Array.from({length:n},(_,i)=>i)));
  let offset=0; const disjoint=markets.map(n=>{const a=new Set(Array.from({length:n},(_,i)=>i+offset));offset+=n;return a});
  const union=sets=>new Set(sets.flatMap(s=>[...s])).size;
  eq(union(nested),4000);eq(union(disjoint),8850);
  // Interpolate by moving individual incidences to unused IDs: every intermediate union size possible.
  const unionBounds=[union(nested)+extra,union(disjoint)+extra];
  eq(unionBounds.join(","),"8000,12850");
  eq(12850-12000,850);
  return {markets,channels,marketSum:m,arithmeticPlusExtras:m+extra,third:{eligible,workers,people},route,columns,routeDensity:632/46,fishFruitShare:494/632,foodShare:food/632,cityFamilyBounds:bounds,conditionalMarketWorkerBounds:unionBounds,conditionalMarketFamilyBounds:unionBounds.map(x=>x*5/2),requiredMobilePerStationary:[30000,40000].map(x=>x/(eligible*2.5)-1)};
}
console.log(JSON.stringify(audit(), null, 2));

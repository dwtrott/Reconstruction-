// REC-004: source Foote (1856), pp. 382–383. Each row: control shade, control sun, treatment shade, treatment sun (F).
// Run: node research/rec004_foote.js
function audit() {
  const groups = {
    density:[[75,80,75,80],[76,82,78,95],[80,82,80,100],[83,86,82,105],[84,88,85,110]],
    humidity:[[75,75,75,75],[78,88,78,90],[82,102,82,106],[82,104,82,110],[82,105,82,114],[88,108,92,120]],
    carbonDioxide:[[80,90,80,90],[81,94,84,100],[80,99,84,110],[81,100,85,120]]
  };
  const assert=(v,msg)=>{if(!v)throw Error(msg)};
  let output={};
  for(const [name,rows] of Object.entries(groups)){
    const contrast=rows.map(([a,b,c,d])=>(d-c)-(b-a));
    output[name]={contrast,finalRaw:rows.at(-1)[3]-rows.at(-1)[1],finalAdjusted:contrast.at(-1),roundingOnly:contrast.map(x=>[x-2,x+2])};
  }
  assert(JSON.stringify(output.density.contrast)==="[0,11,18,20,21]","density");
  assert(JSON.stringify(output.humidity.contrast)==="[0,2,4,6,9,8]","humidity");
  assert(JSON.stringify(output.carbonDioxide.contrast)==="[0,3,7,16]","CO2");
  const air=groups.carbonDioxide.map(([a,b])=>b-a);
  const co2=groups.carbonDioxide.map(([a,b,c,d])=>d-c);
  // C=1, normalized interval length=1 (e.g. 2.5 min). P is heat input per normalized interval.
  function witness(x,p){
    return x.slice(1).map((end,i)=>{
      const start=x[i], mid=(start+end)/2, k=(p-(end-start))/mid;
      assert(k>0,"positive loss");
      assert(Math.abs(start+p-k*mid-end)<1e-10,"energy balance");
      assert(Math.abs((start+p-k*start/2)/(1+k/2)-end)<1e-10,"forward prediction");
      return k;
    });
  }
  output.witnesses=[11,12,15].map(p=>{
    const a=witness(air,12), b=witness(co2,p);
    assert(b.every((k,i)=>k<a[i]),"CO2 lower effective loss");
    return {airInput:12,co2Input:p,airLoss:a,co2Loss:b};
  });
  return output;
}
console.log(JSON.stringify(audit(),null,2));

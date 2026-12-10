// REC-049: exact integer audit; run with node research/rec049_galton_ox.js
function audit() {
 const q=[1074,1109,1126,1148,1162,1174,1181,1188,1197,1207,1214,1219,1225,1230,1236,1243,1254,1267,1293];
 const dev=[-133,-98,-81,-59,-45,-33,-26,-19,-10,0,7,12,18,23,29,36,47,52,86];
 const normal=[-90,-70,-57,-46,-37,-29,-21,-14,-7,0,7,14,21,29,37,46,57,70,90];
 const excess=[43,28,24,13,8,4,5,5,3,0,0,-2,-3,-6,-8,-10,-10,-18,-4];
 const check=(x,m)=>{if(!x)throw Error(m)};
 const discrepancies=q.flatMap((x,i)=>x-1207!==dev[i]?[{percentile:(i+1)*5,value:x,printed:dev[i],calculated:x-1207}]:[]);
 check(discrepancies.length===1&&discrepancies[0].percentile===90,"deviations");
 check(dev.every((d,i)=>Math.abs(d)-Math.abs(normal[i])===excess[i]),"excess");
 const midpointSum=q.filter((_,i)=>i%2===0).reduce((a,b)=>a+b,0);
 check(midpointSum===11962,"Hooker");
 // Wallis (2014), Fig. 1: ranks 266–355, inclusive.
 const counts=[5,9,7,6,3,3,8,5,3,8,8,4,5,9,2,2,0,1,0,2];
 const segment=counts.flatMap((c,i)=>Array(c).fill(1180+i));
 check(segment.length===90&&segment[353-266]===1197&&segment[355-266]===1199,"segment");
 check(segment[307-266]===1187&&segment[306-266]===1186,"threshold");
 const sum=a=>a.reduce((x,y)=>x+y,0);
 const witnesses=[1208,1199].map(fill=>{
  const a=[...Array(265).fill(1162),...segment,...Array(38).fill(fill),...Array(197).fill(1208),...Array(197).fill(1236)];
  check(a.length===787,"length");
  const delta=787*1197-sum(a);
  // Maintain all fixed ranks and monotonicity; distribute downward correction over first 196 values, or upward over last 196.
  if(delta<0){const k=Math.floor(-delta/196),r=(-delta)%196;for(let i=0;i<196;i++)a[i]-=k+(i<r?1:0)}
  else {const k=Math.floor(delta/196),r=delta%196;for(let i=591;i<787;i++)a[i]+=k+(i>=787-r?1:0)}
  check(a.every((x,i)=>x>0&&(i===0||x>=a[i-1])),"monotonic");
  check(a[196]===1162&&a[393]===1208&&a[590]===1236,"quartiles");
  check(segment.every((x,i)=>a[265+i]===x),"segment retained");
  check(sum(a)===787*1197,"exact mean");
  const closer=a.filter(x=>Math.abs(x-1197)<11).length;
  check(closer===(fill===1208?49:87),"endpoint");
  return {closer,mean:sum(a)/787,median:a[393],min:a[0],max:a.at(-1),under:a.filter(x=>x<1197).length,over:a.filter(x=>x>1197).length};
 });
 return {discrepancies,midpointMean:midpointSum/10,worksheetCount:segment.length,witnesses,closerPercent:[49/787*100,87/787*100],overPercentAll800:434/800*100};
}
console.log(JSON.stringify(audit(), null, 2));

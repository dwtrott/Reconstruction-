// REC-027. Primary data: Herschel (1800), Phil. Trans. 90, pp. 285–290.
// DOI 10.1098/rstl.1800.0015. Transcribed from BHL facsimile.
function audit(){
 const data=[
  {id:"R05a",page:285,exposed:[1],ids:[1,2,3],rows:[[45,45,44],[49,45,44],[51,44.75,44],[50.25,43.75,43.5]],reported:6.5},
  {id:"R05swap",page:286,exposed:[2],ids:[2,3,1],rows:[[44,44,45],[47,44,45],[46.75,44,45],[46.75,44,45]],reported:2.75},
  {id:"R10",page:286,exposed:[1],ids:[1,2,3],rows:[[46,46,45.75],[50,46.5,46],[51.75,46.75,46.25],[52.25,47,46.75]],reported:5.25},
  {id:"R15",page:287,exposed:[1],ids:[1,2,3],rows:[[48.25,48.25,47.75],[51.5,48.375,47.875]],reported:3.125},
  {id:"V10",page:287,exposed:[1,2],ids:[1,2,3],rows:[[48,48,47.75],[48,48,47.75],[48,47.5,47],[48.5,47.5,47],[48,48,47.75]]},
  {id:"Vedge",page:288,exposed:[1,2],ids:[1,2,3],rows:[[48,48,47.75],[48.5,48,47.75],[48.75,48.5,47.75],[49,48.5,47.75]]},
  {id:"Rfull",page:288,exposed:[1],ids:[1,2,3],rows:[[48.5,48.5,48],[55.5,48.5,48],[55.5,48.5,48]],reported:7},
  {id:"Redge",page:289,exposed:[1],ids:[1,2,3],rows:[[48.5,48.5,48],[55.5,48.5,48],[57,49,48.5]],reported:8},
  {id:"R025",page:289,exposed:[1],ids:[1,2,3],rows:[[57,49,48.5],[58.5,49.75,49],[59,50.25,49.75],[59,50,49.5]],reported:9,baseline:"Redge"},
  {id:"R05b",page:290,exposed:[1],ids:[1,2,3],rows:[[50.5,50.5,50],[57.75,50,49.5],[58.5,50,49.5],[58.75,50,49.5]],reported:8.75}
 ];
 const assert=(x,msg)=>{if(!x)throw Error(msg)};
 const results=data.map(d=>{
  const b=data.find(x=>x.id===d.baseline)||d;
  const baseline=b.rows[0],last=d.rows.at(-1), delta=last.map((x,i)=>x-baseline[i]);
  const diff=d.exposed.map(e=>d.ids.filter(i=>!d.exposed.includes(i)).map(c=>delta[d.ids.indexOf(e)]-delta[d.ids.indexOf(c)]));
  return {id:d.id,delta,diff,reported:d.reported};
 });
 const first=results.slice(0,4);
 assert(first.every(r=>r.diff[0].includes(r.reported)),"first four");
 assert(results.slice(6).every(r=>r.diff[0].includes(r.reported)),"later four");
 const min=Math.min(...first.flatMap(r=>r.diff.flat()));
 assert(min===2.75,"minimum");
 // Independent corner check for four endpoint readings, at epsilon=1/8 degree.
 const corners=n=>Array.from({length:2**n},(_,i)=>Array.from({length:n},(_,j)=>((i>>j)&1)?1:-1));
 const pert=(v,n,eps)=>corners(n).map(s=>v+eps*s.reduce((a,b)=>a+b,0));
 const bounds=(v,n,eps)=>[Math.min(...pert(v,n,eps)),Math.max(...pert(v,n,eps))];
 const gap=results[8].diff[0][0]-results[9].diff[0][0];
 assert(gap===0.25,"peak gap");
 assert(bounds(gap,8,1/32)[0]===0,"tie threshold");
 assert(bounds(min,4,1/8)[0]===2.25,"positive lower bound");
 const violet=data[4];const maxV=Math.max(...violet.rows.flatMap(r=>[0,1].map(i=>(r[i]-r[2])-(violet.rows[0][i]-violet.rows[0][2]))));
 assert(maxV===1.25,"violet transient");
 return {readings:data.reduce((n,d)=>n+3*d.rows.length,0),tables:data.length,results,minimumFirstFour:min,firstFourAtEps1over8:bounds(min,4,1/8),peakGap:gap,peakGapAtEps1over8:bounds(gap,8,1/8),violetTransient:maxV};
}
console.log(JSON.stringify(audit(), null, 2));

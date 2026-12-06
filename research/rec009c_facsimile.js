// REC-009C: direct facsimile transcription of selected blocks, Ebbinghaus 1885 pp.95,97,100.
// Run node research/rec009c_facsimile.js
function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
 const cols=a=>a[0].map((_,i)=>mean(a.map(r=>r[i])));
 const a=[[1095,625,594,501,49.6],[1195,821,780,415,37.4],[1133,669,636,497,47.4],[1153,687,653,500,46.8],[1134,626,595,539,51.4],[1075,620,589,486,49.1],[1138,704,669,469,44.5],[1078,565,537,541,54.5],[1205,770,731,474,42.3],[1104,723,687,417,40.9],[886,644,612,274,34.2],[958,591,562,396,45.4],[1046,739,702,344,35.8],[1122,790,750,372,35.9],[1100,609,579,521,51.3],[1269,709,674,595,50]];
 const b=[[889,650,239,29],[824,537,287,37.8],[897,593,304,36.5],[825,599,226,29.7],[854,562,292,37],[863,761,122,14.9],[742,433,309,45.6],[907,653,254,30.1]];
 const c=[[1246,922,324,27.9],[1334,1097,237,19],[1293,939,354,21],[1401,988,413,31.4],[1214,992,222,19.7],[1299,1045,254,20.9],[1358,1047,311,24.4],[1305,881,424,34.8]];
 const ma=cols(a), mb=cols(b), mc=cols(c);
 const roundMatch=(x,y,t)=>Math.abs(x-y)<=t+1e-9;
 assert(a.every(r=>r[0]-r[2]===r[3]),"one-hour deltas");
 assert(ma.slice(0,4).every((v,i)=>roundMatch(v,[1106,681,647,459][i],.5)),"one-hour means");
 assert(ma[4]-.05>44.2+.05,"disjoint rounding intervals");
 const q=(l,d,h)=>100*d/(l-h);
 // Candidates replace just one of L, WL, delta, Q. Integer time and exact printed delta identity.
 const candidates=[[883,761,122,14.9],[863,741,122,14.9],[863,761,102,14.9]];
 const scored=candidates.map(row=>{
 const means=cols(b.map((r,i)=>i===5?row:r));
 return {row,means,deltaOK:row[0]-row[1]===row[2],qComputed:q(row[0],row[2],63.75),
 qOK:roundMatch(q(row[0],row[2],63.75),row[3],.05),
 meansOK:means.every((v,i)=>roundMatch(v,[853,599,254,32.6][i],i===3?.05:.5))};
 });
 assert(scored.filter(r=>r.deltaOK&&r.qOK&&r.meansOK).length===1&&scored[0].qOK&&scored[0].meansOK,"unique nominal repair");
 // Allow each constituent and printed mean half a second of rounding: distance <=1 s.
 assert(Math.abs(mb[0]-853)>1,"printed mean incompatible even with rounding");
 assert(c.every(r=>r[0]-r[1]===r[2]),"six-day deltas");
 assert(mc.slice(0,3).every((v,i)=>roundMatch(v,[1306,989,317][i],.5)),"six-day time means");
 assert(roundMatch(mc[3],24.9,.05),"six-day printed Q mean");
 const cq=q(1293,354,85);
 const cqmin=100*(354-.5)/(1293+.5-85),cqmax=100*(354+.5)/(1293-.5-85);
 assert(cqmin>21.05,"six-day incompatibility");
 const qChange=(29.3-21)/26;
 return {oneHour:{means:ma,pooled:100*ma[3]/(ma[0]-85),roundingGap:ma[4]-.05-44.25},oneDay:{printedMeans:mb,candidates:scored,adjustedMeanChange:(q(883,122,63.75)-q(863,102,63.75))/26},sixDay:{means:mc,computedQ:cq,roundingInterval:[cqmin,cqmax],hypotheticalGroupMean:mc[3]+(29.3-21)/8,hypotheticalOverallMean:25.373076923076923+qChange}};
}
console.log(JSON.stringify(audit(),null,2));

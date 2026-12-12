// REC-096. No dependencies. Run: node research/rec096_exhibition.js
function audit(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const sum=a=>a.reduce((x,y)=>x+y,0);
 // Illustrated London Almanack for 1852, PDF pages 9-10 (1-based), printed p71 and continuation.
 const printed=[734782,1133116,1314176,1023435,1155240,841107];
 const ends=[734782,1815019+52879,2930177+sum([67170,68496,58382,57849]),4205509,5222861+68542+69346,6063986];
 const derived=ends.map((v,i)=>v-(ends[i-1]||0));
 assert(derived.slice(0,5).every((v,i)=>v===printed[i]),"first five months");
 assert(sum(printed)===6201856 && sum(derived)===6063986,"grand totals");
 assert(derived[5]===703237 && printed[5]-derived[5]===137870,"October residual");
 const crossWeek=[68542,69346,59071,64298,31951,29640];
 const lastWeek=[107815,109915,109760,90813,46913,53061];
 assert(sum(crossWeek)===322848 && sum(lastWeek)===518277,"week totals");
 assert(5222861+sum(crossWeek)+sum(lastWeek)===6063986,"end cumulative");
 assert(sum(crossWeek.slice(2))+sum(lastWeek)===derived[5],"independent October daily total");
 assert(sum(crossWeek)+sum(lastWeek)-printed[5]===18,"cross-month candidate");
 const july=[[57042,4628,61670,12,2852,2,0],[63385,2577,65962,12,3169,5,0],[54206,3849,58055,12,2710,6,0],[59160,2332,61492,12,2958,0,0],[25167,4900,30067,30,3145,17,6],[6359,4822,11181,60,1589,15,0]];
 const pence=(l,s,d)=>240*l+12*s+d;
 for(const [p,t,a,fee,l,s,d] of july){assert(p+t===a,"daily attendance");assert(p*fee===pence(l,s,d),"daily receipts");}
 assert(sum(july.map(r=>r[0]))===265319 && sum(july.map(r=>r[1]))===23108 && sum(july.map(r=>r[2]))===288427,"July weekly counts");
 assert(sum(july.map(r=>pence(...r.slice(4))))===pence(16425,5,6),"July weekly receipts");
 // Secondary modern price-class breakdown, Victorian Web, versus contemporary 1862 catalogue.
 const paid=[1042,245389,579579,4439419];
 assert(sum(paid)===5265429 && sum(paid)+773766===6039195,"later total");
 assert(sum(paid)+773776===6039205,"modern variant");
 const headline=6039195;
 assert(ends[5]-headline===24791,"remaining cross-source discrepancy");
 const dates=[]; for(let d=Date.UTC(1851,4,1);d<=Date.UTC(1851,9,11);d+=86400000)if(new Date(d).getUTCDay()!==0)dates.push(d);
 assert(dates.length===141,"public calendar");
 return {printed,derived,printedTotal:sum(printed),dailyTableTotal:sum(derived),octoberExcess:printed[5]-derived[5],crossWeekHypothesisResidual:18,remainingHeadlineDifference:24791,julyPaid:265319,julyTicket:23108,julyReceiptsPence:pence(16425,5,6),paidTotal:sum(paid),modernVariantExcess:10,publicDays:dates.length};
}
console.log(JSON.stringify(audit(), null, 2));

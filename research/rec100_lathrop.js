// REC-100: textual-source audit. See accompanying report for provenance and caveats.
function verify(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 const sum=a=>a.reduce((s,x)=>s+x,0);
 const lathrop=[[1891,1021,469],[1892,1108,321],[1893,1156,380],[1894,1455,396]];
 const modern=[[1891,1021,409],[1892,1108,321],[1893,1156,380],[1894,1455,606]];
 const monthly=[[1667,457,111,40,2275],[1946,443,86,40,2515],[2016,431,79,40,2566],[1563,397,69,40,2069],[1228,400,61,40,1729],[959,366,65,40,1430],[970,352,83,40,1445],[1058,367,78,40,1543],[1047,401,98,40,1586],[1090,421,92,40,1643],[1367,434,70,12,1883],[1677,433,69,12,2211]];
 const change=[lathrop[3][1]-lathrop[2][1],lathrop[3][2]-lathrop[2][2]];
 assert(change[0]===299&&change[1]===16,"prose checksum");
 assert(modern[3][2]-modern[2][2]===226,"modern discrepancy");
 const residuals=monthly.map(x=>x[4]-sum(x.slice(0,4)));
 assert(residuals.slice(0,11).every(x=>x===0)&&residuals[11]===20,"monthly closure");
 const dec=monthly[11];
 const repairs=dec.map((_,i)=>dec.map((v,j)=>j===i?v+(i===4?-20:20):v));
 assert(repairs.every(x=>x[4]===sum(x.slice(0,4))),"five conditional repairs");
 const peak=monthly[2], trough=monthly[5];
 assert(peak[4]===Math.max(...monthly.map(x=>x[4]))&&trough[4]===Math.min(...monthly.map(x=>x[4])),"peak/trough");
 assert(repairs.every(x=>x[4]<peak[4]&&x[4]>trough[4]),"robust extrema");
 const nat=[1457,727,299,202,183,135,116,80,53,61,53,41,40,37,28,23];
 assert(sum(nat)===3535&&3563-sum(nat)===28&&5651-3563===2088,"nativity closure");
 const state=[777,269,212,106], essay=[727,299,202,116];
 assert(sum(state)-sum(essay)===20&&state.map((v,i)=>v-essay[i]).join(",")==="50,-30,10,-10","partially offsetting source disagreements");
 assert(4636+1002===5638,"state OCR grand totals");
 return {change, maleGrowth:change[0]/1156, femaleGrowth:change[1]/380,maleShareOfNet:299/315, totalGrowth:315/1536, residuals, repairs, peakIncrease:(peak[4]-trough[4])/trough[4],maleShareSeasonalContrast:(peak[0]-trough[0])/(peak[4]-trough[4]), reportedMonthlyMean:sum(monthly.map(x=>x[4]))/12,componentMonthlyMean:sum(monthly.map(x=>sum(x.slice(0,4))))/12, nativityResidual:28, countryDelta:state.map((v,i)=>v-essay[i])};
}
console.log(JSON.stringify(verify(), null, 2));

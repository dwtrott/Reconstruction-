// REC-006. Source locations and evidence tiers in REC-006-1816-frost-reconciliation.md.
// Dates without explicit frost notes are UNKNOWN, not negatives.
// NH, CT, NC dates are secondary-source mediated, not original manuscript readings.
function audit() {
 const rows=[
 [20,74,84],[21,62,68],[22,50.75,74],[23,63,80],[24,72,78],[25,74,82],[26,76,84],[27,68,74],[28,52.5,70],[29,52,72],[30,54,72],[31,66,80]];
 const frost={Jefferson:[22,29],Robbins:[22,28],Plumer:[21],Moravian:[22]};
 const direct=frost.Jefferson.map(d=>rows.find(x=>x[0]===d));
 const threshold=32;
 const recall=direct.filter(x=>x[1]<=threshold).length;
 const ranked=rows.slice().sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
 const minGaps=direct.map(x=>x[1]-threshold);
 const match=(a,b,t)=>a.filter(x=>b.some(y=>Math.abs(x-y)<=t)).length;
 const output={n:rows.length,amMinimum:Math.min(...rows.map(x=>x[1])),frostReported:direct,thresholdDetected:recall,thresholdTotal:direct.length,rankedColdDays:ranked,minGaps,vaDrop20to22:rows[0][1]-rows[2][1],nhDrop20to22:72-38,vaDrop27to29:rows[7][1]-rows[9][1],exactCT:match(frost.Jefferson,frost.Robbins,0),nearCT:match(frost.Jefferson,frost.Robbins,1),nhNear:match(frost.Jefferson,frost.Plumer,1),ncExact:match(frost.Jefferson,frost.Moravian,0)};
 if(rows.length!==12||new Set(rows.map(x=>x[0])).size!==12||recall!==0||output.amMinimum!==50.75||minGaps[0]!==18.75||minGaps[1]!==20||output.vaDrop20to22!==23.25||output.nhDrop20to22!==34||output.vaDrop27to29!==16||output.exactCT!==1||output.nearCT!==2||output.nhNear!==1||output.ncExact!==1||ranked.slice(0,3).join(",")!=="22,29,28")throw Error("audit failed");
 return output;
}
console.log(JSON.stringify(audit(),null,2));

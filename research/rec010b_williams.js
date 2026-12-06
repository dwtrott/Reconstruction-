'use strict';
// REC-010B: hand-entered explicit paired entries, Williams 1793 pp. 92,94.
// Each tuple: journal date/time, surface water F, reported bottom in fathoms.
// No-bottom attempts are separate, not exact depths.
const C=[["Jul09 08",47,40],["Jul10 08",51,45],["Jul11 08",53,56],["Jul11 18",54,75],["Jul13 08",53,42],["Jul13 20",54,40],["Jul13 22",53,35],["Jul14 08",56,38],["Jul14 12",61,60],["Jul15 17",53,13]];
const D=[["Jul25 18",53,42],["Jul25 midnight",60,32],["Jul26 03",53,32],["Jul26 16",62,50],["Jul27 03",54,35],["Jul27 16",54,28],["Jul27 20",59,40],["Jul27 22",55,30],["Jul28 01",56,32],["Jul28 06",61,43],["Jul28 12",60,36],["Jul28 20",64,65],["Jul29 04",63,57],["Jul29 22",64,45],["Jul30 20",68,56],["Jul31 03",68,63]];
const noBottom=[["C","Jul12 20",55,110],["D","Jul24 18",57,80]];
function pairs(rows){let c=0,d=0,t=0;for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){const z=(rows[i][1]-rows[j][1])*(rows[i][2]-rows[j][2]);if(z>0)c++;else if(z<0)d++;else t++;}return {c,d,t,concordance:c/(c+d)}}
function repeatedInputBound(rows,x,y){let best={input:null,min:null,max:null,bound:0};for(const k of new Set(rows.map(r=>r[x]))){const v=rows.filter(r=>r[x]===k).map(r=>r[y]);const min=Math.min(...v),max=Math.max(...v);if((max-min)/2>best.bound)best={input:k,min,max,bound:(max-min)/2};}return best;}
function audit(){const results={C:pairs(C),D:pairs(D),pooled:pairs([...C,...D]),C_depth_from_T:repeatedInputBound(C,1,2),C_T_from_depth:repeatedInputBound(C,2,1),D_T_from_depth:repeatedInputBound(D,2,1)};function check(ok){if(!ok)throw Error('audit assertion failed');}
check(C.length===10&&D.length===16&&noBottom.length===2);
check(results.C.c===22&&results.C.d===15&&results.C.t===8);
check(results.D.c===93&&results.D.d===19&&results.D.t===8);
check(results.pooled.c===194&&results.pooled.d===96&&results.pooled.t===35);
check(results.C_depth_from_T.input===53&&results.C_depth_from_T.bound===21.5);
check(results.C_T_from_depth.bound===3.5&&results.D_T_from_depth.bound===3.5);
return results;}
if(typeof module!=='undefined')module.exports={C,D,noBottom,pairs,repeatedInputBound,audit};
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(audit(),null,2));

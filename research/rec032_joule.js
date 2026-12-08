// REC-032: Joule 1850, pp. 73–74, Tables III and IV.
// Temperatures in thousandths of a Fahrenheit degree. Columns:
// water initial, final, printed gain; apparatus initial, final, printed loss.
// Signed losses: negative values mean apparatus warmed.
const III=[
[47714,50777,3063,70495,50778,19717],[48127,51113,2986,70518,51147,19371],[48453,51430,2977,70642,51452,19190],[47543,50598,3055,70674,50684,19990],[44981,48449,3468,70901,48468,22433],[45289,48701,3412,70769,48657,22112],[45087,48497,3410,70504,48494,22010],[46375,49614,3239,70678,49662,21016],[47671,50832,3161,71500,50873,20627],[47693,50801,3108,70878,50821,20057],[48728,51714,2986,70947,51714,19233],[47240,50414,3174,71006,50392,20614],[48324,51345,3021,70939,51362,19577],[49079,51905,2826,70332,51937,18395],[49635,52490,2855,71012,52504,18508],[47207,50282,3075,70265,50263,20002],[46227,49402,3175,69877,49314,20563],[46053,49296,3243,70367,49258,21109],[45733,48981,3248,70068,49001,21067],[47170,50317,3147,70741,50332,20409]];
const IV=[
[50558,50556,-2,50565,50589,-24],[49228,49232,4,49239,49254,-15],[48095,48106,11,48034,48099,-65],[47416,47425,9,47384,47429,-45],[47484,47532,48,48103,47782,321],[47429,47439,10,47703,47610,93],[47624,47637,13,47870,47790,80],[47705,47712,7,47915,47859,56],[47685,47702,17,47891,47837,54],[48733,48793,60,49498,49112,386],[49689,49694,5,49946,49842,104],[48191,48168,-23,47972,48134,-162],[48101,48119,18,48310,48254,56],[49413,49390,-23,49249,49413,-164],[49243,49241,-2,49343,49318,25],[49103,49103,0,49172,49172,0],[46991,46902,-89,46204,46923,-719],[46801,46814,13,47139,46953,186],[46624,46624,0,46652,46652,0],[46266,46158,-108,45369,46167,-798]];
function audit(){
 const check=(p,m)=>{if(!p)throw Error(m)};
 const sum=(t,j)=>t.reduce((s,r)=>s+r[j],0);
 for(const t of [III,IV])for(const r of t)check(r[1]-r[0]===r[2]&&r[3]-r[4]===r[5],"printed difference");
 const G=sum(III,2), L=sum(III,5), g=sum(IV,2), l=sum(IV,5), C=143430;
 check(G===62629&&L===406000&&g===-32&&l===-631,"printed means");
 const raw=C*G/L, adjusted=C*(G-g)/(L-l), cor=21.41-52;
 check(adjusted.toFixed(2)==="22102.27"&&(adjusted+cor).toFixed(2)==="22071.68","printed capacities");
 const loo=IV.map((r,i)=>C*(G/20-(g-r[2])/19)/(L/20-(l-r[5])/19));
 // Exact signed residual numerators, common positive denominator L;
 // for any nonempty retained control subset sign(sum) determines direction.
 const residual=IV.map(r=>BigInt(L)*BigInt(r[2])-BigInt(G)*BigInt(r[5]));
 const total=residual.reduce((a,b)=>a+b,0n);
 const ranks=Array.from({length:20},(_,i)=>i).sort((i,j)=>residual[i]>residual[j]?-1:residual[i]<residual[j]?1:0);
 let s=total,k=0;
 while(s>0n){s-=residual[ranks[k++]]}
 check(k===4,"minimum deletions");
 // Independently enumerate every subset deleting at most four rows.
 const counts=[];
 for(let d=0;d<=4;d++){
   let tested=0,reversals=0;
   function visit(start,left,removed){
     if(left===0){tested++;if(total-removed<=0n)reversals++;return}
     for(let i=start;i<=20-left;i++)visit(i+1,left-1,removed+residual[i]);
   }
   visit(0,d,0n);counts.push({d,tested,reversals});
 }
 check(counts.slice(0,4).every(x=>x.reversals===0)&&counts[4].reversals>0,"enumeration");
 return {raw,adjusted,operating:adjusted+cor,relativeChange:100*(adjusted/raw-1),looMin:Math.min(...loo),looMax:Math.max(...loo),noWettingEquivalent:773.762*(adjusted+cor)/(raw+cor),minDeletions:k,witness:ranks.slice(0,k).map(i=>i+1),counts};
}
console.log(JSON.stringify(audit(),null,2));

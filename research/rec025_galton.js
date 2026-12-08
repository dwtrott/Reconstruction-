// REC-025: Galton 1880, pp. 309–313. Run: node research/rec025_galton.js
// 1 broad simultaneous coverage, 0 explicit restriction, null not coded.
// Not measured scores, and not the same people across independently sorted axes.
const ranks=["highest","first suboctile","first octile","first quartile","middlemost","last quartile","last octile","last suboctile","lowest"];
const A=[null,1,0,1,1,0,1,null,0], B=[null,null,0,1,0,0,null,0,0];
function reversals(a){return a.flatMap((x,i)=>x===0?a.flatMap((y,j)=>j>i&&y===1?[[ranks[i],ranks[j]]]:[]):[])}
const av=reversals(A), bv=reversals(B);
const strict=A.slice(); strict[6]=null;
const counts=Array.from({length:101},(_,n)=>n).filter(n=>88<=100-n&&94>100-n);
if(av.length!==4||bv.length!==1||reversals(strict).length!==2||counts.join(",")!=="7,8,9,10,11,12")throw Error("audit");
console.log(JSON.stringify({A:av,B:bv,A_without_dark_glass:reversals(strict),conditional_color_absence_counts:counts},null,2));

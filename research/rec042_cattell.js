// REC-042: Table XXXVIII, Cattell, Mind 11 (1886), p. 532.
 // Source: https://psychclassics.yorku.ca/Cattell/Time/table38.JPG
 // Rows in order: B second observer R,R'; C second observer R,R';
 // B sound-key R,R'; C sound-key R,R'. Units: milliseconds.
const names=["Blue","Green","Red","Black","Yellow","Pink","Violet","Gray","Brown","Orange"];
const rows=[[551,535,503,641,574,614,621,568,641,669],[530,539,491,618,563,615,613,586,630,659],[633,663,638,589,660,714,688,860,978,910],[643,658,658,583,656,699,659,841,990,876],[443,433,492,473,481,503,552,447,532,584],[438,440,504,464,490,485,568,426,515,566],[518,539,576,515,588,614,603,714,625,718],[515,532,559,505,575,578,611,697,603,730]];
const sum=a=>a.reduce((s,v)=>s+v,0);
const assert=(c)=>{if(!c)throw Error("assertion failed")};
const means10=rows.map(sum);
const gaps5=rows.map(a=>sum(a.slice(5))-sum(a.slice(0,5)));
assert(JSON.stringify(means10)===JSON.stringify([5917,5844,7333,7263,4940,4896,6010,5905]));
assert(JSON.stringify(gaps5)===JSON.stringify([309,362,967,867,296,224,538,533]));
// Exact integer numerators for familiarity contrasts, each divided by five.
const comparisons=[[0,4],[2,6],[1,5],[3,7]].map(([i,j])=>{
 const d=rows[i].map((x,k)=>x-rows[j][k]);
 const lo=Math.min(...d),hi=Math.max(...d);
 let reversals=0;
 for(let a=0;a<10;a++)for(let b=a+1;b<10;b++)
 if((rows[i][a]-rows[i][b])*(rows[j][a]-rows[j][b])<0)reversals++;
 return {i,j,d,lo,hi,offset:(hi+lo)/2,minimax:(hi-lo)/2,reversals};
});
assert(JSON.stringify(comparisons.map(x=>[x.minimax,x.reversals]))===JSON.stringify([[78.5,9],[145.5,4],[86.5,16],[169.5,6]]));
const rawPooled=[(gaps5[0]+gaps5[4])/10,(gaps5[2]+gaps5[6])/10];
const correctedPooled=[(gaps5[1]+gaps5[5])/10,(gaps5[3]+gaps5[7])/10];
assert(rawPooled[0]===60.5&&rawPooled[1]===150.5);
assert(correctedPooled[0]===58.6&&correctedPooled[1]===140);
console.log(JSON.stringify({names,means:means10.map(x=>x/10),gaps:gaps5.map(x=>x/5),rawPooled,correctedPooled,comparisons},null,2));

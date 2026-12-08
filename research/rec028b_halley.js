// REC-028B. Node.js, no dependencies. Source: Halley 1693 pp.600-603.
const assert = (b,m) => {if(!b) throw Error(m)};
const L=[0,1000,855,798,760,732,710,692,680,670,661,653,646,640,634,628,622,616,610,604,598,592,586,579,573,567,560,553,546,539,531,523,515,507,499,490,481,472,463,454,445,436,427,417,407,397,387,377,367,357,346,335,324,313,302,292,282,272,262,252,242,232,222,212,202,192,182,172,162,152,142,131,120,109,98,88,78,68,58,49,41,34,28,23,20];
const sum=a=>a.reduce((s,x)=>s+x,0);
const blocks=[5547,4584,4270,3964,3604,3178,2709,2194,1694,1204,692,253];
assert(blocks.every((x,i)=>x===sum(L.slice(1+i*7,8+i*7))),'blocks');
assert(sum(L)+107===34000,'total');
assert(sum(L.slice(1,18))===11997 && sum(L.slice(57))+107===3950 && sum(L.slice(18,57))===18053,'prose totals');
const soa=L.slice();soa[14]=624;
assert(sum(soa.slice(8,15))===4574 && soa[14]<soa[15],'SOA anomaly');
const ages=[1,5,10,15,20,25,30,35,40,45,50,55,60,65,70];
const printed=[1028,1340,1344,1333,1278,1227,1172,1112,1057,991,921,851,760,654,532];
const D=200n*50n**83n;
// Scaled inverse intervals for T = sum_{j=85}^{100} L_j (50/53)^{j-84}.
const weight=j=>53n**BigInt(84-j)*50n**BigInt(j-1);
const intervals=ages.map((x,i)=>{
  let b=0n;for(let j=x+1;j<=84;j++)b+=200n*BigInt(L[j])*weight(j);
  const w=BigInt(L[x])*weight(x),p=BigInt(printed[i]);
  return {x,lo:(2n*p-1n)*w-b,hi:(2n*p+1n)*w-b};
});
const low=[...Array(11).fill(7),...Array(5).fill(6)];
const high=[...Array(5).fill(20),7,...Array(10).fill(0)];
const td=53n**16n;
const tailN=a=>a.reduce((s,y,i)=>s+BigInt(y)*50n**BigInt(i+1)*53n**BigInt(15-i),0n);
assert(sum(low)===107&&sum(high)===107,'tail mass');
const tlo=tailN(low),thi=tailN(high);
const hits=intervals.filter(r=>r.lo*td<=thi*D&&r.hi*td>=tlo*D).map(r=>r.x);
assert(JSON.stringify(hits)==='[1,10]','compatible rows');
const maxSet=intervals.map(r=>({t:r.lo,ages:intervals.filter(s=>s.lo<=r.lo&&r.lo<=s.hi).map(s=>s.x)})).filter(r=>r.t>=0n).sort((a,b)=>b.ages.length-a.ages.length)[0];
assert(maxSet.ages.length===6,'max overlap');
const age=x=>intervals.find(r=>r.x===x);
assert(age(65).lo>age(70).hi,'65 vs 70 independent of tail mass');
assert(age(35).hi<0n,'35 impossible with nonnegative tail');
// Forward check by converting exact scaled inverse to annuity via linear relation.
const approx=(n,d)=>Number(n)/Number(d);
const rows=intervals.map((r,i)=>{
 const x=r.x,w=BigInt(L[x])*weight(x);
 const b=(2n*BigInt(printed[i])-1n)*w-r.lo;
 const a=t=>approx(b*td+t*D,200n*w*td);
 return {age:x,printed:printed[i]/100,minimum:a(tlo),maximum:a(thi),impliedTail:[approx(r.lo,D),approx(r.hi,D)]};
});
console.log(JSON.stringify({blocks,total:sum(L)+107,tailBounds:[approx(tlo,td),approx(thi,td)],hits,maxSet:{ages:maxSet.ages,witness:approx(maxSet.t,D)},rows},null,2));

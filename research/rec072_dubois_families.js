"use strict";
// REC-072: exact integer checks and deterministic hypothetical co-residence witnesses.
function audit(){
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const f=[171,1031,470,327,183,106,76,28,25,13,2,4,3,1,1], members=[171,2062,1410,1308,915,636,532,224,225,130,22,48,39,14,15];
 const sum=a=>a.reduce((x,y)=>x+y,0), N=sum(f), P=sum(members), L=1924, T=P+L, H=1675;
 assert(f.every((n,i)=>n*(i+1)===members[i])&&N===2441&&P===7751&&T===9675,"table closure");
 const rounded=(num,den,target,scale)=>2*scale*num>=(2*target-1)*den&&2*scale*num<(2*target+1)*den;
 assert(rounded(P,N,318,100)&&rounded(T,N,396,100)&&!rounded(T,H,508,100),"means");
 const denom=Array.from({length:T},(_,i)=>i+1).filter(h=>rounded(T,h,508,100));
 assert(denom.join(",")==="1903,1904,1905,1906","denominator candidates");
 const g=[f[0],f[1],sum(f.slice(2,6)),sum(f.slice(6,10)),sum(f.slice(10))], printed=[70,422,443,58,7];
 const ok=g.map((n,i)=>rounded(n,N,printed[i],1000));
 assert(ok.join(",")==="true,true,false,true,false","group percentages");
 const remaining=f.slice(), base=[];
 function add(parts,count){for(let j=0;j<count;j++){for(const s of parts){remaining[s-1]--;assert(remaining[s-1]>=0,"source inventory");}base.push(parts.slice());}}
 add([2,3],470);add([1,2],31);add([2,2],265);
 for(let s=1;s<=15;s++)add([s],remaining[s-1]);
 assert(base.length===H&&remaining.every(n=>n===0)&&sum(base.map(sum))===P,"grouping closure");
 function make(high){
  const occupancy=base.map(sum), extra=Array(H).fill(0); let left=L;
  function give(i,n){assert(n>=0&&n<=left&&occupancy[i]+n<=15,"cap");occupancy[i]+=n;extra[i]+=n;left-=n;}
  if(high){
   const chosen=occupancy.map((v,i)=>({v,i})).filter(x=>x.v<7).sort((a,b)=>b.v-a.v||a.i-b.i).slice(0,500);
   for(const {i} of chosen)give(i,7-occupancy[i]);
   for(let i=0;i<H&&left;i++)if(occupancy[i]>=7)give(i,Math.min(left,15-occupancy[i]));
  }else{
   for(let i=0;i<H&&left;i++)if(occupancy[i]<7)give(i,Math.min(left,6-occupancy[i]));
  }
  assert(left===0&&sum(extra)===L&&sum(occupancy)===T&&Math.max(...occupancy)<=15,"lodger closure");
  const hist=Array(15).fill(0);for(const v of occupancy)hist[v-1]++;
  const large=sum(hist.slice(6));assert(large===(high?653:153),"large count");
  return {hist,large,share:large/H};
 }
 const low=make(false),high=make(true);
 assert(low.large*10000<2342*H&&high.large*10000>2342*H,"comparison reversal");
 return {N,P,L,T,H,means:[P/N,T/N,T/H],denom,g,percent:g.map(n=>100*n/N),familyLarge:sum(f.slice(6))/N,baseHist:Array.from({length:15},(_,i)=>base.filter(a=>sum(a)===i+1).length),low,high};
}
console.log(JSON.stringify(audit(), null, 2));

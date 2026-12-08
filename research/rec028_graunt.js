// REC-028. Run: node research/rec028_graunt.js
// Data: Graunt, Observations, ch XI §§9–11 (1676 transcription);
// 80-year alternative from Glass (1950), p60. Ch II §§12–13 and Hull notes 5–7.
function audit(){
 const s=[100,64,40,25,16,10,6,3,1,0], deaths=[36,24,15,9,6,4,3,2,1];
 const sum=x=>x.reduce((a,b)=>a+b,0);
 const check=(x,m)=>{if(!x)throw Error(m)};
 check(deaths.every((d,i)=>d===s[i]-s[i+1]),"cohort decrement");
 const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
 const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
 const scenarios=[];
 for(const end of [80,86]){
  const ages=[0,6,16,26,36,46,56,66,76,end];
  const L=deaths.map((_,i)=>(ages[i+1]-ages[i])*s[i+1]);
  const U=deaths.map((_,i)=>(ages[i+1]-ages[i])*s[i]);
  const A=x=>sum(x.slice(2,6)), B=x=>sum(x)-A(x);
  const low=[A(L),A(L)+B(U)], high=[A(U),A(U)+B(L)];
  const tail=[U[8],sum(L.slice(0,8))+U[8]];
  let min=[1,1],max=[0,1],tmax=[0,1];
  for(let mask=0;mask<512;mask++){
   const x=L.map((v,i)=>mask&(1<<i)?U[i]:v);
   const a=[A(x),sum(x)], t=[x[8],sum(x)];
   if(lt(a,min))min=a;if(lt(max,a))max=a;if(lt(tmax,t))tmax=t;
  }
  check(eq(low,min)&&eq(high,max)&&eq(tail,tmax),"vertex agreement");
  check(lt(low,[34,100])&&lt([34,100],high),"34% feasible");
  check(lt(tail,[1,100]),"1% tail impossible");
  const mid=[A(L)+A(U),sum(L)+sum(U)];
  scenarios.push({end,L,U,low,high,tail,mid,mean_lifespan_bounds:[sum(L)/100,sum(U)/100],percent:[low,mid,high,tail].map(([n,d])=>100*n/d),vertices:512});
 }
 const categories=[[71124,12210,16000],[69816,12220,16384]];
 check(sum([211,9073,3681,14236,8559,32106,1421,529])===69816,"Hull first sum");
 check(sum([57,10576,757,830])===12220,"Hull second sum");
 const estimates=categories.map(([a,b,p])=>({a,b,p,ratio:[2*a+b,2*(229250-p)],percent:100*(a+b/2)/(229250-p),q_for_36:[36*(229250-p)-100*a,100*b]}));
 check(estimates.every(e=>e.percent>=35.5&&e.percent<36.5),"rounded 36 percent");
 return {scenarios,estimates};
}
console.log(JSON.stringify(audit(),null,2));

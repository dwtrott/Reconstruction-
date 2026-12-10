// REC-051: page-image transcription and exact conditional audits.
// Run: node research/rec051_somerville.js
// No dependencies. See companion note for sources and assumptions.
function audit(){
  const rows=[
    ["1825-08-26",66,"clock spring","blue glass",1,137],
    ["1825-08-26",66,"clock spring","green glass",1,137],
    ["1825-08-31",68,"heated clock spring","violet ribbon",1,137],
    ["1825-08-31",68,"heated clock spring","green ribbon",1,137],
    ["1825-09-01",70,"same steel","white",0,138],
    ["1825-09-01",70,"same steel","white",0,138],
    ["1825-09-01",70,"same steel","white",0,138],
    ["1825-09-02",68,"white steel","green ribbon",1,138],
    ["1825-09-03",68,"spring","violet ribbon",1,138],
    ["1825-09-03",68,"spring","blue glass",1,138],
    ["1825-09-03",68,"spring","white",0,138],
    ["1825-09-04",68,"two-inch sewing needle","blue glass",1,138],
    ["1825-09-04",68,"two-inch sewing needle","green glass",0,138],
    ["1825-09-04",68,"two-inch sewing needle","violet ribbon",1,138],
    ["1825-09-04",68,"two-inch sewing needle","green ribbon",0,138],
    ["1825-09-04",68,"two-inch sewing needle","white",0,138]
  ];
  const check=(x,msg)=>{if(!x)throw new Error(msg)};
  const summarize=(rs)=>[rs.reduce((s,x)=>s+x[4],0),rs.length];
  const high=x=>["blue glass","violet ribbon"].includes(x[3]);
  const filtered=x=>x[3]!=="white";
  const groups=Object.fromEntries([...new Set(rows.map(x=>x[3]))].map(c=>[c,summarize(rows.filter(x=>x[3]===c))]));
  check(JSON.stringify(groups)===JSON.stringify({"blue glass":[3,3],"green glass":[1,2],"violet ribbon":[3,3],"green ribbon":[2,3],"white":[0,5]}),"counts");
  check(JSON.stringify(summarize(rows))==="[9,16]","total");
  const matched=rows.filter(x=>x[0]>="1825-09-03");
  check(JSON.stringify(summarize(matched.filter(high)))==="[4,4]","matched high");
  check(JSON.stringify(summarize(matched.filter(x=>!high(x))))==="[0,4]","matched comparator");
  const choose=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v};
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  function exactTail(pred){
    let dist=[1],den=1,obs=0;
    for(const day of ["1825-09-03","1825-09-04"]){
      const rs=matched.filter(x=>x[0]===day),n=rs.length,s=summarize(rs)[0],t=rs.filter(pred).length;
      obs+=summarize(rs.filter(pred))[0];den*=choose(n,s);
      const next=Array(dist.length+s).fill(0);
      for(let i=0;i<dist.length;i++)for(let j=0;j<=s;j++)next[i+j]+=dist[i]*choose(t,j)*choose(n-t,s-j);
      dist=next;
    }
    check(dist.reduce((a,b)=>a+b,0)===den,"distribution normalization");
    const num=dist.slice(obs).reduce((a,b)=>a+b,0),g=gcd(num,den);
    return {dist,obs,fraction:[num/g,den/g]};
  }
  const narrow=exactTail(high),broad=exactTail(filtered);
  check(narrow.fraction.join("/")==="1/30","narrow tail");
  check(broad.fraction.join("/")==="1/5","broad tail");
  function minOmitted(s1,n1,s0,n0){
    for(let total=0;total<=100;total++){
      const witnesses=[];
      for(let a=0;a<=total;a++){const b=total-a;if(s1*(n0+b)<=(s0+b)*(n1+a))witnesses.push([a,b]);}
      if(witnesses.length)return {total,witnesses};
    }throw new Error("search failed");
  }
  const omittedMatched=minOmitted(4,4,0,4),omittedAll=minOmitted(6,6,3,10);
  check(omittedMatched.total===8&&omittedMatched.witnesses.some(x=>x.join(",")==="4,4"),"matched omissions");
  check(omittedAll.total===10&&omittedAll.witnesses.some(x=>x.join(",")==="6,4"),"all omissions");
  // Conditional biased-allocation model: two treated per date; successes have
  // allocation odds gamma times nonsuccesses. Independent dates, fixed margins.
  const prob=g=>g/(g+2)*g*g/(g*g+6*g+3);
  let lo=1,hi=2;for(let i=0;i<50;i++){let mid=(lo+hi)/2;if(prob(mid)<.05)lo=mid;else hi=mid;}
  check(Math.abs(prob(1)-1/30)<1e-14,"gamma baseline");
  const gamma=(lo+hi)/2;
  // Enumerate all binary counterfactuals, one per exposure, for matched dates.
  // This assumes independent units, consistent binary exposure and no interference.
  let min=8,max=-8;
  for(let mask=0;mask<256;mask++){
    let sum=0;
    matched.forEach((x,i)=>{const unseen=(mask>>i)&1;sum+=high(x)?x[4]-unseen:unseen-x[4];});
    min=Math.min(min,sum);max=Math.max(max,sum);
  }
  check(min===0&&max===8,"ATE identification");
  return {rows,groups,narrow,broad,omittedMatched,omittedAll,gamma,prob125:prob(1.25),matchedATE:[min/8,max/8]};
}
console.log(JSON.stringify(audit(),null,2));

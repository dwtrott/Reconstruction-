// REC-104: historical textual readings, not new aerosol measurements.
// Run: node research/rec104_aitken.js
function audit() {
  const labels=['rain','fair','room','ceiling','flame'];
  const cc=[32000,130000,1860000,5420000,30000000];
  const inch=[521000,2119000,30318000,88346000,489000000];
  const assert=(x,m)=>{if(!x)throw Error(m)};
  const truncated=cc.map(x=>Math.floor(x*163/10000)*1000);
  assert(truncated.every((x,i)=>x===inch[i]),'historical conversion');
  const truncInterval=[Math.max(...inch.map((x,i)=>x/cc[i])),Math.min(...inch.map((x,i)=>(x+1000)/cc[i]))];
  const nearestInterval=[Math.max(...inch.map((x,i)=>(x-500)/cc[i])),Math.min(...inch.map((x,i)=>(x+500)/cc[i]))];
  assert(truncInterval[0]===16.3 && truncInterval[1]>16.3,'trunc interval');
  assert(nearestInterval[0]>nearestInterval[1],'nearest thousand impossible');
  const witnesses={
    aitken:inch.slice(0,2), nature:inch.slice(0,2), cassell:inch.slice(0,2),
    russell:[119000,521000], macfarlane:[521000,119000], britannica:[119000,521000],
    canada:inch.slice(0,2)
  };
  const ratios=Object.fromEntries(Object.entries(witnesses).map(([k,v])=>[k,v[1]/v[0]]));
  assert(ratios.macfarlane<1 && ratios.aitken>4,'sign reversal');
  const ratio=cc[1]/cc[0], threshold=1/ratio;
  // y=q*C, q in [a,1]. Independent q values attain both bounds.
  const scenarios=[.1,.25,.5,1].map(a=>({a,lower:ratio*a,upper:ratio/a}));
  assert(scenarios[0].lower<1 && scenarios[1].lower>1,'sharp threshold');
  const delay=Math.log2(ratio);
  assert(Math.abs(ratio*2**(-delay)-1)<1e-12,'delay tie');
  const result={labels,cc,inch,truncated,truncInterval,nearestInterval,witnesses,ratios,ratio,threshold,scenarios,delay,ceilingRoom:cc[3]/cc[2],roomFair:cc[2]/cc[1]};
  return result;
}
if(typeof module!=='undefined' && require.main===module) console.log(JSON.stringify(audit(),null,2));

// REC-047: exact finite-table audit; run with node research/rec047_mendel.js
// Rows AA,Aa,aa; columns BB,Bb,bb; counts from Mendel (1866), bifactorial experiment.
function audit() {
  const base=[38,65,35,60,138,67,28,68,30];
  const weights=[1,2,1,2,4,2,1,2,1];
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  function* comp(n,k){if(k===1){yield [n];return;}for(let i=0;i<=n;i++)for(const t of comp(n-i,k-1))yield [i,...t];}
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const reduce=([a,b])=>{const g=gcd(a,b);return [a/g,b/g]};
  const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
  const groups=v=>[v[0]+v[1]+v[3]+v[4],v[6]+v[7],v[2]+v[5],v[8]];
  function metrics(v){
    const n=sum(v), A=v[3]+v[5],B=v[1]+v[7],H=v[4],N=v[0]+v[2]+v[6]+v[8];
    const x=sum(v.map((t,i)=>t*Math.floor(i/3))),y=sum(v.map((t,i)=>t*(i%3))),xy=sum(v.map((t,i)=>t*Math.floor(i/3)*(i%3)));
    return [[H*N,A*B],[n*xy-x*y,n*n]];
  }
  function chi(v){const n=sum(v);return reduce([sum(v.map((t,i)=>(16*t-n*weights[i])**2*(4/weights[i]))),64*n]);}
  check(sum(base)===529,"survivors");
  check(JSON.stringify(groups(base))===JSON.stringify([301,96,102,30]),"phenotype counts");
  let min=[null,null],max=[null,null],count=0;
  for(const [a,b,c,d] of comp(14,4))for(let e=0;e<=5;e++)for(let f=0;f<=6;f++){
    const v=base.map((x,i)=>x+[a,b,f,c,d,6-f,e,5-e,2][i]);
    check(JSON.stringify(groups(v))===JSON.stringify([315,101,108,32]),"phenotype preservation");
    count++;
    metrics(v).forEach((r,j)=>{
      if(!min[j]||cmp(r,min[j].r)<0)min[j]={r,v};
      if(!max[j]||cmp(r,max[j].r)>0)max[j]={r,v};
    });
  }
  const fmt=x=>({fraction:reduce(x.r),witness:x.v});
  const lo=min.map(fmt),hi=max.map(fmt);
  check(count===28560,"number of completions");
  check(JSON.stringify(lo.map(x=>x.fraction))==="[[9177,10153],[-2279,309136]]","minima");
  check(JSON.stringify(hi.map(x=>x.fraction))==="[[21904,16891],[21,556]]","maxima");
  const literal=[38,65,35,0,198,67,28,68,30];
  check(JSON.stringify(chi(base))==="[1487,529]","correct Pearson statistic");
  check(JSON.stringify(chi(literal))==="[53327,529]","literal Pearson statistic");
  return {count, observed:metrics(base).map(reduce),lo,hi,correctChi:chi(base),literalChi:chi(literal),literalOR:reduce(metrics(literal)[0])};
}
console.log(JSON.stringify(audit(), null, 2));

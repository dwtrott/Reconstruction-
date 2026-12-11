// REC-078: run with node research/rec078_fitzroy.js
function audit(){
  // Appendix 15 provisional extraction, printed column order retained.
  const ports=["Aberdeen","Galway","Harwich","Holyhead","Plymouth","Shields","Yarmouth"];
  const N=[[39,40,25,39,35,38,38],[25,32,23,28,23,21,19],[37,37,32,34,34,31,31]];
  const F=[[25,14,3,21,24,6,29],[9,15,13,20,14,8,14],[20,28,17,21,14,4,17]];
  const T=[[[3,1,1,2,0,0,1,1,0,4,1],[6,2,6,1,1,1,0,2,2,2,3],[0,3,5,5,1,1,2,1,0,3,1],[4,1,4,2,0,1,1,0,5,0,0],[3,3,0,0,0,1,2,0,1,1,0],[15,0,3,2,2,2,1,3,3,1,0],[0,2,2,2,0,0,2,0,1,0,0]],[[3,0,1,3,2,0,1,4,1,1,0],[0,2,2,4,1,2,0,2,3,1,0],[0,1,2,2,0,0,0,2,0,3,0],[0,1,2,1,0,1,2,0,0,1,0],[1,1,2,0,0,1,0,2,1,1,0],[4,1,2,0,0,1,0,1,3,1,0],[0,1,1,0,0,1,0,0,0,1,1]],[[1,2,2,2,0,1,0,4,1,4,0],[0,2,2,0,0,1,0,2,0,2,0],[1,0,1,2,2,1,0,1,4,3,0],[0,1,0,1,2,2,0,0,2,3,2],[1,5,0,1,0,1,3,1,3,3,2],[3,5,3,3,1,0,1,3,4,4,0],[2,0,0,1,2,0,1,3,0,2,3]]];
  // Digital labels vs inferred labels, not facsimile-verified.
  const extracted=[0,4,8,12,16,20,24,30,36,48,60];
  const inferred=[0,4,8,12,16,20,24,36,48,60,72];
  const expected=[[254,73,28,31,122],[171,52,18,8,93],[236,65,42,8,121]];
  const december=[[366,143,25,23,16,20,22,12,12,16,42,23,12],[85,67,6,3,1,0,0,0,0,2,1,2,3],[335,82,40,35,35,27,17,14,21,31,19,12,2]];
  const decExpected=[[366,121,77,25,143],[85,6,6,6,67],[335,180,33,40,82]];
  const sum=a=>a.reduce((x,y)=>x+y,0);
  const assert=(x,msg)=>{if(!x)throw Error(msg)};
  const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const results=T.map((year,y)=>{
    const rows=year.map((t,i)=>{
      assert(sum(t)+F[y][i]===N[y][i],"port closure "+ports[i]);
      return [N[y][i],sum(t.slice(1,8)),sum(t.slice(8)),t[0],F[y][i]];
    });
    const totals=rows[0].map((_,i)=>sum(rows.map(r=>r[i])));
    assert(equal(totals,expected[y]),"summary mismatch");
    const literalEarly=sum(year.map(t=>sum(t.slice(1,9))));
    assert(literalEarly-totals[1]===sum(year.map(t=>t[8])),"boundary");
    // Find every contiguous split compatible with the summary.
    const splits=Array.from({length:11},(_,k)=>k).filter(k=>sum(year.map(t=>sum(t.slice(1,k+1))))===totals[1]);
    assert(equal(splits,[7]),"unique positive-bin split");
    return {year:1863+y,totals,literalEarly,rows:rows.map((r,i)=>[ports[i],...r])};
  });
  december.forEach((r,i)=>{
    const out=[r[0],sum(r.slice(3,10)),sum(r.slice(10)),r[2],r[1]];
    assert(equal(out,decExpected[i]),"Appendix 14 control");
    assert(sum(r.slice(1))===r[0],"December closure");
  });
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  const crossover=(i,j)=>{
    const [n,a,b]=expected[i], [m,d,e]=expected[j];
    const num=a*m-d*n, den=e*n-b*m, g=gcd(num,den);
    return [num/g,den/g];
  };
  assert(equal(crossover(0,2),[359,2030]),"1863 crossover");
  assert(equal(crossover(1,2),[1157,2934]),"1864 crossover");
  const rank=(w,v)=>expected.map(([n,a,b,c],i)=>[1863+i,(a+w*b+v*c)/n]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  assert(equal(rank(0,0),[1864,1863,1865]),"early rank");
  assert(equal(rank(1,0),[1865,1864,1863]),"late rank");
  assert(equal(rank(1,1),[1863,1865,1864]),"inclusive rank");
  return {extracted,inferred,results,decExpected,crossovers:[crossover(0,2),crossover(1,2)],ranks:[rank(0,0),rank(1,0),rank(1,1)]};
}
console.log(JSON.stringify(audit(), null, 2));

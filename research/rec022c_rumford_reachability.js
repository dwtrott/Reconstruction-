// REC-022C: exact rational feasibility for independent bounded ambient paths.
// Run with Node.js. All certificate arithmetic uses BigInt fractions.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>F(-a[0],a[1]), sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]), div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1], min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b;
const pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));
const num=a=>Number(a[0])/Number(a[1]);
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const t=[0,15,30,45,60,75,90,120,150,180,210,240];
const bare=[401,412,420,430,435,444,450,460,466,476,484,488];
const covered=[394,412,425,439,448,457,468,480,490,497,504,508];
const altB=bare.map((x,i)=>i===4?433:x),altC=covered.map((x,i)=>i===0?396:x);
const lo=F(511,8),hi=F(521,8),one=F(1);
function obstruction(y,d,i,j,p,r){
 const v=y.map(x=>F(x,8));
 const L=div(sub(sub(hi,v[i]),d),add(sub(hi,v[j]),d));
 const U=div(add(sub(lo,v[p]),d),sub(sub(lo,v[r]),d));
 assert(cmp(L,one)>0n&&cmp(U,one)>0n,'positive ratios');
 return cmp(pow(L,(t[r]-t[p])/15),pow(U,(t[j]-t[i])/15))>0n;
}
function witness(y,d,q){
 const v=y.map(x=>F(x,8));
 const windows=v.map(x=>[sub(x,d),add(x,d)]);
 const reach=[windows[0]];
 for(let j=1;j<t.length;j++){
  const a=pow(q,(t[j]-t[j-1])/15),b=sub(one,a),[l,h]=reach[j-1];
  const L=max(windows[j][0],add(mul(a,l),mul(b,lo)));
  const H=min(windows[j][1],add(mul(a,h),mul(b,hi)));
  if(cmp(L,H)>0n)return null;
  reach.push([L,H]);
 }
 const x=Array(t.length),A=Array(t.length-1);x[x.length-1]=reach.at(-1)[0];
 for(let j=t.length-1;j>0;j--){
  const a=pow(q,(t[j]-t[j-1])/15),b=sub(one,a);
  const L=max(reach[j-1][0],div(sub(x[j],mul(b,hi)),a));
  const H=min(reach[j-1][1],div(sub(x[j],mul(b,lo)),a));
  assert(cmp(L,H)<=0n,'backward feasibility');x[j-1]=L;
  A[j-1]=div(sub(x[j],mul(a,L)),b);
  assert(cmp(A[j-1],lo)>=0n&&cmp(A[j-1],hi)<=0n,'ambient bounds');
  assert(cmp(add(mul(a,L),mul(b,A[j-1])),x[j])===0n,'exact evolution');
 }
 for(let j=0;j<x.length;j++)assert(cmp(x[j],windows[j][0])>=0n&&cmp(x[j],windows[j][1])<=0n,'measurement window');
 return {q:num(q),k:-Math.log(num(q))/15,ambient:A.map(num),latent:x.map(num)};
}
function audit(){
 const d=F(1,8);
 for(const y of [bare,altB])assert(obstruction(y,d,8,10,7,8),'bare shared certificate');
 assert(obstruction(bare,F(1417,10000),8,10,7,8),'bare lower bracket');
 assert(obstruction(altB,F(2418,10000),4,5,3,4),'alternate lower bracket');
 const cases=[
 ['bare',bare,F(1419,10000),917278],
 ['bare-alt',altB,F(2420,10000),917160],
 ['covered',covered,d,855560],
 ['covered-alt',altC,d,856300]];
 for(const [label,y,tol,q] of cases){
  const w=witness(y,tol,F(q,1000000));assert(w,'missing witness '+label);console.log(label,JSON.stringify(w));
 }
}
audit();

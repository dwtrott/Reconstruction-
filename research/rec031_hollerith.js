// REC-031: run node research/rec031_hollerith.js
// Two-factor age-code models; historical special codes excluded.
const assert = (c,m) => {if(!c) throw Error(m)};
function audit(base,lo=0,hi=99) {
  const groups=100/base, width=groups+base;
  const agecode=a=>(1<<Math.floor(a/base))|(1<<(groups+a%base));
  const codes=new Map(Array.from({length:hi-lo+1},(_,i)=>[agecode(i+lo),i+lo]));
  let single=0,two=0,undetected=0,same5=0,same10=0,totalError=0,maxError=0;
  const deletion=[[],[]];
  for(const [c,a] of codes){
    for(let i=0;i<width;i++){
      assert(!codes.has(c^(1<<i)),"single flip undetected"); single++;
      for(let j=i+1;j<width;j++){
        two++;
        const b=codes.get(c^(1<<i)^(1<<j));
        if(b===undefined)continue;
        undetected++;
        same5+=Number(Math.floor(a/5)===Math.floor(b/5));
        same10+=Number(Math.floor(a/10)===Math.floor(b/10));
        totalError+=Math.abs(a-b); maxError=Math.max(maxError,Math.abs(a-b));
      }
    }
    for(let field=0;field<2;field++){
      const erased=c^(1<<(field===0?Math.floor(a/base):groups+a%base));
      deletion[field].push([...codes.keys()].filter(k=>(k&erased)===erased).length);
    }
  }
  return {base,lo,hi,width,single,two,undetected,same5,same10,totalError,maxError,
    deletionRanges:deletion.map(d=>[Math.min(...d),Math.max(...d)])};
}
const decimal=audit(10), five=audit(5);
assert(decimal.two===19000&&decimal.undetected===1800&&decimal.same5===400&&decimal.same10===900,"decimal");
assert(five.two===30000&&five.undetected===2300&&five.same5===400&&five.same10===500,"five");
assert(decimal.deletionRanges.flat().join()==="10,10,10,10","decimal erasure");
assert(five.deletionRanges.flat().join()==="20,20,5,5","five erasure");
for(const x of [decimal,five,audit(10,1),audit(5,1)])console.log(JSON.stringify(x));

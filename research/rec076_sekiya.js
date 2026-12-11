// REC-076. Provisional extraction, not facsimile verified. Node or browser JS.
// Columns: table number, full horizontal range (mm), period (s), velocity (mm/s), acceleration (mm/s^2).
// Numbers 12, 18, 19, 22 are labelled tremors; no numeric tuple.
const raw = "1 .3 .8 1.2 9.6\n2 6.5 2.2 9.3 26.6\n3 3.8 1.7 7 25.8\n4 .1 1 .3 2.\n5 1 .7 4.5 40.5\n6 .1 1 .31 2.\n7 .4 .7 1.8 16.2\n8 .1 .8 .4 3.2\n9 1.1 1 3.5 22.3\n10 .3 .8 1.2 9.6\n11 1.0 .7 4.5 40.5\n13 .3 9.0 1.6 17.1\n14 .4 .9 1.4 9.8\n15 .7 .9 2.4 16.0\n16 2.2 1.4 4.9 21.8\n17 .3 1.0 .9 5.4\n20 .2 .6 1.0 10.\n21 2.1 1.6 4.1 16.0\n23 2.8 1.7 5.2 19.4\n24 .2 .7 .9 8.1\n25 3.5 1.4 7.0 35.7";
function audit(raw){
 const data=raw.split("\n").map(s=>s.split(/\s+/).map(Number));
 const close=(x,y)=>Math.abs(x-y)<.05;
 const direct=[],staged=[],bad=[];
 for(const [id,d,t,v,a] of data){
   if(close(2*Math.PI**2*d/t**2,a))direct.push(id);
   if(close(2*v*v/d,a))staged.push(id);
   const lo=3.14159265358979*(d-.05)/(t+.05),hi=3.14159265358980*(d+.05)/(t-.05);
   const e=id===6?.005:.05;
   if(hi<v-e||lo>v+e)bad.push(id);
 }
 const verify=(x,msg)=>{if(!x)throw Error(msg)};
 verify(data.length===21,"row count");
 verify(direct.join(",")==="4,6,24","direct matches");
 verify(staged.join(",")==="1,2,3,5,7,8,9,10,11,13,14,16,17,20,21,24","staged matches");
 verify(bad.join(",")==="13,25","velocity contradictions");
 verify(close(Math.PI*.3/.6,1.6)&&close(2*1.6**2/.3,17.1),"candidate 13");
 verify(close(Math.PI*3.5/1.4,7.9)&&close(2*7.9**2/3.5,35.7),"candidate 25");
 const upper2=2*Math.PI**2*6.55/2.15**2,lower5=2*Math.PI**2*.95/.75**2;
 verify(upper2<lower5,"robust reversal");
 const ratio=(1.8/21)*(2.5/.9)**2;
 verify(Math.abs(ratio-125/189)<1e-12,"1887 ratio");
 return {direct,staged,bad,upper2,lower5,ratio,peakMultipliers:[1,3,11,101].map(n=>.9+.1*n*n)};
}
console.log(JSON.stringify(audit(raw),null,2));

// REC-103B; primary text sources and assumptions in accompanying report.
function audit(){
const s=x=>Math.sin(x*Math.PI/180);
const air=[[0,0,0,10,10],[6,26,10,10,10],[12,45,20,10+1/3,10+2/3],[18,49,30,10.75,11.5],[24,30,40,11.4,13],[29,37,50,12.5,15.5],[33,58,60,14,20],[35,47,65,15.25,23.25],[37,19,70,16.8,28.25],[38,33,75,19.25,37],[39,27,80,22+6/7,52.25],[40,0,85,29,84.1],[40,11,90,35,122.5]];
air[1]=[6,26,10,10+1/13,10+2/13];
const A=air.map(([d,m,a,D,t])=>[d+m/60,a,t,D]), A18=A.map((r,i)=>i===11?[r[0],r[1],84+1/15,r[3]]:r);
const W=[[0,0,0,10],[15,11,11,10.25],[30,22,1,10.8],[45,32,2,11.8],[60,40,30,13],[75,46,25,14.5],[90,48,35,15.2]].map(([a,d,m,t])=>[a,d+m/60,t]);
const pred=([a,b],k)=>10/Math.sqrt(1-(s(b)+k*(s(a)-s(b)))**2);
const max=(rows,k)=>Math.max(...rows.map(r=>Math.abs(pred(r,k)-r[2])));
function interval(rows,e){let lo=0,hi=1;for(const [a,b,t] of rows){const d=s(a)-s(b);if(Math.abs(d)<1e-15){if(Math.abs(pred([a,b],0)-t)>e)return [1,0];continue;}if(t+e<10)return [1,0];const g=x=>Math.sqrt(Math.max(0,1-(10/Math.max(10,x))**2));const x=(g(t-e)-s(b))/d,y=(g(t+e)-s(b))/d;lo=Math.max(lo,Math.min(x,y));hi=Math.min(hi,Math.max(x,y));}return [lo,hi];}
function fit(rows){let l=0,h=100;for(let i=0;i<70;i++){const m=(l+h)/2,[a,b]=interval(rows,m);if(a<=b)h=m;else l=m;}return [h,interval(rows,h)];}
const check=(v,msg)=>{if(!v)throw Error(msg)};
const k=1/106, ia=interval(A,.3), iw=interval(W,.2), ia18=interval(A18,.3);
check(ia[0]<k&&k<ia[1],"air 106");check(!(ia[0]<=1/107&&1/107<=ia[1]),"air 107");
check(iw[0]===0&&iw[1]>k,"water cannot separate");check(max(W,0)<max(W,k),"water comparison");check(Math.abs(fit(A)[0]-fit([...A,...W])[0])<1e-9,"joint optimum");
check(ia18[0]<k&&k<ia18[1],"1718 variant");check(!Number.isFinite(pred(A[12],0)),"grazing singularity");
const out={air106:max(A,k),air107:max(A,1/107),water106:max(W,k),water0:max(W,0),air03:ia,water02:iw,air1718_03:ia18,airFit:fit(A),waterFit:fit(W),jointFit:fit([...A,...W]),airNo90_03:interval(A.slice(0,-1),.3),endpoint03:interval([A[12]],.3),grazing106:pred(A[12],k),waterPredictions:W.map(r=>[r[0],r[2],pred(r,0),pred(r,k)]),diameterResidual:A.map(r=>r[3]**2/10-r[2])};
return out;
}
console.log(JSON.stringify(audit(),null,2));

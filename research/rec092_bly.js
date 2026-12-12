// REC-092. Node.js, no dependencies. Numeric witness: Wikisource, Chapter XVIII, oldid 15978730. Blank delays treated as zero. Date arithmetic is on nominal clock labels, not reconstructed time zones.
function audit(){
 const rows=[
 ["Southampton",3041,184,50,0,50],["London",90,2,15,14,25],["Brindisi",1450,53,30,1,30],["Port Said",930,62,30,3,30],["Aden",1394,110,0,6,0],["Colombo",2093,138,0,98,5],["Penang",1278,89,55,7,0],["Singapore",381,39,0,11,0],["Hong Kong",1437,111,0,127,20],["Yokohama",1597,131,40,104,55],["San Francisco",4525,333,5,0,0],["Chicago",2573,71,5,2,55],["Jersey City",951,29,51,0,0]];
 const check=(c,m)=>{if(!c)throw Error(m)};
 const D=rows.reduce((s,r)=>s+r[1],0), T=rows.reduce((s,r)=>s+60*r[2]+r[3],0), W=rows.reduce((s,r)=>s+60*r[4]+r[5],0), E=T+W;
 check(D===21740&&T===81401&&W===22650&&E===104051,"table closure");
 // Rate rounded to nearest hundredth; distance endpoints in units of 1/12000 mile.
 const interval=(c,t)=>[(2*c-1)*t,(2*c+1)*t];
 const moving=interval(2871,T), elapsed=interval(2247,E);
 check(elapsed[0]-moving[1]===15200,"swapped-speed intervals disjoint");
 const originalMoving=interval(2247,T),originalElapsed=interval(2871,E);
 check(originalMoving[1]<originalElapsed[0],"original intervals disjoint");
 const date=(y,m,d,h,min=0,s=0)=>Date.UTC(y,m-1,d,h,min,s);
 const seconds=(date(1890,1,25,15,51,44)-date(1889,11,14,9,40,30))/1000;
 check(seconds===72*86400+6*3600+11*60+14,"certificate closure");
 const hkDepart=date(1889,12,28,14,30);
 const hkRaw=(hkDepart-date(1889,12,25,7))/60000, hkCandidate=(hkDepart-date(1889,12,23,7))/60000;
 check(hkRaw===4770&&hkCandidate===7650&&hkCandidate-(127*60+20)===10,"Hong Kong residual");
 const chi=date(1890,1,21,8)+(71*60+5)*60000;
 check(chi===date(1890,1,24,7,5),"Chicago date candidate");
 check(chi+(2*60+55+29*60+51)*60000===date(1890,1,25,15,51),"Chicago onward closure");
 const concentrated=rows.filter(r=>["Colombo","Hong Kong","Yokohama"].includes(r[0])).reduce((s,r)=>s+60*r[4]+r[5],0);
 check(concentrated===19820,"delay sum");
 return {D,T,W,E,seconds,movingSpeed:D*60/T,elapsedSpeed:D*60/E,delayFraction:W/E,threeDelayFraction:concentrated/W,swappedDistanceIntervals:[moving,elapsed].map(p=>p.map(x=>x/12000)),gap:(elapsed[0]-moving[1])/12000,hkRaw,hkCandidate,chi:new Date(chi).toISOString()};
}
console.log(JSON.stringify(audit(), null, 2));

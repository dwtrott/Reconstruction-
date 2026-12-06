// REC-005. Node.js, no dependencies. Transcription-derived labels, not diary text.
// Flags: N=no legible weather, W=other weather, P=explicit rain/snow, S=unspecified storm.
// Location: H=explicit home/confinement, A=off-home evidence (incl contextual), U=unresolved.
// Each date is in 1785; Jan 14–15 is one joint entry. See research note for provenance and caveats.
const jan = "1:PU 2:PU 3:NH 4:NU 5:NH 6:NU 7:NA 8:NA 9:NA 10:NH 11:NH 12:NA 13:NA 14-15:SA 16:NA 17:NA 18:NH 19:NA 20:WA 21:WH 22:NA 23:WH 24:WH 25:PH 26:WH 27:WU 28:WH 29:PH 30:WH 31:NA";
const feb = "1:PH 2:NH 3:WH 4:WH 5:NA 6:WA 7:NU 8:WH 9:WU 10:PU 11:WU 12:PU 13:PH 14:WH 15:WH 16:PH 17:NH 18:WU 19:PA 20:WA 21:PA 22:NA 23:WA 24:WU 25:PU 26:PU 27:WU 28:WU";
function audit(jan,feb){
 const rows=[jan,feb].flatMap((s,i)=>s.split(" ").map(x=>{const [day,flags]=x.split(":");return {month:i+1,day,weather:flags[0],location:flags[1],days:day.includes("-")?2:1}}));
 const check=(b,m)=>{if(!b)throw Error(m)};
 check(rows.length===58,"entry count");
 for(const [m,n] of [[1,31],[2,28]]){const ds=rows.filter(x=>x.month===m).flatMap(x=>x.days===2?[14,15]:[Number(x.day)]);check(ds.length===n&&ds.every((d,i)=>d===i+1),"calendar coverage");}
 check(rows.every(x=>["N","W","P","S"].includes(x.weather)&&["H","A","U"].includes(x.location)),"codes");
 const summarize=r=>({entries:r.length,days:r.reduce((a,b)=>a+b.days,0),weather:r.filter(x=>x.weather!=="N").length,precip:r.filter(x=>x.weather==="P").length,storm:r.filter(x=>x.weather==="S").length,locations:Object.fromEntries(["H","A","U"].map(l=>[l,[r.filter(x=>x.location===l).length,r.filter(x=>x.location===l&&x.weather!=="N").length]]))});
 const groups=[rows.filter(x=>x.month===1&&parseInt(x.day)<=22),rows.filter(x=>x.month===1&&parseInt(x.day)>22||x.month===2&&parseInt(x.day)<=7),rows.filter(x=>x.month===2&&parseInt(x.day)>=8&&parseInt(x.day)<=20),rows.filter(x=>x.month===2&&parseInt(x.day)>=21)];
 const all=summarize(rows),pages=groups.map(summarize),later=summarize(groups.slice(1).flat()),early=pages[0];
 check(JSON.stringify(pages.map(p=>[p.entries,p.weather]))===JSON.stringify([[21,5],[16,12],[13,12],[8,7]]),"page tallies");
 check(all.weather===36&&all.precip===13&&all.storm===1&&all.days===59,"aggregate counts");
 const standard=(a,b)=>Object.keys(a.locations).reduce((v,l)=>v+a.locations[l][0]*b.locations[l][1]/b.locations[l][0],0)/a.entries;
 const standardizedLater=standard(early,later);
 const strictPrecipBounds=[all.precip/all.days,1];
 // Stronger, unverified convention: W excludes precipitation; S and N may conceal it.
 const conditionalPrecipBounds=[all.precip/all.days,rows.filter(x=>x.weather!=="W").reduce((s,x)=>s+x.days,0)/all.days];
 const recoded=rows.map(x=>x.month===1&&["9","22","31"].includes(x.day)?{...x,location:"U"}:x.month===2&&x.day==="18"?{...x,location:"A"}:x);
 const sensitivityEarly=summarize(recoded.filter(x=>x.month===1&&parseInt(x.day)<=22)),sensitivityLater=summarize(recoded.filter(x=>x.month===2||parseInt(x.day)>22));
 check(standardizedLater>early.weather/early.entries,"standardization");
 return {all,pages,later,standardizedLater,strictPrecipBounds,conditionalPrecipBounds,sensitivityEarly,sensitivityLater,sensitivityStandardizedLater:standard(sensitivityEarly,sensitivityLater),calendarWeatherMentionBounds:[36/59,37/59]};
}
console.log(JSON.stringify(audit(jan,feb),null,2));

// REC-001B: numerical audit of CUL-DAR108.95 vs Forms of Flowers (1877), Table 32.
// Source: https://darwin-online.org.uk/converted/manuscripts/Darwin_C_R_UL-DAR108.95.html
// Hand-extracted numerical observations from archive transcript, not manuscript images.
// Own pollen and short-styled pollen use manuscript aggregate counts; long uses capsule-level rows.
// Run: node research/rec001_replication.js
const sum = a => a.reduce((x,y)=>x+y,0);
const longP = [[5,11,7,3,9,23],[6,7],[58,39,47,37,48,38,43,51,20],[23,11],[25,29,51,54],[14,18,35],[48,3,47,19],[62,48]].flat();
const longY = [37,12,44,50,47,48,48];
// Short-style pollen: values inferred from layout and checked against manuscript totals.
// The yellow column repeats 9 in the HTML layout; count once, as implied by 6/6 and total 210.
const shortP = [44,15,42,43,47,60,36,33,53,13,27,32];
const shortY = [44,51,45,21,9,40];
const data = [
 {pollen:"own",purple:[60,6,77],yellow:[12,5,50],published:[72,11,11.5]},
 {pollen:"common long",purple:[60,32,sum(longP)],yellow:[12,7,sum(longY)],published:[72,39,31.4]},
 {pollen:"common short",purple:[20,12,sum(shortP)],yellow:[6,6,sum(shortY)],published:[26,18,36.4]}
];
const check = (x,msg)=>{if(!x) throw Error(msg);};
const round = x=>Math.round(x*10)/10;
const stats = ([n,c,s])=>({flowers:n,capsules:c,seeds:s,capsule_rate:c/n,seeds_per_flower:s/n,seeds_per_capsule:s/c});
const filtered=(a,keep)=>{const b=a.filter(keep);return {n:b.length,total:sum(b),mean:sum(b)/b.length,min:Math.min(...b),max:Math.max(...b)}};
check(longP.length===32 && longY.length===7 && sum(longP)===939 && sum(longY)===286,"long pollen raw vs totals");
check(shortP.length===12 && shortY.length===6 && sum(shortP)===445 && sum(shortY)===210,"short pollen raw vs totals");
const results=data.map(({pollen,purple,yellow,published})=>{
 const pooled=purple.map((x,i)=>x+yellow[i]);
 check(pooled[0]===published[0]&&pooled[1]===published[1]&&round(pooled[2]/pooled[1])===published[2],"published unfiltered match");
 const p=stats(purple),y=stats(yellow);
 return {pollen,purple:p,yellow:y,pooled:stats(pooled),yellow_minus_purple_capsule_rate:y.capsule_rate-p.capsule_rate,yellow_minus_purple_seeds_per_flower:y.seeds_per_flower-p.seeds_per_flower};
});
const long=[...longP,...longY], short=[...shortP,...shortY];
const l=filtered(long,x=>x>=15), s=filtered(short,x=>x>=15), s2=filtered(short,x=>x>15);
const l10=filtered([...long].sort((a,b)=>a-b).slice(10),()=>true);
check(l.n===28 && l.total===1137 && round(l.mean)===40.6 && l.min===18,"long threshold");
check(s.n===16 && s.total===633 && round(s.mean)===39.6 && s.min===15,"short strict threshold");
check(s2.n===15 && s2.total===618 && round(s2.mean)===41.2 && s2.min===21,"short inclusive rejection");
check(l10.n===29 && l10.total===1151 && round(l10.mean)===39.7 && l10.min===14,"long ten poorest");
console.log(JSON.stringify({results,filter_audit:{long_remove_below_15:l,long_remove_ten_poorest:l10,short_remove_below_15:s,short_remove_at_or_below_15:s2},notes:["No independent-flower inference: ten related plant subjects, unbalanced allocation.","Yellow own pollen 50/5=10.0, whereas notebook prose gives 10.6; raw aggregate agrees with published pooled mean."]},null,2));

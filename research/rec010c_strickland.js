// REC-010C: provisional prose-only transcription of Strickland (1802), pp. 93–95, 99–100.
// No dependencies. Run: node research/rec010c_strickland.js
const assert = require('node:assert/strict');
const cooling = [[21,72],[22,68],[23,62],[24,58],[25,56],[26,52]];
// Analyst-defined episodes, not a complete or prospectively sampled set of alarms.
// The August 23 cast had 140 fathoms of line out; effective vertical reach is unknown.
const episodes = [
  {date:'1794-08-23', temperature:62, bottom:null, line:140, page:'93', status:'no-bottom'},
  {date:'1794-08-26/27', temperature:51, bottom:37, page:'93–94', status:'bottom', note:'next-day confirmation, not simultaneous'},
  {date:'1794-09-05', temperature:null, bottom:null, page:'94,99', status:'unverified', note:'Sable Island interpretation; no cast reported in notes'},
  {date:'1794-09-07/08', temperature:61, bottom:55, page:'94,100', status:'bottom', note:'warning previous day; prose and notes differ in date'},
  {date:'1794-09-11', temperature:null, bottom:33, page:'100', status:'bottom', note:'nine-degree fall; cast two hours after reported indication'}
];
function audit() {
  const changes = cooling.slice(1).map((row,i)=>row[1]-cooling[i][1]);
  assert.deepEqual(changes,[-4,-6,-4,-2,-4]);
  assert.equal(cooling[0][1]-cooling.at(-1)[1],20);
  function bounds(threshold, assumeAdequateCast=false) {
    const labels=episodes.map(e=>e.status==='bottom'?Number(e.bottom<=threshold):
      e.status==='no-bottom'&&assumeAdequateCast&&e.line>=threshold?0:null);
    const knownPositive=labels.filter(x=>x===1).length;
    const unknown=labels.filter(x=>x===null).length;
    return [knownPositive/labels.length,(knownPositive+unknown)/labels.length];
  }
  assert.deepEqual(bounds(60),[0.6,1]);
  assert.deepEqual(bounds(60,true),[0.6,0.8]);
  assert.deepEqual(bounds(40,true),[0.4,0.6]);
  assert.deepEqual(bounds(30,true),[0,0.2]);
  // Sensitivity: remove only the August 26/27 positive label because of delayed confirmation.
  // September 7/8 also includes a delay, so this is NOT a general same-day restriction.
  const augustDelayedLabelUnknown=[2/5,5/5];
  assert.equal(78-63,15);
  return {cooling,changes,episodes,threshold60:bounds(60),threshold60AdequateCast:bounds(60,true),threshold40AdequateCast:bounds(40,true),threshold30AdequateCast:bounds(30,true),augustDelayedLabelUnknown,reportedVerticalContrastF:15};
}
if (require.main===module) console.log(JSON.stringify(audit(),null,2));
module.exports={audit};

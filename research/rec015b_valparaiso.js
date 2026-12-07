// REC-015B: bounded textual crosswalk. Node built-ins only.
// Sources/coding: REC-015B-valparaiso-colour.md.
const assert = require('node:assert/strict');
const rows = [
 [1008,[16],[],false,null],
 [1009,[19],[],true,null],
 [1010,[101],[101],true,null],
 [1011,[],[],false,'Heliases crusma'],
 [1012,[],[],false,'Pinguipes chilensis'],
 [1013,[],[],false,null],
 [1014,[82,91],[],true,'Sebastes oculata?'],
 [1015,[80],[],true,null],
 [1016,[95,49],[],true,null],
 [1017,[94,91],[94],true,'Latilus jugularis'],
 [1018,[],[],false,null]
];
const count = p => rows.filter(p).length;
const linked = r => r[4] !== null;
const expanded = r => r[1].length > 0;
const strict = r => r[1].some(id => !r[2].includes(id));
// Elliptical 'tile and carmine red' is accepted as shared suffix under both rules;
// strict sensitivity here excludes the two additional uncertain readings only.
assert.deepEqual(rows.map(r=>r[0]),Array.from({length:11},(_,i)=>1008+i));
assert.equal(count(linked),4);
assert.equal(count(r=>!linked(r)),7);
assert.equal(count(expanded),7);
assert.equal(count(strict),6);
assert.equal(count(r=>!linked(r)&&expanded(r)),5);
assert.equal(count(r=>!linked(r)&&strict(r)),4);
assert.equal(count(r=>linked(r)&&strict(r)),2);
assert.equal(count(r=>r[3]),6);
assert.equal(count(r=>expanded(r)&&!r[3]),1);
console.log({records:rows.length,linked:count(linked),unresolved:count(r=>!linked(r)),expanded:count(expanded),strict:count(strict),unresolvedExpanded:count(r=>!linked(r)&&expanded(r)),quoted:count(r=>r[3])});

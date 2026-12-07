"""REC-016: Petrie 1901, pp. 11-12, section 17. Python 3, no dependencies."""
from collections import Counter

# Pre-revision ranges from the worked examples; singleton R65d is intentional.
G = {
    'phi22': [('B22b',30,37),('B25f',30,50),('P11a',31,63),('P11b',35,71)],
    'phi55': [('B22f',30,36),('P1a',32,68),('P17',30,42),('P68b',31,34)],
    'chi10': [('W51b',71,75),('W55',72,78),('R22a',35,80),('R65d',65,65),('L30',68,78)],
    'chi12': [('P57a',39,62),('W55',72,78),('W61',73,79),('R23c',36,80),('R65c',60,72),('L30',68,78),('L36b',65,80)],
    'chi20': [('W55',72,78),('R26',55,80),('L17e',51,78),('L36a',58,80),('L53a',48,74)],
    'chi30': [('B38a',43,66),('W42',62,72),('R23c',36,80),('R65a',49,68),('R80',41,72),('L53c',54,80)],
    'X59': [('D24',61,72),('L12d',68,78),('L30',68,78),('L53c',54,80)],
    'X79': [('P23c',35,68),('R23c',36,80),('R69c',36,68),('L12d',68,78),('L30',68,78),('L43a',60,69)],
}
REVISIONS = {'R65d':72, 'P57a':73, 'R65c':73}
PUBLISHED = [(35,37),(32,34),(72,72),(73,73),(72,74),(62,66),(68,72),(68,68)]
S = range(30,81)

def intersect(rows):
    return max(a for _,a,b in rows), min(b for _,a,b in rows)

def distance(t,a,b):
    return max(a-t,t-b,0)

def opt(rows, mode):
    costs = {}
    for t in S:
        d = [distance(t,a,b) for _,a,b in rows]
        if mode == 'late' and any(t<a for _,a,b in rows):
            continue
        costs[t] = max(d) if mode == 'max' else sum(d)
    best = min(costs.values())
    return best, [t for t in costs if costs[t]==best]

assert sum(map(len,G.values())) == 41
assert sum(intersect(r)[0]>intersect(r)[1] for r in G.values()) == 2
for (name,rows),target in zip(G.items(),PUBLISHED):
    revised = [(k,a,REVISIONS.get(k,b)) for k,a,b in rows]
    assert intersect(revised)==target
    late, total, worst = (opt(rows,m) for m in ('late','sum','max'))
    print(name, 'raw',intersect(rows),'revised',target,'late',late,'sum',total,'max',worst)
    if name in ('chi10','chi12'):
        print('  single deletions:',[(k,intersect(rows[:i]+rows[i+1:])) for i,(k,a,b) in enumerate(rows) if intersect(rows[:i]+rows[i+1:])[0]<=intersect(rows[:i]+rows[i+1:])[1]])
    else:
        lo,hi=target
        expanded=[intersect(rows[:i]+rows[i+1:]) for i in range(len(rows))]
        assert all(a<=lo<=hi<=b for a,b in expanded)
        print('  widest single-deletion interval:',max(b-a+1 for a,b in expanded))
assert opt(G['chi10'],'late')==(7,[72])
assert opt(G['chi12'],'late')==(12,[73])
assert opt(G['chi10'],'sum')==(7,[71,72])
assert opt(G['chi12'],'sum')==(11,[72])
assert opt(G['chi10'],'max')==(4,[68,69])
assert opt(G['chi12'],'max')==(6,[67,68])
assert all(intersect(G['X79'][:i]+G['X79'][i+1:])==(68,68) for i in range(6))
print('All assertions passed.')

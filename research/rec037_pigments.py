"""Church (1915), pp. 378–379; digitized table, Prussian blue frame corrected conditionally by p. 239 prose. Run python3 rec037_pigments.py."""
from fractions import Fraction as F
from itertools import combinations
# Retained depth on the historical 0–10 scale, dry / moist / frame.
# 'Gone' coded 0, 'No change' 10; qualifiers about hue are not represented.
rows = {
 'Aureolin': (10,9,10), 'Gamboge': (1,1,1), 'Indian yellow': (0,1,1),
 'Crimson lake': ('0.5',0,0), 'Rose madder': ('8.5',8,'8.5'),
 'Indian red': (10,10,10), 'Madder brown': (9,6,8), 'Madder purple': (8,4,5),
 'Prussian blue': (10,1,'8.5'), 'French blue': (10,10,10),
 'Indigo': (10,1,1), 'Vandyke brown': (2,1,1), 'Sepia': (8,1,4),
}
# Exclude cadmium yellow, vermilion, madder carmine, and indigo+Indian red:
# at least one endpoint is qualitative only or mixture-component-specific.
rows = {k: tuple(map(F,v)) for k,v in rows.items()}
def loss_fit(data, a, b):
    # Model loss in condition a as alpha times loss in b; alpha >= 0.
    pairs = [(10-v[a],10-v[b]) for v in data.values()]
    # Convex piecewise linear max of signed residuals; minimum at a breakpoint or 0.
    lines = [(s*x,-s*y) for x,y in pairs for s in (1,-1)]
    candidates = {F(0)}
    for (c,m),(d,n) in combinations(lines,2):
        if m != n and (t := (d-c)/(m-n)) >= 0: candidates.add(t)
    return min((max(abs(x-t*y) for x,y in pairs),t) for t in candidates)
def audit():
    for a,b in [(0,1),(0,2),(2,1)]:
        reversals=[(k,l) for k,l in combinations(rows,2) if (rows[k][a]-rows[l][a])*(rows[k][b]-rows[l][b])<0]
        print('conditions',a,b,'strict reversals',len(reversals),reversals,'minimax',loss_fit(rows,a,b))
    diffs=[v[0]-v[1] for v in rows.values()]
    print('dry versus moist counts',sum(x>0 for x in diffs),sum(x==0 for x in diffs),sum(x<0 for x in diffs))
    subset={k:v for k,v in rows.items() if k not in ('Indian yellow','Crimson lake')}
    print('omit gone-coded rows',loss_fit(subset,0,1))
    assert loss_fit(rows,0,1)==(F(5),F(5,9))
    assert loss_fit(subset,0,1)==(F(9,2),F(1,2))
    # Exact witness with identical moist depth 1, radically different dry depth.
    assert rows['Indian yellow'][1]==rows['Prussian blue'][1]==1
    assert rows['Indian yellow'][0]==0 and rows['Prussian blue'][0]==10
    # No use of the corrected frame reading for the dry/moist certificate.
    assert rows['Gamboge'][1]==rows['Indigo'][1]==1
    assert rows['Gamboge'][0]==1 and rows['Indigo'][0]==10
if __name__=='__main__': audit()

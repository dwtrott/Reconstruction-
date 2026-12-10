#!/usr/bin/env python3
"""REC-054: exact conditional reconciliation of 1847 Clinic I birth counts."""
from fractions import Fraction as F

# Gillies Table 2 (PDF p.24), with February 312 as a proposed repair.
MONTHS = [(311,10),(312,6),(305,11),(312,57),(294,36),
          (268,6),(250,3),(264,5),(262,12),(278,11),(246,11),(273,8)]
ANNUAL = (3490,176)  # Semmelweis 1861 pp.56,140

def sums(rows):
    return tuple(map(sum,zip(*rows)))

def audit(feb):
    rows=MONTHS.copy(); rows[1]=(feb,6)
    a,b,c=[sums(s) for s in (rows[:3],rows[3:5],rows[5:])]
    n,d=sums(rows); missing=ANNUAL[0]-n
    assert d==ANNUAL[1]
    if missing<0:
        return {'feb':feb,'monthly_births':n,'residual':missing,'feasible':False}
    # Hypothesis: all unmatched annual births are extra denominator records;
    # no extra deaths and no negative adjustments. Enumerate group allocations.
    pairs=[]
    for x in range(missing+1): # Jan-Mar
        for y in range(missing-x+1): # Apr-May
            z=missing-x-y # Jun-Dec
            early=F(a[1],a[0]+x); late=F(c[1],c[0]+z)
            pre=F(a[1]+b[1],a[0]+b[0]+x+y)
            pairs.append((late-early,late-pre,late/pre,(x,y,z)))
    def bounds(i):
        lo=min(pairs,key=lambda r:r[i]); hi=max(pairs,key=lambda r:r[i])
        return (lo[i],lo[3]),(hi[i],hi[3])
    result={'feb':feb,'monthly_births':n,'residual':missing,'feasible':True,
            'allocations':len(pairs),'early':F(a[1],a[0]),'late':F(c[1],c[0]),
            'early_diff':bounds(0),'pre_diff':bounds(1),'risk_ratio':bounds(2),
            'min_late_extra_for_reversal':min(p[3][2] for p in pairs if p[0]<=0),
            'reversing_allocations':sum(p[0]<=0 for p in pairs)}
    assert result['early_diff'][0][0]<0<result['early_diff'][1][0]
    assert result['pre_diff'][1][0]<0
    return result

if __name__=='__main__':
    # Exact ordinary rounding to 1.92%, ties immaterial here.
    candidates=[n for n in range(6,ANNUAL[0]+1) if F(1915,1000)<=F(600,n)<F(1925,1000)]
    assert candidates==[312,313]
    print('Rounding-compatible February counts:',candidates)
    for feb in [912,*candidates]:
        r=audit(feb); print(r)
        if r['feasible']:
            for k in ['early_diff','pre_diff','risk_ratio']:
                print(k,[(float(v),w) for v,w in r[k]])
    assert audit(912)['residual']==-485
    assert audit(312)['residual']==115
    assert audit(312)['allocations']==6786
    assert audit(312)['min_late_extra_for_reversal']==84
    assert audit(313)['residual']==114

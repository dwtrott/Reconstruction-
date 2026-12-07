"""REC-016C: exact arithmetic sensitivity audit of Hood et al. (2019), DOI 10.26034/la.atl.2019.535.
Table 1 (p17), Fig 1 (p15), Fig 3 (p18). No statistical coverage assumed.
"""
from fractions import Fraction as F
from itertools import permutations, combinations

# Figure 1, oldest to youngest; no usable OSL for 5483, 5487, 5485.
ORDER = (5483, 5486, 5482, 5488, 5487, 5485, 5484)
# Table 1 combined age ratio and printed uncertainty in hundredths.
DATA = {5482:(118,9),5484:(86,19),5486:(100,6),5488:(102,15),
        5489:(88,4),5490:(98,9),4112:(66,6)}
# Figure 3 phase groups, higher number means older (phase labels not numeric dates).
PHASE = {5486:2,5482:1,5488:1,5490:1,5484:0,5489:0,4112:0}
W = tuple(i for i in ORDER if i in DATA)

def band(i,k=F(1),fixed=False):
    m,s=DATA[i]; s=0 if fixed and i==5486 else s
    return F(m)-k*s,F(m)+k*s

def classify(pairs,k=F(1),fixed=False):
    out={'agree':[],'reverse':[],'overlap':[]}
    for a,b in pairs:
        l1,u1=band(a,k,fixed); l2,u2=band(b,k,fixed)
        out['agree' if l1>u2 else 'reverse' if u1<l2 else 'overlap'].append((a,b))
    return out

def threshold(pairs,fixed=False):
    # Pairwise necessity is sufficient for a weakly ordered assignment on a poset:
    # assign each node the max lower endpoint among its descendants (including self).
    def needed(a,b):
        m,s=DATA[a]; n,t=DATA[b]
        if fixed: s=0 if a==5486 else s; t=0 if b==5486 else t
        return max(F(0),F(n-m,s+t))
    return max(needed(a,b) for a,b in pairs)

def concordance(order,ref):
    pos={v:i for i,v in enumerate(order)}
    return sum(pos[a]<pos[b] for a,b in combinations(ref,2))

if __name__=='__main__':
    wp=list(combinations(W,2))
    coarse=[(a,b) for a in W for b in W if PHASE[a]>PHASE[b]]
    allphase=[(a,b) for a in DATA for b in DATA if PHASE[a]>PHASE[b]]
    central=tuple(sorted(W,key=lambda i:-DATA[i][0]))
    print('W measured:',W,'central:',central,'concordance',concordance(central,W),'/',len(wp))
    for name,pairs in [('W full',wp),('W phase',coarse),('all phase',allphase)]:
        result=classify(pairs); agree=sum(DATA[a][0]>DATA[b][0] for a,b in pairs)
        print(name,len(pairs),'central agrees',agree,'bands',result,'k',threshold(pairs),'fixed k',threshold(pairs,True))
    assert len(W)==4 and concordance(central,W)==4
    assert len(coarse)==5 and sum(DATA[a][0]>DATA[b][0] for a,b in coarse)==3
    assert classify(wp)=={'agree':[(5482,5484)],'reverse':[(5486,5482)],'overlap':[(5486,5488),(5486,5484),(5482,5488),(5488,5484)]}
    assert threshold(wp)==F(6,5) and threshold(wp,True)==2
    # Rank completions: retain measured central order; no claims of probability.
    completions=[p for p in permutations(ORDER) if tuple(i for i in p if i in DATA)==central]
    scores=[concordance(p,ORDER) for p in completions]
    print('completions',len(scores),'min/max',min(scores),max(scores))
    print('witnesses',completions[scores.index(min(scores))],completions[scores.index(max(scores))])
    assert len(scores)==210 and max(scores)==19

from itertools import combinations
from fractions import Fraction

# Keynes-Wolf identifiers as explicitly reported by the catalogues.
V = [1,2,3,4,6,7,8,5,25,9,10,15,22,23,16,17,24,19,11,12,18,20,21,26,27,13,14,28,29,30,31,38,40,42,34,35,36,32,45,33,49,41,39,52,54,43,44,50,48,53,46,51,37,47]
C = [1,2,3,4,6,7,25,11,12,9,10,19,15,8,5,20,21,16,17,22,23,27,24,34,35,36,53,26,54,13,14,18,29,28,30,44,48,39,37,45,33,47,42,40,'ADI',31,43,49,46,38,51,32,50,41]
F = list(range(1,55)) # 1893 facsimile contents in corresponding numbering

def compare(a,b):
    common = set(a)&set(b)
    x=[i for i in a if i in common]; y=[i for i in b if i in common]
    p={v:i for i,v in enumerate(y)}
    inv=sum(p[i]>p[j] for i,j in combinations(x,2))
    edges=lambda s:set(zip(s,s[1:]))
    shared=edges(x)&edges(y)
    # LCS for unique IDs = longest increasing subsequence of ranks.
    best=[]
    for i,v in enumerate(x):
        prior=max((best[j] for j in range(i) if p[x[j]]<p[v]),key=len,default=[])
        best.append(prior+[v])
    lcs=max(best,key=len)
    return len(x),inv,len(shared),len(edges(a)&edges(b)),len(lcs),lcs

assert len(V)==len(C)==54 and set(V)==set(F)
assert len(set(C))==54 and set(V)-set(C)=={52} and set(C)-set(V)=={'ADI'}
for name,a,b in [('V vs c',V,C),('V vs 1893',V,F),('c vs 1893',C,F)]:
    n,inv,adj,actual,lcs,witness=compare(a,b)
    print(name,n,inv,Fraction(inv,n*(n-1)//2),adj,actual,lcs,n-lcs,witness)
# Section membership uses V's first 27 positions, and c's first experience
# frontispiece/title (29 precedes 28); the 1893 facsimile has same boundary as V.
pre=C[:min(C.index(28),C.index(29))]
print('Experience identifiers before c boundary:',sorted(set(pre)-set(V[:27])))
print('Innocence identifiers after c boundary:',sorted(set(V[:27])-set(pre)))
# Unprojected insertion slots for missing 52, keeping all surviving order fixed.
assert len(C)+1==55
# Two distinct reference-based insertion policies: immediately before 54 (V),
# immediately before 53 (1893). Neither implies the actual historical location.
print('Insertion indices (zero based):',C.index(54),C.index(53))

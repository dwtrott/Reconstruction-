"""REC-017B: catalogue-derived intact-leaf order bounds; Python 3 standard library."""
from itertools import permutations, combinations
from math import factorial

# NGV P122.1-14-1988, paired by exhibition guide pp.8-21.
# Raw object 26757 says leaf 7 verso; guide p.21 says leaf 1 verso.
B = [(35,36),(18,25),(16,17),(13,14),(24,27),(19,54),(23,53)]
V = [1,2,3,4,6,7,8,5,25,9,10,15,22,23,16,17,24,19,11,12,18,20,21,26,27,13,14,28,29,30,31,38,40,42,34,35,36,32,45,33,49,41,39,52,54,43,44,50,48,53,46,51,37,47]
c = [1,2,3,4,6,7,25,11,12,9,10,19,15,8,5,20,21,16,17,22,23,27,24,34,35,36,53,26,54,13,14,18,29,28,30,44,48,39,37,45,33,47,42,40,0,31,43,49,46,38,51,32,50,41]
F = list(range(1,55))
X = sum(B, ())
S = set(X)
assert len(X) == len(S) == 14
assert factorial(14)//factorial(7) == 17297280
expected = [(41,21,65,33),(46,26,62,105),(41,13,71,12)]
for (name, ref), exp in zip([("V",V),("c",c),("1893",F)], expected):
    p = [i for i in ref if i in S]
    assert len(p) == 14 and set(p) == S
    rank = {i:j for j,i in enumerate(p)}
    def inv(seq):
        return sum(rank[a] > rank[b] for a,b in combinations(seq,2))
    vals = [(inv(sum(b,())),b) for b in permutations(B)]
    assert len(vals) == factorial(7)
    lo, hi = min(vals), max(vals)
    ties = sum(v == lo[0] for v,b in vals)
    assert (inv(X),lo[0],hi[0],ties) == exp
    intact = [b for b in B if rank[b[1]]-rank[b[0]] == 1]
    assert intact == [(35,36),(16,17),(13,14)]
    print(name, "catalogue",inv(X),"min",lo,"max",hi,"minimizers",ties,"intact",intact)
cross = [b for b in B if b[0] in V[:27] and b[1] in V[27:]]
assert cross == [(19,54),(23,53)]
assert not any(all((i in V[:27]) >= (j in V[:27]) for i,j in combinations(sum(b,()),2)) for b in permutations(B))
print("All checks passed; cross-section pairs:",cross)

"""REC-013: Seager's 1840 exterior exposure guide. Python 3, stdlib only.

Source: A Full Description of the Daguerreotype Process (New York, 1840),
printed p. 16, PDF page index 23; visually transcribed. Recommendations,
not a raw experimental sample. First six columns are scalar, last is a range.
"""
from fractions import Fraction as Q
from itertools import combinations
from math import log2

T = [
    [15,8,6,5,6,7],
    [16,12,7,6,7,8],
    [25,18,14,12,14,16],
    [30,20,18,16,15,20],
    [50,30,25,20,20,30],
]
LATE = [(12,30),(15,40),(25,40),(35,50),(50,70)]
WEATHER = ["brilliant clear","clear slight vapor","hazy sunshine",
           "light cloud","quite cloudy"]
HOURS = ["8","9","10","11 to 1","1 to 2","2 to 3","3 and after"]

def rectangles():
    for i,k in combinations(range(5),2):
        for j,l in combinations(range(6),2):
            q = Q(T[i][j]*T[k][l], T[i][l]*T[k][j])
            yield max(q, 1/q), (i,k,j,l)

def audit():
    rect = list(rectangles())
    assert len(rect) == 150
    bound4 = max(q for q,_ in rect)
    assert bound4 == Q(8,5)
    # F = (8/5)^(1/4). Pair (c,e) denotes c*F**e.
    # Exact upper certificate: compare fourth powers of predicted/printed ratios.
    a = [(Q(5),1),(Q(6),1),(Q(56,5),0),(Q(16),-1),(Q(201,10),0)]
    b = [(Q(3),-2),(Q(2),-2),(Q(23,20),0),(Q(1),0),
         (Q(223,200),0),(Q(133,100),0)]
    ratios4 = []
    for i,row in enumerate(T):
        for j,v in enumerate(row):
            c,e = a[i]; d,f = b[j]
            ratio4 = (c*d/v)**4 * bound4**(e+f)
            assert 1/bound4 <= ratio4 <= bound4
            ratios4.append(max(ratio4,1/ratio4))
    assert max(ratios4) == bound4
    # Late range: choose multiplier 3. No midpoint imputation.
    for (c,e),(lo,hi) in zip(a,LATE):
        assert lo**4 <= (3*c)**4 * bound4**e <= hi**4
    # Robust rectangle lower bound if scalar entries were nearest-minute rounded.
    # Brilliant vs light cloud, 8 vs 11 to 1.
    rounded_q = Q(29,2)*Q(31,2)/(Q(11,2)*Q(61,2))
    assert rounded_q > 1
    F = float(bound4)**0.25
    print("scalar entries:",sum(map(len,T)),"ranges:",len(LATE))
    print("max cross-ratio:",bound4,"rectangles:",[r for q,r in rect if q==bound4])
    print("exact optimal symmetric multiplicative factor:",F)
    print("stops:",log2(F),"nearest-minute robust lower factor:",float(rounded_q)**.25)
    print("8am/noon ratios:",[float(Q(row[0],row[3])) for row in T])
    print("late witness minutes:",[float(c)*F**e*3 for c,e in a])

if __name__ == "__main__":
    audit()

#!/usr/bin/env python3
"""REC-027B: exact endpoint model witnesses; no fitted thermal constants."""
from fractions import Fraction as F
from math import log

# Visually checked p. 289 and p. 290 (No. 1 exposed; No. 2,3 controls).
edge = [(F(97,2),F(97,2),F(48)),(F(111,2),F(97,2),F(48)),(F(57),F(49),F(97,2))]
quarter = [(F(57),F(49),F(97,2)),(F(117,2),F(199,4),F(49)),(F(59),F(201,4),F(199,4)),(F(59),F(50),F(99,2))]
half = [(F(101,2),F(101,2),F(50)),(F(231,4),F(50),F(99,2)),(F(117,2),F(50),F(99,2)),(F(235,4),F(50),F(99,2))]
def contrast(start,end,c):
    return (end[0]-start[0])-(end[c]-start[c])
assert edge[-1]==quarter[0]
for c in (1,2):
    assert contrast(edge[0],edge[-1],c)==8
    assert contrast(edge[0],quarter[-1],c)==9
    assert contrast(quarter[0],quarter[-1],c)==1
    assert contrast(half[0],half[-1],c)==F(35,4)

# t is retention over 2 min, so a=t^5 and b=t^8.
def equilibrium(t):
    a,b=t**5,t**8
    return {"edge":8/(1-a),"quarter":(9-8*a)/(1-a),"half":F(35,4)/(1-b)}
cases=[(F(1,2),["quarter","half","edge"]),
       (F(2,3),["edge","quarter","half"]),
       (F(7,10),["edge","half","quarter"])]
for t,order in cases:
    y=equilibrium(t)
    assert sorted(y,key=y.get,reverse=True)==order
    a,b=t**5,t**8
    assert (1-a)*y["edge"]==8
    assert 8*a+(1-a)*y["quarter"]==9
    assert (1-b)*y["half"]==F(35,4)
    print(f"t={t}, tau={-2/log(float(t)):.6f} min, "+str({k:round(float(v),6) for k,v in y.items()}))

# Exact constants in analytical proof that half is never a maximum.
# For a<=1/8, a^(3/5)<3/10, hence b<3a/10 and
# 1+3a-36b+32ab > 1-39a/5 >= 1/40.
assert F(1,8)**3 < F(3,10)**5
assert 1-F(39,5)*F(1,8)==F(1,40)
# For a>=1/8, secant slope (1-a^(8/5))/(1-a) increases.
# At 1/8, use b<3/80: slope > 11/10 > 35/32.
assert (1-F(3,80))/(1-F(1,8))==F(11,10)>F(35,32)
# Independent rational-grid cross-check; not the proof.
for n in range(1,1000):
    y=equilibrium(F(n,1000))
    assert y["half"]<max(y["edge"],y["quarter"])
print("999 exact rational retention grid points passed; analytical proof in note.")

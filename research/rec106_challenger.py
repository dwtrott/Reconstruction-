from fractions import Fraction as F
from math import sqrt, degrees, acos

# Murray (1895), Summary, p. 878 (image checked).
L1, L2, serial = 4575, 4475, 1500
metres = F(18288, 10000)
assert (L1-L2)*metres == F(4572,25)
assert L2*metres == F(204597,25)
assert L1*metres == F(209169,25)
assert F(serial,L2) == F(60,179)
# Sharp minimax error for two different local depths within delta fathoms.
# Witness: D1=L1-e, D2=L2+e, where e=max(0,(gap-delta)/2).
for delta in range(0,151):
    e=max(F(0),F(L1-L2-delta,2))
    d1,d2=L1-e,L2+e
    assert abs(d1-d2)<=delta
    assert max(abs(L1-d1),abs(L2-d2))==e
    # one-sided overread: D1=L1-b, D2=L2
    b=max(0,L1-L2-delta)
    assert abs(L1-b-L2)<=delta
    assert b>=0
# Straight taut line alternative; not historical calibration.
assert L1**2-L2**2==905000
x=sqrt(L1**2-L2**2)
# Haeckel (1887), p. clxi textual witness; yearbook 1876 34.5 F
# is a different reported depth/channel; don't average them.
assert (F('35.2')-32)*F(5,9)==F(16,9)
assert (F('34.5')-32)*F(5,9)==F(25,18)
assert F('35.2')-F('34.5')==F(7,10)
# 3 of 4 thermometers broken (Summary p.878); pressure gauge failed.
assert F(1+2,2+2)==F(3,4)
print('casts m:', float(L1*metres), float(L2*metres))
print('same-depth minimax m:',float(F(L1-L2,2)*metres))
print('serial fraction:',float(F(serial,L2)), 'unprofiled m:',float((L2-serial)*metres))
print('taut-line offset m:',x*float(metres),'angle degrees:',degrees(acos(L2/L1)))
print('151 conditional bound witnesses passed; all assertions passed')

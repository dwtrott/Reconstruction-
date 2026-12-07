"""REC-013B: exact checks on Newhall's 1937 transcription of Hubert (1840)."""
from fractions import Fraction as Q
from itertools import product
from math import log2

# axes: diffuse illumination, colored subject, winter; minutes
cells = dict(zip(product((0, 1), repeat=3), [
    (4, 5, 6), (8, 9, 10), (8, 9, 10), (12, 15, 17),
    (12, 15, 18), (25, 30, 40), (20, 25, 30), (40, 50, 60),
]))

def predict(factors, bits):
    a, *multipliers = map(Q, factors)
    for m, bit in zip(multipliers, bits):
        a *= m ** bit
    return a

def interval_check(factors):
    return all(lo <= predict(factors, k) <= hi for k, (lo, _, hi) in cells.items())

assert interval_check((5, 3, Q(17, 10), 2))
# Exact factor projections: bounds from matched cell ratios, endpoints certified.
witnesses = [
    ((5, Q(5, 2), Q(8, 5), 2), (Q(9, 2), Q(15, 4), Q(16, 9), 2)),
    ((6, 3, Q(4, 3), Q(5, 3)), (4, Q(16, 5), Q(17, 8), 2)),
    ((6, 3, Q(8, 5), Q(25, 18)), (Q(9, 2), Q(16, 5), Q(16, 9), Q(17, 8))),
]
for axis, (low_w, high_w) in enumerate(witnesses):
    pairs = [(v, cells[tuple(1 if j == axis else b for j, b in enumerate(k))])
             for k, v in cells.items() if not k[axis]]
    lower = max(Q(b[0], a[2]) for a, b in pairs)
    upper = min(Q(b[2], a[0]) for a, b in pairs)
    assert interval_check(low_w) and interval_check(high_w)
    assert low_w[axis + 1] == lower and high_w[axis + 1] == upper
    print(('diffuse', 'colored', 'winter')[axis], lower, upper)

# Central-entry minimax factor F: F^4=6/5. A rank-one identity on
# the indicated four cube vertices forces this lower bound.
M = {k: v[1] for k, v in cells.items()}
plus = [(0, 1, 0), (1, 0, 1)]
minus = [(0, 0, 1), (1, 1, 0)]
assert [sum(k[j] for k in plus) for j in range(3)] == [sum(k[j] for k in minus) for j in range(3)]
F4 = Q(M[plus[0]] * M[plus[1]], M[minus[0]] * M[minus[1]])
assert F4 == Q(6, 5)
# Fourth powers of base and multipliers; exact rational certificate.
fourth = (Q(27, 5)**4 / F4, Q(25, 9)**4 * F4**2,
          Q(5, 3)**4, Q(5, 3)**4 * F4**2)
for k, m in M.items():
    ratio4 = predict(fourth, k) / m**4
    assert 1/F4 <= ratio4 <= F4
print('central minimax F^4:', F4, 'F:', float(F4)**.25,
      'stops:', log2(float(F4))/4)
print('All exact assertions passed.')

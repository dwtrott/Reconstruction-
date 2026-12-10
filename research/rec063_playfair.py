"""REC-063: audit of Playfair (1801), pp. 43, 45, 47–48.
Historical printed numbers, not modern estimates. Python 3, stdlib only.
"""
from fractions import Fraction as F

# name, square miles, inhabitants, printed density, acres, printed acres/person,
# revenue pounds, printed tax/person in old pence (240 pence/pound)
ROWS = [
    ('Portugal', 27000, 1838000, 67, 17280000, F(10), 2150000, 278),
    ('Sardinia and Savoy', 20000, 3253000, 162, 12800000, F(4), 1850000, 126),
    ('Seven United Provinces', 10000, 2758000, 257, 6400000, F(7,3), 3500000, 387),
]
# p. 48: explicitly listed separately from the fourteen charted powers.
SMALL = [
    ('Venice', 13800, 2600000), ('Switzerland', 15000, 2000000),
    ('State of the church', 13800, 2000000), ('Tuscany', 7000, 1250000),
    ('Genoa', 1440, 400000), ('Parma', 1440, 300000),
    ('Modena', 1440, 320000), ('Ragusa', 352, 56000),
    ('Malta', 128, 150000), ('Lucca', 288, 120000),
    ('Monaco', 49, 10000), ('Marino', 32, 5000),
]

def audit():
    gaps, counts = [], []
    for name, a, p, d, ac, ap, r, t in ROWS:
        assert ac == 640*a
        density, tax = F(p,a), F(240*r,p)
        # Relaxed closed rounding intervals; allowing ties cannot erase a gap.
        D = (a*(d-F(1,2)), a*(d+F(1,2)))
        T = (F(240*r)/(t+F(1,2)), F(240*r)/(t-F(1,2)))
        gap = max(D[0],T[0])-min(D[1],T[1])
        assert gap > 0 and not D[0] <= p <= D[1] and not T[0] <= p <= T[1]
        gaps.append(gap)
        count = sum(F(q,b)>density for _,b,q in SMALL)
        counts.append(count)
        print(name, 'density', float(density), 'acres/person', float(F(ac,p)),
              'revenue/person (pence)', float(tax), 'density P', D,
              'tax P', tuple(map(float,T)), 'gap', float(gap), 'omitted denser', count)
    assert counts == [12,8,3]
    assert [int(g) for g in gaps] == [30282,259881,391649]
    assert sum(a for _,a,p in SMALL) == 54769
    assert sum(p for _,a,p in SMALL) == 9211000
    assert F(9211000,54769) > 168
    # Same sign of normalized revenue-minus-population for unequal ratios:
    assert F(1800000,2600000) < 1 and F(1000000,2000000) < 1
    assert F(1800000,2600000) != F(1000000,2000000)
    print('Separate table total: 54769 square miles; 9211000 inhabitants (raw sums).')
    print('All checks passed.')

if __name__ == '__main__':
    audit()

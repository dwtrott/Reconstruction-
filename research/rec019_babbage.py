from collections import Counter
from decimal import Decimal, localcontext, ROUND_HALF_UP

# Babbage, Memoirs vol III pp 65–67, read 1827-03-09, table;
# visually checked Roegel 2012 PDF page 11 and TCD Fig 20 text extraction.
N = (24626, 38962, 57628, 57629, 63747, 67951)
V = '39751 13420 35875 10436 97412 58424'
A = '40 13 36 10 97 58'
B = '39 12 36 10 97 58'
C = '39 12 35 11 98 59'
ROWS = [
 ('Vlacq Gouda 1628', V), ('Vlacq London 1633', V),
 ('Wingate 1633', '39 13 35 10 97 58'),
 ('Newton 1658', '397 134 359 104 974 584'),
 ('Sherwin 1726', A), ('Sherwin 1741', A), ('Sherwin 1742', A),
 ('Gardiner London 1742', A), ('Sherwin 1761', A), ('Sherwin 1770', A),
 ('Gardiner Avignon 1770', A), ('Schulze 1778', A),
 ('Gardiner Florence 1782', A), ('Taylor 1792', B),
 ('Vega 1794', '38751 12420 35475 10836 97512 58524'),
 ('Callet 1795', A), ('Delambre 1801', A), ('Hutton 1804', B),
 ('Hutton 1811', B), ('Vega 1820', C), ('Hutton 1822', B),
 ('Babbage 1826 [table label]', C),
]

def truth(n, p, precision=50):
    with localcontext() as ctx:
        ctx.prec = precision
        return str(Decimal(n).log10().quantize(Decimal(1).scaleb(-p), rounding=ROUND_HALF_UP)).split('.')[1]

def to7(s):
    # Suffix begins at decimal position 6; retain 2 digits after rounding.
    d = 10**(len(s)-2)
    return (2*int(s)+d)//(2*d)

def main():
    for n in N:
        for p in (7,8,10):
            assert truth(n,p,50)==truth(n,p,80)
    expected = tuple(int(truth(n,7)[5:]) for n in N)
    native = [[s == truth(n,5+len(s))[5:] for n,s in zip(N,row.split())] for _,row in ROWS]
    profiles = [tuple(map(to7,row.split())) for _,row in ROWS]
    print('Seven-place correct suffixes:',expected)
    print('Native-precision correct counts:',list(map(sum,zip(*native))))
    print('Seven-place correct counts:', [sum(p[i]==expected[i] for p in profiles) for i in range(6)])
    print('Seven-place profiles:',Counter(profiles))
    print('Native-precision fully correct:',[name for (name,_),flags in zip(ROWS,native) if all(flags)])
    for i,n in enumerate(N):
        print(n, Counter(p[i] for p in profiles), 'unique-profile votes',Counter(p[i] for p in set(profiles)))
    print('Vlacq 10-place error in 10^-10 units:',[int(s)-int(truth(n,10)[5:]) for n,s in zip(N,V.split())])
    # Compare independently rounded modern 8- or 10-place values after a second rounding.
    print('Double rounding controls:',[(n,p) for n in N for p in (8,10) if to7(truth(n,p)[5:]) != int(truth(n,7)[5:])])
    assert len(ROWS)==22 and all(len(r.split())==6 for _,r in ROWS)
    assert expected==(39,12,35,11,98,59)
    assert all(Counter(p[i] for p in profiles).most_common(1)[0][0]!=expected[i] for i in range(6))
    assert sum(all(f) for f in native)==3
    assert len(set(profiles))==4
    # The contemporary meeting summary's proposed first correction is 3913940, not 3913939.
    assert truth(24626,7)=='3913939'

if __name__=='__main__':
    main()

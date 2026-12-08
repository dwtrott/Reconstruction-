"""REC-023C: Robyn (1867), pp. 22–25, bounded contextual decoder.
Run with Python 3. No third-party dependencies. Not a full Braille parser.
"""
from collections import Counter
from itertools import product

WEIGHTS = (1, 2, 4, 8)  # short durations in units of 1/128 whole note
METERS = {'3/8':48, '2/4':64, '3/4':96, '4/4':128, '9/8':144}

def counts(w):
    """Coefficient of x^M in product (x^a + x^(16a))."""
    c = Counter({0:1})
    for a in w:
        nxt = Counter()
        for total, n in c.items():
            nxt[total+a] += n
            nxt[total+16*a] += n
        c = nxt
    return c

def brute(w):
    return Counter(sum(a*b for a,b in zip(w,z)) for z in product((1,16), repeat=len(w)))

def omit_octave(p,q):
    """Diatonic C-based indices; repeat and compound intervals convention explicit."""
    d = abs(p-q)
    return d <= 2 or (d <= 4 and p//7 == q//7)

def main():
    # Finite model: seven octaves of seven diatonic pitches each.
    omitted = 0
    for p in range(49):
        codes = [(q%7, None if omit_octave(p,q) else q//7) for q in range(49)]
        assert len(set(codes)) == 49
        omitted += sum(o is None for _,o in codes)
    print('Octave: omitted, marked, total', omitted, 49**2-omitted, 49**2)
    # On an interior octave, all seven pitch classes have a unique unmarked representative.
    assert all(sum(omit_octave(p,q) for q in range(49)) == 7 for p in range(7,42))
    hist = {m:Counter() for m in METERS}
    first = {}
    for n in range(1,9):
        by_meter = {m:Counter() for m in METERS}
        for w in product(WEIGHTS,repeat=n):
            c = counts(w)
            if n <= 4:
                assert c == brute(w)
            for m,M in METERS.items():
                by_meter[m][c[M]] += 1
        for m,h in by_meter.items():
            hist[m].update(h)
            if sum(v for k,v in h.items() if k>1) and m not in first:
                first[m] = n
    assert first == {'9/8':3,'3/8':5,'3/4':5,'2/4':6,'4/4':6}
    print('meter, total feasible strings, unique, ambiguous, first ambiguous length, maximum multiplicity')
    for m,h in hist.items():
        print(m, sum(v for k,v in h.items() if k), h[1], sum(v for k,v in h.items() if k>1), first[m], max(h))
        assert sum(h.values()) == sum(4**n for n in range(1,9))
    assert counts((8,8,8))[144] == 3
    print('9/8 example:', [tuple(a*b for a,b in zip((8,8,8),z)) for z in product((1,16),repeat=3) if sum(8*b for b in z)==144])

if __name__ == '__main__':
    main()

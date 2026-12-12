"""REC-098: illustrative models, not transcribed historical measurements."""
from collections import Counter
from itertools import product
from math import comb, hypot, isclose

# Six-key subset, equal normalized contributions, one additive channel.
counts = Counter(sum(bits) for bits in product((0, 1), repeat=6) if any(bits))
assert counts == {k: comb(6, k) for k in range(1, 7)}
assert sum(counts.values()) == 63 and counts[3] == 20
assert sum((2, 0)) == sum((1, 1))  # differing multiplicity, unknown amplitudes
print('Nonempty key subsets per aggregate level:', sorted(counts.items()))

# An illustrative first-order recorder, not fitted to the historical device.
# For sinusoidal input at f, steady-state amplitude gain = 1/hypot(1,f/fc).
fc = 5.0
freqs = (2, 4, 8, 12)
gains = [1 / hypot(1, f / fc) for f in freqs]
assert all(a > b for a, b in zip(gains, gains[1:]))
for f, gain in zip(freqs, gains):
    # Alternative recorder fc=10: choose input amplitude to match output.
    other_gain = 1 / hypot(1, f / 10)
    other_amplitude = gain / other_gain
    assert isclose(other_amplitude * other_gain, gain, rel_tol=1e-12)
    print(f'{f:2d} Hz: constant-input observed amplitude={gain:.6f}; alternative input={other_amplitude:.6f}')

# Earliest-path delay only, not threshold crossing or measured pneumatic speed.
L, c = 1.2, 343.0  # illustrative length in m and speed in m/s
points = [L*i/1000 for i in range(1001)]
one = [x/c for x in points]
two = [min(x, L-x)/c for x in points]
assert isclose(max(one), L/c) and isclose(max(two), L/(2*c))
print(f'Illustrative maximum earliest-path delays: {1000*max(one):.6f}, {1000*max(two):.6f} ms')

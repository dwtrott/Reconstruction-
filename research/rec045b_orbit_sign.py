#!/usr/bin/env python3
"""Conditional two-body sensitivity, not an independent orbit fit."""
from fractions import Fraction as F
from math import sqrt, isclose

q, e = F("0.329025"), F("1.000172")
dq = de = F(1, 2_000_000)
lo = (e-de-1)/(q+dq)
hi = (e+de-1)/(q-dq)
inv_a = (1-e)/q
assert 0 < lo < -inv_a < hi
assert F("1.000")-F(".0005") < 1 < F("1.000")+F(".0005")
assert round(float(e), 3) == 1.0
assert round(float(e), 4) == 1.0002
vunit = 29.7847 # km/s, approximate circular speed at 1 AU
v_inf = vunit*sqrt(float(-inv_a))
delta_v = vunit/sqrt(float(q))*(sqrt(float(1+e))-sqrt(2))
# Illustrative mirrored elliptic countermodel, not a measured orbit.
e_ell = 2-e
a_ell = q/(1-e_ell)
assert a_ell == -q/(1-e)
period = float(a_ell)**1.5
assert isclose(v_inf, .68099356, rel_tol=1e-7)
assert 0.00315 < delta_v < .00317
print("1/a [AU^-1]", float(inv_a))
print("rounding-only 1/a interval", -float(hi), -float(lo))
print("v_inf [km/s]", v_inf)
print("perihelion speed above parabolic [m/s]", 1000*delta_v)
print("illustrative reflected ellipse period [years]", period)

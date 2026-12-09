"""REC-045: primary-text / 2021 printed-table crosswalk; Python 3 stdlib."""
from math import radians, degrees, sin, cos, asin, dist

# Date, site, RA (seconds of time), signed declination (arcseconds),
# 2021 table RA (minutes of time), signed declination (arcminutes).
def hms(h,m,s): return h*3600+m*60+s
def dms(sign,d,m,s): return sign*(d*3600+m*60+s)
rows = [
 (7,'Bond',hms(17,10,56.2),dms(1,70,1,18),17*60+11,70*60+1),
 (9,'Bond',hms(16,44,14.4),dms(1,55,31,51),16*60+44,55*60+32),
 (11,'Bond',hms(16,32,0.2),dms(1,36,38,7),16*60+32,36*60+38),
 (14,'Bond',hms(16,20,34.7),dms(1,9,51,17),16*60+21,9*60+51),
 (15,'Bond',hms(16,17,59),dms(1,2,36,13),16*60+18,2*60+36),
 (18,'Bond',hms(16,11,10.1),dms(-1,13,18,49),16*60+11,-(13*60+19)),
 (12,'Vienna',hms(16,28,33.45),dms(1,29,32,54.1),16*60+29,29*60+33),
 (14,'Vienna',hms(16,21,11.84),dms(1,11,23,28.1),16*60+21,11*60+23),
 (16,'Vienna',hms(16,16,1.88),dms(-1,2,9,4.2),16*60+18,-(2*60+9)),
 # Dawes RA printed as angular degrees, convert arcseconds to time seconds.
 (17,'Dawes',dms(1,243,24,48.6)/15,90*3600-dms(1,97,56,12.8),16*60+18,-(7*60+54)),
]

def vec(a,b):
    a,b=radians(a),radians(b)
    return cos(b)*cos(a),cos(b)*sin(a),sin(b)
def sep(a,b): return degrees(2*asin(min(1,dist(vec(*a),vec(*b))/2)))
def wrapped(a,b): return (b-a+180)%360-180

def main():
    failures=[]
    for day,site,ra,dec,ra2,dec2 in rows:
        dra=ra2*60-ra; dd=dec2*60-dec
        angle=sep((ra/240,dec/3600),(ra2/4,dec2/60))*60
        if abs(dra)>30 or abs(dd)>30: failures.append((day,site))
        print(f'{day:2} {site:6} RA delta {dra:8.2f}s time; dec delta {dd:7.2f} arcsec; separation {angle:7.3f} arcmin')
    assert failures==[(16,'Vienna'),(17,'Dawes')]
    # Earlier positions from Haley (2021), Table 2; not original manuscripts.
    early=[(1,2,35,81,9),(2,0,11,84,22),(3,22,11,84,52),(5,18,11,79,58)]
    xy=[(day,(h+m/60)*15,d+n/60) for day,h,m,d,n in early]
    for p,q in zip(xy,xy[1:]):
        ra=abs(wrapped(p[1],q[1])); a=sep(p[1:],q[1:]);print(f'Oct {p[0]}-{q[0]}: RA {ra:.3f} deg, great-circle {a:.6f} deg, ratio {ra/a:.3f}')
    assert abs(sep(xy[0][1:],xy[2][1:])-8.21842534485)<1e-9
    assert abs(wrapped(xy[0][1],xy[2][1]))==66

if __name__=='__main__': main()

"""REC-018: 1908 training / 1912 additional-star retrospective test."""
from math import log10, sqrt

# HV, period (days), magnitude at maximum, magnitude at minimum, new in 1912
# 1912 Circular 173 Table I p.2; old rows checked against 1908 Table VI p.106.
ROWS = [
    (1505,1.25336,14.8,16.1,0),(1436,1.6637,14.8,16.4,0),
    (1446,1.7620,14.8,16.4,0),(1506,1.87502,15.1,16.3,0),
    (1413,2.17352,14.7,15.6,1),(1460,2.913,14.4,15.7,1),
    (1422,3.501,14.7,15.9,1),(842,4.2897,14.6,16.1,0),
    (1425,4.547,14.3,15.3,0),(1742,4.9866,14.3,15.5,0),
    (1646,5.311,14.4,15.4,0),(1649,5.323,14.3,15.2,0),
    (1492,6.2926,13.8,14.8,1),(1400,6.650,14.1,14.8,0),
    (1355,7.483,14.0,14.8,1),(1374,8.397,13.9,15.2,0),
    (818,10.336,13.6,14.7,0),(1610,11.645,13.4,14.6,1),
    (1365,12.417,13.8,14.8,1),(1351,13.08,13.4,14.4,1),
    (827,13.47,13.4,14.3,0),(822,16.75,13.0,14.6,1),
    (823,31.94,12.2,14.1,0),(824,65.8,11.4,12.8,0),(821,127,11.2,12.1,0),
]
OLD_IDS = {818,821,823,824,827,842,1374,1400,1425,1436,1446,1505,1506,1646,1649,1742}
old = [r for r in ROWS if not r[-1]]
new = [r for r in ROWS if r[-1]]
assert len(ROWS) == len({r[0] for r in ROWS}) == 25
assert len(old) == 16 and len(new) == 9 and {r[0] for r in old} == OLD_IDS
assert all(r[2] < r[3] for r in ROWS)

def mean(xs):
    return sum(xs)/len(xs)

def fit(rs,x,y):
    xx = [x(r) for r in rs]; yy = [y(r) for r in rs]
    xm = mean(xx); ym = mean(yy); sxx = sum((t-xm)**2 for t in xx)
    b = sum((t-xm)*(v-ym) for t,v in zip(xx,yy))/sxx if sxx else 0
    return ym-b*xm,b

def rmse(rs,x,y,a,b):
    return sqrt(mean([(y(r)-a-b*x(r))**2 for r in rs]))

def rounding_delta(train,test,x):
    # Each y may differ independently by <= 0.05 mag. Periods held fixed.
    xx = [x(r) for r in train]; xm = mean(xx); sxx = sum((t-xm)**2 for t in xx)
    bounds = [.05*(1+sum(abs(1/len(train)+((x(r)-xm)*(t-xm)/sxx if sxx else 0)) for t in xx)) for r in test]
    return sqrt(mean([z*z for z in bounds]))

logp = lambda r: log10(r[1])
mid = lambda r: (r[2]+r[3])/2
models = [('log',logp),('linear',lambda r:r[1]),('constant',lambda r:0)]
for name,y in [('maximum',lambda r:r[2]),('minimum',lambda r:r[3]),('midpoint',mid)]:
    print(name)
    intervals = {}
    for label,x in models:
        a,b = fit(old,x,y); error = rmse(new,x,y,a,b); d = rounding_delta(old,new,x)
        intervals[label] = (max(0,error-d),error+d)
        print(label, 'intercept/slope', a,b,'train RMSE',rmse(old,x,y,a,b),'test RMSE',error,'rounding envelope',intervals[label])
    if name == 'midpoint':
        assert intervals['log'][1] < min(intervals['linear'][0],intervals['constant'][0])
        assert abs(fit(old,logp,y)[1]+2.0970273681153992)<1e-10
    print('new-only log fit',fit(new,logp,y),'all log fit',fit(ROWS,logp,y))
assert all(min(r[1] for r in old)<r[1]<max(r[1] for r in old) for r in new)
print('midpoint old log fit excluding P>20 days',fit([r for r in old if r[1]<20],logp,mid))
print('Checks passed.')

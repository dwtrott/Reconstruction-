"""REC-043. Chadwick 1860 Table M p23; Wright 1880 census vol II pp572-573.
UK amounts in old pence; US amounts in printed cents. None = no wage.
Python 3 standard library; see accompanying provenance note.
"""
from fractions import Fraction as F
from collections import Counter
# Department, occupation, UK 1839/49/59, US 1839/49/59 (image readings)
ROWS = [
('general','engine tender',(288,336,360),(576,672,720)),
('general','stoker',(192,204,216),(384,408,432)),
('general','lodge keeper',(216,240,252),(432,480,504)),
('general','warehouse boys',(90,90,96),(180,180,192)),
('general','warehousemen',(216,240,264),(432,480,528)),
('general','night watchmen',(192,192,216),(389,384,432)),
('carding','scutcher women/girls',(84,90,96),(168,180,192)),
('carding','strippers',(132,144,168),(264,288,336)),
('carding','grinders',(156,156,180),(312,312,360)),
('carding','overlookers',(300,336,336),(600,672,672)),
('carding','card minders boys',(72,78,84),(144,156,168)),
('carding','drawing-frame tenters',(78,84,96),(156,168,192)),
('carding','bobbin and fly tenters',(90,102,108),(180,204,216)),
('self-acting','minders 4-24',(192,216,240),(384,432,480)),
('self-acting','minders 25-40',(216,222,264),(432,444,528)),
('self-acting','piecers',(96,108,120),(192,216,240)),
('self-acting','overlookers',(240,264,312),(480,528,624)),
('throstle','girls 14-18',(48,54,60),(96,108,120)),
('throstle','women 18+',(84,90,108),(168,180,216)),
('throstle','overlookers',(216,240,288),(432,480,576)),
('throstle','doffers boys',(60,66,72),(120,132,144)),
('reeling','throstle reelers',(108,114,114),(210,228,228)),
('reeling','cop reelers',(102,108,108),(204,216,216)),
('reeling','pin winders girls',(66,72,66),(132,144,132)),
('reeling','bobbin winders women',(108,114,108),(216,228,216)),
('reeling','warpers',(264,264,276),(528,528,552)),
('reeling','drawers',(222,222,228),(444,444,456)),
('reeling','dressers',(240,240,240),(480,480,480)),
('reeling','sizers',(276,276,300),(552,552,600)),
('reeling','beamers',(264,264,264),(528,528,528)),
('doubling','doublers women',(84,90,108),(168,180,216)),
('doubling','doffers girls',(48,54,60),(96,108,120)),
('doubling','overlooker',(288,300,336),(576,600,672)),
('doubling','jobbers',(120,132,156),(240,264,312)),
('gassing','gassers young women',(None,102,114),(None,102,228)),
('gassing','singers by oil',(96,None,None),(192,None,None)),
]
H=(69,60,60)
def sign(x): return (x>0)-(x<0)
def run():
    pairs=[(g,n,1839+10*j,a,b) for g,n,uk,us in ROWS for j,(a,b) in enumerate(zip(uk,us)) if a is not None and b is not None]
    errors=[(g,n,y,a,b,b-2*a) for g,n,y,a,b in pairs if b!=2*a]
    assert len(pairs)==105
    assert errors==[('general','night watchmen',1839,192,389,5),('reeling','throstle reelers',1839,108,210,-6),('gassing','gassers young women',1849,102,102,-102)]
    print('Wage cells, mismatches:',len(pairs),errors)
    complete=[(g,n,a,b) for g,n,a,b in ROWS if None not in a]
    print('Complete rows:',len(complete))
    for j,k in [(0,1),(1,2),(0,2)]:
        weekly=Counter(sign(a[k]-a[j]) for _,_,a,_ in complete)
        hourly=Counter(sign(F(a[k],H[k])-F(a[j],H[j])) for _,_,a,_ in complete)
        ratios=[F(a[k]*H[j],a[j]*H[k]) for _,_,a,_ in complete]
        print(1839+10*j,1839+10*k,'weekly',weekly,'hourly',hourly,'hourly ratio limits',min(ratios),max(ratios))
    ratios=[F(a[2]*69,a[0]*60) for _,_,a,_ in complete]
    assert min(ratios)==F(23,20) and max(ratios)==F(23,15)
    print('fixed mix 1839-1859 hourly growth %:',float((min(ratios)-1)*100),float((max(ratios)-1)*100))
    for j in (0,1,2):
        vals=[F(a[j],H[j]) for _,_,a,_ in complete]
        print('year',1839+10*j,'hourly old pence range',min(vals),max(vals))
    low=next(a for _,n,a,_ in complete if n=='doffers girls')
    high=next(a for g,n,a,_ in complete if g=='carding' and n=='overlookers')
    baseline=F(9*high[0]+low[0],10*69)
    final=F(high[2]+9*low[2],10*60)
    assert final<baseline
    print('Changing mixture example:',baseline,final,'ratio',final/baseline)
    uk,us=ROWS[-2][2:]; print('Gassers growth UK/US:',F(uk[2],uk[1])-1,F(us[2],us[1])-1)
if __name__=='__main__': run()

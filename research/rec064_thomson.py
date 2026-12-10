"""Exact rounding closure for Thomson 1897 p306; no dependencies."""
from fractions import Fraction as F
# tube, gas, A=W/Q / 1e11, I, C=(m/e)/1e-7, V=v/1e9;
# A and V explicit displayed resolution in scaled units.
ROWS = [
(1,'air','4.6',230,'.57','4','0.1','1'),
(1,'air','18',350,'.34','10','1','10'),
(1,'air','6.1',230,'.43','5.4','.1','.1'),
(1,'air','25',400,'.32','12','1','1'),
(1,'air','5.5',230,'.48','4.8','.1','.1'),
(1,'air','10',285,'.4','.7','10','.1'),
(1,'air','10',285,'.4','7','10','1'),
(1,'hydrogen','60',205,'.35','6','10','1'),
(1,'hydrogen','21',460,'.5','9.2','1','.1'),
(1,'carbonic acid','8.4',260,'.4','7.5','.1','.1'),
(1,'carbonic acid','14.7',340,'.4','8.5','.1','.1'),
(1,'carbonic acid','30',480,'.39','13','1','1'),
(2,'air','2.8',175,'.53','3.3','.1','.1'),
(2,'air','4.4',195,'.47','4.1','.1','.1'),
(2,'air','3.5',181,'.47','3.8','.1','.1'),
(2,'hydrogen','2.8',175,'.53','3.3','.1','.1'),
(2,'air','2.5',160,'.51','3.1','.1','.1'),
(2,'carbonic acid','2',148,'.54','2.5','1','.1'),
(2,'air','1.8',151,'.63','2.3','.1','.1'),
(2,'hydrogen','2.8',175,'.53','3.3','.1','.1'),
(2,'hydrogen','4.4',201,'.46','4.4','.1','.1'),
(2,'air','2.5',176,'.61','2.8','.1','.1'),
(2,'air','4.2',200,'.48','4.1','.1','.1'),
(3,'air','2.5',220,'.9','2.4','.1','.1'),
(3,'air','3.5',225,'.7','3.2','.1','.1'),
(3,'hydrogen','3',250,'1.0','2.5','1','.1'),
]

def interval(x,step):
    x, h = F(x), F(step)/2
    return x-h,x+h

def feasible(row, i_step=1):
    _,_,a,i,c,v,sa,sv=row
    al,au=interval(a,sa); il,iu=interval(i,i_step)
    cl,cu=interval(c,F(1,10**len(c.split('.')[1])))
    vl,vu=interval(v,sv)
    # I in intersection of [il,iu], [100*cl*V,100*cu*V],
    # [200*al/V,200*au/V]. Pairwise overlap is sufficient.
    lo=max(vl,il/(100*cu),200*al/iu)
    hi=min(vu,iu/(100*cl),200*au/il)
    return max(lo*lo,2*al/cu) <= min(hi*hi,2*au/cl)

def repair(row, column, value, step):
    row=list(row)
    row[column]=value
    row[{2:6,5:7}[column]]=step
    return tuple(row)

if __name__=='__main__':
    for step,expected in [(1,[6,8,10,11,12,14,18,19,22,24]),(10,[6,8,10,14,18])]:
        bad=[n for n,r in enumerate(ROWS,1) if not feasible(r,step)]
        assert bad==expected
        print('I resolution',step,'incompatible rows',bad)
    assert feasible(repair(ROWS[5],5,'7','1'))
    assert feasible(repair(ROWS[7],2,'6','1'))
    assert not feasible(ROWS[5],10) and not feasible(ROWS[7],10)
    for n,r in enumerate(ROWS,1):
        a,i,c,v=F(r[2]),F(r[3]),F(r[4]),F(r[5])
        print(n,r[0],r[1],float(200*a/i),float(i*i/(20000*a)),feasible(r),feasible(r,10))
    def c_interval(r):
        return interval(r[4],F(1,10**len(r[4].split('.')[1])))
    upper=max(c_interval(r)[1] for r in ROWS if r[0]!=3)
    lower=min(c_interval(r)[0] for r in ROWS if r[0]==3)
    assert (upper,lower)==(F('0.635'),F('0.65'))
    print('Tube 3 separation:',lower-upper)

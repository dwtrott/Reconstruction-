from fractions import Fraction as F

# Provisional primary text, Petrie 1883 pp. 421–422; denominators inferred
# where scan glyphs are corrupt, from the displayed normalized values.
rows = [('M blue', '367.2', '3', '122.4'), ('L blue 6269d','309.8','5/2','123.9'),
        ('F blue Sakkara','937','15/2','124.9'), ('F white Sakkara','63.1','1/2','126.2'),
        ('F blue on white','254.4','2','127.2'), ('F blue Sakkara','87.8','2/3','131.7'),
        ('L blue 72-5-24-18','997','15/2','132.9')]
rows = [(name,F(m),F(d),F(u)) for name,m,d,u in rows]
assert all(abs(m/d-u)<=F(1,20) for _,m,d,u in rows)
assert min(m/d for _,m,d,_ in rows)==F('122.4')
assert max(m/d for _,m,d,_ in rows)==F(1994,15)
mean=sum(m/d for _,m,d,_ in rows)/7
printed_mean=sum(u for _,_,_,u in rows)/7
assert abs(printed_mean-F('127.2'))>F(1,10)
print('means',mean,float(mean),printed_mean,float(printed_mean))

def intervals(ds, low, high, a=F(0), b=F(1024)):
    out=[]
    for l,r in sorted((max(a,d*low),min(b,d*high)) for d in ds):
        if l>=r: continue
        if out and l<=out[-1][1]: out[-1]=(out[-1][0],max(r,out[-1][1]))
        else: out.append((l,r))
    return out

def coverage(ds, low=F(122), high=F(134), a=F(0), b=F(1024)):
    return sum((r-l for l,r in intervals(ds,low,high,a,b)),F(0))/(b-a)

sparse=set(d for _,_,d,_ in rows)
plausible=sparse|{F(1),F(3,2),F(4),F(5),F(6),F(7),F(8)}
dense={F(i,2) for i in range(1,17)}|{F(2,3)}
assert sparse<=plausible<=dense
for label,ds in [('observed labels (post hoc)',sparse),('illustrative sparse expansion',plausible),('half steps plus 2/3',dense)]:
    for low,high in [(F(122),F(134)),(F('117.9'),F('134.4'))]:
        p=coverage(ds,low,high)
        assert all(any(l<=m<=r for l,r in intervals(ds,low,high)) for _,m,_,_ in rows)
        print(label, low,high, 'p=',p,float(p),'p^7=',float(p**7), '1/p^7=',float(1/p**7))
    p=coverage(ds,a=F(50),b=F(1100))
    print('alternate window',p,float(p),float(p**7))
# For any events with the same marginal p the Frechet bounds are sharp:
# max(0,7p-6) <= P(all seven) <= p; iid is a separate assumption.
p=F(2,5)
assert p**7==F(128,78125)
print('2/5 benchmark',float(p**7),float(1/p**7),'implied p for 1/800', (1/800)**(1/7))
# Construct equal marginal dependent events on a 5-point equiprobable space.
# seven identical {0,1} events attain p; disjoint first two attain zero.
assert len(set.intersection(*([{0,1}]*7)))/5==float(p)
assert not set.intersection({0,1},{2,3},*([{0,1}]*5))

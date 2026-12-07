from decimal import Decimal, localcontext, ROUND_HALF_UP
from collections import Counter

# Glaisher, MNRAS 33 (1873), pp. 335–336; visually inspected.
ROWS = [('Newton 1658',98),('Sherwin 1706',65),('Sherwin 1726',58),('Sherwin 1741',20),('Gardiner 1742',19),('Gardiner 1770',17),('Sherwin 1771',20),('Hutton 1785',12),('Taylor 1792',6),('Callet 1793',11),('Vega 1794',23),('Hutton 1794',10),('Vega 1797',5),('Hutton 1801',5),('Hutton 1822',5),('Babbage 1827',1),('Hassler 1830',2),('Babbage 1831',1),('Hulsse 1840',1),('Babbage 1841',1),('Shortrede 1844',7),('Bell 1847',6),('Shortrede 1849',6),('Anonymous 1853',6),('Hutton 1855',4),('Callet 1855',2),('Bremiker 1857',0),('Schron 1860',0),('Callet 1862',0),('Bruhns 1870',0),('Sang 1871',2)]
# Glaisher, MNRAS 33, p. 458 postscript (text extraction, not facsimile).
COLS = [(52943,25),(57628,17),(57629,17),(63747,17),(38962,16),(67951,16),(53919,15),(24626,14),(33071,13),(81674,12),(60844,9)]

def witness(rows,cols):
    # Bipartite greedy construction; a verified witness, not an historical reconstruction.
    residual=rows.copy(); matrix=[[0]*len(cols) for _ in rows]
    for j,v in sorted(enumerate(cols), key=lambda x:-x[1]):
        indices=sorted(range(len(rows)),key=lambda i:-residual[i])[:v]
        assert len(indices)==v and all(residual[i]>0 for i in indices)
        for i in indices:
            matrix[i][j]=1; residual[i]-=1
    assert not any(residual)
    assert [sum(row) for row in matrix]==rows
    assert list(map(sum,zip(*matrix)))==cols
    return matrix

def main():
    r=[v for _,v in ROWS]; c=[v for _,v in COLS]
    assert len(r)==31 and len(c)==11 and sum(r)==413 and sum(c)==171
    residual=sum(r)-sum(c)
    print('Residual incidences:',residual)
    # If two additional sites each have 16+ flags, 13 columns need 203 ones.
    cap=sum(min(v,13) for v in r)
    assert cap==197 and sum(c)+32==203>cap
    print('Capacity contradiction:',cap,'<',sum(c)+32)
    for k in (0,1):
        q,m=divmod(residual-16*k,112-k)
        cols=c+[16]*k+[q+1]*m+[q]*(112-k-m)
        mat=witness(r,cols)
        assert len(cols)==123 and sum(v>=16 for v in cols)==6+k
        print('Feasible relaxed completion:',6+k,'majority-flag sites;',Counter(cols))
    with localcontext() as ctx:
        ctx.prec=80
        x=Decimal(52943).log10()
        rnd=lambda x,p:x.quantize(Decimal(1).scaleb(-p),rounding=ROUND_HALF_UP)
        print('52943:',x,'direct 7:',rnd(x,7),'direct 8:',rnd(x,8),'double:',rnd(rnd(x,8),7))
        assert rnd(x,7)==Decimal('4.7238085') and rnd(rnd(x,8),7)==Decimal('4.7238086')
        assert rnd(x,10)==Decimal('4.7238085468')

if __name__=='__main__': main()

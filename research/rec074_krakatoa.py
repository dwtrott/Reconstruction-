"""REC-074: first full circuits from the 1888 Royal Society Krakatoa report.
Source: https://www.e-rara.ch/download/pdf/5200211.pdf
Printed pp. 65–67,70–71 (PDF zero-based indices 9–11,14–15).
Run with Python 3, standard library only.
I,III,II,IV are printed hour:minute; ? suffix retained. '-' means no
numerical value (no-trace and unidentified distinctions collapsed here).
A,B are printed first full-circuit intervals and speeds in hundredths.
Modena readings have * (Ragona); Palermo I and II have dagger.
Vienna III is marked mean and uncertain; Havana I approximate.
"""
from fractions import Fraction as F
from collections import Counter

DATA = """Melbourne|8:14|43:12|34:25|69:40|3497,1029|3525,1021
Sydney|8:24|43:18|33:55|69:25|3490,1032|3550,1014
Dunedin|10:15|45:15|32:00|68:00?|3500,1029|3600,1000
Wellington|10:20|45:45|32:15|68:00?|3542,1016|3575,1007
South Georgia|15:24|48:24|27:49|64:00?|3300,1091|3618,995
Loanda|12:18|47:15|30:33|66:38|3495,1030|3608,998
Mauritius|8:17|42:50|34:30|70:40|3455,1042|3617,995
Bombay|7:26|44:00|34:23|69:33|3657,984|3517,1024
Calcutta|6:47|43:22?|34:48|-|3658,984|-
Zi-Ka-Wei|7:27|42:54?|35:39|-|3545,1016|-
Tokio|8:51|44:12?|34:20|-|3535,1018|-
Pawlowsk|12:18|49:18|29:28|63:53|3700,973|3442,1046
St. Petersburg|12:14|48:39|29:24|63:49|3642,988|3442,1046
Buda-Pesth|12:30|48:55|28:20|64:10|3642,988|3583,1005
Vienna|12:34|49:09?|29:09|-|3658,984|-
Berlin|12:52|49:37|28:37|63:14|3675,980|3462,1040
Leipsic|14:00?|-|28:40?|-|-|-
Magdeburg|12:59|49:28|28:36|63:18?|3648,987|3470,1037
Munich|12:35|49:30|28:30|63:40|3692,975|3517,1024
Modena|12:51|49:11|28:16|62:36|3633,991|3433,1049
Rome|13:00|48:55|28:55|-|3592,1002|-
Palermo|13:37?|-|29:27?|-|-|-
San Fernando|13:22|49:12|27:00|62:02|3583,1005|3503,1028
Lisbon|14:17|50:12|27:17|62:32|3592,1002|3525,1021
Serra da Estrella|13:50?|50:00?|27:30?|62:00?|3617,995|3450,1043
Coimbra|14:20|50:10|27:15|62:23|3583,1005|3513,1025
Paris Parc St. Maur|13:41|50:01|28:21|63:04|3633,991|3472,1037
Paris Montsouris|13:34|49:54|28:21|-|3633,991|-
Brussels|13:28|50:05|28:23|62:40?|3662,983|3428,1050
Greenwich|13:45|50:13|27:58|62:45|3647,987|3478,1035
Kew|13:48|50:12|28:05|62:42|3640,989|3462,1040
Geldeston|13:39|50:02|28:06|62:44|3638,990|3463,1040
Oxford|13:53|50:15|28:05|62:35|3637,990|3450,1043
Falmouth|14:04|50:25|27:43|62:27|3635,990|3473,1037
Valencia|14:25|50:51|27:15|62:10|3643,988|3492,1031
Armagh|14:15|50:45|27:32|62:22|3650,986|3483,1034
Liverpool|13:58|50:25|27:41|62:40|3645,988|3498,1029
Stonyhurst|13:55|50:27|27:45|62:35|3653,985|3483,1034
Glasgow|14:02|50:38|27:45|62:26|3660,984|3468,1038
Aberdeen|13:52|50:32|27:52|62:32|3667,982|3467,1038
Toronto|17:33|55:18|25:48|57:53|3775,954|3208,1122
New York|17:53|55:21|25:26|58:18|3747,961|3287,1095
Hastings-on-Hudson|17:56?|55:41?|25:26?|58:16?|3775,954|3283,1097
Washington|18:00|55:33|25:20|57:51|3755,959|3252,1107
Havana|19:00?|55:50?|24:15?|57:00?|3683,977|3275,1099"""

def minutes(s):
    h,m=map(int,s.rstrip('?').split(':'))
    return 60*h+m

def compatible(t,v):
    lo,hi=F(2*t-1,200),F(2*t+1,200)
    vl,vh=F(2*v-1,200),F(2*v+1,200)
    return lo*vl<=360<=hi*vh

rows=[line.split('|') for line in DATA.splitlines()]
assert len(rows)==45
counts=Counter()
exceptions=[]
pairs=[]
for idx,(name,i,iii,ii,iv,a,b) in enumerate(rows):
    diffs=[]
    for direction,start,end,printed in [('I–III',i,iii,a),('II–IV',ii,iv,b)]:
        if printed=='-':
            assert '-' in (start,end)
            continue
        t,v=map(int,printed.split(','))
        d=minutes(end)-minutes(start)
        counts['circuits']+=1
        if abs(F(d,60)-F(t,100))>F(1,200):
            exceptions.append((name,direction,'interval',d,t))
        if not compatible(t,v):
            exceptions.append((name,direction,'reciprocal',t,v))
        diffs.append(d)
    if len(diffs)==2:
        group='Europe' if 11<=idx<40 else 'North America/Caribbean' if idx>=40 else 'Other'
        pairs.append((name,group,diffs[0]-diffs[1],any('?' in s for s in (i,iii,ii,iv))))
assert counts['circuits']==80 and not exceptions
assert len(pairs)==37 and sum(not p[3] for p in pairs)==29
print(counts,exceptions)
for group in ['Europe','North America/Caribbean','Other']:
    ps=[p for p in pairs if p[1]==group]
    clean=[p for p in ps if not p[3]]
    print(group,len(ps),[p[2] for p in ps], 'unflagged',len(clean),
          'range',min(p[2] for p in clean),max(p[2] for p in clean))
for eps in [0,5,10,15,30,60]:
    print('epsilon',eps,Counter((g,'positive' if d>4*eps else 'negative' if d<-4*eps else 'unresolved') for _,g,d,_ in pairs))
assert sum(g=='Europe' and d>40 for _,g,d,_ in pairs)==22
assert sum(g=='North America/Caribbean' and d>240 for _,g,d,_ in pairs)==5
# Constant station clock shift cancels. Independent endpoint errors bounded
# by e minutes move the contrast by at most 4e; both extrema attainable.

# Distinguish two numerical pipelines: direct reciprocal of minute endpoint
# difference vs reciprocal of already rounded decimal-hour interval.
direct_misses=[]
staged_misses=[]
for name,i,iii,ii,iv,a,b in rows:
    for direction,start,end,p in [('I–III',i,iii,a),('II–IV',ii,iv,b)]:
        if p=='-':
            continue
        t,v=map(int,p.split(','))
        d=minutes(end)-minutes(start)
        if abs(F(21600,d)-F(v,100))>F(1,200):
            direct_misses.append((name,direction))
        if abs(F(36000,t)-F(v,100))>F(1,200):
            staged_misses.append((name,direction))
assert len(direct_misses)==10 and not staged_misses
print('direct misses:',direct_misses,'staged misses:',staged_misses)
# Cross-table controls for two verified digital text errors. The 03:32
# printed epoch is only a nominal reference for these controls.
assert abs(F(minutes('12:18')-212,60)-F(877,100))<=F(1,200)
assert abs(F(minutes('28:55')-212,60)-F(2538,100))<=F(1,200)
assert abs(F(minutes('28:55')-212,60)-F(2588,100))>F(1,200)

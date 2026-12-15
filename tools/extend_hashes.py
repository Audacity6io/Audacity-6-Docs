# Adds game-derived names to Audacity-6-Docs data/hashes-data.js, keyed by JOAAT-32, existing entries win.
import sys, re, json, glob, os
docs, src = sys.argv[1], sys.argv[2]
def joaat(s):
    h=0
    for c in s.lower().encode('latin-1','ignore'):
        h=(h+c)&0xffffffff; h=(h+(h<<10))&0xffffffff; h^=h>>6
    h=(h+(h<<3))&0xffffffff; h^=h>>11; return (h+(h<<15))&0xffffffff
p=os.path.join(docs,'data/hashes-data.js'); js=open(p,encoding='utf-8').read()
old=json.loads(re.search(r'window\.HASHES_DATA = (\[.*\]);',js,re.S).group(1))
old=[r for r in old if r[2] in ('other','ui','script','vehicle','prop','weapon','audio','ped')]
seen={r[0] for r in old}; add=[]
def put(name,cat):
    h=f"0x{joaat(name):08X}"
    if h not in seen: seen.add(h); add.append([h,name,cat])
ident=re.compile(r'^[A-Za-z_][A-Za-z0-9_@.\-]{2,}$')
rd=lambda f: open(os.path.join(src,f),encoding='utf-8',errors='ignore').read()
rel=rd(glob.glob(os.path.join(src,'xml_common/Relationships__*'))[0])
for g in re.findall(r'^    <Item key="([^"]+)"',rel,re.M): put(g,'relgroup')
for f in glob.glob(os.path.join(src,'xml_*/naSpeechEventType*')):
    for e in re.findall(r'<EventType>([^<]+)<',rd(f)): put(e,'speech')
for f in ('speech_candidates.txt',):
    for l in rd(f).split():
        if ident.match(l): put(l,'speech')
for f in ('exe.txt','common.txt','data.txt','script.txt','packs.txt','levels.txt'):
    if not os.path.exists(os.path.join(src,f)): continue
    for l in rd(f).splitlines():
        n=l.split('\t')[0]
        if re.match(r'^(CRIME_[A-Z_]+)$',n): put(n,'crime')
        elif re.match(r'^(WORLD_[A-Z0-9_]+|PROP_HUMAN_[A-Z0-9_]+|SCENARIO_[A-Z0-9_]+)$',n): put(n,'scenario')
clips=set()
for l in rd('anim_index.tsv').splitlines():
    d,_,c=l.partition('\t'); put(d,'anim'); clips.update(c.split())
for c in sorted(clips):
    if ident.match(c): put(c,'anim')
for f in glob.glob(os.path.join(src,'xml_*/*')):
    s=rd(f)
    if s.count('</')<3 or sum(c.isprintable() or c in '\r\n\t' for c in s)<0.98*len(s): continue
    for n in re.findall(r'key="([^"]+)"',s)+re.findall(r'>([^<\s]{3,})</',s)+re.findall(r'<([A-Za-z_][\w]*)[ >/]',s):
        if ident.match(n) and not re.match(r'^[\d.\-]+$',n) and n not in ('true','false'): put(n,'gamedata')
rows=sorted(old+add)
stats={}
for r in rows: stats[r[2]]=stats.get(r[2],0)+1
out=f"// Generated from mods/hash_dictionary.tsv plus names carved from the 1.0.2.1 RPF archives ({len(rows)} entries)\n"
out+="window.HASHES_STATS = "+json.dumps(stats)+";\nwindow.HASHES_DATA = "+json.dumps(rows,separators=(',',':'))+";\n"
open(p,'w',encoding='utf-8',newline='\n').write(out)
print(len(old),len(add),len(rows),stats)

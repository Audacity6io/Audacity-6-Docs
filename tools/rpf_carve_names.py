import sys, zlib, re, mmap, collections, time
path, out = sys.argv[1], sys.argv[2]
ident = re.compile(rb'[A-Za-z][A-Za-z0-9_]{3,63}')
names = collections.Counter(); streams = 0; t0 = time.time()
with open(path, 'rb') as f:
    m = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
    mv = memoryview(m); n = len(m); i = 0; nextlog = 1 << 30
    pat = re.compile(rb'\x78[\x01\x5e\x9c\xda]')
    while True:
        hit = pat.search(m, i)
        if not hit: break
        i = hit.start()
        if i >= nextlog:
            print(f"{i>>20} MB of {n>>20}, {time.time()-t0:.0f}s, {len(names)} names", flush=True); nextlog += 1 << 30
        d = zlib.decompressobj()
        try:
            data = d.decompress(mv[i:i + (256 << 10)], 1 << 20)
        except zlib.error:
            i += 1; continue
        if len(data) < 64 or not d.eof:
            i += 1
            if len(data) < 64: continue
        else:
            i += (256 << 10) - len(d.unused_data)
        streams += 1
        for w in ident.findall(data):
            names[w.decode()] += 1
with open(out, 'w') as o:
    for w, c in sorted(names.items()):
        o.write(f"{w}\t{c}\n")
print(path, 'streams', streams, 'names', len(names), f"{time.time()-t0:.0f}s")

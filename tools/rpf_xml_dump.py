import sys, zlib, re, mmap, os
path, outdir = sys.argv[1], sys.argv[2]; os.makedirs(outdir, exist_ok=True); k=0
with open(path,'rb') as f:
    m=mmap.mmap(f.fileno(),0,access=mmap.ACCESS_READ); mv=memoryview(m); i=0
    pat=re.compile(rb'\x78[\x01\x5e\x9c\xda]')
    while True:
        h=pat.search(m,i)
        if not h: break
        i=h.start(); d=zlib.decompressobj()
        try: data=d.decompress(mv[i:i+(256<<10)],4<<20)
        except zlib.error: i+=1; continue
        i += (256<<10)-len(d.unused_data) if d.eof else 1
        if len(data)>40 and (data.lstrip(b'\xef\xbb\xbf \r\n\t')[:1]==b'<'):
            root=re.search(rb'<([A-Za-z_][\w:]*)[ >/]', data[data.find(b'?>')+2 if b'?>' in data[:200] else 0:])
            name=(root.group(1).decode() if root else 'x')[:60].replace(":","_")
            open(os.path.join(outdir,f"{name}__{h.start():x}.xml"),'wb').write(data); k+=1
print(path,k)

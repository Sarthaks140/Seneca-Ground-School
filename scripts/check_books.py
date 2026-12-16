"""Verify every page record, image and text pack from the static output."""
import io,struct,json,sys
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[1]
def check(item):
 k,n=item
 dest=root/'reader'/f'{k}{n}.bin'
 buf=dest.read_bytes()
 sizes=struct.unpack('<8I',buf[:32])
 assert len(buf)==32+sum(sizes)
 offset=32
 for i,size in enumerate(sizes):
  assert bool(size)==(n+i<=counts[k]),(dest,i)
  if not size:continue
  data=buf[offset:offset+size]
  assert data[4:12]==b'ftypavif',(dest,i)
  with Image.open(io.BytesIO(data)) as im:
   if '--decode' in sys.argv: im.load()
   assert im.width>=900 and im.height>=900,(k,n+i,im.size)
  offset+=size
 return sum(1 for s in sizes if s)
counts={'p':522,'f':406,'a':1052,'e':500}
if __name__=='__main__':
 toc=json.loads((root/'book/toc.json').read_text())
 for k,c in counts.items():
  entries=toc[k]
  assert all(0<n<=c and s for s,n,_,_ in entries)
  pages=[page for i in range((c+99)//100) for page in json.loads((root/'book'/f'{k}{i}.json').read_text())]
  assert len(pages)==c
  assert sum(check((k,n)) for n in range(1,c+1,8))==c
  print(k,c,'pages,',len(entries),'contents entries,',sum(len(t.split()) for p in pages for t in p),'extracted words',flush=True)

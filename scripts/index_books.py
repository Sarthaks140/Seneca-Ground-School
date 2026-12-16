"""Run inside site. Source PDFs go in ../refs as listed in SOURCES.md."""
import re,json,fitz,glob,os
from pathlib import Path
def write(name,data):
 Path('book/'+name+'.json').write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False))
def clean(s):
 return ' '.join(s.replace('\xad','').replace('ﬁ','fi').replace('ﬂ','fl').split())
starts={'p':[16,40,72,88,98,149,161,203,231,245,257,285,311,335,376,388,423,453,461,473,477,513],'f':[22,38,62,87,106,133,147,165,172,210,218,232,250,287,295,310,335,350,373,392]}
def contents(d,k):
 toc=[]
 for j in (range(5,15) if k=='p' else range(9,21)):
  p=d[j]
  rows=[]
  if k=='p':
   for b in p.get_text('dict',flags=0)['blocks']:
    for l in b['lines']:
     x,y=l['bbox'][:2]
     s=clean(''.join(a['text'] for a in l['spans']))
     if not s or y>706 or (j==5 and y<250 and x<310):continue
     col=x>=(310 if j%2 else 280)
     rows.append((int(col),y,x,s))
   buf=''
   for col,y,x,s in sorted(rows):
    if re.match(r'^(Chapter|Appendix) (\d+|[A-C])$',s):buf='';continue
    if s in ('Training Operations','Scanning Techniques for Traffic Avoidance','Best Practices to See and Avoid'):
     toc.append([s,364,1,'14-30'])
     continue
    if not buf:depth=round((x-(72 if j%2 else 36)-249*col)/9)
    buf=clean(buf+' '+s)
    m=re.search(r'\s*\.+\s*(\d+|[ABCGI])[-–](\d+)\s*$',buf)
    if m:
     ix=int(m[1])-1 if m[1].isdigit() else 17+'ABCGI'.index(m[1])
     toc.append([buf[:m.start()].strip(),starts[k][ix]+int(m[2])-1,max(0,depth),m[1]+'-'+m[2]])
     buf=''
   if buf:print('leftover',j,buf)
  else:
   for x,y,x1,y1,s,*_ in sorted(p.get_text('words'),key=lambda w:w[1]):
    if not clean(s) or y>748 or j==9 and y<64:continue
    if not rows or abs(y-rows[-1][0])>5:rows.append([y,[]])
    rows[-1][1].append((x,s))
   for y,w in rows:
    w.sort();s=' '.join(z[1] for z in w)
    if s.startswith('Chapter ') and ':' in s:continue
    m=re.search(r'\s+(\d+|[GI])-(\d+)$',s)
    if not m:
     if s in ['Glossary','Index']:toc.append([s,373 if s=='Glossary' else 392,0,s[0]+'-1'])
     continue
    ix=int(m[1])-1 if m[1].isdigit() else 18+'GI'.index(m[1])
    toc.append([s[:m.start()].strip(),starts[k][ix]+int(m[2])-1,max(0,round((w[0][0]-47)/10)),m[1]+'-'+m[2]])
 for i,x in enumerate(toc):
  if len(x[0])>106 or x[2]>5 or i and x[1]<toc[i-1][1]:print('check',k,i,x)
 return toc
def blocks(p,k):
 # Text view is a reading aid only. Keep the printed figure and layout as the default view.
 out=[]
 for b in p.get_text('dict',flags=fitz.TEXT_PRESERVE_WHITESPACE)['blocks']:
  prev=''; t=''
  for l in b['lines']:
   spans=[s for s in l['spans'] if s['text'].strip()]
   if not spans:continue
   a=spans[0];font=a['font'].lower()
   s=clean(''.join(z['text'] for z in l['spans']))
   if not s or re.fullmatch(r'(?:\d+|[A-Z])-\d+',s):continue
   if a['size']>=9.5 and ('bold' in font or ('agency' in font and a['size']>=14)):ty='#'
   elif re.match(r'Figure \d+-\d+',s):ty='~'
   elif a['size']>=9 and ('times' in font or 'symbol' in font or 'minion' in font or 'calibri' in font):ty=''
   else:ty='?'
   if t and ty!=prev or t and s.startswith(('⦁','•')):
    if prev!='?':out.append(prev+t)
    t=''
   prev=ty
   t+=(' ' if t and not t.endswith('-') else '')+s
  if t and prev!='?':out.append(prev+t)
 return out
paths=dict(p='phak.pdf',f='afh.pdf',e='amt_powerplant_handbook.pdf',a=os.path.basename(glob.glob('../refs/FAA*.pdf')[0]))
toc={}
Path("book").mkdir(exist_ok=True)
for k,path in paths.items():
 d=fitz.open('../refs/'+path)
 toc[k]=contents(d,k) if k in starts else [[clean(s),n,max(0,l-1),str(n)] for l,s,n in d.get_toc() if n>=1]
 print(k,len(toc[k]),toc[k][:3],toc[k][-3:],flush=True)
 write('toc',toc)
 data=[]
 for i,p in enumerate(d,1):
  data.append(blocks(p,k))
  if i%100==0 or i==len(d):
   write(k+str((i-1)//100),data)
   data=[]

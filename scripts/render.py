import fitz,glob,os,sys,struct
from multiprocessing import Pool
from PIL import Image
from pathlib import Path
def run(z):
 k,i=z
 dest=Path(f'../refs/avif/{k}{i}.avif')
 if dest.is_file():return
 if k not in docs: docs[k]=fitz.open(paths[k])
 p=docs[k][i-1]
 im=p.get_pixmap(matrix=fitz.Matrix(1.96,1.96))
 im=Image.frombytes('RGB',(im.width,im.height),im.samples)
 im.save(str(dest)+'.tmp',format='AVIF',quality=52,speed=8,max_threads=1)
 os.rename(str(dest)+'.tmp',dest)
paths=dict(p='../refs/phak.pdf',f='../refs/afh.pdf',e='../refs/amt_powerplant_handbook.pdf',a=glob.glob('../refs/FAA*.pdf')[0])
docs={}
if __name__=='__main__':
 Path('../refs/avif').mkdir(exist_ok=True)
 jobs=[(k,i+1) for k in paths for i in range(len(fitz.open(paths[k])))] if len(sys.argv)==1 else [(x[0],int(x[1:])) for x in sys.argv[1:]]
 with Pool(5) as pool:
  for j,_ in enumerate(pool.imap(run,jobs)):
   if j%40==0: print(j,flush=True)

 d=Path('reader')
 d.mkdir(exist_ok=True)
 for k,count in [('p',522),('f',406),('e',500),('a',1052)]:
  for i in range(1,count+1,8):
   files=[Path(f'../refs/avif/{k}{n}.avif') for n in range(i,min(count+1,i+8))]
   if not all(f.exists() for f in files): continue
   data=[f.read_bytes() if f.exists() else b'' for f in files]
   if not any(data): continue
   dest=d/f'{k}{i}.bin'
   dest.write_bytes(struct.pack('<8I',*([len(z) for z in data]+[0]*(8-len(data))))+b''.join(data))

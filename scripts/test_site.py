"""Run with Playwright and a local Chromium, or set SITE to check a deployed release."""
import os,threading,functools,http.server as h,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
class Handler(h.SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
 def handle(self):
  try:super().handle()
  except (BrokenPipeError,ConnectionResetError): pass
loc=Path(__file__).resolve().parents[1]
srv=h.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(loc)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
base=os.getenv('SITE','http://127.0.0.1:%d/'%srv.server_port)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':900})
 page.set_default_timeout(8000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('response',lambda r:errors.append(str(r.status)+' '+r.url) if r.status>=400 else None)
 page.goto(base)
 page.wait_for_selector('.hero')
 print('Started',page.title(),flush=True)
 assert page.evaluate('M.length===81 && bank.length===554 && M.every(m=>m.case.length===5 && m.refs.length && m.questions.every(([q,a])=>q&&a))')
 page.click('[data-do=save]');page.locator('[data-do=done]').first.click()
 page.reload();page.wait_for_selector('.marked')
 assert page.locator('progress').first.get_attribute('value')=='1'
 page.click('.marked');page.locator('[data-do=done]').first.click()
 page.click('nav a:has-text("PHAK")');page.wait_for_selector('.readerCard')
 page.fill('#filter','aero');assert page.locator('#links .item:visible').count()>=2
 page.fill('#filter','');assert page.locator('#links .item:visible').count()==17
 page.click('.readerCard a');page.wait_for_selector('#reading img.loaded')
 page.click('[data-do=next]');page.wait_for_selector('#reading img[data-n="17"].loaded')
 page.click('[data-do=text]');page.wait_for_selector('.pageText')
 page.click('[data-do=continuous]');page.wait_for_selector('#source17')
 assert page.locator('.chapterText section').count()==24
 page.locator('#source17 [data-do=original]').first.click()
 page.wait_for_selector('#zoom img.loaded');page.keyboard.press('Escape')
 page.click('[data-do=plate]');page.wait_for_selector('#reading img.loaded');page.click('.pagePlate');page.wait_for_selector('#zoom img.loaded');page.click('[data-do=magnify]');page.keyboard.press('Escape')
 page.click('[data-do=search]');page.fill('#term','venturi')
 page.wait_for_function('loadingText===2',timeout=60000)
 assert page.locator('#results a').count()
 page.select_option('#scope','Pages');page.click('#results a:first-of-type');page.wait_for_selector('#reading')
 page.goto(base+'#exam/scenarios');page.wait_for_selector('[data-do=reveal]')
 assert page.evaluate('quiz.list.length')==36
 for i in range(36):
  page.click('[data-do=reveal]');page.click('[data-do=miss]' if i==0 else '[data-do=pass]')
 page.click('[data-do=retry]');assert page.evaluate('quiz.list.length')==1
 print('PASS progress, chapter navigation, search, zoom and scenario examination',flush=True)
 for slug in page.evaluate('Object.keys(labs)'):
  page.goto(base+'#labs/'+slug);page.wait_for_function('(s)=>document.querySelector("main h2")?.textContent===labs[s].name',arg=slug)
  for action in ['min','max']:
   page.evaluate('(a)=>document.querySelectorAll(".model input").forEach(x=>{x.value=x[a];x.dispatchEvent(new Event("input"))})',action)
   assert not any(k in page.locator('.model').inner_html() for k in ['NaN','Infinity','undefined'])
  page.click('.reset')
 print('PASS 9 labs and extrema',flush=True)
 for width in (320,390,768,981,1141,1280,1440):
  page.set_viewport_size(dict(width=width,height=850))
  errs=page.evaluate('''() => {
   let errs=[]
   const test=r=>{
    history.replaceState(null,'','#'+r);render()
    if(document.documentElement.scrollWidth>innerWidth+1)errs.push([r,document.documentElement.scrollWidth])
    if(view==='lesson'&&!document.querySelector('.gallery figure'))errs.push([r,'missing gallery'])
   }
   for(let i=0;i<81;i++) test('lesson/'+i)
   for(let x of ['read/p/16','read/f/224','read/a/750','read/e/104','library','saved','labs','exam/all'])test(x)
   return errs
  }''')
  print('Layout',width,errs[:8],flush=True)
  if errs: errors.extend(errs)
  if width<980:
   page.click('#head [data-do=menu]');page.click('.mobileLinks a:has-text("AFH")');page.wait_for_selector('.hero')
 for k,n in [('p',522),('a',750),('e',104),('f',350)]:
  page.goto(base+'#read/'+k+'/'+str(n))
  page.wait_for_selector(f'img.loaded[data-key={k}][data-n="{n}"]')
 for path in ['maneuvers.html','rsa-lab.html']:
  for width in (360,768,1300):
   page.set_viewport_size(dict(width=width,height=820))
   page.goto(base+path);page.wait_for_selector('h1')
   if page.evaluate('document.documentElement.scrollWidth>innerWidth+1'):errors.append([path,width,'overflow'])
 assert not errors, errors[:20]
 print('PASS 81 lessons, seven widths, four illustrated readers and legacy trainers')
 b.close()

#!/usr/bin/env python3
"""Tests for the GSU language typing pages. usage: test.py [slug ...]   (no slug = every page the hub lists)
Runs the node unit test, then types on every page in a real browser at 390 px (as a phone) and 1280 px.
Pictures go to TL_SHOTS (default /tmp/typing-shots). TL_CHROME = path of the browser."""
import sys,os,re,json,glob,threading,functools,subprocess,http.server,time
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); REPO=os.path.dirname(os.path.dirname(HERE))
SHOTS=os.environ.get('TL_SHOTS','/tmp/typing-shots'); os.makedirs(SHOTS,exist_ok=True)
BLOCK=re.compile('googletagmanager|google-analytics|doubleclick|googleadservices|googlesyndication|workers\\.dev')
fails=[]
def check(ok,msg):
    if not ok: fails.append(msg); print('   FAIL',msg)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=REPO)); threading.Thread(target=srv.serve_forever,daemon=True).start()
BASE='http://127.0.0.1:%d/'%srv.server_port
LOOK="""()=>{const small=[],out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){if(!n.textContent.trim())continue;const e=n.parentElement;if(!e||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName)||!e.getClientRects().length)continue;
  const f=parseFloat(getComputedStyle(e).fontSize);if(f<9.4)(e.closest('main')?small:out).push(f+' '+n.textContent.trim().slice(0,30))}
 const clip=[];document.querySelectorAll('.tl-k').forEach(k=>{const r=k.getBoundingClientRect(),rs=[];k.querySelectorAll('b,i,u').forEach(x=>{const g=document.createRange();g.selectNodeContents(x);const q=g.getBoundingClientRect();rs.push(q);if(q.left<r.left-.5||q.right>r.right+.5)clip.push(k.dataset.c+' '+x.textContent)})});
 return {small,out,clip,sw:document.documentElement.scrollWidth,iw:innerWidth}}"""
def st(p): return p.evaluate('__gsuTL.state()')
def shown(p): return p.evaluate("getComputedStyle(document.getElementById('tl-result')).display")=='block'
def press(p,k,ctrlalt=False):
    mods=(['Shift'] if k['shift'] else [])+((['Control','Alt'] if ctrlalt else ['AltRight']) if k['altgr'] else [])
    for m in mods: p.keyboard.down(m)
    p.keyboard.press(k['code'])
    for m in reversed(mods): p.keyboard.up(m)
def drive(p,stop,cnt):
    for _ in range(6000):
        s,ks=p.evaluate('[__gsuTL.state(),__gsuTL.nextKeys()]')
        if s['done'] or stop(s): return s
        if not ks: check(False,'no next key at %s of %r'%(s['pos'],s['text'])); return s
        if len(ks)>1: cnt['dead']+=1
        if ks[0]['altgr']: cnt['altgr']+=1
        for k in ks: press(p,k,cnt['altgr']%2==0)
    check(False,'never finished'); return st(p)
def letters(units): return ''.join(u[1].split('|')[0] for u in units)
def run(p,slug,W,errs):
    name=f'{slug} {W}'; p.goto(BASE+f'typing-{slug}.html'); p.wait_for_timeout(700)
    D=json.loads(p.evaluate("document.getElementById('tl-data').textContent")); spell=D['mode']=='spell'; phone=W<600
    good=[l for l in D['lessons'] if l['level']=='good']; cnt={'dead':0,'altgr':0}
    units={''.join(u[0] for u in i['u']):i['u'] for l in D['lessons'] for i in l['items']} if spell else {}
    p.evaluate("window.__tu=[];addEventListener('gsu:tool-used',e=>__tu.push(e.detail.tool))")
    def look(tag):
        r=p.evaluate(LOOK); check(r['sw']<=r['iw'],f'{name} {tag}: sideways scroll {r["sw"]}>{r["iw"]}'); check(not r['small'],f'{name} {tag}: small text {r["small"][:5]}'); check(not r['clip'],f'{name} {tag}: key labels cut {r["clip"][:8]}')
        if r['out'] and tag=='start': print('   note: small text outside the page itself (bar or footer):',r['out'][:3])
    s=st(p); check(s['mode']==('b' if phone and not spell else 'a'),f'{name}: first way is {s["mode"]}'); look('start')
    p.screenshot(path=f'{SHOTS}/{slug}-{W}.png',full_page=False); p.screenshot(path=f'{SHOTS}/{slug}-{W}-full.png',full_page=True)
    # way (a), real keys. On a phone, pinyin and romaji letters go into the field; the field is typed into the same way.
    if phone and spell:
        p.click('#tl-pick button >> nth=0')
        while not shown(p): p.keyboard.type(letters(units[st(p)['text']]))
        check(st(p)['slips']==0,f'{name}: letters in the field: {st(p)["slips"]} slips')
        p.click('#tl-pick button >> nth=0'); p.keyboard.insert_text('9'); check(st(p)['slips']==1 and st(p)['pos']==0,f'{name}: wrong letter in the field')
        check('ABC' in p.inner_text('#tl-phone'),f'{name}: ABC line')
        cdp=p.context.new_cdp_session(p); p.click('#tl-pick button >> nth=0'); w=letters(units[st(p)['text']])   # a phone that holds the word open
        for ch in w: cdp.send('Input.imeSetComposition',{'text':ch,'selectionStart':1,'selectionEnd':1})
        check(st(p)['line']==1 and st(p)['slips']==0,f'{name}: composed letters {st(p)}')
    else:
        p.click('#tl-waya')
        for i in range(1 if phone else len(good)):
            p.click(f'#tl-pick button >> nth={i}'); drive(p,lambda s:False,cnt)
            check(shown(p) and st(p)['slips']==0,f'{name}: lesson {i+1}: {st(p)}')
        if not phone: p.screenshot(path=f'{SHOTS}/{slug}-{W}-result.png')
        check(p.evaluate('__tu')==['typing-'+D['code']],f'{name}: tool-used sent {p.evaluate("__tu")}')
        p.click('#tl-pick button >> nth=0'); check('Last time:' in p.inner_text('#tl-last'),f'{name}: last time line')
        drive(p,lambda s:s['pos']>=2,cnt); b=st(p)
        for _ in range(3): p.keyboard.press('Digit9')
        s=st(p); check(s['slips']==3 and s['pos']==b['pos'] and s['text']==b['text'],f'{name}: wrong keys {b} {s}')
        p.click('#tl-better'); drive(p,lambda s:s['said']>=1,cnt); drive(p,lambda s:s['pos']>=1,cnt); look('words'); p.screenshot(path=f'{SHOTS}/{slug}-{W}-words.png')
        drive(p,lambda s:False,cnt); check(shown(p) and st(p)['slips']==0 and st(p)['said']==12,f'{name}: words {st(p)}'); look('result')
        p.click('#tl-best'); drive(p,lambda s:s['said']>=2,cnt); drive(p,lambda s:s['pos']>=6,cnt); look('sentences')
        p.evaluate("document.getElementById('tl-panel').scrollIntoView({block:'start'})"); p.wait_for_timeout(150); p.screenshot(path=f'{SHOTS}/{slug}-{W}-sentence.png')
        p.click('#tl-stop'); check(shown(p) and st(p)['slips']==0 and st(p)['said']==2,f'{name}: sentences {st(p)}')
    # way (b): the device types the text
    p.click('#tl-wayb')
    for lv in ('good','better','best'):
        p.click('#tl-'+lv); n=0
        while not shown(p) and n<30:
            t=st(p)['text']; half=len(t)//2; n+=1
            p.keyboard.insert_text(t[:half]) if half else None; p.keyboard.insert_text(t[half:])
            if lv=='best' and n==2: p.click('#tl-stop')
        check(shown(p) and st(p)['slips']==0,f'{name}: way b {lv} {st(p)}')
    p.click('#tl-good'); look('way b'); p.keyboard.insert_text('9'); s=st(p); check(s['slips']==1 and s['pos']==0 and p.input_value('#tl-in')=='',f'{name}: way b wrong {s}')
    cdp=p.context.new_cdp_session(p); t=st(p)['text']; first=st(p)['line']
    if spell and not phone:
        cdp.send('Input.imeSetComposition',{'text':'ni','selectionStart':2,'selectionEnd':2}); check(st(p)['slips']==1,f'{name}: composing counted as a slip'); cdp.send('Input.insertText',{'text':t}); p.wait_for_timeout(50)
        check(st(p)['line']==first+1 and st(p)['slips']==1,f'{name}: input method {st(p)}')
    elif phone and not spell:
        for ch in t: cdp.send('Input.imeSetComposition',{'text':ch,'selectionStart':1,'selectionEnd':1})
        check(st(p)['line']==first+1 and st(p)['slips']==1,f'{name}: phone keyboard that holds the word open {st(p)}')
    p.wait_for_timeout(100); check(not errs,f'{name}: page errors {errs[:3]}')
    return cnt
def main():
    slugs=sys.argv[1:] or [m for m in re.findall(r'href="/typing-([a-z-]+)\.html"',open(os.path.join(REPO,'typing-languages.html'),encoding='utf-8').read()) if m!='practice']
    data=sorted(p for p in glob.glob(os.path.join(HERE,'data','*.json')) if json.load(open(p,encoding='utf-8'))['slug'] in slugs)
    check(subprocess.run(['node',os.path.join(HERE,'test_core.js')]+data).returncode==0,'node unit test')
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('TL_CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
        for W,H_ in ((1280,900),(390,844)):
            for slug in slugs+['HUB']:
                c=b.new_context(viewport={'width':W,'height':H_},is_mobile=W<600,has_touch=W<600,device_scale_factor=2 if W<600 else 1)
                c.route(BLOCK,lambda r:r.abort()); p=c.new_page(); errs=[]; p.on('pageerror',lambda e:errs.append(str(e))); t0=time.time()
                if slug=='HUB':
                    p.goto(BASE+'typing-languages.html'); p.wait_for_timeout(600); r=p.evaluate(LOOK); check(r['sw']<=r['iw'] and not r['small'] and not errs,f'hub {W}: {r} {errs}'); p.screenshot(path=f'{SHOTS}/hub-{W}.png',full_page=True); print('hub',W,'done')
                    for h in p.eval_on_selector_all('main a','a=>a.map(x=>x.getAttribute("href"))'): check(os.path.exists(REPO+h),'hub link '+h)
                else:
                    try: n=run(p,slug,W,errs); print(f'{slug} {W} done in {time.time()-t0:.0f}s, dead-key letters typed {n["dead"]}, AltGr {n["altgr"]}')
                    except Exception as e: check(False,f'{slug} {W}: {type(e).__name__} {str(e)[:300]}')
                c.close()
        b.close()
    print('ALL TESTS PASSED' if not fails else '%d FAILED'%len(fails)); return bool(fails)
if __name__=='__main__': sys.exit(main())

#!/usr/bin/env python3
"""GSU typing practice in other languages: the page generator. How to use it: README.md in this folder.
build.py <data.json> [<data.json> ...]   writes typing-<slug>.html for each and rewrites the hub, typing-languages.html
build.py                                 rewrites only the hub
"""
import json,os,re,sys,glob,html,shutil,subprocess
HERE=os.path.dirname(os.path.abspath(__file__)); REPO=os.path.dirname(os.path.dirname(HERE))
ENGINE='gsu-typing-lang-1.0.0.js'; DATE='Dec 27 2026'; LASTMOD='2026-12-27'
SITE='https://read.globalsovereignuniversity.org'
E=html.escape
# Mode "spell" on a phone: the letters come from the phone's own English keyboard.
ABC={'zh':'请使用英文键盘。','ja':'英語（ABC）のキーボードを使ってください。'}
SHORT={'zh':'Chinese','ja':'Japanese'}

def head_scripts():
    """The Google tag and the 'gsu:tool-used' listener, copied exactly from the English page."""
    s=open(os.path.join(REPO,'typing-practice.html'),encoding='utf-8').read()
    a=re.search(r'<script async src="https://www\.googletagmanager\.com/gtag/js\?id=[^"]+"></script>',s)
    b=re.search(r"<script>window\.dataLayer=(?:(?!</script>).)*?gsu:tool-used.*?</script>",s,re.S)
    if not a or not b: sys.exit('build.py: the Google tag scripts were not found in typing-practice.html')
    return a.group(0)+'\n'+b.group(0)

BASE_CSS=""":root{--g:#D4AF37;--gl:#FFE7A8;--r:#C8102E;--t:#F3EEE3;--m:#CFC6B4;--ln:#4a3f22}
*{box-sizing:border-box}
html,body{background:#000}
body{margin:0;color:var(--t);font:18px/1.6 Georgia,serif}
main{max-width:900px;margin:0 auto;padding:18px 14px 60px}
h1{font:800 40px/1.12 Arial,sans-serif;color:var(--gl);text-align:center;margin:8px 0 4px}
h2{color:#fff;font:800 25px/1.25 Arial,sans-serif;margin:28px 0 8px}
p{margin:8px 0}a{color:var(--gl)}
"""
PAGE_CSS="""main{--lf:%FONT%}
.nt{display:block;font-family:var(--lf);font-weight:600;font-size:14px;line-height:1.35;color:var(--m);letter-spacing:0;text-transform:none;unicode-bidi:isolate;text-align:inherit}
.nh1{font:800 27px/1.3 var(--lf);color:#fff;text-align:center;margin:0 0 6px}
.tag{text-align:center;color:var(--m);margin:0 0 12px}.tag .nt{font-size:16px;text-align:center}
button{font:800 17px/1.25 Arial,sans-serif;border-radius:10px;padding:11px 10px;cursor:pointer;border:2px solid var(--g);background:#000;color:var(--gl)}
button:focus-visible,a:focus-visible{outline:3px solid #fff;outline-offset:2px}
button.on,.go{background:var(--g);color:#000}button.on .nt,.go .nt{color:#000}
.roads{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
.roads small{display:block;font:700 14px/1.3 Arial,sans-serif}
.pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;margin:8px 0}
.pick button{font-size:16px;text-align:left;border-color:var(--ln);color:#fff;padding:8px 12px}.pick button .nt{text-align:left}.pick button.on{border-color:var(--g);color:#000}
.ways{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.ways button{font-size:16px}
.panel{border:2px solid var(--g);border-radius:14px;padding:12px;margin:12px 0;scroll-margin-top:56px}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:0 0 8px}
.stat{border:1px solid var(--ln);border-radius:10px;text-align:center;padding:6px 3px;min-width:0}
.stat b{display:block;font:900 30px/1.1 Arial,sans-serif;color:var(--gl)}
.stat>span{display:block;font:700 13px/1.25 Arial,sans-serif;color:#fff}.stat .nt{font-size:13px;text-align:center}
.row{display:flex;justify-content:space-between;align-items:center;gap:4px 14px;flex-wrap:wrap;font:700 15px Arial,sans-serif;color:var(--m);margin:6px 2px;min-height:24px}
.tl-box{position:relative;background:#0b0b0b;border:2px solid var(--ln);border-radius:12px;padding:14px 16px;cursor:text;min-height:104px;display:flex;align-items:center;outline:none}
.tl-box:focus,.tl-box.byfield{border-color:var(--g)}.tl-box.bad{border-color:#ff6b6b;background:#2a0b10}
.tl-text{width:100%;font-family:var(--lf);font-size:29px;line-height:1.6;color:#8f8a7f;white-space:pre-wrap;overflow-wrap:break-word;text-align:start}
.tl-text.better{font-size:42px;line-height:1.45;text-align:center}
.tl-text .d{color:#fff}.tl-text .c{color:var(--gl);text-decoration:underline;text-decoration-color:var(--g);text-decoration-thickness:3px;text-underline-offset:7px}
.tl-text:not([dir=rtl]) .c{background:rgba(212,175,55,.2);border-radius:3px}
.tl-text.spell{display:flex;flex-wrap:wrap;gap:4px 7px;white-space:normal}.tl-text.spell.better{justify-content:center}
.u{display:inline-flex;flex-direction:column;align-items:center;border-bottom:3px solid transparent;padding:0 2px}
.tl-text .u.c{text-decoration:none;border-color:var(--g)}
.uc{line-height:1.25}.ur{font-size:16px;line-height:1.35;color:var(--m)}.better .ur{font-size:19px}.u.c .ur{color:var(--gl)}
.hint{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(0,0,0,.84);color:var(--gl);font:800 22px/1.3 Arial,sans-serif;border-radius:10px;text-align:center;padding:8px;border:3px dashed var(--g)}
.hint .nt{font-size:18px;color:#fff;text-align:center}.tl-box:focus .hint,.tl-box.byfield .hint{display:none}
.line{margin:8px 2px;font-size:19px}.line>b{font:800 14px Arial,sans-serif;color:var(--gl);margin-right:6px}.line .nt{display:inline;font-size:14px;margin-right:6px}
#tl-typed{font-family:var(--lf);font-size:27px;line-height:1.5;color:#fff;unicode-bidi:isolate}
#tl-in{display:block;width:100%;font:400 26px/1.4 var(--lf);background:#000;color:#fff;border:2px solid var(--g);border-radius:10px;padding:8px 12px;margin:8px 0}
#tl-in:focus{outline:3px solid var(--gl)}#tl-in::placeholder{color:#a79f8d}
.nk{display:flex;align-items:center;gap:12px;margin:10px 2px 6px;min-height:78px}
.nk .lab{font:800 15px/1.25 Arial,sans-serif;color:var(--gl);flex:0 0 auto;max-width:112px}
#tl-big{font:700 42px/1.3 var(--lf);color:#000;background:var(--g);border-radius:10px;min-width:72px;height:72px;padding:0 10px;display:flex;align-items:center;justify-content:center;flex:0 0 auto}
#tl-how{font:700 16px/1.4 var(--lf);color:var(--t);min-width:0}
.kb{--gap:3px;margin:8px auto 4px;max-width:760px;user-select:none;-webkit-user-select:none;direction:ltr}
.tl-r{position:relative;height:51px}
.tl-k{position:absolute;top:0;height:48px;border-radius:7px;border:1px solid #6b5c33;background:#1b1810;color:#fff;font-family:var(--lf);overflow:hidden}
.tl-k b{position:absolute;left:4px;bottom:1px;font-size:20px;line-height:1.35;font-weight:700}
.tl-k i{position:absolute;right:4px;top:1px;font-style:normal;font-size:13px;line-height:1.35;color:var(--gl)}
.tl-k u{position:absolute;right:4px;bottom:1px;text-decoration:none;font-size:13px;line-height:1.35;color:#9fd3e6}
.tl-k b.m{position:static;display:flex;height:100%;align-items:center;justify-content:center;font:700 13px Arial,sans-serif;color:var(--m)}
.tl-k.home{box-shadow:inset 0 -3px 0 var(--gl)}
.tl-k.nx{background:var(--g);border-color:#fff;box-shadow:0 0 0 2px #fff;z-index:2}.tl-k.nx *{color:#000!important}
.tl-k.bad{background:var(--r)!important;border-color:#fff;z-index:3}.tl-k.bad *{color:#fff!important}
.small{font-size:15px;color:var(--m)}
.ring{display:none;align-items:center;gap:10px;font:800 17px/1.3 Arial,sans-serif;color:var(--gl)}.ring img{width:44px;height:44px;border-radius:50%}
.endrow{display:flex;align-items:center;gap:10px 18px;flex-wrap:wrap;margin:8px 0}
.result{display:none;text-align:center;outline:none}.result .done{font:900 32px/1.2 Arial,sans-serif;color:var(--gl);margin:4px 0}.result .done .nt{font-size:22px;color:#fff;text-align:center}
.btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}
.links{font:700 17px/1.5 Arial,sans-serif}.links a{display:inline-block;margin:4px 12px;vertical-align:top}
.tch,.tl-touch .dsk{display:none}.tl-touch .tch{display:inline}
#tl-note{display:none;color:#ff9b9b}
@media(max-width:600px){h1{font-size:30px}.nh1{font-size:22px}main{padding:14px 8px 50px}.panel{padding:8px 5px}.pick{grid-template-columns:1fr 1fr;gap:6px}.pick button{font-size:14px;padding:7px 8px}
.roads button{font-size:16px;padding:9px 4px}.roads small{font-size:12.5px}.nt{font-size:13px}.ways button{font-size:14px;padding:8px 6px}
.stats{gap:4px}.stat b{font-size:22px}.stat>span,.stat .nt{font-size:11.5px}.tl-text{font-size:24px}.tl-text.better{font-size:34px}.tl-box{padding:10px;min-height:92px}.hint{font-size:19px}
.kb{--gap:2px}.tl-r{height:43px}.tl-k{height:41px;border-radius:5px}.tl-k b{left:2px;font-size:15px;bottom:0}.tl-k i,.tl-k u{right:2px;font-size:10px;top:0}.tl-k u{top:auto;bottom:0}.tl-k b.m{font-size:11px}
.nk{gap:8px;min-height:88px}.nk .lab{font-size:13px;max-width:78px}#tl-big{font-size:33px;min-width:56px;height:60px;padding:0 6px}#tl-how{font-size:14.5px}.tl-k.three b{font-size:13px}}
"""
FOOT='<script src="/return-bar.js" defer></script>\n<script src="/gsu-footer.js" defer></script>\n</body></html>\n'

def head(title,desc,url,css,note):
    assert len(desc)<160,('description too long',len(desc),desc)
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<!-- {note} -->
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{E(title.split(' | ')[0])}">
<meta property="og:description" content="{E(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
{head_scripts()}
<style>
{css}</style></head>
"""
def js(o): return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')

def page(d,layout,src):
    u=d['ui']; en=E(d['english']); spell=d['mode']=='spell'; base=d['code'].split('-')[0]
    at=f'lang="{E(d["code"])}" dir="{d["dir"]}"'
    n=lambda s:f'<span class="nt" {at}>{E(s)}</span>'
    url=f'{SITE}/typing-{d["slug"]}.html'
    title=f'Free {d["english"]} Typing Practice: '+(f'Type {d["english"]} with a Standard Keyboard' if spell else f'Learn the {d["english"]} Keyboard')+' | Global Sovereign University'
    desc=f'Free {d["english"]} typing practice. '+('Type with plain letters on a standard keyboard' if spell else 'See which key to press next')+': keys, then words, then sentences. No signup.'
    if spell:
        short=SHORT.get(base,d['english'])
        how=f'You do not need a special keyboard. Type the sound of each {E(short)} character in plain letters, the way it is spelled under the character. The gold key is the next one to press.'
        wayb=f'I type with a {E(short)} input method'
        phone=f'Use the English (ABC) keyboard.{n(ABC[base])}'
    else:
        how=(f'<span class="dsk">You do not need a {en} keyboard. Pick the first switch below, and the page turns your own keyboard into a {en} one while you practice here. The gold key is the next one to press.</span>'
             f'<span class="tch">Switch the keyboard on your phone or tablet to {en}, then tap the box and type. The gold key on the picture shows where the next letter is on a {en} computer keyboard.</span>')
        wayb=f'My keyboard is already set to {en}{n(u["mykb"])}'
        phone=f'On a phone, switch the phone keyboard to {en}.{n(u["phone"])}'
    css=BASE_CSS+PAGE_CSS.replace('%FONT%',d['font'])
    note=f'GSU Typing Practice in {d["english"]}, engine v1.0.0, {DATE}. Made by tools/typing-lang/build.py from tools/typing-lang/data/{src}. Do not edit this page by hand: change the data, then run build.py again. Keyboard layout: {layout["source"]}.'
    stat=lambda i,e,k:f'<div class="stat"><b id="tl-{i}">0</b><span>{e}</span>{n(u[k])}</div>'
    stats=lambda p:'<div class="stats">'+stat(p+'time','Time','time')+stat(p+'wpm','Words a minute','wpm')+stat(p+'acc','Right','right')+stat(p+'slips','Slips','slips')+'</div>'
    road=lambda i,a,b,k:f'<button type="button" id="tl-{i}">{a}<small>{b}</small>{n(u[i]+" · "+u[k])}</button>'
    return head(title,desc,url,css,note)+f"""<body><main>
<h1>Typing Practice in {en}</h1>
<p class="nh1" {at}>{E(u['h1'])}</p>
<p class="tag">Learn the keys, then words, then sentences.{n(u['sub'])}</p>
<p>{how} A wrong key does not move you forward, so take your time.</p>
<noscript><p><b>This page needs JavaScript turned on to work.</b></p></noscript>
<div class="roads">
 {road('good','Good','Keys','keys')}
 {road('better','Better','Words','words')}
 {road('best','Best','Sentences','sentences')}
</div>
<div class="pick" id="tl-pick" role="group" aria-label="Pick a lesson"></div>
<div class="ways" role="group" aria-label="How you type">
 <button type="button" id="tl-waya">Show me the keys (works on any keyboard){n(u['showkeys'])}</button>
 <button type="button" id="tl-wayb">{wayb}</button>
</div>
<div class="panel" id="tl-panel">
<div id="tl-play">
 {stats('')}
 <div class="row"><span id="tl-count"></span><span id="tl-last"></span></div>
 <div class="tl-box" id="tl-box" tabindex="0" role="application" aria-label="Typing box. Click here, then type.">
  <div class="tl-text" id="tl-text" {at}></div>
  <div class="hint" id="tl-hint">Click here, then type{n(u['start'])}</div>
 </div>
 <div class="line" id="tl-typedline"><b>You typed</b><span id="tl-typed" {'' if spell else at}></span></div>
 <div id="tl-inwrap" style="display:none"><p id="tl-phone">{phone}</p><input id="tl-in" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Type the text here"></div>
 <p id="tl-note">This keyboard does not tell the page which key was pressed. Pick the other switch above, then type.</p>
 <div class="line" id="tl-mean"><b>In English</b>{n(u['meaning'])} <span id="tl-en"></span></div>
 <div class="nk"><div class="lab">Next key{n(u['nextkey'])}</div><div id="tl-big" lang="{E(d['code'])}"></div><div id="tl-how"></div></div>
 <div class="kb" id="tl-kb" aria-hidden="true"></div>
 <p class="small" id="tl-altnote">AltGr is the right Alt key. The blue letters on the keys are typed while you hold it. On a Mac, use the Option key.</p>
 <div class="endrow"><div class="ring" id="tl-ring"><img src="/img/ouroboros-ring.jpg" width="44" height="44" alt="The Ouroboros, a ring with no end"><div>It never ends{n(u['endless'])}</div></div>
 <button type="button" id="tl-stop" style="display:none">Stop</button></div>
</div>
<div class="result" id="tl-result" tabindex="-1" role="status">
 <div class="done">Well done.{n(u['done'])}</div>
 <p id="tl-rwhat"></p>
 {stats('r')}
 <div class="btns"><button type="button" id="tl-again">Type it again{n(u['again'])}</button><button type="button" class="go" id="tl-next">Next{n(u['next'])}</button></div>
 <p class="links"><a href="/typing-languages.html">More languages{n(u['more'])}</a><a href="/typing-practice.html">Typing practice in English</a></p>
</div>
</div>
<h2>About this keyboard</h2>
<p>{E(d['layoutNote'])}</p>
<p>{'The numbers count every letter you type. Five right letters count as one word.' if spell else 'The numbers count every key you press. Five right key presses count as one word.'} Your last result for each lesson is kept only on this device.</p>
<p class="links"><a href="/typing-languages.html">More languages{n(u['more'])}</a><a href="/typing-practice.html">Typing practice in English</a></p>
</main>
<script type="application/json" id="tl-data">{js(d)}</script>
<script type="application/json" id="tl-layout">{js({'keys':layout['keys'],'dead':layout['dead']})}</script>
<script src="/js/{ENGINE}"></script>
{FOOT}"""

def langs():
    """Every language page in the repo, read from the data inside the page itself."""
    out=[]
    for p in glob.glob(os.path.join(REPO,'typing-*.html')):
        m=re.search(r'<script type="application/json" id="tl-data">(.*?)</script>',open(p,encoding='utf-8').read(),re.S)
        if m:
            d=json.loads(m.group(1)); d['file']=os.path.basename(p); out.append(d)
    return sorted(out,key=lambda d:d['english'])

HUB_CSS=BASE_CSS+""".tag{text-align:center;color:var(--m)}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;margin:18px 0}
.card{display:block;border:2px solid var(--g);border-radius:14px;padding:18px 12px;text-align:center;text-decoration:none;background:#0b0b0b}
.card:hover,.card:focus-visible{background:#231c08;outline:2px solid #fff}
.card b{display:block;font-size:34px;line-height:1.4;font-weight:800;color:var(--gl)}
.card span{display:block;font:700 18px/1.4 Arial,sans-serif;color:#fff}
@media(max-width:600px){h1{font-size:30px}.cards{grid-template-columns:1fr 1fr;gap:8px}.card{padding:12px 6px}.card b{font-size:25px}.card span{font-size:16px}}
"""
def hub(ls):
    names=[d['english'] for d in ls]
    desc='Free typing practice in English'+(f' and {len(ls)} other language'+('' if len(ls)==1 else 's') if ls else '')+'. Learn the keys, then words, then sentences. Works on any keyboard. No signup.'
    cards='<a class="card" href="/typing-practice.html"><b style="font-family:Arial,sans-serif">English</b><span>English</span></a>\n'
    for d in ls: cards+=f'<a class="card" href="/{d["file"]}"><b lang="{E(d["code"])}" dir="{d["dir"]}" style="font-family:{E(d["font"])}">{E(d["native"])}</b><span>{E(d["english"])}</span></a>\n'
    return head('Free Typing Practice in Many Languages | Global Sovereign University',desc,SITE+'/typing-languages.html',HUB_CSS,f'GSU typing practice: the language hub, engine v1.0.0, {DATE}. Made by tools/typing-lang/build.py. Do not edit by hand: run build.py again.')+f"""<body><main>
<h1>Typing Practice in Many Languages</h1>
<p class="tag">Pick a language and start typing. Free, with no signup.</p>
<div class="cards">
{cards}</div>
<p>Each language page starts with the keys, moves on to whole words with their English meaning, and ends with sentences that never run out. A picture of the keyboard lights the next key to press, and a wrong key does not move you forward. You can use the keyboard you already have: the page can turn it into the new language for you. For Chinese and Japanese you type plain letters. The English page also has a timed test, a typing game and a certificate you can print.</p>
</main>
{FOOT}"""

def main(paths):
    for p in paths:
        r=subprocess.run([sys.executable,os.path.join(HERE,'validate.py'),p],capture_output=True,text=True)
        print(r.stdout.strip())
        if r.returncode: sys.exit(f'build.py: {p} did not pass validate.py; no page written')
        d=json.load(open(p,encoding='utf-8'))
        lay=json.load(open(os.path.join(HERE,'layouts',d['layout']+'.json'),encoding='utf-8'))
        if d['mode']=='spell' and d['code'].split('-')[0] not in ABC: sys.exit('build.py: add the "Use the English (ABC) keyboard" line for '+d['code']+' to ABC (and its short name to SHORT)')
        dst=os.path.join(HERE,'data',os.path.basename(p)); os.makedirs(os.path.dirname(dst),exist_ok=True)
        if os.path.abspath(p)!=dst: shutil.copy(p,dst)
        out=os.path.join(REPO,f'typing-{d["slug"]}.html')
        open(out,'w',encoding='utf-8').write(page(d,lay,os.path.basename(p))); print('wrote',out)
    ls=langs(); open(os.path.join(REPO,'typing-languages.html'),'w',encoding='utf-8').write(hub(ls))
    print('wrote typing-languages.html with English +',len(ls),'languages:',', '.join(d['english'] for d in ls))
    print('\nRows for sitemap.xml:')
    for f in ['typing-languages.html']+[d['file'] for d in ls]: print(f'  <url><loc>{SITE}/{f}</loc><lastmod>{LASTMOD}</lastmod></url>')
if __name__=='__main__': main(sys.argv[1:])

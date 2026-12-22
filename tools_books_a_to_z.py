# Builds books-a-to-z.html: one plain link to every live book page in the main-site sitemap.
# Why: Dec 22 2026, 201 of 374 book pages had no ordinary link pointing to them (Rampify spec 6f234490). Rerun when books are added.
import subprocess,re,html,collections
from concurrent.futures import ThreadPoolExecutor as T
W='https://www.globalsovereignuniversity.org'
SKIP={'/books/autonomous-maintenance-am','/books/autonomous-maintenance-am-2'}  # older editions of /books/autonomous-maintenance
sm=subprocess.run(['curl','-sL',W+'/sitemap.xml'],capture_output=True,text=True).stdout
L=[x for x in re.findall(r'<loc>\s*(.*?)\s*</loc>',sm) if '/books/' in x and x.replace(W,'') not in SKIP]
def g(x):
    r=subprocess.run(['curl','-sL','--max-time','40','-w','\n%{http_code}',x],capture_output=True).stdout.decode('utf8','ignore'); b,c=r.rsplit('\n',1)
    f=lambda p:html.unescape((re.findall(p,b,re.S)or[''])[0]).strip()
    return x,c,re.sub(r'\s*\|\s*GSU.*$','',f(r'<title>(.*?)</title>')),f(r'<meta[^>]*content="([^"]*)"[^>]*name="description"') or f(r'<meta[^>]*name="description"[^>]*content="([^"]*)"')
with T(12) as e: R=[r for r in e.map(g,L) if r[1]=='200' and r[2]]
key=lambda t:re.sub(r'^(the|a|an)\s+','',re.sub(r"[^\w\s]",'',t.lower())).strip()
R.sort(key=lambda r:key(r[2])); G=collections.OrderedDict()
for r in R:
    k=key(r[2])[:1].upper(); G.setdefault(k if k.isascii() and k.isalpha() else '0-9',[]).append(r)
E=html.escape
def item(x,t,m):
    m=m.strip(); m='' if m.rstrip('.').lower() in t.lower() else m
    return f'<li><a href="{E(x)}">{E(t)}</a>'+(f'<span>{E(m)}</span>' if m else '')+'</li>'
nav=''.join(f'<a href="#s-{k}">{k}</a>' for k in G)
body=''.join(f'<section id="s-{k}"><h2>{k}</h2><ul>'+''.join(item(x,t,m) for x,_,t,m in v)+'</ul></section>\n' for k,v in G.items())
D='Every book from Global Sovereign University on one page, A to Z, with what each one is about. Open a book to see its page; many let you read Chapter 1 free.'
open('books-a-to-z.html','w').write(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Built by tools_books_a_to_z.py. Do not edit by hand. -->
<title>All GSU Books, A to Z | Global Sovereign University</title>
<meta name="description" content="{D}">
<link rel="canonical" href="https://read.globalsovereignuniversity.org/books-a-to-z.html">
<style>*{{box-sizing:border-box}}body{{margin:0;background:#000;color:#F3EEE3;font:18px/1.55 Georgia,serif}}main{{max-width:1000px;margin:0 auto;padding:22px 16px 60px}}
h1{{font:800 38px/1.1 Arial,sans-serif;color:#FFE7A8;margin:8px 0}}h2{{font:800 28px Arial,sans-serif;color:#D4AF37;border-bottom:2px solid #C8102E;margin:34px 0 10px;padding-bottom:4px}}
a{{color:#FFE7A8}}.az{{display:flex;flex-wrap:wrap;gap:6px;margin:16px 0}}.az a{{min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;border:1px solid #D4AF37;border-radius:8px;text-decoration:none;font:700 17px Arial,sans-serif;padding:0 8px}}
input{{width:100%;font:18px Arial,sans-serif;padding:12px;border-radius:8px;border:2px solid #D4AF37;background:#000;color:#fff}}label{{font:700 16px Arial,sans-serif;display:block;margin:14px 0 6px}}
ul{{list-style:none;margin:0;padding:0}}li{{margin:0 0 14px}}li a{{font-weight:700;font-size:19px;display:inline-block;padding:4px 0}}li span{{display:block;color:#CFC6B4;font-size:16px}}section{{scroll-margin-top:90px}}[hidden]{{display:none!important}}</style></head>
<body><main><h1>Every GSU Book, A to Z</h1>
<p>Here is the whole shelf on one page. Pick a letter, or type a word such as <i>plumbing</i>, <i>math</i> or <i>civics</i>. Book sales are how this nonprofit keeps its lessons free.</p>
<label for="q">Find a book</label><input id="q" type="search" autocomplete="off"><p id="n" role="status"></p>
<nav class="az" aria-label="Jump to a letter">{nav}</nav>
{body}
<p><a href="/library.html">The GSU Library</a> &middot; <a href="{W}/ways-to-learn-a-trade">Ways to learn a trade</a> &middot; <a href="{W}/free-tutor">Ask GENO, the free tutor</a></p>
</main><script>(function(){{var q=document.getElementById('q'),n=document.getElementById('n'),S=[].slice.call(document.querySelectorAll('main section'));q.oninput=function(){{var w=q.value.toLowerCase().trim().split(/\\s+/),c=0;S.forEach(function(s){{var k=0;[].forEach.call(s.querySelectorAll('li'),function(l){{var t=l.textContent.toLowerCase(),o=w.every(function(x){{return t.indexOf(x)>-1}});l.hidden=!o;if(o)k++}});s.hidden=!k;c+=k}});n.textContent=q.value.trim()?(c===1?'1 book found':c+' books found'):''}}}})();</script>
<script src="/return-bar.js" defer></script>
<script src="/gsu-footer.js" defer></script>
</body></html>
''')
print(len(L),'in sitemap',len(R),'listed',{k:len(v) for k,v in G.items()})

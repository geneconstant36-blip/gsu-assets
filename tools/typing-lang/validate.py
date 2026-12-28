#!/usr/bin/env python3
import json,sys,unicodedata,os,re
HERE=os.path.dirname(os.path.abspath(__file__))
UI='h1 sub start keys words sentences good better best endless wpm right time slips nextkey again next showkeys mykb phone done meaning more'.split()
NOUS={'IntlBackslash','IntlRo'}
def typeable(layout):
    outs=set(); 
    for code,arr in layout['keys'].items():
        if code in NOUS: continue
        for v in arr:
            if v: outs.add(v)
    dead=layout.get('dead',{})
    res=set()
    for d,m in dead.items():
        if d in outs:
            for base,r in m.items():
                if base==' ' or base in outs: res.add(r)
    singles={o for o in outs if o not in dead}|res
    return singles
def can_type(text,outs):
    # dynamic check: text can be cut into layout outputs
    n=len(text); ok=[False]*(n+1); ok[0]=True
    mx=max(len(o) for o in outs)
    for i in range(n):
        if not ok[i]: continue
        for L in range(1,mx+1):
            if i+L<=n and text[i:i+L] in outs: ok[i+L]=True
    if ok[n]: return None
    i=max(j for j in range(n+1) if ok[j]); return text[i:i+1]
def main(p):
    d=json.load(open(p,encoding='utf-8')); errs=[]; warn=[]
    for k in 'code slug english native dir join mode layout layoutEnglish layoutNote font lessons ui'.split():
        if k not in d: errs.append('missing field '+k)
    if errs: print('\n'.join(errs)); return 1
    lay=json.load(open(os.path.join(HERE,"layouts",d['layout']+'.json'),encoding='utf-8'))
    outs=typeable(lay)|{' '}
    for u in UI:
        if not d['ui'].get(u): errs.append('ui id missing: '+u)
    lv={'good':[],'better':[],'best':[]}
    seen=set()
    for L in d['lessons']:
        if L.get('level') not in lv: errs.append('lesson %s: bad level'%L.get('id')); continue
        for k in ('id','english','native','items'):
            if not L.get(k): errs.append('lesson %s: missing %s'%(L.get('id'),k))
        lv[L['level']].append(L)
        for it in L['items']:
            if d['mode']=='keys':
                t=it if isinstance(it,str) else it.get('t','')
                if L['level']!='good' and (not isinstance(it,dict) or not it.get('en')): errs.append('%s: item needs {"t","en"}: %r'%(L['id'],it))
                if not t: errs.append('%s: empty item'%L['id']); continue
                if t!=unicodedata.normalize('NFC',t): errs.append('%s: not NFC: %s'%(L['id'],t))
                if t!=t.strip() or '  ' in t or '\t' in t or '\n' in t: errs.append('%s: spacing: %r'%(L['id'],t))
                bad=can_type(t,outs)
                if bad is not None: errs.append('%s: cannot be typed on this layout: %r (U+%04X) in %r'%(L['id'],bad,ord(bad) if bad else 0,t))
                n=len(t)
                if L['level']=='good' and not 10<=n<=30: warn.append('%s: drill length %d: %r'%(L['id'],n,t))
                if L['level']=='best' and not 20<=n<=70: warn.append('%s: sentence length %d: %r'%(L['id'],n,t))
                key=(L['level'],t)
            else:
                if not isinstance(it,dict) or not it.get('u'): errs.append('%s: spell item needs {"u":[...]}: %r'%(L['id'],it)); continue
                if L['level']!='good' and not it.get('en'): errs.append('%s: item needs "en": %r'%(L['id'],it))
                for u in it['u']:
                    if not (isinstance(u,list) and len(u)>=2 and u[0] and u[1]): errs.append('%s: bad unit %r'%(L['id'],u)); continue
                    for ch in u[1].split('|'):
                        if not re.fullmatch(r"[a-z]+|[ .,?!'-]",ch): errs.append('%s: unit %r: typed choice %r must be a-z or one of space . , ? ! \' -'%(L['id'],u[0],ch))
                key=(L['level'],''.join(u[0] for u in it['u']))
            if key in seen: warn.append('%s: repeated item %r'%(L['id'],key[1]))
            seen.add(key)
    ng=len(lv['good']); nb=sum(len(L['items']) for L in lv['better']); ns=sum(len(L['items']) for L in lv['best'])
    if not 4<=ng<=6: errs.append('need 4 to 6 good (keys) lessons, have %d'%ng)
    for L in lv['good']:
        if not 6<=len(L['items'])<=10: errs.append('%s: need 6 to 10 drills, have %d'%(L['id'],len(L['items'])))
    if nb<80: errs.append('need 80 or more words, have %d'%nb)
    if ns<24: errs.append('need 24 or more sentences, have %d'%ns)
    if len(lv['best'])!=1: errs.append('need exactly one best (sentences) lesson')
    if d['dir'] not in ('ltr','rtl'): errs.append('dir must be ltr or rtl')
    for w in warn: print('note:',w)
    for e in errs: print('ERROR:',e)
    print('OK' if not errs else '%d errors'%len(errs), '| %s: %d key lessons, %d words, %d sentences'%(d['code'],ng,nb,ns))
    return 1 if errs else 0
if __name__=='__main__': sys.exit(max(main(p) for p in sys.argv[1:]))

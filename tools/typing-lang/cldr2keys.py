#!/usr/bin/env python3
"""Turn a CLDR (release-43) keyboards/windows XML file into the layout JSON the GSU typing pages use.
usage: cldr2keys.py <file.xml> [<file.xml> ...]  -> writes layouts/<locale>.json
keys: { KeyboardEvent.code : [normal, shift, altgr, shift+altgr] }   ("" = nothing on that level)
dead: { dead character : { next character : result } }  (a key whose output is a dead character waits for the next key)
"""
import re,sys,json,os
import xml.etree.ElementTree as ET
ISO={'E00':'Backquote','E11':'Minus','E12':'Equal','D11':'BracketLeft','D12':'BracketRight','D13':'Backslash','C10':'Semicolon','C11':'Quote','C12':'Backslash','B00':'IntlBackslash','B08':'Comma','B09':'Period','B10':'Slash','B11':'IntlRo','A03':'Space'}
for i,d in enumerate('1234567890',1): ISO['E%02d'%i]='Digit'+d
for i,c in enumerate('QWERTYUIOP',1): ISO['D%02d'%i]='Key'+c
for i,c in enumerate('ASDFGHJKL',1): ISO['C%02d'%i]='Key'+c
for i,c in enumerate('ZXCVBNM',1): ISO['B%02d'%i]='Key'+c
def unesc(s): return re.sub(r'\\u\{([0-9A-Fa-f ]+)\}', lambda m:''.join(chr(int(h,16)) for h in m.group(1).split()), s)
def level(mods):
    if mods is None: return 0
    alts=[set(a.replace('?','x').split('+')) for a in mods.split(' ')]
    for a in alts:
        a={m for m in a if not m.endswith('x')}  # optional modifiers dropped
        if a==set(): return 0
        if a=={'shift'}: return 1
        if a=={'altR'}: return 2
        if a=={'altR','shift'}: return 3
    return None
def convert(path):
    raw=open(path,encoding='utf-8').read()
    raw=re.sub(r'<!DOCTYPE[^>]*>','',raw)
    root=ET.fromstring(raw)
    keys={}
    for km in root.findall('keyMap'):
        lv=level(km.get('modifiers'))
        if lv is None: continue
        for m in km.findall('map'):
            code=ISO.get(m.get('iso'))
            if not code: continue
            keys.setdefault(code,['','','',''])
            if keys[code][lv]=='': keys[code][lv]=unesc(m.get('to'))
    dead={}
    for t in root.iter('transform'):
        f=unesc(t.get('from')); to=unesc(t.get('to'))
        if len(f)==2: dead.setdefault(f[0],{})[f[1]]=to
    used={v for arr in keys.values() for v in arr}
    dead={d:v for d,v in dead.items() if d in used}
    name=root.find('names/name').get('value')
    loc=root.get('locale')
    out={'id':loc,'name':name,'source':'Unicode CLDR release-43, keyboards/windows/'+os.path.basename(path),'keys':keys,'dead':dead}
    json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'layouts',loc+'.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    return out
if __name__=='__main__':
    for p in sys.argv[1:]:
        o=convert(p); print(o['id'],'|',o['name'],'|',len(o['keys']),'keys |',len(o['dead']),'dead keys')

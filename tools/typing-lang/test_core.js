/* Unit test: for every item of every lesson, the engine's own "which keys type this" routine must find a way to type the
   whole text, and pressing those keys must type it. usage: node test_core.js <data.json> [...]   */
const fs=require('fs'),path=require('path'),c=require('../../js/gsu-typing-lang-1.0.0.js');
let bad=0;const fail=m=>{bad++;console.log('FAIL',m)};
function drive(L,t,allow){const st=c.steps(L,t,allow);if(!st)return 'no key path';let s={pos:0,pending:''};
 for(const x of st)for(const k of x.seq){const r=c.press(L,t,s,k.code,k.shift,k.altgr);if(!r.ok)return 'key '+k.code+' refused at '+s.pos;s=r}
 return s.pos===t.length&&!s.pending?'':'ended at '+s.pos}
function spell(units,letters){let st=c.spellStart(),slips=0;for(const ch of letters){const r=c.spellPress(units,st,ch);if(!r.ok)slips++;st=r.states}return {u:c.spellTop(st).u,b:c.spellTop(st).b,slips}}
for(const p of process.argv.slice(2)){
 const d=JSON.parse(fs.readFileSync(p,'utf8')),L=c.makeLayout(JSON.parse(fs.readFileSync(path.join(__dirname,'layouts',d.layout+'.json'),'utf8')));
 const good=d.lessons.filter(l=>l.level==='good');let n=0,two=0,multi=0,alt=0;
 for(const l of d.lessons){const gi=l.level==='good'?good.indexOf(l):good.length-1,rule=c.multiRule(good,gi);
  for(const it of l.items){n++;
   if(d.mode==='spell'){let st=c.spellStart(),g=0;while(c.spellTop(st).u<it.u.length&&g++<500){const ch=c.spellNext(it.u,st);if(!(L.steps[ch]||[]).some(s=>s.out===ch)){fail(p+' '+l.id+': no key for "'+ch+'"');break}st=c.spellPress(it.u,st,ch).states}
     if(c.spellTop(st).u<it.u.length)fail(p+' '+l.id+' not finished: '+it.u.map(u=>u[0]).join(''));
     for(const pick of [0,99]){const s=it.u.map(u=>{const q=u[1].split('|');return q[Math.min(pick,q.length-1)]}).join(''),r=spell(it.u,s);if(r.u<it.u.length||r.slips)fail(p+' '+l.id+' choice '+pick+' refused: '+s+' '+JSON.stringify(r))}
     continue}
   const t=(typeof it==='string'?it:it.t).normalize('NFC');
   for(const [name,al] of [['lit path',rule],['one-key path',null],['letter-by-letter path',()=>false]]){const e=drive(L,t,al);if(e)fail(p+' '+l.id+' '+name+' '+JSON.stringify(t)+': '+e)}
   for(const s of c.steps(L,t,rule)){if(s.seq.length===2)two++;else if(s.out.length>1)multi++;if(s.seq.some(k=>k.altgr))alt++}}}
 console.log(d.code+': '+n+' items checked; dead-key letters '+two+', several-letter keys '+multi+', AltGr '+alt)}
/* n and nn */
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))fail(m+': '+JSON.stringify(a))};
const hon=[['ほ','ho'],['ん','nn|n']],sanka=[['さ','sa'],['ん','nn|n'],['か','ka']],onna=[['お','o'],['ん','nn|n'],['な','na']];
eq(spell(hon,'hon'),{u:2,b:'',slips:0},'last n alone finishes');
const t=c.spellPress(hon,[{u:1,b:''}],'n');eq(t.tail,'n','a second n after the end is expected');
eq(spell(sanka,'sanka'),{u:3,b:'',slips:0},'n then consonant');eq(spell(sanka,'sannka'),{u:3,b:'',slips:0},'nn then consonant');
eq(spell(onna,'onnna'),{u:3,b:'',slips:0},'nn then na');eq(spell(sanka,'santka'),{u:3,b:'',slips:1},'wrong key is one slip');
/* Arabic and Hindi several-letter keys, both ways */
const lay=n=>c.makeLayout(JSON.parse(fs.readFileSync(path.join(__dirname,'layouts',n),'utf8')));
for(const [n,w,seq] of [['ar-t-k0-windows.json','لا',['KeyB']],['ar-t-k0-windows.json','لا',['KeyG','KeyH']],['ar-t-k0-windows.json','لأ',['+KeyG']],['hi-t-k0-windows.json','क्ष',['+Digit7']],['hi-t-k0-windows.json','क्ष',['KeyK','KeyD','+Comma']]]){
 if(!fs.existsSync(path.join(__dirname,'layouts',n)))continue;let s={pos:0,pending:''},L=lay(n),ok=true;for(const k of seq){s=c.press(L,w,s,k.replace('+',''),k[0]==='+',false);ok=ok&&s.ok}if(!ok||s.pos!==w.length)fail(w+' by '+seq)}
console.log(bad?bad+' FAILED':'core tests passed');process.exit(bad?1:0);

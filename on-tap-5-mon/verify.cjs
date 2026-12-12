// Run with Node.js. No network, dependencies or personal data required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const hash = require('node:crypto');
const html = fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
global.window = {};
for(const [,f,v] of html.matchAll(/"([\w.-]+\.(?:css|js))\?v=([a-f0-9]+)"/g)){
  const raw=fs.readFileSync(path.join(__dirname,f));
  assert.equal(hash.createHash('sha256').update(raw).digest('hex').slice(0,9),v,f);
  if(f.endsWith('.js')&&f!=='app.js')require('./'+f);
}
const {syllabus:C,figures,StudioLabs,StudioQuestions,practiceBank,makeCases}=window;
const ids=new Set(), covered=new Set(), individual=[...StudioQuestions,...practiceBank];
function verify(q,k) {
  assert(q.prompt&&q.hint,k);
  if(q.options){
    assert(q.options.length>=2&&q.options[q.correct]&&q.why.length===q.options.length&&q.why.every(Boolean),k);
    assert.equal(new Set(q.options).size,q.options.length,k);
  }else{
    assert(Number.isFinite(q.answer)&&Number.isFinite(q.tolerance)&&q.tolerance>=0&&q.solution,k);
  }
  if(q.diagram)assert(figures[q.diagram]?.svg,k);
}
assert.equal(Object.keys(C).length,51);
assert.equal(StudioLabs.length,15);
assert.equal(new Set(StudioLabs.map(m=>m.id)).size,StudioLabs.length);
for(const q of individual){
  assert(C[q.chapter]&&q.subject===q.chapter[0]&&q.href&&!ids.has(q.id),q.id);
  verify(q,q.id);ids.add(q.id);
}
let groups=0,base=0,steps=0,versions=0,numbers=0;
for(const s of 'NKVTD'){
  const lists=Array.from({length:'NK'.includes(s)?4:1},(_,seed)=>makeCases[s](seed));
  for(const m of lists[0]){
    assert(!ids.has(m.id)&&m.chapter[0]===s&&C[m.chapter]?.parts[m.part]?.href,m.id);
    ids.add(m.id);covered.add(m.chapter);groups++;base+=m.steps.length;
    const printed=new Set();
    for(const list of lists){
      const v=list.find(z=>z.id===m.id);
      assert(v.context&&v.title&&v.steps.length===m.steps.length&&v.steps.length>=3,m.id);
      printed.add(v.context);versions++;
      for(const q of v.steps){verify(q,m.id);steps++;if(q.answer!=null)numbers++}
    }
    assert.equal(printed.size,lists.length,m.id);
  }
}
assert.equal(covered.size,Object.keys(C).length);
console.log({chapters:covered.size,standalone:individual.length,groups,base,versions,steps,numbers,simulations:StudioLabs.length});

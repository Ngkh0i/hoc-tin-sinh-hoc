(() => {
"use strict";
const $ = s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), root=$('#app');
const enc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d');
const C=window.syllabus, diagrams=window.figures, chapters=Object.keys(C);
const standalone=[...window.StudioQuestions,...window.practiceBank];
const courses={
 N:['QTSH 2','Truyền nhiệt','N5','Vì sao phải chọn <i>C<sub>min</sub>?</i>','Nhiệt truyền giữa hai dòng nước trong ống lồng ống. Dòng nào quyết định giới hạn truyền nhiệt của cả thiết bị?','ntu','heat'],
 K:['QTSH 3','Truyền khối','K6','Bao nhiêu đi vào <i>sản phẩm đỉnh?</i>','Một dòng cấp tách thành hai sản phẩm. Hãy theo dấu cấu tử A để tìm lưu lượng đỉnh và đáy.','chung-cat','tower'],
 V:['Vi sinh vật','Vi sinh vật','V2','Lớp nào nằm <i>ngoài cùng?</i>','Quan sát vị trí của peptidoglycan và màng ngoài. Bạn có phân biệt được hai kiểu vỏ tế bào vi khuẩn?','vo-te-bao','micro'],
 T:['Sinh học tế bào','Sinh học tế bào','T3','Nước sẽ đi <i>về đâu?</i>','Trong hình, nước đi ra vì bên ngoài có nhiều chất tan khó thấm hơn. Nếu thay chúng bằng urê đi qua màng, điều gì sẽ đổi?','tham-thau','cell'],
 D:['SHPT & Di truyền','Sinh học phân tử và Di truyền','D7','Hạt vàng có chắc là <i>thuần chủng?</i>','Cả AA và Aa đều có thể cho cùng màu hạt. Nếu chỉ xét những hạt vàng, mẫu số của xác suất thay đổi thế nào?','phan-li','dna']};
const subs=Object.keys(courses), qt=s=>'NK'.includes(s[0]),subname=s=>qt(s)?courses[s[0]][0]+' · '+courses[s[0]][1]:courses[s[0]][1];
const labChap={'co-dac':'N6','say':'K8','nam-men':'V6','ho-hap':'T5','ban-do-gen':'D10','ntu':'N5','cach-nhiet':'N3','hai-mang':'K2','chung-cat':'K6','vo-te-bao':'V2','dinh-duong':'V4','tham-thau':'T3','giam-phan':'T8','phan-li':'D7','cat-noi':'D3'}, labs=window.StudioLabs;
for(const q of window.StudioQuestions){const i=C[q.chapter].parts.findIndex(p=>p.href===q.href);if(i>=0)q.part=i}
const paths={arrow:'M4 12h16m-6-6 6 6-6 6',out:'M5 19 19 5M6 5h13v13',back:'M20 12H4m6-6-6 6 6 6',search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',moon:'M20.8 14.5A9 9 0 0 1 9.5 3.2a9 9 0 1 0 11.3 11.3Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',heat:'M9 14V5a3 3 0 1 1 6 0v9a5 5 0 1 1-6 0M12 8v11m6-14h3m-3 4h2',tower:'M7 19V5a5 3 0 0 1 10 0v14a5 3 0 0 1-10 0ZM7 8h7m-4 4h7M7 16h7M2 12h5M17 6h4V3m-4 15h4v3',cell:'M21 10c2 7-5 13-13 11-7-2-7-12-3-16s14-5 16 5ZM14 11a4 4 0 1 1-8 0 4 4 0 1 1 8 0m3 3-1 2m0-9 .6.6',micro:'M4 12 12 4a5.7 5.7 0 0 1 8 8l-8 8a5.7 5.7 0 0 1-8-8ZM10 5 8 3m9 13 2 2m-6 2 1 2M5 11 3 9m3 7h.2M11 13l3-3m2-3h.2',dna:'M5 2c0 13 14 7 14 20M19 2C19 15 5 9 5 22M6 5h12M9 9h6m-6 6h6m-9 4h12',lab:'M8 2h8M10 2v7L3 19q-1 3 2 3h14q3 0 2-3L14 9V2M7 14h10',book:'M12 6q-4-4-10-2v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15',review:'M3 11a9 9 0 1 1 2 7M3 4v7h7m2-4v5l3 2',pin:'M6 21V3h12v18l-6-4Z',close:'M5 5l14 14M5 19 19 5',check:'M4 12l5 5L20 6',play:'M7 4v16l13-8Z',bars:'M4 20v-7m8 7V4m8 16V8',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',down:'M6 9l6 6 6-6'};
const icon=(name,n=19)=>`<svg class="ic" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
// Each set has stable question IDs so a saved error always opens with the original numbers.
const caseMap = new Map();
for (const s of subs) {
  const make = window.makeCases[s];
  if (!make) continue;
  for (let seed=0;seed<(qt(s)?4:1);seed++) {
    for (const m of make(seed)) {
      if (!seed) caseMap.set(m.id,{id:m.id,title:m.title,chapter:m.chapter,part:m.part,versions:[]});
      const entry=caseMap.get(m.id);
      entry.versions.push(m.steps.map((step,i)=>({
        ...step,id:`set-${m.id}-${seed}-${i}`,caseId:m.id,seed,step:i,caseText:m.context,
        subject:s,chapter:m.chapter,topic:m.title,part:m.part,href:C[m.chapter].parts[m.part].href
      })));
    }
  }
}
const caseList=[...caseMap.values()];
const qs=standalone.concat(caseList.flatMap(m=>m.versions.flat()));
const byId=Object.fromEntries(qs.map(q=>[q.id,q]));
const casesFor=code=>caseList.filter(m=>m.chapter===code||m.chapter[0]===code);
const setsDone=m=>m.versions.filter(set=>set.every(q=>state.r[q.id]?.tries)).length;
const weakSet=m=>m.versions.some(set=>set.some(wrong));
function questionContext(q){
  if(q.caseId){
    const m=caseMap.get(q.caseId);
    return `<div class="situation"><b>${enc(m.title)} · Bước ${q.step+1}/${m.versions[q.seed].length}${qt(q.subject)?' · Bộ '+(q.seed+1):''}</b><p>${enc(q.caseText)}</p></div>`;
  }
  return q.context?.length?`<div class="situation"><b>Tình huống ban đầu</b><p>${enc(q.context[0])}</p><p><b>Kết quả</b> · ${enc(q.context[1])}</p></div>`:'';
}
function launchStrip(s){
  const list=casesFor(s),done=list.filter(setsDone).length;
  
  return `<div class="launch">
  <a href="#tinh-huong/${s}"><div><span class="eyebrow">${done} / ${list.length} tình huống</span><h2>Giải từng bước</h2><p>${qt(s)?'Đọc dữ kiện, chọn mô hình và thử lại với bốn bộ số.':'Đọc tình huống, dự đoán kết quả và giải thích cơ chế.'}</p></div>${icon('arrow',24)}</a>
  <a href="#thi-thu/${s}"><div><span class="eyebrow">10–50 câu · Tự chọn thời gian</span><h2>Thi thử</h2><p>Đánh dấu câu phân vân. Nhận điểm và xem lại từng chương sau khi nộp.</p></div>${icon('arrow',24)}</a>
  </div>`;
}
function chapterPractice(c) {
  return `<div class="trychapter"><b>Thử áp dụng</b>${casesFor(c).map(m=>link('bai/'+m.id,enc(m.title)+' '+icon('arrow',15))).join('')}</div>`;
}
function caseDirectory(code) {
  const s=subj(),only=chapters.includes(code),list=casesFor(only?code:s);
  if(!list.length)return tabs('tinh-huong')+head('Chưa tải được bài tình huống','Hãy tải lại trang hoặc chuyển sang thư viện để ôn trong lúc chờ.')+link('thu-vien/'+s,'Mở thư viện');
  const relevant=chapters.filter(c=>c[0]===s),counts=list.filter(setsDone).length;
  const todo=list.find(weakSet)||list.find(m=>!setsDone(m))||list[0];
  return tabs('tinh-huong')+returnToSession()+`<section class="caseIntro">
    <div><div class="eyebrow">${subname(s)} · ${counts} / ${list.length} đã làm</div>
    <h1>${only?enc(C[code].name):'Bài tập tình huống'}</h1>
    <p>${qt(s)?'Mỗi bài có bốn bộ dữ kiện. Thử giải trọn một bộ, sau đó đổi số để kiểm tra lại cách làm.':'Theo một tình huống qua nhiều câu hỏi. Hãy thử giải thích vì sao trước khi xem gợi ý.'}</p></div>
    <a class="focusCase" href="#bai/${todo.id}"><span class="eyebrow">${weakSet(todo)?'Nên làm lại':'Bài gợi ý'} ${icon('arrow',18)}</span><h2>${enc(todo.title)}</h2></a>
    </section>
    <div class="chapterFilter"><label for="caseChapter">Chọn chương</label><select id="caseChapter"><option value="${s}">Tất cả ${relevant.length} chương</option>${relevant.map(c=>`<option value="${c}" ${code===c?'selected':''}>${c} · ${enc(C[c].name)}</option>`).join('')}</select>${btn('search',icon('search',16)+' Tìm bài','text')}</div>
    ${(only?[code]:relevant).map(c=>`<section class="caseRow"><div><span class="eyebrow">${c}</span><h2>${enc(C[c].name)}</h2>${link('chuong/'+c,'Ôn lý thuyết '+icon('arrow',15))}</div>
    <div class="caseEntries">${casesFor(c).map(m=>{
      const n=setsDone(m),sets=m.versions;
      return `<a class="entry" href="#bai/${m.id}"><div><strong>${enc(m.title)}</strong><small>${sets[0].length} bước · ${sets.length===1?(n?'Đã làm':'Chưa xong'):n+' / 4 bộ đã làm'}${weakSet(m)?' · Cần ôn':''}</small></div>${icon(n&&!weakSet(m)?'check':'arrow')}</a>`
    }).join('')}</div></section>`).join('')}`;
}
document.addEventListener('change',e=>{if(e.target.id==='caseChapter')go('tinh-huong/'+e.target.value)});
function casePage(m,code){
  const c=m.chapter,all=m.versions;
  const v=all[Number(code)]?Number(code):Math.max(0,all.findIndex(set=>!set.every(q=>state.r[q.id]?.tries)));
  const steps=all[v], lab=labFor(c);
  return returnToSession()+`<div class="backline">${link('tinh-huong/'+c[0],icon('back')+' Tất cả tình huống')}${link('chuong/'+c+'/'+m.part,enc(C[c].parts[m.part].name)+' '+icon('book',17))}</div>
  <div class="caseDetail"><section>
  <div class="eyebrow">${courses[c[0]][0]} · ${c} · ${steps.length} bước</div>
  <h1>${enc(m.title)}</h1>
  ${all.length>1?`<div class="sets">${all.map((set,i)=>link('bai/'+m.id+'/'+i, 'Bộ '+(i+1)+(set.every(q=>state.r[q.id]?.tries)?' ✓':''),'chip '+(i===v?'active':''))).join('')}</div>`:''}
  <p class="caseStory">${enc(steps[0].caseText)}</p>
  <div class="actions">${btn('case:'+m.id+':'+v,(steps.every(q=>state.r[q.id]?.tries)?'Giải lại':'Bắt đầu giải')+' '+icon('arrow'),'btn primary')}${lab?link('mo-phong/'+lab.id,icon('lab')+' Mô phỏng','btn plain'):''}</div>
  </section><aside><h2>Các bước giải</h2><ol>${steps.map(q=>`<li>${enc(q.prompt)}<small>${q.options?'Chọn đáp án':'Nhập số · '+enc(q.unit)}${state.r[q.id]?.tries?(wrong(q)?' · Cần ôn':' · Đã làm'):''}</small></li>`).join('')}</ol>
  ${source(c,steps[0].href,'Đọc bài gốc')}</aside></div>`;
}
function beginCase(id,seed){
  const m=caseMap.get(id);
  if(m?.versions[seed])start(m.versions[seed],m.title+(m.versions.length>1?' · Bộ '+(seed+1):''),m.chapter[0],'bai/'+id+'/'+seed);
}
function nextVariant(x){
  const q=byId[x.ids[0]],m=caseMap.get(q?.caseId);
  if(!m||!x.ids.every(id=>byId[id].caseId===m.id))return '';
  const adjacent=casesFor(m.chapter),next=adjacent[(adjacent.indexOf(m)+1)%adjacent.length];
  return `<div class="actions">${m.versions.length>1?link('bai/'+m.id+'/'+((q.seed+1)%m.versions.length),'Đổi bộ số '+icon('arrow'),'btn primary'):''}${link('bai/'+next.id,'Bài cùng chương · '+enc(next.title))}</div>`;
}

const key='so-on-tap:5-mon:v1', day=86400000, now=()=>Date.now(), date=t=>new Date(t).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
let state={s:'N',r:{},notes:{},deck:{},n:5,scope:'single',theme:'auto',last:{},sessions:{}},mem=false;
try{const p=JSON.parse(localStorage.getItem(key));if(p?.r&&courses[p.s])Object.assign(state,p)}catch{mem=true}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{mem=true}$('#mem').hidden=!mem}
const device=matchMedia('(prefers-color-scheme:dark)');
function theme(){let dark=state.theme==='auto'?device.matches:state.theme==='dark';document.documentElement.dataset.mode=dark?'dark':'light';$('#theme').innerHTML=icon(dark?'sun':'moon');$('#theme').title='Giao diện '+({auto:'theo thiết bị',dark:'tối',light:'sáng'}[state.theme])+' · Đổi chế độ'}
device.addEventListener?.('change',theme);
const subj=()=>state.s,belongs=(q,s)=>s==='all'||q.subject===s||q.chapter===s;
const matches=(s)=>qs.filter(q=>belongs(q,s)), singles=s=>standalone.filter(q=>belongs(q,s)), records=s=>matches(s).filter(q=>state.r[q.id]?.tries), need=q=>state.r[q.id]?.due<=now(), marked=q=>state.r[q.id]?.mark, wrong=q=>state.r[q.id]?.weak;
function stats(s){let r=records(s);return {seen:r.length,due:r.filter(need).length,weak:r.filter(wrong).length,stable:r.filter(q=>state.r[q.id].level>=2).length,hits:r.reduce((n,q)=>n+state.r[q.id].hits,0),tries:r.reduce((n,q)=>n+state.r[q.id].tries,0)}}
let sourcePage=null;
function base(c){return qt(c)?'https://ngkh0i.github.io/on-thi-qtsh/':'https://ngkh0i.github.io/on-thi-sinh-hoc/'}
function showBook(c,href){
 sourcePage={c,href};
 const url=base(c)+href;
 $('#readerTitle').textContent=subname(c);
 $('#separate').href=url;
 $('#sourceFrame').src=url;
 if(!$('#reader').open)$('#reader').showModal();
}
$('#reader').addEventListener('close',()=>{$('#sourceFrame').src='about:blank';sourcePage=null});

function source(c,href,label='Mở bài gốc'){return `<a class="text" data-course="${c[0]}" data-book="${enc(href)}" target="_blank" rel="noopener" href="${enc(base(c)+href)}">${label} ${icon('out',15)}</a>`}
const link=(hash,label,cl='text')=>`<a class="${cl}" href="#${hash}">${label}</a>`;
const btn=(act,label,cl='btn')=>`<button type="button" class="${cl}" data-do="${enc(act)}">${label}</button>`;
const label=c=>qt(c)?c:c[0]==='V'?({'V1':'Chương 1','V2':'Chương 2–3','V3':'Chương 4','V4':'Chương 5','V5':'Chương 6','V6':'Chương 7','V7':'Chương 8','V8':'Chương 9–10','V9':'Chương 11','V10':'Chương 12','V11':'Tuần 13','V12':'Tuần 14','V13':'Tuần 16'})[c]:'Chương '+Number(c.slice(1));
let toastTimer;
function toast(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,3400)}
function go(route){if(location.hash==='#'+route)render();else location.hash=route}
function select(s){if(courses[s])state.s=s;save()}
function tabs(view){return `<div class="subjects" aria-label="Chọn môn học">${subs.map(s=>link(view+'/'+s,icon(courses[s][6],21)+'<span>'+courses[s][0]+'</span>','course '+(s===subj()?'selected':''))).join('')}</div>`}
function head(title,note=''){return `<header class="title"><h1>${title}</h1>${note?'<p>'+note+'</p>':''}</header>`}
const labFor=c=>labs.find(l=>labChap[l.id]===c);
function returnToSession(){
 const s=subj(),x=state.sessions[s];
 return x?`<div class="session-link">${btn('resume:'+s,icon('back')+' Tiếp tục lượt đang làm · Câu '+(x.i+1)+'/'+x.ids.length,'text')}</div>`:''
}
function home(){
 const s=subj(),[abbr,name,code,title,desc,lab]=courses[s],a=stats(s),session=state.sessions[s],all=state.scope==='mixed',st=stats('all');
 return runningNotice()+tabs('hoc')+`<section class="hero"><div class="heroText"><div class="eyebrow"><span class="dash"></span> ${qt(s)?name:abbr} <span class="dot"></span> ${label(code)}</div>
 <h1>${title}</h1><p>${desc}</p><div class="actions">${btn('featured', 'Thử trả lời '+icon('arrow'),'btn primary')}${link('mo-phong/'+lab,icon('lab')+' Mở mô phỏng','btn plain')}</div></div>
 <div class="plate">${window.coverArt(s)}</div></section>
 ${session?resume(s):''}
 ${launchStrip(s)}
 <div class="dashrow"><section><div class="eyebrow">${icon('play',16)} Luyện tập</div><h2>${all?'Trộn cả năm môn':subname(s)}</h2>
 <div class="choices">${[5,10,20].map(n=>btn('count:'+n,n+' câu','chip '+(state.n===n?'active':''))).join('')}<label><input id="mix" type="checkbox" ${all?'checked':''}> Trộn 5 môn</label></div>
 ${btn('start', 'Bắt đầu '+state.n+' câu '+icon('arrow'),'btn primary')}</section>
 <section><div class="eyebrow">${icon('review',17)} Ôn cách quãng</div><h2>${st.due?st.due+' câu đến lượt':'Sổ ôn lại'}</h2>
 <p>${st.seen?st.seen+' câu đã làm · '+st.stable+' câu đúng độc lập qua ít nhất hai ngày.':'Câu sai và câu cần gợi ý sẽ được hẹn lại. Trả lời đúng vào những ngày khác nhau để giãn lịch ôn.'}</p>${st.due?btn('due','Ôn ngay '+icon('arrow'),'text'):link('on-lai','Xem sổ ôn '+icon('arrow'))}</section>
 <section><div class="eyebrow">${icon('book',17)} Học theo chương</div><h2>${state.last[s]?enc(C[state.last[s]].name):chapters.filter(c=>c[0]===s).length+' chương'}</h2>
 <p>${state.last[s]?'Quay lại chương vừa đọc hoặc chọn bài khác trong thư viện.':qt(s)?'Chọn dạng bài, đọc sơ đồ và tra công thức theo trang PDF.':'Tra thuật ngữ Việt – Anh, tự nhớ ý chính và mở từng tiểu mục.'}</p>${link(state.last[s]?'chuong/'+state.last[s]:'thu-vien/'+s,(state.last[s]?'Đọc tiếp':'Chọn chương')+' '+icon('arrow'))}</section></div>
 ${oralPanel(s)}${otherSessions(s)}<div class="bottomline"><span>${subname(s)} · ${a.seen}/${matches(s).length} câu đã thử</span>${link('thu-vien/'+s,'Tất cả chương '+icon('arrow'))}</div>
 <details class="how"><summary>Gợi ý cho một buổi ôn 15 phút</summary><div class="steps"><article><b>03 phút · Nhớ lại</b><p>Chọn một chương. Tự nói câu trả lời trước khi mở thẻ, rồi đánh dấu điểm mình vừa bỏ sót.</p></article><article><b>05 phút · Dự đoán</b><p>Đổi một dữ kiện trên mô phỏng. Trước khi kéo thanh chỉnh, hãy đoán đại lượng nào tăng, giảm hoặc giữ nguyên.</p></article><article><b>07 phút · Vận dụng</b><p>Làm năm câu. Với mỗi câu sai, giải thích vì sao phương án kia đúng rồi thử một câu khác cùng chương.</p></article></div><p><a href="https://ies.ed.gov/ncee/WWC/PracticeGuide/1" target="_blank" rel="noopener" class="text">Tham khảo phương pháp học · IES ↗</a></p><small>Thời lượng và khoảng ôn là gợi ý của bản này. Bài có mũi tên ↗ mở tài liệu gốc.</small></details>`
}
function resume(s){const x=state.sessions[s];return `<div class="resume"><div><b>${enc(x.title)}</b><br>${x.i+1} / ${x.ids.length} câu · Đang làm dở</div>${btn('resume:'+s,'Tiếp tục '+icon('arrow'),'btn primary')}</div>`}
function otherSessions(s){return subs.filter(j=>j!==s&&state.sessions[j]).map(resume).join('')}

function library(){
 const s=subj(),list=chapters.filter(c=>c[0]===s);
 return tabs('thu-vien')+oralPanel(s)+head(subname(s),list.length+' chương · '+list.reduce((n,c)=>n+C[c].parts.length,0)+(qt(s)?' dạng bài':' tiểu mục')+' · '+matches(s).length+' câu kể cả các bộ đổi số')+
 `<div class="line spread">${btn('search',icon('search')+' Tìm trong 5 môn','btn plain')}<div class="line">${source(s,qt(s)?'index.html#chuong':C[list[0]].href.split('/')[0]+'/index.html','Trang môn học')}${source(s,qt(s)?'tra-cuu.html':C[list[0]].href.split('/')[0]+'/so-tay.html','Sổ tay tra cứu')}</div></div><div class="collection">${list.map(c=>{
 const r=stats(c),l=labFor(c);
 return `<article class="chapter"><div class="line spread"><span class="eyebrow">${label(c)}</span><small>${r.seen}/${matches(c).length} câu đã thử</small></div><h2>${link('chuong/'+c,enc(C[c].name),'chlink')}</h2><p>${enc(C[c].lead)}</p><div class="line spread">${link('chuong/'+c,'Học chương '+icon('arrow'))}${l?link('mo-phong/'+l.id,icon('lab',17)+' Mô phỏng'):btn('train:'+c,'Tự kiểm','text')}</div></article>`}).join('')}</div>
`}
function diagram(d){return `<div class="figure">${diagrams[d].svg}</div>`}
function challenge(c){
 const ch=C[c],qtCourse=qt(c);
 if(!ch.compare){
 const list=matches(c).filter(q=>q.diagram),n=list.filter(q=>state.r[q.id]?.level>0).length;
 return `<div class="challenge"><div class="eyebrow">${icon('search',17)} Đọc hình · ${n}/${list.length} vùng đã tìm đúng</div><h3>Đâu là vùng quyết định phép tính?</h3><p>Chạm vào phần thiết bị hoặc dòng vật chất mà đề bài hỏi. Sau mỗi lần chọn, đối chiếu vai trò của vùng đó với điều cần tính.</p>${btn('regions:'+c,'Luyện trên sơ đồ '+icon('arrow'),'text')}</div>`
 }
 const [caption,labels,expects]=ch.compare;
 return `<div class="challenge"><div class="eyebrow">Hai giả thuyết</div><h3>${enc(caption)}</h3><p>Dự đoán dấu hiệu của từng giả thuyết rồi mở từng bên để so sánh. Đây là các khả năng cần phân biệt.</p><div class="twins">${labels.map((a,i)=>`<details><summary><b>${i?'B':'A'}</b> ${enc(a)} ${icon('down',16)}</summary><p>${enc(expects[i])}</p></details>`).join('')}</div>${btn('compare:'+c,'Thử hai tình huống '+icon('arrow'),'text')}</div>`
}
function lesson(c,part){
 const chapter=C[c],s=c[0],l=labFor(c),parts=chapter.parts;
 state.last[s]=c;save();
 return `<div class="backline">${link('thu-vien/'+s,icon('back')+subname(s))}${source(c,chapter.href,'Đọc toàn chương')}</div>
 <div class="eyebrow">${label(c)}</div>${head(enc(chapter.name),enc(chapter.lead))}
 <div class="actions">${btn('train:'+c,'Tự kiểm chương '+icon('arrow'),'btn primary')}${l?link('mo-phong/'+l.id,icon('lab')+' Mô phỏng','btn plain'):''}${btn('cards:'+c,icon('book')+' '+chapter.cards.length+' thẻ tự nhớ','btn plain')}</div>
 ${chapterPractice(c)}
 <div class="readgrid"><section>${challenge(c)}<h2>${qt(c)?'Các dạng bài':'Đọc theo tiểu mục'}</h2>
 ${parts.map((p,i)=>{
 let test=singles(c).filter(q=>q.part===i||q.href===p.href);
 return `<details class="part" id="part-${i}" ${i===part?'open':''}><summary><span class="num">${String(i+1).padStart(2,'0')}</span><div>${enc(p.name)}${p.en?'<small>'+enc(p.en)+'</small>':''}</div>${icon('down')}</summary>
 <div class="inside">${p.ex?'<p>'+enc(p.ex)+'</p>':''}${p.diagram?diagram(p.diagram):''}
 ${p.given?'<div class="given">'+p.given.map(([a,r,b])=>`<details><summary>${enc(a)}</summary><p>${enc(b)}</p></details>`).join('')+'</div>':''}
 <div class="line">${test.length?btn('part:'+c+':'+i,'Thử '+test.length+' câu','btn primary'):btn('train:'+c,'Tự kiểm chương','btn plain')}
 ${source(c,p.href,qt(c)?'Xem bài giải':'Đọc tiểu mục')}${p.page?source(c,(c[0]==='N'?'qtsh2':'qtsh3')+'.pdf#page='+p.page,'PDF tr. '+p.page):''}</div></div></details>`}).join('')}
 </section><aside><div id="flash"></div>${link('van-dap/'+c,'Tự luyện vấn đáp '+icon('arrow'))}<label class="note">Điều mình còn vướng<textarea data-note="${c}" rows="4" placeholder="Viết lại bằng lời của mình…">${enc(state.notes[c])}</textarea></label><small>Ghi chú lưu riêng trên trình duyệt này.</small></aside></div>`
}
function flash(c){
 const list=C[c].cards,i=state.deck[c]||0,[a,b,d,e,f]=list[i];
 $('#flash').innerHTML=`<div class="flash"><div class="line spread"><span class="eyebrow">Tự nhớ</span><b>${i+1} / ${list.length}</b></div><h3>${enc(a)}</h3>
 <details><summary>Đối chiếu câu trả lời</summary><p>${enc(b)}</p>${[d,e,f].map((v,j)=>v?`<p><b>${(qt(c)?['Điều kiện','Suy luận','Dễ nhầm']:['Giải thích','Gợi ý','Lưu ý'])[j]}</b><br>${enc(v)}</p>`:'').join('')}</details>
 <div class="line spread">${btn('prev:'+c,icon('back')+' Trước','text')}${btn('next:'+c,'Thẻ tiếp '+icon('arrow'),'text')}</div></div>`
}
function lab(id){
 const l=labs.find(x=>x.id===id)||labs.find(x=>x.subject===subj()),c=labChap[l.id];
 return `<div class="labpage"><aside><h2>Mô phỏng</h2><div class="labmenu">${subs.map(s=>`<div><b>${courses[s][0]}</b>${labs.filter(m=>m.subject===s).map(m=>link('mo-phong/'+m.id,enc(m.title),'labopt '+(m===l?'selected':''))).join('')}</div>`).join('')}</div>
 <select aria-label="Chọn mô phỏng" id="labselect">${subs.map(s=>`<optgroup label="${courses[s][0]}">${labs.filter(m=>m.subject===s).map(m=>`<option value="${m.id}" ${m===l?'selected':''}>${enc(m.title)}</option>`).join('')}</optgroup>`).join('')}</select></aside>
 <section><div class="eyebrow">${courses[l.subject][0]} · ${label(c)}</div>${head(enc(l.title),enc(l.subtitle))}
 <div id="model"></div><div class="actions">${btn('train:'+c,'Thử bài liên quan '+icon('arrow'),'btn primary')}${link('tinh-huong/'+c,'Bài tình huống','btn plain')}${link('chuong/'+c,'Đọc lý thuyết')}${source(c,l.href||C[c].href)}</div></section></div>`
}
const shuffle=arr=>{let a=[...arr];for(let i=a.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[a[i],a[n]]=[a[n],a[i]]}return a};
function choose(input,n,mixed=false){
 const rank=q=>need(q)?0:wrong(q)?1:!state.r[q.id]?.tries?(/^[NTKVD]\d+-\d\d$/.test(q.id)?2:3):4;
 const sorted=shuffle(input).sort((a,b)=>rank(a)-rank(b)),selected=[];
 const buckets=mixed?subs:[...new Set(sorted.map(q=>q.chapter))];
 const take=q=>{if(q&&!selected.includes(q)&&selected.length<n)selected.push(q)};
 if(mixed)shuffle(subs).forEach(s=>take(sorted.find(q=>q.subject===s)));
 sorted.filter(need).forEach(take);
 if(!mixed)for(const b of buckets)take(sorted.find(q=>q.chapter===b));
 while(selected.length<Math.min(n,sorted.length)){
  if(!mixed){sorted.forEach(take);break}
  for(const b of buckets)take(sorted.find(q=>q.subject===b&&!selected.includes(q)));
 }
 return selected
}
let pending=null;
function start(input,title,s=subj(),origin=location.hash.slice(1)||'hoc/'+s,force=false){
 if(!input.length){toast('Chưa có câu nào trong nhóm này.');return}
 if(state.sessions[s]&&!force){
  pending=()=>start(input,title,s,origin,true);
  $('#promptText').textContent='Bạn còn một lượt “'+state.sessions[s].title+'” đang làm dở. Nếu đổi lượt, các câu đã chấm vẫn được lưu trong sổ ôn.';
  $('#resumeBtn').dataset.do='resume:'+s;$('#confirm').showModal();return
 }
 state.sessions[s]={title,ids:input.map(q=>q.id),i:0,answers:[],origin,start:now(),order:null};save();go('luyen/'+s)
}
function resetItem(x){x.order=null;x.result=null;x.hint=false;x.value='';x.flag=false}
function answer(s,v){
 const x=state.sessions[s];if(!x||x.result)return;
 const id=x.ids[x.i],q=byId[id],num=q.answer!=null;
 const val=num?normalizeNumber(v):Number(v);
 if(num&&(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(val)||!Number.isFinite(+val))){$('#numeric').focus();toast('Nhập một số, chẳng hạn 2,5. Đơn vị đã có bên cạnh.');return}
 const ok=num?Math.abs(Number(val)-q.answer)<=q.tolerance+1e-10:val===q.correct, when=now();
 const independent=ok&&!x.hint&&!x.flag;
 recordResult(id,val,ok,!!x.hint,!!x.flag,when);
 x.result={ok,independent,id,val};x.answers.push(x.result);
 save();render(false);$('#feedback')?.focus({preventScroll:true});$('#feedback')?.scrollIntoView({block:'nearest'})
}
function recordResult(id,val,ok,hint,flag,when){
 const rec={tries:0,hits:0,level:0,...state.r[id]};
 rec.tries++;if(ok)rec.hits++;
 const independent=ok&&!hint&&!flag;
 if(!rec.first){rec.first=when;rec.baseline=independent}
 else if(when-rec.first>=day&&rec.retest==null){rec.retest=independent;rec.retested=when}
 if(hint)rec.aids=(rec.aids||0)+1;
 if(!independent){rec.weak=true;rec.level=0;rec.due=when+(ok?30:10)*60000;rec.reason=!ok?'Sai đáp án':hint?'Dùng gợi ý':'Còn phân vân'}
 else if(!rec.last||date(rec.last)!==date(when)){
  rec.level=Math.min(5,(rec.level||0)+1);rec.weak=!!rec.weak&&rec.level<2;rec.due=when+[0,1,3,7,14,30][rec.level]*day
 }else if(!rec.level||rec.due<=when)rec.due=when+day;
 rec.last=when;rec.val=val;rec.ok=ok;state.r[id]=rec;
}
function response(q,r){
 const num=q.answer!=null;
 const right=num?Number(q.answer).toLocaleString('vi-VN',{maximumSignificantDigits:10})+' '+q.unit:q.options[q.correct];
 let msg=num?q.solution:q.why[r.val],sol=num||r.ok||msg.includes(q.why[q.correct])?'':q.why[q.correct];
 return `<div class="response ${r.ok?'yes':'no'}" id="feedback" tabindex="-1" role="status">
 <div class="line"><strong>${icon(r.ok?'check':'review')} ${r.ok?(r.independent?'Chính xác':'Đúng, cần ôn thêm'):'Xem lại cách suy luận'}</strong></div>
 <p><b>${num?'Kết quả':'Đáp án'} · ${enc(right)}</b></p><p>${enc(msg)}</p>${sol?'<p>'+enc(sol)+'</p>':''}
 <div class="line">${link('chuong/'+q.chapter+(q.part!=null?'/'+q.part:''),'Xem lại kiến thức')}${labFor(q.chapter)?link('mo-phong/'+labFor(q.chapter).id,'Thử mô phỏng'):''}${source(q.subject,q.href)}</div></div>`
}
function practice(s){
 const x=state.sessions[s];if(!x)return home();
 if(x.i>=x.ids.length)return finish(x,s);
 const q=byId[x.ids[x.i]],r=x.result,seen=marked(q),num=q.answer!=null;
 if(!x.order&&q.options){x.order=shuffle(q.options.map((_,i)=>i));save()}
 const options=num?`<form id="numberForm" class="line"><input id="numeric" type="text" inputmode="${q.answer<0?'text':'decimal'}" maxlength="40"  autocomplete="off" aria-label="Đáp số" placeholder="Nhập số" value="${enc(r?r.val:x.value)}" ${r?'disabled':''}><b>${enc(q.unit)}</b>${!r?'<button class="btn primary">Kiểm tra</button>':''}</form>`:
 `<div class="options">${x.order.map((i,j)=>`<button data-do="ans:${i}" ${r?'disabled':''} class="option ${r?(i===q.correct?'good':i===r.val?'bad':'dim'):''}"><span>${r&&i===q.correct?icon('check',17):r&&i===r.val?icon('close',16):'ABCDEFGH'[j]}</span>${enc(q.options[i])}</button>`).join('')}</div>`;
 return `<section class="practice"><div class="line spread">${link('hoc/'+s,icon('back')+' Tạm dừng')}<span class="quiet">${enc(x.title)} · ${x.i+1} / ${x.ids.length}</span></div><progress max="${x.ids.length}" value="${x.i+(r?1:0)}"></progress>
 <article class="sheet"><div class="line spread"><span class="eyebrow">${courses[q.subject][0]} · ${label(q.chapter)}</span>${btn('mark:'+q.id,icon('pin',16)+(seen?' Đã lưu':' Lưu câu'),'text '+(seen?'saved':''))}</div>
 ${questionContext(q)}
<h2>${enc(q.prompt)}</h2>${q.diagram?'<small>Chọn trực tiếp trên sơ đồ hoặc chọn đáp án bên dưới.</small>'+diagram(q.diagram):''}
 ${r?'':`<div class="line spread helpers">${btn('hint',x.hint?'Đã dùng gợi ý':'Xem gợi ý','text')}<label><input type="checkbox" id="unsure" ${x.flag?'checked':''}> Mình còn phân vân</label></div>`}
 ${x.hint&&!r?`<p class="hint">${enc(q.hint)}</p>`:''}${options}
 ${r?response(q,r)+`<div class="endbar">${btn('continue',(x.i===x.ids.length-1?'Xem kết quả':'Câu tiếp theo')+icon('arrow'),'btn primary')}</div>`:''}</article>
 <small class="keytip">${num?'Nhấn Enter để kiểm tra':'Phím 1–'+q.options.length+' để chọn'} · H để xem gợi ý · Enter để sang câu tiếp</small></section>`
}
function related(x){
 const ids=new Set(x.ids),out=[];
 for(const a of x.answers.filter(a=>!a.independent)){
  const q=byId[a.id], candidates=singles(q.chapter).filter(b=>!ids.has(b.id));
  const best=shuffle(candidates).sort((p,b)=>
    (Number(b.part!=null&&b.part===q.part)-Number(p.part!=null&&p.part===q.part))||
    (Number(!!state.r[p.id]?.tries)-Number(!!state.r[b.id]?.tries))||
    (Number(b.topic===q.topic)-Number(p.topic===q.topic)))[0];
  if(best){out.push(best);ids.add(best.id)}
 }
 return out
}
function finish(x,s){
 const misses=x.answers.filter(a=>!a.independent),good=x.answers.filter(a=>a.ok).length;
 const transfer=related(x);x.transfer=transfer.map(q=>q.id); const result=`<section class="practice"><div class="eyebrow">Hoàn thành · ${enc(x.title)}</div>${head(good+' / '+x.ids.length+' câu đúng',x.answers.length-misses.length+' câu tự giải chắc chắn. '+(misses.length?misses.length+' câu cần xem lại.':'Bạn có thể chuyển sang một chương khác.'))}
 ${nextVariant(x)}<div class="actions">${transfer.length?btn('transfer:'+s,'Thử '+transfer.length+' câu khác cùng chương '+icon('arrow'),'btn primary'):''}${misses.length?btn('redo:'+s,'Làm lại '+misses.length+' câu','btn plain'):''}${link('hoc/'+s,'Về buổi học','btn plain')}${link('on-lai','Xem lịch ôn')}</div>
 ${x.answers.map(a=>`<details class="part"><summary>${icon(a.independent?'check':'review')}<div>${enc(byId[a.id].prompt)}</div>${icon('down')}</summary>${questionContext(byId[a.id])}${response(byId[a.id],a).replace('id="feedback"','')}</details>`).join('')}</section>`;
 state.recent=state.recent||{};state.recent[s]=x;delete state.sessions[s];save();return result
}
function memoryReport(s){
 const seen=records(s),paired=seen.filter(q=>state.r[q.id].retest!=null);
 const due=seen.filter(q=>state.r[q.id].first&&now()-state.r[q.id].first>=day&&state.r[q.id].retest==null);
 const score=(list,k)=>list.filter(q=>state.r[q.id][k]).length;
 const first=score(paired,'baseline'),second=score(paired,'retest'),n=paired.length;
 const col=(title,count)=>`<div class="metric"><span>${title}</span><strong>${count} / ${n}</strong><span class="track"><i style="width:${100*count/n}%"></i></span></div>`;
 return `<section class="memory"><div class="line spread"><h2>Nhớ được gì sau 24 giờ?</h2>${due.length?btn('retest','Tự kiểm '+Math.min(20,due.length)+' câu '+icon('arrow'),'btn primary'):''}</div>
 ${n?`<div class="paired">${col('Lần đầu',first)}${col('Sau ít nhất 24 giờ',second)}</div><p>Cùng ${n} câu, bạn trả lời đúng độc lập ${second===first?'bằng lần đầu':(second>first?'nhiều hơn ':'ít hơn ')+Math.abs(second-first)+' câu so với lần đầu'}. Mỗi câu chỉ lấy lần thử đầu tiên sau mốc 24 giờ.</p>`:`<p>${seen.length?'Bạn đã tự trả lời chắc chắn '+score(seen,'baseline')+' trong '+seen.length+' câu ở lần đầu. ':'Làm một lượt để có kết quả ban đầu. '}Sau 24 giờ, quay lại đây để tự kiểm trên cùng các câu. Câu dùng gợi ý hoặc đánh dấu phân vân được tính riêng.</p>`}
 ${due.length?`<small>${due.length} câu đã đủ 24 giờ và chưa có kết quả đối chiếu.</small>`:''}</section>`
}
function progressBars(){
 return `<div class="scoregrid">${subs.map(s=>{const a=stats(s),n=matches(s).length;return `<button data-do="filter:${s}" class="scoreitem ${s===filter?'selected':''}"><span>${courses[s][0]}</span><span class="track"><i style="width:${100*a.seen/n}%"></i></span><small>${a.seen}/${n} câu · ${a.weak} cần ôn</small></button>`}).join('')}</div>`
}
const reviewGroups={due:['Đến lượt',need],weak:['Cần ôn',wrong],pin:['Đã lưu',marked],done:['Đã làm',q=>state.r[q.id]?.tries]};
let group='due',filter='all';
function reviewPool(){return matches(filter).filter(reviewGroups[group][1]).sort((a,b)=>(state.r[a.id]?.due||0)-(state.r[b.id]?.due||0))}
function review(){
 const a=stats(filter),pool=reviewPool(),notes=Object.keys(state.notes).filter(c=>C[c]&&state.notes[c].trim()&&(filter==='all'||c[0]===filter));
 return `<div class="review">${head('Sổ ôn lại','Câu sai được hẹn sau 10 phút. Câu đúng có gợi ý hoặc còn phân vân được hẹn sau 30 phút. Tự trả lời đúng vào các ngày khác nhau để giãn lịch lên 1, 3, 7, 14 rồi 30 ngày.')}
 ${progressBars()}<div class="line spread"><select id="reviewFilter" aria-label="Lọc môn">${['all',...subs].map(s=>`<option value="${s}" ${filter===s?'selected':''}>${s==='all'?'Cả năm môn':subname(s)}</option>`).join('')}</select><span class="quiet">${a.hits} / ${a.tries} lượt đúng · ${a.stable} câu đúng độc lập qua ít nhất hai ngày</span></div>
 <div class="filterbar">${Object.entries(reviewGroups).map(([k,[name,fn]])=>btn('group:'+k,name+' · '+matches(filter).filter(fn).length,'chip '+(group===k?'active':''))).join('')}</div>
 ${pool.length?`<div class="line spread">${btn('plan','Ôn '+Math.min(pool.length,20)+' câu '+icon('arrow'),'btn primary')}<small>Ưu tiên câu đến hạn sớm nhất</small></div>${pool.map(q=>{let r=state.r[q.id];return `<details class="part"><summary>${icon(marked(q)?'pin':'review')}<div>${enc(q.prompt)}<small>${courses[q.subject][0]} · ${label(q.chapter)} · ${r.tries?(r.weak?enc(r.reason)+' · ':'')+(need(q)?'Đến lượt':new Date(r.due).toLocaleString('vi-VN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})):'Chưa làm'}</small></div>${icon('down')}</summary><div class="inside"><div class="line">${btn('one:'+q.id,'Làm lại','btn plain')}${btn('mark:'+q.id,marked(q)?'Bỏ lưu':'Lưu câu','text')}${link('chuong/'+q.chapter,'Xem chương')}</div>${questionContext(q)}${r.tries?'<p>Lần gần nhất bạn chọn <b>'+enc(q.options?q.options[r.val]:r.val+' '+q.unit)+'</b></p><p>'+enc(q.options?q.why[r.val]:q.solution)+'</p>':''}</div></details>`}).join('')}`:
 `<div class="empty"><h2>${({due:'Chưa có câu đến hạn',weak:'Chưa có câu cần ôn',pin:'Chưa lưu câu nào',done:'Chưa có lượt trả lời'})[group]}</h2><p>${group==='due'&&a.seen?'Mở mục Đã làm để xem lịch từng câu hoặc chọn Cần ôn để làm lại ngay.':'Khi làm bài, bấm Lưu câu để giữ lại những câu muốn xem kỹ.'}</p>${link('hoc/'+(filter==='all'?subj():filter),'Đến buổi học '+icon('arrow'))}</div>`}
 ${notes.length?'<h2>Ghi chú</h2>'+notes.map(c=>`<p>${link('chuong/'+c,enc(C[c].name))}<br>${enc(state.notes[c])}</p>`).join(''):''}
 ${memoryReport(filter)}<details class="settings"><summary>Sao lưu tiến độ và ghi chú</summary><p>Tiến độ của bản ôn này được lưu riêng trên trình duyệt. Tải tệp JSON để chuyển thiết bị. Khi nhập, bản sao sẽ thay thế tiến độ hiện tại của bản ôn này.</p><div class="line">${btn('download',icon('download')+' Tải bản sao','btn plain')}<label class="btn plain">Nhập bản sao<input id="import" type="file" accept=".json" hidden></label></div></details></div>`
}
function backup(){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({key,state})],{type:'application/json'}));a.download='So-on-tap-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500)
}
async function restore(file){
 try{
 if(!file)return;if(file.size>3000000)throw Error();
 const b=JSON.parse(await file.text()),v=b.state;
 if(b.key!==key||!subs.includes(v.s)||![5,10,20].includes(v.n)||!['single','mixed'].includes(v.scope)||!['light','dark','auto'].includes(v.theme))throw Error();
 for(const [id,r] of Object.entries(v.r))if(!Object.hasOwn(byId,id)||!r||typeof r.mark!=='boolean'&&r.mark!=null||r.tries&&(!Number.isInteger(r.tries)||!Number.isInteger(r.hits)||!Number.isFinite(r.due)||!Number.isInteger(r.level)))throw Error();
 for(const [c,n] of Object.entries(v.notes))if(!chapters.includes(c)||typeof n!=='string')throw Error();
 for(const [c,i] of Object.entries(v.deck))if(!chapters.includes(c)||!Number.isInteger(i)||!C[c].cards[i])throw Error();
 for(const [s,c] of Object.entries(v.last))if(!subs.includes(s)||!chapters.includes(c)||c[0]!==s)throw Error();
 for(const [s,x] of Object.entries(v.sessions))if(!subs.includes(s)||!Array.isArray(x.ids)||!x.ids.every(id=>Object.hasOwn(byId,id))||!Number.isInteger(x.i)||!x.ids[x.i]||!Array.isArray(x.answers)||x.answers.some(a=>!Object.hasOwn(byId,a.id))||x.order?.some(i=>!Number.isInteger(i)||!byId[x.ids[x.i]].options?.[i]))throw Error();
 validateTestState(v);validateOralState(v);
  if(confirm('Thay tiến độ hiện tại bằng dữ liệu từ bản sao này?')){state=v;save();theme();go('hoc/'+state.s);toast('Đã khôi phục tiến độ.')}
 }catch{toast('Bản sao không hợp lệ. Tiến độ hiện tại được giữ nguyên.')}
}
const index=caseList.map(m=>[m.title,'bai/'+m.id,m.chapter,'Tình huống']).concat(chapters.flatMap(c=>[[C[c].name,'chuong/'+c,c,'Chương'],...C[c].parts.map((p,i)=>[p.name+(p.en?' · '+p.en:''),'chuong/'+c+'/'+i,c,qt(c)?'Dạng bài':'Tiểu mục']),...C[c].cards.map((p,i)=>[p[0],'the/'+c+'/'+i,c,'Thẻ nhớ'])])).concat(labs.map(l=>[l.title,'mo-phong/'+l.id,labChap[l.id],'Mô phỏng']),standalone.map(q=>[q.prompt,'cau/'+q.id,q.chapter,'Câu hỏi']),caseList.flatMap(m=>m.versions[0].map(q=>[q.prompt,'bai/'+m.id,m.chapter,'Bước giải']))).map(([t,u,c,k])=>({t,u,c,k,n:clean(c+' '+t+' '+subname(c))}));
function search(){
 const v=clean($('#query').value).trim().split(/\s+/),items=(v[0]?index.filter(i=>v.every(w=>i.n.includes(w))):index.filter(i=>i.k==='Mô phỏng'));
 $('#hits').innerHTML=`<small>${v[0]?items.length+' kết quả'+(items.length>60?' · Hiện 60 đầu tiên':''):'Khám phá mô phỏng'}</small>`+items.slice(0,60).map(i=>link(i.u,`<b>${enc(i.t)}</b><small>${courses[i.c[0]][0]} · ${label(i.c)} · ${i.k}</small>`,'hit')).join('')
}
function openSearch(){$('#finder').showModal();$('#query').value='';search();$('#query').focus()}
function route(){return location.hash.slice(1).split('/')}
function render(top=true){
 const [v,a,b]=route();let s=subj();let view=v||'hoc',after=()=>{};
 if(['hoc','thu-vien','tinh-huong','thi-thu'].includes(view)&&subs.includes(a))select(a);
 if(['tinh-huong','van-dap'].includes(view)&&(chapters.includes(a)||subs.includes(a)))select(a[0]);
 if(view==='bai'&&caseMap.has(a))select(a[0]);
 if(['chuong','the'].includes(view)&&chapters.includes(a))select(a[0]);
 if(view==='mo-phong'){const l=labs.find(m=>m.id===a)||labs.find(m=>m.subject===subj());select(l.subject);after=()=>l.mount($('#model'))}
 s=subj();
 if(view==='cau'&&Object.hasOwn(byId,a)){const q=byId[a];select(q.subject);history.replaceState(null,'','#hoc/'+q.subject);start([q],'Một câu tự kiểm',q.subject);if(!$('#confirm').open)return;view='hoc'}
 if(['chuong','the'].includes(view)&&chapters.includes(a)){
  if(view==='the'&&Number.isInteger(+b)&&C[a].cards[+b])state.deck[a]=+b;
  root.innerHTML=returnToSession()+lesson(a,view==='the'?-1:Number(b));after=()=>{flash(a);if(top&&b!=null&&Number.isInteger(+b))(view==='the'?$('#flash'):$('#part-'+Number(b)))?.scrollIntoView({block:'start'})}
 }else if(view==='tinh-huong')root.innerHTML=caseDirectory(a);
 else if(view==='bai'&&caseMap.has(a))root.innerHTML=casePage(caseMap.get(a),b);
 else if(view==='van-dap')root.innerHTML=oralScreen(a);
 else if(view==='thi-thu')root.innerHTML=examScreen(a,b);
 else if(view==='thu-vien')root.innerHTML=library();
 else if(view==='mo-phong')root.innerHTML=returnToSession()+lab(a);
 else if(view==='luyen'&&subs.includes(a)&&state.sessions[a]){
  root.innerHTML=practice(a);const x=state.sessions[a];if(x){
   const q=byId[x.ids[x.i]];
   if(q.regions)$$('.figure [data-region]').forEach(g=>{
    const i=q.regions.indexOf(g.dataset.region);if(i<0)return;
    if(x.result)g.classList.add(i===q.correct?'correct':i===x.result.val?'incorrect':'neutral');
    else{g.dataset.do='ans:'+i;g.classList.add('pick')}
   });
  }
 }else if(view==='on-lai')root.innerHTML=review();
 else root.innerHTML=home();
 $$('#nav a').forEach(el=>{const match=el.hash.slice(1)===({chuong:'thu-vien',the:'thu-vien',bai:'tinh-huong','van-dap':'thu-vien',luyen:'hoc'}[view]||view);el.classList.toggle('current',match);if(match)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')});
 const count=stats('all').due;$('#badge').hidden=!count;$('#badge').textContent=count;
 document.title=(root.querySelector('h1')?.textContent||'Luyện tập')+' · Ôn tập 5 môn';
 if(top){root.focus({preventScroll:true});window.scrollTo(0,0)}
 after()
}
function act(action){
 let [k,a,b]=action.split(':'),s=subj(),[v,r]=route(),x=state.sessions[r];
 if(k==='speak')return speak(a,b);
 if(k==='case')return beginCase(a,+b);
 
 if(k==='test')return testAction(a,b);
 if(k==='search')return openSearch();
 if(k==='close')return $('dialog[open]')?.close();
 if(k==='theme'){state.theme=state.theme==='auto'?(device.matches?'light':'dark'):state.theme===(device.matches?'light':'dark')?(device.matches?'dark':'light'):'auto';save();theme();toast($('#theme').title.split(' · ')[0]);return}
 if(k==='replace'){$('#confirm').close();pending?.();return}
 if(k==='resume'){$('#confirm').close();go('luyen/'+a);return}
 if(k==='count'){state.n=+a;save();render(false);return}
 if(k==='featured'){let c=courses[s][2],first=byId[c+'-01'];return start([first,...choose(singles(c).filter(q=>q!==first),2)],'Tự kiểm · '+label(c),s)}
 if(k==='start'){let mix=state.scope==='mixed';return start(choose(singles(mix?'all':s),state.n,mix),mix?'Năm môn xen kẽ':courses[s][0],s)}
 if(k==='regions')return start(choose(matches(a).filter(q=>q.diagram),6),'Đọc sơ đồ · '+a,a[0]);
 if(k==='compare')return start(matches(a).filter(q=>q.id.startsWith(a+'-cas')),'So sánh · '+label(a),a[0]);
 if(k==='train')return start(choose(singles(a),5),courses[a[0]][0]+' · '+label(a),a[0]);
 if(k==='part')return start(singles(a).filter(q=>q.part===+b||q.href===C[a].parts[b].href),label(a)+' · Mục '+(+b+1),a[0]);
 if(k==='cards'){$('#flash').scrollIntoView({block:'center'});$('#flash summary').focus({preventScroll:true});return}
 if(k==='prev'||k==='next'){const n=C[a].cards.length;state.deck[a]=((state.deck[a]||0)+(k==='next'?1:-1)+n)%n;save();flash(a);return}
 if(k==='ans'&&x)return answer(r,+a);
 if(k==='hint'&&x&&!x.result){x.hint=true;save();render(false);return}
 if(k==='mark'){const rec=state.r[a]||{};rec.mark=!rec.mark;state.r[a]=rec;save();render(false);toast(rec.mark?'Đã lưu vào sổ ôn.':'Đã bỏ lưu.');return}
 if(k==='continue'&&x?.result){x.i++;resetItem(x);render();save();return}
 if(k==='transfer')return start(state.recent[a].transfer.map(id=>byId[id]),'Vận dụng cùng chương',a);
 if(k==='redo')return start(state.recent[a].answers.filter(t=>!t.independent).map(t=>byId[t.id]),'Làm lại',a);
 if(k==='filter'){filter=filter===a?'all':a;group='weak';render(false);return}
 if(k==='group'){group=a;render(false);return}
 if(k==='one')return start([byId[a]],'Ôn lại',byId[a].subject);
 if(k==='due'||k==='plan'){const pool=k==='due'?qs.filter(need).sort((a,b)=>state.r[a.id].due-state.r[b.id].due):reviewPool();return start(pool.slice(0,20),'Ôn lại',pool[0]?.subject)}
 if(k==='retest'){
 const candidates=records(filter).filter(q=>state.r[q.id].first&&now()-state.r[q.id].first>=day&&state.r[q.id].retest==null).sort((a,b)=>state.r[a.id].first-state.r[b.id].first);
 return start(candidates.slice(0,20),'Tự kiểm sau 24 giờ',candidates[0]?.subject)
 }
 if(k==='download')backup()
}
document.addEventListener('click',e=>{
 const ref=e.target.closest('[data-book]');if(ref&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();showBook(ref.dataset.course,ref.dataset.book);return}
 const action=e.target.closest('[data-do]');if(action&&!action.disabled)act(action.dataset.do);
 if(e.target.closest('.hit')){$('#finder').close();if(e.target.closest('.hit').hash===location.hash)render()}
 if(e.target.tagName==='DIALOG'&&e.target===e.currentTarget.activeElement){const box=e.target.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)e.target.close()}
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='query')return search();
 if(t.dataset.note){state.notes[t.dataset.note]=t.value;save()}
 if(t.id==='numeric'&&state.sessions[route()[1]]){state.sessions[route()[1]].value=t.value;save()}
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='mix'){state.scope=t.checked?'mixed':'single';save();render(false)}
 if(t.id==='unsure'){state.sessions[route()[1]].flag=t.checked;save()}
 if(t.id==='reviewFilter'){filter=t.value;render(false)}
 if(t.id==='labselect')go('mo-phong/'+t.value);
 if(t.id==='import')restore(t.files[0])
});
document.addEventListener('submit',e=>{if(e.target.id==='numberForm'){e.preventDefault();answer(route()[1],$('#numeric').value)}});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(e.target.id==='query'&&e.key==='Enter'){e.preventDefault();$('.hit')?.click();return}
 if(e.target.closest('input,textarea,select,dialog,[contenteditable]')||$('dialog[open]'))return;
 if(e.key==='/'){e.preventDefault();openSearch();return}
 if(route()[0]!=='luyen'||!state.sessions[route()[1]])return;
 if(e.key.toLowerCase()==='h')act('hint');
 if(/^[1-9]$/.test(e.key))$$('.option')[+e.key-1]?.click();
 if(e.key==='Enter'&&!e.target.closest('button,a'))act('continue')
});
$('#nav').innerHTML=[['hoc','Buổi học'],['tinh-huong','Tình huống'],['thi-thu','Thi thử'],['thu-vien','Thư viện'],['mo-phong','Mô phỏng'],['on-lai','Ôn lại <span id="badge" hidden></span>']].map(([id,n])=>link(id,n,'navlink')).join('');
$('#tools').innerHTML=btn('search',icon('search',20)+'<kbd>/</kbd>','tool')+btn('theme','', 'tool');
$('#tools button').setAttribute('aria-label','Tìm kiếm');$('#tools button:last-child').id='theme';$('#theme').setAttribute('aria-label','Đổi giao diện');
$('#about').innerHTML=`<span>${chapters.length} chương · ${standalone.length} câu lẻ · ${caseList.length} tình huống · ${labs.length} mô phỏng</span><div class="line"><a class="text" href="../06_Learning_Web/index.html">Bàn học ↗</a>${source('N','index.html','Sổ QTSH')}${source('V','index.html','Sổ Sinh học')}</div>`;
// Mock exams share spaced review with practice. Only a submitted answer changes its record.
const testName=s=>s==='all'?'Trộn 5 môn':courses[s][0];
const testOptions=[10,20,30,50],timeOptions=[10,15,30,45,60,90,0];
const printTime=ms=>{let t=Math.ceil(Math.max(0,ms)/1000);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const timeLeft=x=>x.until?printTime(x.until-now()):'Không giới hạn';
const normalizeNumber=raw=>String(raw??'').trim().replace(/[−–]/g,'-').replace(',','.');
function validValue(q,v){
 if(q.options)return Number.isInteger(v)&&v>=0&&v<q.options.length;
 return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(normalizeNumber(v))&&Number.isFinite(+normalizeNumber(v));
}
function validateTestState(v){
 if(v.tests!=null&&(!Array.isArray(v.tests)||v.tests.length>15))throw Error();
 for(const x of [v.exam,...(v.tests||[])].filter(Boolean)){
  if(![...subs,'all'].includes(x.scope)||!testOptions.includes(x.ids.length)||!Number.isInteger(x.i)||!x.ids[x.i]||new Set(x.ids).size!==x.ids.length||!Number.isFinite(x.until)||!Number.isFinite(x.start)||!Array.isArray(x.values)||!Array.isArray(x.flags)||!Array.isArray(x.orders))throw Error();
  x.ids.forEach((id,i)=>{
    if(!Object.hasOwn(byId,id)||byId[id].caseId||!belongs(byId[id],x.scope))throw Error();
    const q=byId[id],o=x.orders[i];
    if(q.options&&(o.length!==q.options.length||new Set(o).size!==o.length||o.some(v=>!validValue(q,v))))throw Error();
    if(x.values[i]!=null&&(q.options?!validValue(q,x.values[i]):typeof x.values[i]!=='string'))throw Error();
  });
 }
}
function runningNotice(){
 const x=state.exam;
 return x?`<div class="resume"><b>Thi thử · ${testName(x.scope)} · <span data-clock>${timeLeft(x)}</span></b>${link('thi-thu/lam','Trở lại đề thi '+icon('arrow'),'btn primary')}</div>`:'';
}
function testInfo(x,i){
 const q=byId[x.ids[i]],raw=x.values[i],val=q.options?raw:normalizeNumber(raw),answered=validValue(q,val);
 const ok=answered&&(q.options?q.correct===val:Math.abs(+val-q.answer)<=q.tolerance+1e-10);
 return {q,val,answered,ok,independent:ok&&!x.flags[i],id:q.id,flag:!!x.flags[i]};
}
const graded=x=>x.ids.map((_,i)=>testInfo(x,i));
function buildExam(scope,n,minutes){
 const groups=scope==='all'?subs:[scope];
 // Round-robin over shuffled chapters within each subject, prioritising unseen items.
 const stacks=groups.map(s=>{
   const byChapter=shuffle(chapters.filter(c=>c[0]===s)).map(c=>shuffle(singles(c)).sort((a,b)=>Number(!!state.r[a.id]?.tries)-Number(!!state.r[b.id]?.tries)));
   const sequence=[];
   while(sequence.length<n&&byChapter.some(pool=>pool.length)){
     for(const pool of byChapter)if(pool.length)sequence.push(pool.shift());
   }
   return sequence;
 });
 let items=[];
 for(let i=0;i<n;i++)items.push(stacks[i%groups.length].shift());
 items=shuffle(items);
 const start=now();
 state.exam={start,scope,i:0,until:minutes?start+minutes*60000:0,ids:items.map(q=>q.id),values:items.map(()=>null),flags:items.map(()=>false),orders:items.map(q=>q.options?shuffle(q.options.map((_,i)=>i)):[])};
 save();go('thi-thu/lam');
}
function submitExam(auto=false){
 const x=state.exam;if(!x)return;
 const rows=graded(x),left=rows.filter(a=>!a.answered).length;
 if(!auto&&!confirm((left?'Còn '+left+' câu chưa trả lời hợp lệ. ':'')+'Nộp bài và xem đáp án?'))return;
 x.end=auto?x.until:now();x.expired=auto;
 for(const a of rows)if(a.answered)recordResult(a.id,a.val,a.ok,false,a.flag,x.end);
 state.tests=[x,...(state.tests||[])].slice(0,15);delete state.exam;save();
 if(route()[0]==='thi-thu')go('thi-thu/ket-qua/0');
 else {render(false);toast('Đã hết giờ. Mở Thi thử để xem kết quả.')}
}
function testAction(action,value){
 if(action==='start'&&!state.exam)return buildExam($('#testScope').value,+$('#testCount').value,+$('#testTime').value);
 if(action==='fix'){
  const x=state.tests?.[+value];if(!x)return;
  const todo=graded(x).filter(a=>!a.independent).map(a=>a.q);
  return start(todo,'Chữa đề · '+testName(x.scope),todo[0]?.subject)
 }
 const x=state.exam;if(!x)return;
 if(x.until&&now()>=x.until)return submitExam(true);
 if(action==='handin')return submitExam();
 if(action==='goto'&&x.ids[+value]){x.i=+value;save();render();return}
 if(action==='pick')x.values[x.i]=+value;
 if(action==='flag')x.flags[x.i]=!x.flags[x.i];
 if(action==='clear')x.values[x.i]=null;
 if(action==='nextblank'){
  const found=graded(x).findIndex(a=>!a.answered);
  if(found<0){toast('Bạn đã trả lời tất cả các câu.');return}
  x.i=found;save();render();return;
 }
 if(action==='nextflag'){
  const next=[...x.flags.slice(x.i+1),...x.flags.slice(0,x.i+1)].indexOf(true);
  if(next<0){toast('Chưa có câu đánh dấu.');return}
  x.i=(next+x.i+1)%x.ids.length;save();render();return;
 }
 save();render(false);
 if(action==='pick')root.querySelector('[data-do="test:pick:'+value+'"]')?.focus({preventScroll:true});
}
function examScreen(a,b){
 if(a==='ket-qua'&&state.tests?.[Number(b)])return testReport(state.tests[Number(b)],Number(b));
 if(state.exam&&a!=='lich-su')return testPaper(state.exam);
 const s=subj();
 return `<section class="examSetup"><div class="eyebrow">Tự kiểm tra cuối kỳ</div>${head('Thi thử','Chọn một môn hoặc trộn đều năm môn. Có thể sửa câu trả lời trước khi nộp.')}
 ${state.exam?runningNotice():`<div class="examConfig">
 <label>Môn thi<select id="testScope">${[...subs,'all'].map(v=>`<option value="${v}" ${v===s?'selected':''}>${testName(v)}</option>`).join('')}</select></label>
 <label>Số câu<select id="testCount">${testOptions.map(n=>`<option value="${n}" ${n===20?'selected':''}>${n} câu</option>`).join('')}</select></label>
 <label>Thời gian<select id="testTime">${timeOptions.map(n=>`<option value="${n}" ${n===30?'selected':''}>${n?n+' phút':'Không giới hạn'}</option>`).join('')}</select></label>
 ${btn('test:start','Vào thi '+icon('arrow'),'btn primary')}</div>
 <div class="rules"><p><b>Cách tính điểm</b> · Các câu có trọng số bằng nhau. Bỏ trống hoặc trả lời sai được 0 điểm. Điểm quy về thang 10.</p>
 <p><b>Thời gian</b> · Đồng hồ vẫn chạy khi rời trang. Bài được lưu trên trình duyệt và tự nộp khi hết giờ hoặc ngay khi bạn mở lại sau hạn.</p>
 <p><b>Học lại</b> · Đề tự luyện lấy từ ${standalone.length} câu lẻ, ưu tiên câu chưa làm và phân bổ theo chương. Câu sai hoặc phân vân được đưa vào sổ ôn. Đây là đề luyện tập tự biên soạn.</p></div>`}
 <h2>Lịch sử thi thử</h2>
 ${(state.tests||[]).map((x,i)=>{const n=graded(x).filter(a=>a.ok).length;
 return `<a class="entry" href="#thi-thu/ket-qua/${i}"><div><b>${testName(x.scope)} · ${n}/${x.ids.length} đúng</b><small>${new Date(x.start).toLocaleString('vi-VN')} · ${printTime(x.end-x.start)}${x.expired?' · Hết giờ':''}</small></div><strong>${(10*n/x.ids.length).toLocaleString('vi-VN',{maximumFractionDigits:2})}/10 ${icon('arrow')}</strong></a>`}).join('')||'<p>Làm đề đầu tiên để xem điểm theo chương. Trang lưu 15 lượt gần nhất trên thiết bị này.</p>'}
 </section>`;
}
function testPaper(x){
 const i=x.i,rows=graded(x),{q,val,flag}=rows[i],cnt=rows.filter(a=>a.answered).length;
 const option=q.options?`<div class="options">${x.orders[i].map((v,j)=>`<button class="option ${v===val?'picked':''}" data-do="test:pick:${v}" aria-pressed="${v===val}"><span>${'ABCDEFGH'[j]}</span>${enc(q.options[v])}</button>`).join('')}</div>`:
 `<div class="line"><input aria-label="Đáp số" placeholder="Nhập số" id="testNumber" type="text" inputmode="${q.answer<0?'text':'decimal'}" autocomplete="off" maxlength="40" value="${enc(x.values[i])}"><b>${enc(q.unit)}</b></div>
 <small id="numWarn" ${!val||rows[i].answered?'hidden':''}>Số chưa hợp lệ. Có thể nhập 1,25 hoặc 1.25.</small>`;
 return `<div class="examTop"><div class="eyebrow">Thi thử · ${testName(x.scope)}</div><b data-clock>${timeLeft(x)}</b>${btn('test:handin','Nộp bài','btn primary')}</div>
 <div class="paperGrid"><article class="sheet"><div class="line spread"><b>Câu ${i+1} / ${rows.length} · ${q.chapter}</b>${btn('test:flag',icon('pin',16)+(flag?' Bỏ đánh dấu':' Đánh dấu'),'text '+(flag?'saved':''))}</div>
 ${questionContext(q)}<h2>${enc(q.prompt)}</h2>${q.diagram?diagram(q.diagram):''}${option}
 <div class="line spread examMove">${i?btn('test:goto:'+(i-1),icon('back')+' Trước','btn plain'):''}${btn('test:clear','Xóa lựa chọn','text')}${i<rows.length-1?btn('test:goto:'+(i+1),'Tiếp '+icon('arrow'),'btn primary'):btn('test:nextblank','Tìm câu trống','btn plain')}</div></article>
 <aside><div class="line spread"><h2>Phiếu trả lời</h2><b id="answered">${cnt}/${rows.length}</b></div>
 <div class="numbers">${rows.map((a,j)=>`<button data-do="test:goto:${j}" aria-label="Câu ${j+1}${a.answered?', đã trả lời':''}${a.flag?', đánh dấu':''}" class="${a.answered?'filled ':''}${a.flag?'flagged ':''}${j===i?'current':''}">${j+1}</button>`).join('')}</div>
 <small>Ô tô màu đã có câu trả lời. Chấm cam là câu cần xem lại.</small>
 <div class="line">${btn('test:nextblank','Câu trống','text')}${btn('test:nextflag','Đã đánh dấu · '+rows.filter(a=>a.flag).length,'text')}</div></aside></div>`;
}
function testReport(x,idx){
 const rows=graded(x),good=rows.filter(a=>a.ok).length,skip=rows.filter(a=>!a.answered).length,fix=rows.filter(a=>!a.independent).length;
 const chaptersInExam=chapters.filter(c=>rows.some(a=>a.q.chapter===c)).map(c=>{const items=rows.filter(a=>a.q.chapter===c);return {c,n:items.length,nok:items.filter(a=>a.ok).length}}).sort((a,b)=>a.nok/a.n-b.nok/b.n);
 const score=(10*good/rows.length).toLocaleString('vi-VN',{maximumFractionDigits:2});
 return `<section class="report"><div class="backline">${link('thi-thu/lich-su',icon('back')+' Lịch sử thi')}<span>${testName(x.scope)} · ${printTime(x.end-x.start)}${x.expired?' · Hết giờ':''}</span></div>
 <div class="eyebrow">Kết quả thi thử · ${date(x.start)}</div>${head(score+' / 10 điểm',good+' đúng · '+(rows.length-good-skip)+' sai · '+skip+' bỏ trống · '+rows.filter(a=>a.flag).length+' đánh dấu')}
 <div class="actions">${fix?btn('test:fix:'+idx,'Chữa '+fix+' câu '+icon('arrow'),'btn primary'):''}${link('thi-thu','Thi lần nữa','btn plain')}${link('on-lai','Vào sổ ôn')}</div>
 <h2>Kết quả theo chương</h2>
 <div class="chapterResults">${chaptersInExam.map(({c,n,nok})=>`<div><div class="line spread">${link('chuong/'+c,c+' · '+enc(C[c].name))}<b>${nok}/${n}</b></div><progress value="${nok}" max="${n}"></progress>${nok<n?link('tinh-huong/'+c,'Luyện tình huống '+icon('arrow',15)):''}</div>`).join('')}</div>
 <h2>Xem lại từng câu</h2>
 ${rows.map((a,i)=>{const q=a.q;
 return `<details class="part"><summary>${icon(a.ok?'check':'review')}<div>${i+1}. ${enc(q.prompt)}<small>${a.answered?a.ok?'Đúng':'Sai':'Bỏ trống'}${a.flag?' · Đã đánh dấu':''}</small></div>${icon('down')}</summary>
 <div class="inside">${questionContext(q)}${q.diagram?diagram(q.diagram):''}<p>Bạn chọn <b>${a.answered?enc(q.options?q.options[a.val]:a.val+' '+q.unit):'—'}</b></p>
 ${response(q,a.answered?a:{...a,val:q.correct}).replace('id="feedback"','')}${btn('one:'+a.id,'Làm lại câu này','btn plain')}</div></details>`}).join('')}</section>`;
}
document.addEventListener('input',e=>{
 if(e.target.id!=='testNumber'||!state.exam)return;
 const x=state.exam;if(x.until&&now()>=x.until)return submitExam(true);
 x.values[x.i]=e.target.value;save();
 const rows=graded(x),a=rows[x.i];$('#numWarn').hidden=!a.val||a.answered;
 $('#answered').textContent=rows.filter(z=>z.answered).length+'/'+rows.length;
 $('.numbers .current').classList.toggle('filled',a.answered);
});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||e.repeat||$('dialog[open]')||!state.exam||!$('.paperGrid'))return;
 const x=state.exam;
 if(e.target.id==='testNumber'){if(e.key==='Enter'&&x.i<x.ids.length-1)testAction('goto',x.i+1);return}
 if(e.target.closest('textarea,input,select,dialog'))return;
 if(/^[1-9]$/.test(e.key))$$('.option')[+e.key-1]?.click();
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')testAction('goto',x.i+(e.key==='ArrowRight'?1:-1));
});
function tick(){
 const x=state.exam;if(!x||!x.until)return;
 if(now()>=x.until)return submitExam(true);
 $$('[data-clock]').forEach(el=>{el.textContent=timeLeft(x);el.classList.toggle('saved',x.until-now()<60000)});
}
setInterval(tick,500);
document.addEventListener('visibilitychange',tick);

// Verbal recall is self-rated. It never changes the score on a written question.
const oralDeck=chapters.flatMap(c=>C[c].cards.map((card,i)=>({id:c+'_'+i,c,i,card})));
const oralIndex=new Map(oralDeck.map(t=>[t.id,t]));
function oralPanel(s){
 const list=oralDeck.filter(t=>t.c[0]===s),due=list.filter(t=>state.voices?.[t.id]?.due<=now()).length;
 return `<div class="oralIntro"><div><div class="eyebrow">Tự luyện vấn đáp · ${list.length} thẻ${due?' · '+due+' đến hạn':''}</div>
 <h2>Thử giải thích trong một phút</h2></div>${link('van-dap/'+s,'Bốc thẻ '+icon('arrow'),'btn plain')}</div>`
}
function oralHome(code){
 const s=subj(),chapter=chapters.includes(code)?code:null,run=state.oral;
 const list=oralDeck.filter(t=>chapter?t.c===chapter:t.c[0]===s);
 const due=list.filter(t=>state.voices?.[t.id]?.due<=now()),seen=list.filter(t=>state.voices?.[t.id]);
 return tabs('van-dap')+`<div class="speech">
 ${run?`<div class="resume"><b>${enc(subname(run.scope))} · Thẻ ${run.i+1}/${run.ids.length}</b>${link('van-dap/luyen','Nói tiếp '+icon('arrow'),'btn primary')}</div>`:''}
 <div class="eyebrow">Tự luyện vấn đáp</div>
 ${head(chapter?enc(C[chapter].name):'Giải thích bằng lời của bạn','Nói thành tiếng hoặc ghi vắn tắt. Sau một phút, bạn có thể nói tiếp rồi tự đối chiếu với các ý chính. Trang không thu âm.')}
 <div class="chapterFilter"><label for="speechChapter">Phạm vi</label><select id="speechChapter"><option value="${s}">Cả môn · ${courses[s][0]}</option>${chapters.filter(c=>c[0]===s).map(c=>`<option value="${c}" ${chapter===c?'selected':''}>${c} · ${enc(C[c].name)}</option>`).join('')}</select></div>
 <div class="oralIntro"><span><b>${seen.length} / ${list.length} thẻ đã nói</b><br>${due.length} đến hạn · Ưu tiên thẻ đến hạn và thẻ mới</span>
 <div class="line">${btn('speak:start:'+(chapter||s),'Bốc '+Math.min(list.length,5)+' thẻ '+icon('arrow'),'btn primary')}${due.length?btn('speak:due:'+(chapter||s),'Chỉ ôn thẻ đến hạn','btn plain'):''}</div></div>
 ${seen.length?'<h2>Những thẻ đã tự đánh giá</h2>':''}
 ${seen.sort((a,b)=>state.voices[a.id].due-state.voices[b.id].due).map(t=>`<div class="entry"><div><b>${enc(t.card[0])}</b><small>${t.c} · ${state.voices[t.id].due<=now()?'Đến lượt':'Ôn lúc '+new Date(state.voices[t.id].due).toLocaleString('vi-VN')}</small></div>${link('the/'+t.c+'/'+t.i,'Xem thẻ')}</div>`).join('')}</div>`;
}
function speak(action,code){
 if(action==='start'||action==='due'){
  if(state.oral&&!confirm('Thay lượt vấn đáp đang làm? Các thẻ đã tự đánh giá vẫn được lưu.'))return;
  const due=t=>state.voices?.[t.id]?.due||0;
  const rank=t=>!due(t)?1:due(t)<=now()?0:2;
  const list=shuffle(oralDeck.filter(t=>(t.c===code||t.c[0]===code)&&(action==='start'||rank(t)===0))).sort((a,b)=>rank(a)-rank(b)||due(a)-due(b));
  if(!list.length)return;
  state.oral={scope:code,ids:list.slice(0,5).map(t=>t.id),i:0,since:0,text:'',show:false,again:[]};
  save();go('van-dap/luyen');return
 }
 const x=state.oral;if(!x)return;
 if(action==='timer'&&!x.since)x.since=now();
 if(action==='show'){x.show=true;x.since=0}
 if(['again','partial','ok'].includes(action)&&x.show){
  const id=x.ids[x.i];state.voices??={};
  const next=action==='again'?10*60000:action==='partial'?day:3*day;
  state.voices[id]={due:now()+next};
  if(action!=='ok')x.again.push(id);
  x.i++;x.since=0;x.text='';x.show=false;
  if(x.i===x.ids.length){state.lastOral=x;delete state.oral;save();go('van-dap/xong');return}
 }
 save();render(action!=='timer');
}
function oralScreen(a){
 if(a==='xong'&&state.lastOral){
  const x=state.lastOral;
  return `<div class="speech"><div class="eyebrow">Hoàn thành vấn đáp</div>${head((x.ids.length-x.again.length)+' / '+x.ids.length+' thẻ tự giải thích đủ ý','Các thẻ đã được hẹn ôn theo mức bạn tự đánh giá.')}
  ${x.again.map(id=>{const t=oralIndex.get(id);return `<div class="entry">${enc(t.card[0])} ${link('the/'+t.c+'/'+t.i,'Xem thẻ')}</div>`}).join('')}
  <div class="actions">${link('van-dap/'+x.scope,'Bốc lượt mới','btn primary')}${link('tinh-huong/'+x.scope,'Làm bài tình huống')}</div></div>`;
 }
 const x=state.oral;
 if(a!=='luyen'||!x)return oralHome(a);
 const {card,c}=oralIndex.get(x.ids[x.i]);
 return `<section class="speech"><div class="backline">${link('van-dap/'+x.scope,icon('back')+' Tạm dừng')}<b>Thẻ ${x.i+1} / ${x.ids.length}</b></div>
 <progress value="${x.i}" max="${x.ids.length}"></progress><div class="sheet">
 <div class="eyebrow">${c} · ${enc(C[c].name)}</div><h1>${enc(card[0])}</h1>
 <label>Ý chính của bạn <small>(không bắt buộc)</small><textarea id="speechText" rows="3" maxlength="2000" ${x.show?'readonly':''} placeholder="Nêu kết luận, giải thích và cho một ví dụ…">${enc(x.text)}</textarea></label>
 ${x.show?`<div class="response yes"><b>${enc(card[1])}</b>${card.slice(2).map((t,i)=>t?`<p><b>${(qt(c)?['Điều kiện','Suy luận','Dễ nhầm']:['Giải thích','Gợi ý','Lưu ý'])[i]}</b> · ${enc(t)}</p>`:'').join('')}</div><p>Tự đánh giá để hẹn lần ôn tới</p>
 <div class="actions">${btn('speak:again','Chưa nhớ · 10 phút','btn plain')}${btn('speak:partial','Thiếu ý · 1 ngày','btn plain')}${btn('speak:ok','Đủ ý · 3 ngày','btn primary')}</div>`:
 `<div class="actions">${x.since?'<b id="speechClock" role="timer">'+speechTime(x)+'</b>':btn('speak:timer','Bấm giờ 60 giây','btn plain')}${btn('speak:show','Đối chiếu ý chính','btn primary')}</div>`}
 </div></section>`;
}
const speechTime=x=>now()-x.since>=60000?'Đã đủ một phút':printTime(60000-now()+x.since);
setInterval(()=>{const el=$('#speechClock');if(el&&state.oral?.since)el.textContent=speechTime(state.oral)},500);
document.addEventListener('input',e=>{if(e.target.id==='speechText'&&state.oral){state.oral.text=e.target.value;save()}});
document.addEventListener('change',e=>{if(e.target.id==='speechChapter')go('van-dap/'+e.target.value)});
function validateOralState(v){
 for(const x of [v.oral,v.lastOral].filter(Boolean)){
  if(![...subs,...chapters].includes(x.scope)||!Array.isArray(x.ids)||!x.ids.length||x.ids.length>5||!x.ids.every(id=>oralIndex.has(id))||!Number.isInteger(x.i)||x.i<0||x.i>(x===v.oral?x.ids.length-1:x.ids.length)||!Array.isArray(x.again)||!x.again.every(id=>x.ids.includes(id)))throw Error();
 }
 for(const [k,r] of Object.entries(v.voices||{}))if(!oralIndex.has(k)||!Number.isFinite(r.due))throw Error();
}

window.addEventListener('hashchange',()=>render());theme();save();render();
})();

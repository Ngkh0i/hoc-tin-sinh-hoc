(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const groups = [
    {title:'Sinh học và phép đo', items:nenSinh},
    {title:'Định lượng và suy luận', items:nenDinhLuong},
    {title:'Làm việc với dữ liệu', items:nenDuLieu}
  ];
  const topics = groups.flatMap(group => group.items);
  const lessons = new Map([...topics, geneCase].map(item => [item.id, item]));
  const sequence = ['transcript','splicing','bcl2l1'];
  const prefix = 'bioatlas.nen.v1.';
  const cache = new Map();
  const article = $('article');
  const small = matchMedia('(max-width: 960px)');
  const embedded = self !== top;
  const html = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const norm = value => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
  const dated = time => new Date(time).toLocaleDateString('vi-VN');
  const levels = ['Tự làm','Làm rõ câu hỏi','Chỉ điểm cần xem','Gợi cách suy luận','Xem lời giải'];
  const paths = {
    strand:'transcript', transcript:'splicing', splicing:'bcl2l1', bcl2l1:'sample', sample:'genome', genome:'replicate',
    replicate:'phred', phred:'normalization', normalization:'fdr', fdr:'files', files:'accession', accession:'script', script:'strand'
  };
  const background = {
    strand:['Hai đầu 5′, 3′ và chiều tăng của trục tọa độ.','Campbell Biology 13e, chương 16–17. So sánh cấu trúc DNA với chiều phiên mã.'],
    transcript:['Sự khác nhau giữa phiên mã và dịch mã.','Campbell Biology 13e, chương 17. Đánh dấu phần của RNA mang thông tin mã hóa.'],
    splicing:['Ranh giới exon, intron và vùng mã hóa.','Essential Cell Biology 6e, chương 7. Tìm cách tế bào nối những đoạn RNA được giữ lại.'],
    sample:['Phân biệt vật liệu sinh học, phép đo và tệp kết quả.','Pevsner, Bioinformatics and Functional Genomics. Đối chiếu mục tiêu của từng phép đo biểu hiện gene.'],
    genome:['Nhiễm sắc thể, nhân tế bào và bối cảnh sinh vật.','Brock Biology of Microorganisms 16e. Đối chiếu cách tổ chức gene giữa vi khuẩn và tế bào nhân thực.'],
    replicate:['Đơn vị độc lập, lần đo và điều kiện so sánh.','Holmes & Huber, Modern Statistics for Modern Biology. Đọc về thiết kế thí nghiệm và so sánh theo cặp.'],
    phred:['Xác suất dưới dạng tỉ lệ, phần trăm và lũy thừa của 10.','Handbook, chương 39. Đối chiếu điểm chất lượng với ký tự lưu trong tệp FASTQ.'],
    normalization:['Mẫu số của tỉ lệ, tổng số đếm và quy mô thư viện.','Akalin, Computational Genomics with R, chương 8. Xem cách lựa chọn phép chuẩn hóa theo mục đích phân tích.'],
    fdr:['Tỉ số giữa hai nhóm và ý nghĩa của kiểm định giả thuyết.','Holmes & Huber, Modern Statistics for Modern Biology. Xem điều gì xảy ra khi kiểm định đồng thời nhiều giả thuyết.'],
    files:['Dòng tiêu đề, cột định danh và vị trí tệp.','Buffalo, Bioinformatics Data Skills. Tra cách đặt tên và tổ chức thư mục dự án.'],
    accession:['Khác biệt giữa gene, bản phiên mã và sản phẩm protein.','Pevsner, Bioinformatics and Functional Genomics. So sánh bản ghi gene với bản tham chiếu RNA.'],
    script:['Đường dẫn tệp, đầu vào và kết quả mong đợi.','The Art of Bioinformatics Scripting, §1.2–1.4. Thử tìm một giả định của đoạn lệnh mà người khác cần biết.'],
    bcl2l1:['Vị trí khác nhau trên mRNA, đặc biệt giữa CDS và UTR.','Molecular Biology of the Cell 7e. Tra điều hòa sau phiên mã để đặt câu hỏi về lượng protein thực tế.']
  };
  const labels = {strand:'Chiều mạch và tọa độ', transcript:'Gene và bản phiên mã', splicing:'Cắt nối thay thế',
    sample:'Từ mẫu đến đoạn đọc', genome:'Tổ chức hệ gene', replicate:'Mẫu lặp và lô đo', phred:'Thang điểm Phred',
    normalization:'Số đếm và chuẩn hóa', fdr:'Độ lớn hiệu ứng và FDR', files:'Tệp và bảng mẫu', accession:'Định danh, phiên bản',
    script:'Thao tác có thể lặp lại', bcl2l1:'Đối chiếu BCL2L1'};
  function get(key) {
    if (cache.has(key)) return cache.get(key);
    try { return JSON.parse(localStorage.getItem(prefix+key)); } catch { return null; }
  }
  function save(key,value) {
    try {
      localStorage.setItem(prefix+key,JSON.stringify(value));
      cache.delete(key);
    } catch {
      cache.set(key,value);
      $('saveWarning').hidden=false;
      $('saveWarning').textContent='Trình duyệt chưa lưu được dữ liệu. Hãy xuất bản sao từ Sổ học trước khi đóng.';
    }
  }
  function record(id) {
    return get(id) || {attempts:[],note:'',pin:false};
  }
  function update(id,patch) {
    save(id,{...record(id),...patch,updated:Date.now()});
  }
  function independent(r) {
    const first = r.attempts.find(a=>a.type==='transfer');
    return Boolean(first?.pass && first.help===0 && !first.retry);
  }
  function progress(r) {
    if (independent(r)) return 'Đúng tình huống mới · tự làm';
    if (r.attempts.some(a=>a.pass)) return 'Đã trả lời đúng · còn ôn';
    if (r.attempts.length) return 'Cần xem lại';
    return r.seen ? 'Đã mở' : 'Chưa mở';
  }
  function statusText(id) {
    const r = record(id);
    return r.pin ? 'Đã ghim' : progress(r);
  }
  function current() {
    const id = location.hash.slice(1);
    if (lessons.has(id) || ['thu-vien','so-hoc'].includes(id)) return id;
    return lessons.has(get('last')) ? get('last') : 'transcript';
  }
  function drawIndex() {
    const query=norm($('find').value.trim());
    let count=0;
    $('entries').innerHTML=groups.map(group=>{
      const links=group.items.map(item=>{
        const number=++count;
        if (query && !norm([item.title,labels[item.id],item.english,item.course,...item.terms.flat()].join(' ')).includes(query)) return '';
        const id=item.id;
        const r=record(id);
        const icon=r.pin?'◆':independent(r)?'✓':r.seen?'•':'';
        return `<a href="#${id}" ${id===current()?'aria-current="page"':''} title="${html(item.title+' · '+statusText(id))}">
          <span>${String(number).padStart(2,'0')}</span>${labels[id]}<span aria-hidden="true">${icon}</span></a>`;
      }).join('');
      return links ? `<section><h2>${group.title}</h2>${links}</section>`:'';
    }).join('') || '<p>Thử từ khác, ví dụ “RNA”, “thống kê” hoặc “tệp”.</p>';
    $('total').textContent=topics.length+' bài';
  }
  function sourceLinks(sources) {
    return sources.map(s=>`<li><a target="_blank" rel="noopener" href="${html(s.href)}">${html(s.title)} ↗</a>
      <span>${html(s.note)}</span></li>`).join('');
  }
  function drawContext(id) {
    const pins = [...lessons.keys()].filter(k=>record(k).pin);
    const entry=lessons.get(id);
    const src=entry?.sources.find(s=>s.href.startsWith('hoc-biostar'));
    const recommended=sequence.find(k=>!record(k).attempts.some(a=>a.pass))||'bcl2l1';
    $('context').innerHTML=`<section class="journey">
       <small>Chuyên đề</small><h2>Từ gene<br>đến dữ liệu</h2>
       <ol>${sequence.map((k,i)=>`<li><a href="#${k}" ${k===id?'aria-current="page"':''}>
       <span>${record(k).attempts.some(a=>a.pass)?'✓':i+1}</span>${labels[k]}</a></li>`).join('')}</ol>
       </section>
       ${entry ? `<section class="margin"><small>Gắn với môn học</small><p>${html(entry.course)}</p>
       ${src?`<a target="_blank" rel="noopener" href="${html(src.href)}">${html(src.title)} ↗</a>`:''}</section>`:
       `<section class="margin"><a href="#${recommended}">Tiếp tục chuyên đề →</a></section>`}
       ${pins.length?`<section class="margin"><small>Còn vướng · ${pins.length}/3</small>${pins.map(k=>`<a href="#${k}">${labels[k]}</a>`).join('')}</section>`:''}
       <section class="margin"><a href="#so-hoc">Ghi chú và kết quả →</a><a href="#thu-vien">Tra tài liệu ĐHQG-HCM ↗</a></section>`;
  }
  function quiz(host, lesson, type) {
    const task=lesson[type];
    const id=lesson.id;
    const old=record(id).attempts.filter(a=>a.type===type);
    let help=0;
    let finished=false;
    host.innerHTML=`<h3>${type==='check'?'Thử sức':'Vận dụng trên ví dụ mới'}</h3>
      <p>${html(task.question)}</p>
      <div class="answers">${task.choices.map((choice,i)=>`<button><span>${'ABC'[i]}</span>${html(choice)}</button>`).join('')}</div>
      <div class="actions"><button class="hint">Gợi ý 1/3</button><button class="solve">Xem lời giải</button></div>
      <p class="feedback" role="status" hidden></p><small class="past"></small>`;
    const answers=[...host.querySelectorAll('.answers button')];
    const feedback=host.querySelector('.feedback');
    const hint=host.querySelector('.hint');
    const last=host.querySelector('.past');
    function showLast(a) {
      last.textContent=`${dated(a.time)} · ${a.pass?'Đúng':a.help===4?'Đã xem lời giải':'Cần xem lại'} · ${a.retry?'Làm lại · ':''}${levels[a.help]}`;
    }
    if (old.length) showLast(old.at(-1));
    function tell(msg) { feedback.hidden=false; feedback.textContent=msg; }
    hint.onclick=()=>{
      tell(task.hints[help++]);
      if (help===3) hint.disabled=true;
      else hint.textContent=`Gợi ý ${help+1}/3`;
      update(id,{[type+'Hint']:Math.max(record(id)[type+'Hint']||0,help)});
    };
    function submit(i) {
      if (finished) return;
      const r=record(id);
      const retry=r.attempts.some(a=>a.type===type);
      const pass=i===task.correct;
      const attempt={type,pass,retry,answer:i,help:Math.max(help,r[type+'Hint']||0),time:Date.now()};
      update(id,{attempts:[...r.attempts,attempt],[type+'Hint']:0});
      if (i>=0) answers[i].classList.add(pass?'good':'wrong');
      tell((i===-1?'Đáp án '+ 'ABC'[task.correct]+'. '+task.choices[task.correct]+' ':'')+task.feedback[i===-1?task.correct:i]);
      if (pass || i===-1) {
        finished=true;
        answers[task.correct].classList.add('good');
        answers.forEach(button=>button.disabled=true);
        host.querySelector('.actions').hidden=true;
      } else answers[i].disabled=true;
      showLast(attempt);
      drawContext(id); drawIndex();
    }
    answers.forEach((button,i)=>button.onclick=()=>submit(i));
    host.querySelector('.solve').onclick=()=>{help=4;submit(-1);};
  }
  function drawLesson(item) {
    const id=item.id;
    const group=groups.find(g=>g.items.includes(item));
    const r=record(id);
    update(id,{seen:Date.now()});
    save('last',id);
    const next=paths[id];
    const step=sequence.indexOf(id);
    const lessonHead = step>=0 ? `Từ gene đến dữ liệu · Bài ${step+1}/3` : group.title;
    const paragraph=s=>`<section class="prose"><h2>${html(s.title)}</h2><p>${html(s.text)}</p></section>`;
    article.innerHTML=`<div class="kicker"><small>${lessonHead}</small><button id="pin"></button></div>
      <h1>${html(item.title)}</h1>
      <p class="sub">${html(item.english)}</p>
      <p class="prompt">${html(item.question)}</p>
      <p class="lead">${html(item.why)}</p>
      <div class="jump"><a href="#check">Thử trước ↓</a><a href="#terms">Thuật ngữ ↓</a><a href="#reference">Nguồn học ↓</a><a href="#notes">Ghi chú ↓</a></div>
      <div id="model"></div>
      <details id="ready"><summary>Tôi cần biết gì và sẽ dùng ở đâu?</summary><dl>
      <dt>Cần ngay</dt><dd>${background[id][0]}</dd>
      <dt>Sắp dùng</dt><dd>${html(item.next)} <a href="#${next}">${labels[next]} →</a></dd>
      <dt>Đào sâu theo môn</dt><dd>${background[id][1]}</dd></dl></details>
      ${item.sections.map(paragraph).join('')}
      <details id="terms"><summary>Thuật ngữ Anh – Việt</summary><dl>${item.terms.map(([word,meaning])=>`<dt>${html(word)}</dt><dd>${html(meaning)}</dd>`).join('')}</dl></details>
      <div class="quiz" id="check"></div>
      <details id="second"><summary>Thử một tình huống khác</summary><div class="quiz" id="transfer"></div></details>
      <section id="notes"><h2>Ghi chú của tôi</h2>
      <label for="note">${id==='bcl2l1'?'Ghi mã RNA, vùng khác, sản phẩm và điều chưa thể kết luận.':'Bạn vừa hiểu điều gì? Còn chi tiết nào cần kiểm tra?'}</label>
      <textarea id="note" rows="4" maxlength="30000" placeholder="Viết lại bằng lời của bạn…"></textarea>
      <span id="stored" role="status"></span></section>
      <details id="reference"><summary>Nguồn học và vị trí trong sách</summary><ul class="sources">${sourceLinks(item.sources)}</ul></details>
      <footer><small>Bước tiếp theo</small><p>${html(item.next)}</p><div class="actions">
      ${id==='bcl2l1'?'<a class="cta" href="hoc-biostar.html#rna-15" target="_blank" rel="noopener">Mở RNA-Seq · tr. 15 ↗</a>':''}
      <a class="${id==='bcl2l1'?'':'cta'}" href="#${next}">${labels[next]} →</a></div></footer>`;
    if (['phred','replicate'].includes(id)) mountQuantModel($('model'),id);
    else mountGeneFigure($('model'),id);
    quiz($('check'),item,'check');
    quiz($('transfer'),item,'transfer');
    $('note').value=r.note;
    $('note').oninput=()=>{
      update(id,{note:$('note').value});
      $('stored').textContent=cache.has(id)?'Đang giữ trong phiên này.':'Đã lưu trên thiết bị.';
    };
    function pinText() {
      const pinned=record(id).pin;
      $('pin').textContent=pinned?'Đã ghim ✓':'Ghim để ôn';
      $('pin').setAttribute('aria-pressed',String(pinned));
    }
    pinText();
    $('pin').onclick=()=>{
      const pinned=record(id).pin;
      if(!pinned && [...lessons.keys()].filter(k=>record(k).pin).length>=3){
        $('pin').textContent='Bỏ một ghim trong Sổ học';
        return;
      }
      update(id,{pin:!pinned});pinText();drawContext(id);drawIndex();
    };
  }
  function drawLibrary() {
    const shelves=[
      ['Tra cứu qua Thư viện Trung tâm',[
        {title:'ĐHQG-HCM · Cơ sở dữ liệu trực tuyến',href:'https://vnulib.edu.vn/index.php/tai-lieu-dien-tu',note:'Chọn Đăng nhập tại cơ sở cần dùng. Dùng Scopus để lần trích dẫn, ScienceDirect và SpringerLink để tìm tổng quan, ProQuest để đọc luận văn.'},
        {title:'Dịch vụ truy cập từ xa',href:'https://vnulib.edu.vn/index.php/tai-lieu-dt-trong-nuoc-2',note:'Quyền đọc phụ thuộc từng tài liệu và gói truy cập của trường.'}
      ]],
      ['Đọc hình và cơ chế',[
        {title:'Liu và cộng sự · 2021 · Hình 1a–b',href:'https://link.springer.com/article/10.1186/s13046-020-01798-2#Fig1',note:'So sánh bỏ qua exon với giữ intron. Hãy chỉ rõ đoạn nào xuất hiện trong RNA trưởng thành. Bài mở, CC BY 4.0.'},
        {title:'Yu và cộng sự · 2023 · Hình 1a',href:'https://link.springer.com/article/10.1186/s13059-023-03047-z#Fig1',note:'Tìm cách bố trí mẫu khiến nhóm và lô đo trùng nhau. Bài mở, CC BY 4.0.'},
        {title:'Ule & Blencowe · Molecular Cell · 2019',href:'https://doi.org/10.1016/j.molcel.2019.09.017',note:'Đọc sâu về cơ chế điều hòa cắt nối. Từ khóa tra cứu trên ScienceDirect: alternative splicing AND regulatory networks.'},
        {title:'Learn Genomics · Alternative Splicing',href:'https://learngenomics.dev/docs/advanced-topics/alternative-splicing/',note:'Đọc từ sơ đồ tới dữ liệu chú giải, sau đó đối chiếu với ba bản ghi BCL2L1 trong bài 3.'}
      ]],
      ['Đọc theo chương',[
        {title:'Campbell Biology 13e · Chương 17',href:'https://www.pearson.com/en-us/pearsonplus/p/9780135455890',note:'Xem mục lục và tra phần biểu hiện gene trong bản sách của bạn.'},
        {title:'Essential Cell Biology 6e · Chương 7',href:'https://viewer.joomag.com/essential-cell-biology-6th-international-student-edition/0809423001778181259',note:'Đối chiếu mục lục bản quốc tế, đọc thêm về xử lý RNA.'},
        {title:'Biostar Handbook · Chương 5',href:'hoc-biostar.html#hb-73',note:'Xem tr. 73–76 về RNA, protein và gene.'},
        {title:'RNA-Seq by Example · Chương 2',href:'hoc-biostar.html#rna-15',note:'Đọc §2.4–2.5, sau đó thử chỉ ra đoạn dùng chung giữa hai bản phiên mã.'}
      ]]
    ];
    article.innerHTML=`<small>Tư liệu học tập</small><h1>Thư viện</h1><p class="lead">Mở tài liệu gốc trong thẻ mới, rồi trở về bài đang đọc để ghi lại bằng chứng.</p>
      ${shelves.map(([title,sources])=>`<h2>${title}</h2><ul class="sources">${sourceLinks(sources)}</ul>`).join('')}
      <h2>Câu hỏi trước khi đọc hình</h2><p>Đối tượng và phép đo là gì? Trục, đơn vị và màu biểu diễn gì? Chi tiết nào trên hình ủng hộ cách giải thích của bạn? Còn điều gì hình chưa trả lời được?</p>`;
  }
  function drawJournal() {
    const ids=[...lessons.keys()].filter(k=>record(k).seen).sort((a,b)=>record(b).seen-record(a).seen);
    const right=ids.filter(k=>independent(record(k))).length;
    article.innerHTML=`<small>Kiến thức nền</small><h1>Sổ học</h1>
      <p class="lead">Đã mở ${ids.length} bài, gồm cả bài đối chiếu nếu bạn đã xem. Bạn trả lời đúng độc lập ở lần đầu thử tình huống mới trong ${right} bài.</p>
      <div class="actions"><button id="exportNotes">Xuất bản sao</button><button id="pickNotes">Nhập bản sao</button><button id="pasteNotes">Sao chép hoặc dán</button><input hidden type="file" id="importNotes" accept=".json,application/json"></div>
      <div id="copyArea" hidden>
        <label for="copyText">Sao chép toàn bộ nội dung dưới đây để lưu riêng, hoặc dán bản sao đã lưu để gộp vào Sổ học.</label>
        <textarea id="copyText" rows="4" spellcheck="false"></textarea>
        <button id="mergeText">Gộp bản đã dán</button>
      </div>
      <p id="importInfo" role="status">Có thể thả tệp JSON vào Sổ học để gộp ghi chú, ghim và lịch sử trả lời của phần Kiến thức nền.</p>
      ${ids.length?'':'<a class="cta" href="#transcript">Mở bài đầu tiên →</a>'}
      ${ids.map(k=>{
        const r=record(k);
        return `<section class="journal"><small>${dated(r.seen)} · ${progress(r)}</small>
          <h2><a href="#${k}">${html(lessons.get(k).title)}</a></h2>
          ${r.pin?`<button data-remove="${k}">Bỏ ghim</button>`:''}<p>${html(r.note)}</p>
          ${r.attempts.length?`<details><summary>Lịch sử · ${r.attempts.length} lần</summary>${r.attempts.slice().reverse().map(a=>`<p>${dated(a.time)} · ${a.type==='check'?'Thử sức':'Vận dụng'} · ${a.answer===-1?'Đã xem đáp án':'ABC'[a.answer]+(a.pass?' đúng':' chưa đúng')} · ${levels[a.help]} ${a.retry?'· Làm lại':''}</p>`).join('')}</details>`:''}</section>`;
      }).join('')}`;
    article.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
      update(b.dataset.remove,{pin:false}); drawJournal();drawIndex();drawContext('so-hoc');
    });
    function backupText(){
      const data=Object.fromEntries(ids.map(id=>[id,record(id)]));
      return JSON.stringify({format:prefix,data},null,2);
    }
    $('pasteNotes').onclick=()=>{
      $('copyArea').hidden=false;
      $('copyText').value=backupText();
      $('copyText').select();
    };
    $('mergeText').onclick=()=>restore(new Blob([$('copyText').value]));
    $('exportNotes').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}));
      a.download='BioAtlas-kien-thuc-nen.json';
      document.body.append(a);
      a.click();
      a.remove();
      $('importInfo').textContent='Nếu trình duyệt chặn tải tệp, chọn “Sao chép hoặc dán” để lưu nội dung.';
      setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
    $('pickNotes').onclick=()=>$('importNotes').click();
    $('importNotes').onchange=event=>restore(event.target.files[0]);
    async function restore(file) {
      if(!file) return;
      try {
        const backup=JSON.parse(await file.text());
        if(current()!=='so-hoc') return;
        if(backup.format!==prefix || !backup.data || typeof backup.data!=='object' || Array.isArray(backup.data)) throw Error();
        const entries=Object.entries(backup.data);
        let count=[...lessons.keys()].filter(id=>record(id).pin).length;
        const updates=entries.map(([id,incoming])=>{
          if(!lessons.has(id)||!Number.isSafeInteger(incoming.seen)||typeof incoming.note!=='string'||!Array.isArray(incoming.attempts)) throw Error();
          const r=record(id);
          const attempts=new Map(r.attempts.map(a=>[a.time,a]));
          for(const a of incoming.attempts) {
            if(!Number.isSafeInteger(a.time)||!['check','transfer'].includes(a.type)||![-1,0,1,2].includes(a.answer)||![0,1,2,3,4].includes(a.help)) throw Error();
            attempts.set(a.time,{time:a.time,type:a.type,help:a.help,retry:!!a.retry,answer:a.answer,pass:a.answer===lessons.get(id)[a.type].correct});
          }
          const note=r.note.includes(incoming.note)?r.note:[r.note,incoming.note].filter(Boolean).join('\n\n');
          const pin=r.pin || (!!incoming.pin && count<3);
          if(pin&&!r.pin) count++;
          const pendingHelp = type => Math.max(r[type+'Hint']||0, [1,2,3].includes(incoming[type+'Hint']) ? incoming[type+'Hint'] : 0);
          return [id,{seen:Math.max(r.seen||0,incoming.seen),note,pin,checkHint:pendingHelp('check'),transferHint:pendingHelp('transfer'),attempts:[...attempts.values()].sort((a,b)=>a.time-b.time)}];
        });
        for(const [id,patch] of updates) update(id,patch);
        drawJournal();drawIndex();drawContext('so-hoc');
        $('importInfo').textContent=`Đã gộp ${updates.length} bài.`;
      } catch { $('importInfo').textContent='Hãy chọn tệp JSON xuất từ Sổ học của phần Kiến thức nền.'; }
      if($('importNotes')) $('importNotes').value='';
    }
    article.ondragover=e=>{e.preventDefault();article.classList.add('dragging');};
    article.ondragleave=()=>article.classList.remove('dragging');
    article.ondrop=e=>{
      e.preventDefault();
      article.classList.remove('dragging');
      restore(e.dataTransfer.files[0]);
    };
  }
  function render() {
    article.ondragover=article.ondragleave=article.ondrop=null;
    article.classList.remove('dragging');
    const id=current();
    document.title=(lessons.get(id)?.title || (id==='so-hoc'?'Sổ học':'Thư viện'))+' · Kiến thức nền · BioAtlas';
    document.querySelectorAll('[data-tab]').forEach(a=>{
      if(a.dataset.tab===(lessons.has(id)?'read':id)) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if(id==='so-hoc') drawJournal();
    else if(id==='thu-vien') drawLibrary();
    else drawLesson(lessons.get(id));
    drawIndex();drawContext(id);
    $('contents').open=!small.matches;
    article.focus({preventScroll:true});
    scrollTo(0,0);
  }
  if(embedded) {
    document.body.classList.add('embedded');
    document.querySelector('.logo').hidden=true;
    document.querySelector('nav a').remove();
    window.addEventListener('keydown',e=>{
      if(e.key==='Escape') parent.postMessage('close-foundation',location.origin);
    });
  }
  function setSize(large) {
    document.body.classList.toggle('large',large);
    $('typeSize').setAttribute('aria-pressed',String(large));
  }
  setSize(get('large'));
  $('typeSize').onclick=()=>{
    const large=!document.body.classList.contains('large');
    save('large',large);setSize(large);
  };
  $('find').oninput=drawIndex;
  small.addEventListener('change',()=>{$('contents').open=!small.matches;});
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"]');
    if(!link) return;
    const fragment=link.hash.slice(1);
    const target=$(fragment);
    if(target) {
      e.preventDefault();
      if(target.tagName==='DETAILS') target.open=true;
      target.scrollIntoView({block:'start'});
      if(fragment==='article') target.focus();
    } else if(link.hash===location.hash) {
      e.preventDefault();
      $('contents').open=!small.matches;
      scrollTo(0,0);
    }
  });
  window.addEventListener('hashchange',render);
  window.addEventListener('storage',e=>{
    if(!e.key?.startsWith(prefix)) return;
    drawIndex(); drawContext(current());
    if(current()==='so-hoc') drawJournal();
  });
  render();
})();

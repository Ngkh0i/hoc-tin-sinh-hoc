/* Original exercises. All examples run locally on the small datasets below. */
(() => {
  'use strict';
  const lessons = {
    shell: {
      name: 'Đọc một đường ống Unix',
      title: 'Có bao nhiêu mẫu của mỗi mô?',
      intro: 'Bạn nhận một bảng mẫu cây, mỗi dòng là một mẫu sinh học. Trước khi phân tích, hãy kiểm tra số mẫu lá và rễ. Bảng dùng dấu tab để ngăn cột.',
      mechanism: 'Có thể làm bằng giấy: che hai cột, chép các nhãn còn thấy lên năm mẩu giấy, xếp những nhãn giống nhau cạnh nhau rồi đếm từng chồng. Shell làm đúng những việc đó trên từng dòng văn bản. Dấu | chuyển đầu ra chuẩn của lệnh bên trái làm đầu vào chuẩn cho lệnh bên phải.',
      question: 'Trong cột mô, nếu bỏ bước sort trước uniq -c, hai dòng “lá” cách nhau bởi một dòng “rễ” sẽ thế nào?',
      choices: ['Được cộng thành một nhóm lá', 'Xuất hiện trong các nhóm liên tiếp riêng', 'Bị uniq loại cả hai'],
      explanations: ['uniq chỉ đối chiếu những dòng kề nhau. Hãy tắt bước sắp xếp rồi xem nhãn lặp ở đầu ra.', 'Đúng. uniq -c đếm từng đoạn liên tiếp có cùng nhãn. Sắp xếp đưa mọi nhãn giống nhau về cùng một đoạn.', 'Tùy chọn -c giữ một dòng cho mỗi đoạn giống nhau và thêm số đếm. Nó không bỏ cả hai đoạn.'],
      correct: 1, source: ['The Carpentries · Pipes and Filters','https://swcarpentry.github.io/shell-novice/04-pipefilter.html']
    },
    fastq: {
      name: 'Đọc FASTQ và điểm Q',
      title: 'Một ký tự nhỏ cho biết gì về một base?',
      intro: 'Một đoạn đọc DNA giả lập dài tám base. Ghép từng base ở dòng 2 với ký tự cùng vị trí ở dòng 4. Nhấp vào một base và thử thay đổi độ tin cậy của riêng nó.',
      mechanism: 'Bản ghi FASTQ trong ví dụ có bốn dòng. Dòng @ đặt tên đoạn đọc, dòng 2 ghi các base, dòng + phân cách và dòng 4 mã hóa điểm chất lượng. Trong Phred+33, mã ký tự bằng Q cộng 33. Công thức p = 10^(−Q/10) biến Q thành xác suất dự đoán gọi sai tại vị trí đó. Tăng 10 điểm chia xác suất sai cho 10.',
      question: 'Ở Q30, nếu xét nhiều lần gọi base có cùng chất lượng và mô hình được hiệu chuẩn tốt, kỳ vọng nào hợp lý?',
      choices: ['Mỗi đoạn đọc chắc chắn sai một base', 'Khoảng 30% lần gọi sẽ sai', 'Trung bình khoảng 1 lỗi mỗi 1.000 lần gọi'],
      explanations: ['Q là ước tính ở từng vị trí. Số lỗi quan sát ở một đoạn đọc có thể khác giá trị trung bình.', 'Q30 tương ứng 10^(−3). Hãy đặt thanh trượt về 30 để xem dưới dạng phần trăm.', 'Đúng. Q30 cho p = 0,001. Giá trị này mô tả kỳ vọng trên nhiều lần gọi; một base cụ thể vẫn có thể đúng hoặc sai.'],
      correct: 2, source: ['Illumina · Quality scores','https://help.basespace.illumina.com/files-used-by-basespace/quality-scores']
    },
    design: {
      name: 'Nhìn ra nhiễu do lô',
      title: 'Chênh lệch đến từ ánh sáng hay ngày đo?',
      intro: 'Sáu cây độc lập được chia thành nhóm đối chứng và nhóm chiếu sáng. Bảng dưới mô phỏng giá trị biểu hiện trên cùng thang đo. Bạn sẽ thử hai cách xếp mẫu vào hai ngày đo.',
      mechanism: 'Mỗi phép so sánh cần một đối chứng phù hợp. Nếu mọi mẫu đối chứng ở ngày 1 và mọi mẫu chiếu sáng ở ngày 2, hai cột nhóm và ngày mang cùng thông tin. Một mức tăng có thể được giải thích bằng nhóm, ngày hoặc cả hai. Khi cả hai nhóm có mặt trong mỗi ngày, bạn có thể so hai nhóm ngay trong cùng ngày và mô hình hóa hiệu ứng lô.',
      question: 'Nếu nhóm đối chứng chỉ ở ngày 1 và nhóm chiếu sáng chỉ ở ngày 2, giải pháp nào giúp tách hai hiệu ứng?',
      choices: ['Thiết kế lại để mỗi ngày có mẫu của cả hai nhóm', 'Chỉ thêm một cột batch vào công thức phân tích', 'Đổi tên ngày đo thành lần lặp'],
      explanations: ['Đúng. Bố trí mẫu để có những so sánh trong cùng ngày tạo thêm thông tin mà mô hình cần. Hãy thử nút “Hai nhóm trong mỗi ngày”.','Khi ngày và nhóm trùng hoàn toàn, thêm cột vào công thức vẫn không cho phép ước lượng riêng hai hiệu ứng.','Đổi nhãn giữ nguyên cấu trúc thí nghiệm. Mẫu sinh học độc lập và lô kỹ thuật là hai khái niệm riêng.'],
      correct: 0, source: ['Bioconductor · DESeq2, mục “Model matrix not full rank”','https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html#model-matrix-not-full-rank']
    }
  };
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function button(label, action) {
    const b=el('button',label); b.type='button'; b.addEventListener('click',action); return b;
  }
  function table(head, body) {
    const t=el('table'), tr=el('tr'), h=el('thead'), b=el('tbody');
    for(const title of head){const cell=el('th',title);cell.scope='col';tr.append(cell);}
    h.append(tr);
    for(const row of body){const line=el('tr');for(const value of row)line.append(el('td',String(value)));b.append(line);}
    t.append(h,b);return t;
  }
  function field(title, control){const l=el('label',title+' ','fl-field');l.append(control);return l;}
  function sourceLink([name,href]){const a=el('a',name);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function shellLab(parent) {
    const inputRows=[['L01','leaf','A'],['R01','root','A'],['L02','leaf','B'],['R02','root','B'],['L03','leaf','B']];
    const data=el('div',undefined,'fl-source'), work=el('div',undefined,'fl-controls'), result=el('div',undefined,'fl-result');
    data.append(el('h4','samples.tsv'),table(['sample','tissue','batch'],inputRows),el('small','leaf = lá · root = rễ · batch = lô'));
    const column=el('select');
    for(const [v,title] of [['1','Mô · tissue'],['2','Lô · batch']]){
      const opt=el('option',title);opt.value=v;column.append(opt);
    }
    const ordered=el('input');ordered.type='checkbox';ordered.checked=true;
    work.append(field('Cột cần đếm',column),field('Sắp xếp trước khi đếm',ordered));
    const cmd=el('code'),cmdframe=el('pre',undefined,'fl-code'),out=el('pre'),why=el('p');
    cmdframe.append(cmd);result.append(cmdframe,el('h4','Đầu ra'),out,why);
    function update(){
      const index=Number(column.value), vals=inputRows.map(row=>row[index]);
      if(ordered.checked) vals.sort();
      const runs=[];for(const v of vals){
        if(runs.length && runs.at(-1).v===v)runs.at(-1).n++;
        else runs.push({v,n:1});
      }
      cmd.textContent='tail -n +2 samples.tsv | cut -f'+(index+1)+(ordered.checked?' | sort':'')+' | uniq -c';
      out.textContent=runs.map(({n,v})=>n+'  '+v).join('\n');
      why.textContent='tail bỏ hàng tiêu đề. Sau cut'+(ordered.checked?' và sort':'')+', dữ liệu trước uniq là '+vals.join(' → ')+'. Tổng các số đếm bằng '+vals.length+' dòng mẫu.';
    }
    column.onchange=ordered.onchange=update;update();
    parent.append(data,work,result);
  }
  function fastqLab(parent){
    const seq='ACTGGTCA', quality=[35,34,30,30,27,24,20,10];let pos=7;
    const data=el('div',undefined,'fl-source'), work=el('div',undefined,'fl-controls'), result=el('div',undefined,'fl-result');
    const record=el('pre'),strip=el('div',undefined,'fl-bases'), slider=el('input'),readout=el('output');
    slider.type='range';slider.min=0;slider.max=40;slider.step=1;
    data.append(el('h4','leaf-demo.fastq'),record);
    work.append(el('p','Chọn vị trí trên đoạn đọc'),strip,field('Điểm Phred của base đang chọn',slider),readout);
    const p=el('p');result.append(el('h4','Xác suất gọi sai dự đoán'),p);
    const controls=[...seq].map((c,i)=>{
      const b=button(c,()=>{pos=i;update();});
      b.setAttribute('aria-label','Vị trí '+(i+1)+', base '+c);strip.append(b);return b;
    });
    function update(){
      const q=quality[pos],error=10**(-q/10),ch=String.fromCharCode(q+33);
      record.textContent='@leaf-demo\n'+seq+'\n+\n'+quality.map(s=>String.fromCharCode(s+33)).join('');
      slider.value=q;readout.textContent='Vị trí '+(pos+1)+' · '+seq[pos]+' · Q'+q+' · ký tự '+ch;
      slider.setAttribute('aria-valuetext','Q'+q);
      controls.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===pos)));
      p.textContent=(error*100).toLocaleString('vi-VN',{maximumFractionDigits:4})+'% · trung bình khoảng 1 trong '+Math.round(1/error).toLocaleString('vi-VN')+' lần gọi ở mức chất lượng này. Dòng base vẫn là '+seq+'.';
    }
    slider.oninput=()=>{quality[pos]=Number(slider.value);update();};update();parent.append(data,work,result);
  }
  function designLab(parent){
    let mixed=false;
    const work=el('div',undefined,'fl-controls'), board=el('div',undefined,'fl-design'), result=el('div',undefined,'fl-result');
    const single=button('Mỗi nhóm một ngày',()=>{mixed=false;update();});
    const both=button('Hai nhóm trong mỗi ngày',()=>{mixed=true;update();});
    work.append(single,both);
    function update(){
      single.setAttribute('aria-pressed',String(!mixed));both.setAttribute('aria-pressed',String(mixed));
      const groups=['Đối chứng','Chiếu sáng'];
      const assignment=mixed?[1,2,1,2,1,2]:[1,1,1,2,2,2];
      const rows=assignment.map((day,i)=>({sample:'C'+(i+1),group:i<3?0:1,day,value:10+(i<3?0:4)+(day===2?20:0)}));
      const grid=el('div',undefined,'fl-matrix');grid.append(table(['Ngày đo',...groups], [1,2].map(day=>['Ngày '+day,...groups.map((_,g)=>rows.filter(r=>r.day===day&&r.group===g).map(r=>r.sample+' · '+r.value).join(', ')||'—')])));
      board.replaceChildren(el('h4','Mỗi ô ghi tên cây và giá trị mô phỏng'),grid);
      const means=groups.map((_,g)=>rows.filter(r=>r.group===g).reduce((sum,r)=>sum+r.value,0)/3);
      const fmt=x=>x.toLocaleString('vi-VN',{maximumFractionDigits:2});
      result.replaceChildren(el('h4','Đọc số liệu'),el('p','Trung bình chiếu sáng '+fmt(means[1])+' · đối chứng '+fmt(means[0])+'. Chênh lệch gộp là +'+fmt(means[1]-means[0])+'.'),el('p',mixed?'Trong ngày 1, chênh lệch là 14 − 10 = 4. Trong ngày 2, kết quả là 34 − 30 = 4. Hai nhóm có số mẫu mỗi ngày hơi lệch nên chênh lệch gộp còn chịu ảnh hưởng của ngày đo.':'Mỗi ngày chỉ có một nhóm. Từ sáu số đo này, riêng tác động của ánh sáng chưa xác định được.'));
    }
    update();parent.append(work,board,result);
  }
  const construct={shell:shellLab, fastq:fastqLab, design:designLab};
  const state=new WeakMap();
  function recommend(unit){
    if(unit.book==='rna'||unit.book==='case')return 'design';
    if(unit.book==='sh')return 'shell';
    const p=Number(unit.start);
    if((p>=241 && p<268)||(p>=921 && p<1007))return 'design';
    if((p>=354 && p<417)||(p>=558 && p<921))return 'fastq';
    return 'shell';
  }
  function render(host,context={}){
    if(!host)return;
    const unit=context.unit || context;
    const choice=Object.hasOwn(lessons,context.lab)?context.lab:recommend(unit);
    const key=[unit.book,unit.start,choice].join('|');
    if(state.get(host)===key && host.querySelector('.flow-labs'))return;
    state.set(host,key);
    const block=el('section',undefined,'flow-labs'),nav=el('div',undefined,'fl-nav'),panel=el('div',undefined,'fl-panel');
    const picker=el('select');for(const [v,l] of Object.entries(lessons)){const o=el('option',l.name);o.value=v;picker.append(o);}
    picker.value=choice;nav.append(field('Mô phỏng',picker));block.append(nav,panel);host.replaceChildren(block);
    function show(){
      const lab=lessons[picker.value], work=el('div',undefined,'fl-work');
      construct[picker.value](work);
      const explanation=el('details'), quiz=el('details'), choices=el('div',undefined,'fl-answers'), feedback=el('p',undefined,'fl-feedback');
      explanation.append(el('summary','Giải thích cơ chế'),el('p',lab.mechanism));feedback.setAttribute('role','status');
      for(const [i,answer] of lab.choices.entries()){
        const b=button(answer,()=>{
          for(const a of choices.children)a.setAttribute('aria-pressed',String(a===b));
          feedback.textContent=lab.explanations[i];
        });
        b.setAttribute('aria-pressed','false');choices.append(b);
      }
      quiz.append(el('summary','Tự kiểm tra'),el('p',lab.question),choices,feedback);
      const refs=el('p',undefined,'fl-refs');refs.append(sourceLink(lab.source));
      panel.replaceChildren(el('h3',lab.title),el('p',lab.intro),work,explanation,quiz,refs);
    }
    picker.onchange=show;show();
  }
  window.BioLabs={render};
  window.FlowLabs={mount:render};
})();

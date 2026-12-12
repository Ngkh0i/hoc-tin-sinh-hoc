const geneCase = {
  id: 'bcl2l1',
  title: 'Ba bản phiên mã của BCL2L1',
  english: 'RefSeq · Homo sapiens',
  course: 'Sinh học phân tử và Di truyền',
  question: 'Ba mã RNA khác nhau có nhất thiết tạo ra ba dạng protein khác nhau?',
  why: 'Đối chiếu ba bản ghi thật của cùng một gene. Hãy dự đoán kết quả trước khi mở tên sản phẩm được chú giải.',
  sections: [
    {title:'Cách đọc một bản ghi', text:'BCL2L1 là tên gene ở người, mang Gene ID 598. RefSeq cấp một mã NM_ cho mỗi bản mRNA trong bảng dưới đây. Phần sau dấu chấm là phiên bản trình tự. Số 1, 2, 3 ở đây do RefSeq đặt cho các bản phiên mã, không phải số thứ tự exon.'},
    {title:'Nhìn vào phần thay đổi', text:'CDS là phần mang thông tin mã hóa chuỗi amino acid. Cùng một thay đổi về độ dài RNA có thể nằm ở vùng không dịch mã hoặc bên trong CDS. Vì vậy, hãy xem phần nào khác trước khi so tên protein. Đối chiếu từng cặp với bản 1 làm mốc.'},
    {title:'Từ chú giải đến kết luận', text:'Tên sản phẩm trong RefSeq cho biết bản ghi mã hóa dạng protein nào. Muốn biết trong một mẫu cụ thể có bao nhiêu protein, ta cần bằng chứng về protein trong chính mẫu ấy. Ngay cả khi hai bản mã hóa cùng một chuỗi, khác biệt ở UTR vẫn có thể liên quan đến sự điều hòa dịch mã.'}
  ],
  terms: [['RefSeq','Bộ bản ghi tham chiếu do NCBI duy trì.'],['Isoform','Một dạng sản phẩm của gene. Cần nói rõ đang so các dạng RNA hay protein.'],['5′ UTR','Vùng ở đầu 5′ của mRNA nằm trước vùng dịch mã.']],
  check:{
    question:'Bản 3 khác bản 1 ở 5′ UTR. Với cặp BCL2L1 này, kết luận nào phù hợp với RefSeq?',
    choices:['Chắc chắn bản 3 tạo ít protein hơn.', 'Cả hai mã hóa Bcl-xL, còn lượng protein trong mẫu cần bằng chứng riêng.', 'Mã NM_ khác nhau nên chuỗi amino acid cũng phải khác.'],
    correct:1,
    feedback:['Chưa có phép đo trên mẫu. Hãy tách điều có thể suy ra từ bản ghi với lượng sản phẩm thực tế.','Đúng. Cùng dạng Bcl-xL vẫn có thể đi kèm mức dịch mã khác nhau.','Mỗi bản RNA có mã riêng. Cùng vùng mã hóa vẫn có thể đi kèm hai UTR khác nhau.'],
    hints:['Tách câu hỏi về loại protein khỏi câu hỏi về lượng.','So vùng thay đổi với ranh giới của CDS.','Ở cặp này, phần khác thuộc 5′ UTR. Phần mã hóa tạo cùng một chuỗi.']
  },
  transfer:{
    question:'Với gene giả định M, hai bản ghi NP_ có mã khác nhau và cùng chiều dài 210 amino acid. Làm sao biết hai chuỗi có giống hệt nhau?',
    choices:['Dựa vào hai mã khác nhau để kết luận chuỗi khác nhau.', 'Dựa vào cùng chiều dài để kết luận hai chuỗi giống nhau.', 'Đối chiếu từng amino acid trên toàn bộ hai chuỗi ở đúng phiên bản.'],
    correct:2,
    feedback:['Mã định danh phân biệt hai bản ghi. Hai bản ghi vẫn có thể chứa cùng chuỗi.','Hai chuỗi dài bằng nhau vẫn có thể khác ở một vị trí.','Đúng. Chỉ khi thứ tự và loại amino acid trùng khớp ở mọi vị trí, ta mới kết luận hai chuỗi giống hệt nhau.'],
    hints:['Phân biệt tên bản ghi với nội dung trong đó.','Có thể thay một amino acid mà vẫn giữ nguyên độ dài.','Để kiểm tra tính giống hệt, cần biết loại amino acid ở từng vị trí và thứ tự của chúng.']
  },
  next:'Quay lại RNA-Seq by Example §2.4–2.5 và tự chỉ ra một vùng dùng chung giữa các bản phiên mã.',
  sources:[
    {title:'NCBI Gene 598 · BCL2L1',href:'https://www.ncbi.nlm.nih.gov/gene/598/',note:'Tra mục NCBI Reference Sequences, đối chiếu tên bản và protein.'},
    {title:'Learn Genomics · Alternative Splicing',href:'https://learngenomics.dev/docs/advanced-topics/alternative-splicing/',note:'So với GENCODE. Đối chiếu cấu trúc trước khi ghép các mã giữa hai hệ chú giải.'},
    {title:'RNA-Seq by Example · tr. 15',href:'hoc-biostar.html#rna-15',note:'Đọc lại §2.4–2.5 sau khi kiểm tra bảng.'}
  ]
};

function mountGeneFigure(host, id) {
  if (id === 'transcript') {
    host.innerHTML = `<figure class="plate">
      <div class="plateTop"><strong>Từ gene đến protein</strong><button data-label aria-pressed="true">Ẩn nhãn</button></div>
      <div class="geneSketch">
        <div class="trackName">DNA · đoạn có ba exon</div>
        <div class="strand"><i></i><b>Exon 1</b><i></i><b>Exon 2</b><i></i><b>Exon 3</b><i></i></div>
        <div class="connector"><span>Phiên mã và xử lý RNA</span></div>
        <div class="trackName">mRNA trưởng thành</div>
        <div class="mrna"><span>5′</span>
          <button data-region="0" aria-label="Vùng bên trái" aria-pressed="false"><b>5′ UTR</b></button>
          <button data-region="1" aria-label="Vùng ở giữa" aria-pressed="true"><b>CDS</b></button>
          <button data-region="2" aria-label="Vùng bên phải" aria-pressed="false"><b>3′ UTR</b></button>
          <span>3′</span></div>
        <div class="connector"><span>Dịch mã</span></div>
        <div class="protein" aria-label="Chuỗi amino acid">${'<i></i>'.repeat(12)}</div>
      </div>
      <p role="status"></p>
      <figcaption>Chọn một vùng trên mRNA để giải thích. Sơ đồ giản lược của một gene nhân thực mã hóa protein, không theo tỉ lệ.</figcaption>
    </figure>`;
    const explanation = [
      '5′ UTR nằm trước vùng mã hóa. Đoạn này có mặt trong RNA trưởng thành và có thể tham gia điều hòa dịch mã.',
      'CDS là vùng mã hóa. Ở ví dụ này, nó bắt đầu trong exon đầu và kết thúc trong exon cuối. Một exon có thể chứa cả phần được dịch mã và phần UTR.',
      '3′ UTR nằm sau bộ ba kết thúc. Vùng này có thể liên quan đến độ bền và vị trí của mRNA.'
    ];
    const caption = host.querySelector('[role=status]');
    const sketch = host.querySelector('.geneSketch');
    const buttons = host.querySelectorAll('[data-region]');
    const toggle = host.querySelector('[data-label]');
    caption.textContent = explanation[1];
    toggle.onclick = () => {
      const hide = sketch.classList.toggle('masked');
      toggle.setAttribute('aria-pressed', String(!hide));
      toggle.textContent = hide ? 'Hiện nhãn' : 'Ẩn nhãn';
      caption.textContent = hide ? 'Hãy tìm vùng mã hóa trên mRNA, sau đó chọn để kiểm tra.' : explanation[1];
      buttons.forEach(b => b.setAttribute('aria-pressed','false'));
    };
    buttons.forEach(button => button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      caption.textContent = explanation[button.dataset.region];
    });
    return;
  }
  if (id === 'splicing') {
    host.innerHTML = `<figure class="plate">
      <div class="plateTop"><strong>Hai bản phiên mã, một đoạn đọc</strong></div>
      <div class="isoform">
        <div><span>A</span><b>E1</b><i></i><b>E2</b><i></i><b>E3</b></div>
        <div><span>B</span><b>E1</b><i class="skipExon"></i><b>E3</b></div>
      </div>
      <p>Đoạn đọc nằm ở đâu?</p>
      <div class="choices compact"><button>Trong E1</button><button>Trong E2</button><button>Qua nối E1–E3</button></div>
      <p role="status">Chọn vị trí để xem bản nào phù hợp với đoạn đọc.</p>
      <figcaption>Mô hình bỏ qua exon. Các hộp đặt theo tọa độ của gene. Chỉ xét hai bản trong hình, giả định các exon có trình tự phân biệt được.</figcaption>
      <a href="https://link.springer.com/article/10.1186/s13046-020-01798-2#Fig1" target="_blank" rel="noopener">So với giữ intron · Liu và cộng sự, hình 1a–b ↗</a>
    </figure>`;
    const parts = host.querySelectorAll('.isoform b,.skipExon');
    const choices = host.querySelectorAll('button');
    choices.forEach((button, index) => button.onclick = () => {
      choices.forEach(b => b.setAttribute('aria-pressed',String(b === button)));
      parts.forEach((part,i) => part.classList.toggle('signal',[[0,3],[1],[4]][index].includes(i)));
      host.querySelector('[role=status]').textContent = [
        'Cả A và B đều có E1. Chỉ với đoạn đọc này, ta chưa phân biệt được hai bản.',
        'Trong cặp này, chỉ A chứa E2. Đoạn đọc đặc hiệu cho E2 ủng hộ A.',
        'B nối trực tiếp E1 với E3. Một đoạn đọc vắt qua chỗ nối đặc hiệu này ủng hộ B.'
      ][index];
    });
    return;
  }
  if (id !== 'bcl2l1') return;
  const records = [
    ['1','NM_138578.3','Bản đối chiếu','NP_612815.1','Bcl-xL'],
    ['3','NM_001317919.2','Khác ở 5′ UTR','NP_001304848.1','Bcl-xL'],
    ['2','NM_001191.4','Khác vị trí cắt nối trong CDS','NP_001182.1','Bcl-xS']
  ];
  host.innerHTML = `<figure class="plate records">
    <div class="plateTop"><strong>NCBI RefSeq · Gene 598</strong></div>
    <div class="scroll"><table><thead><tr><th>Bản</th><th>RNA</th><th>So với bản 1</th><th>Sản phẩm</th></tr></thead>
    <tbody>${records.map(([v,rna,detail,protein,name],i) => `<tr>
    <th scope="row">${v}</th><td><a href="https://www.ncbi.nlm.nih.gov/nuccore/${rna}" target="_blank" rel="noopener">${rna}</a></td>
    <td>${detail}</td><td>${i ? `<button aria-label="Xem sản phẩm bản ${v}">Xem</button>` : ''}
    <span ${i ? 'hidden' : ''}><strong>${name}</strong><br><a href="https://www.ncbi.nlm.nih.gov/protein/${protein}" target="_blank" rel="noopener">${protein}</a></span></td></tr>`).join('')}</tbody></table></div>
    <p role="status">Mở từng sản phẩm sau khi dự đoán. So tên dạng protein và mã bản ghi.</p>
    <figcaption>Ba bản được chọn từ NCBI Gene · Homo sapiens · đối chiếu 12/12/2026. Số thứ tự theo RefSeq.</figcaption>
  </figure>`;
  host.querySelectorAll('button').forEach((button,i) => button.onclick = () => {
    button.hidden = true;
    button.nextElementSibling.hidden = false;
    button.nextElementSibling.querySelector('a').focus({preventScroll:true});
    host.querySelector('[role=status]').textContent = i === 0
      ? 'Bản 3 cũng mã hóa Bcl-xL. Hai mã truy cập protein khác nhau vẫn có thể đại diện cùng một chuỗi.'
      : 'Bản 2 dùng vị trí cắt nối khác trong vùng mã hóa và tạo dạng Bcl-xS ngắn hơn.';
  });
}

const nenDinhLuong = [
  {
    id: 'replicate',
    title: 'Đơn vị quan sát, mẫu lặp và lô đo',
    english: 'Experimental unit · Replicate · Batch effect',
    course: 'Thống kê sinh học',
    question: 'Có 12 kết quả đo trong bảng. Bạn có bao nhiêu bằng chứng độc lập?',
    why: 'Số lần đo và số cá thể trả lời hai câu hỏi khác nhau. Phân biệt chúng giúp bạn đọc đúng cỡ mẫu và hiểu vì sao một khác biệt rất rõ trên biểu đồ đôi khi vẫn khó giải thích.',
    sections: [
      {
        title: 'Hãy lần từ một dòng dữ liệu về nguồn gốc của nó',
        text: 'Giả sử bạn muốn so sánh hàm lượng sắc tố lá giữa hai giống cây. Mỗi giống có ba cây trồng độc lập. Mỗi cây cho một mẫu lá và mỗi mẫu được đo hai lần. Bảng có 2 × 3 × 2 = 12 kết quả. Nếu câu hỏi là các cây cùng giống khác nhau đến mức nào, bạn có ba cây mỗi giống. Lần đo thứ hai giúp xem phép đo trên cùng mẫu có ổn định hay không.'
      },
      {
        title: 'Biến thiên đến từ đâu?',
        text: 'Các lần lặp sinh học cho thấy mức khác biệt giữa những đơn vị sinh học độc lập. Các lần lặp kỹ thuật cho thấy độ dao động khi đo lại cùng vật liệu. Nếu tính hai lần đo cùng một mẫu như hai cây độc lập, ta mắc lỗi lặp giả. Độ chính xác của ước lượng có thể bị thổi phồng. Hãy giữ mã cây, mã mẫu và mã lần đo để nhìn thấy quan hệ này.'
      },
      {
        title: 'Cùng một cây trước và sau',
        text: 'Ba cây có số đo trước lần lượt là 10, 20, 30 và sau là 12, 22, 32, theo cùng thứ tự. Mỗi cây đều tăng 2 đơn vị. Khi so sánh ghép cặp, ta giữ mã cây để tính ba chênh lệch. Nếu xóa mã ấy, ta khó nhận ra thay đổi nhỏ nhưng nhất quán giữa những cây có giá trị ban đầu rất khác nhau.'
      },
      {
        title: 'Khi giống cây trùng với ngày đo',
        text: 'Nếu toàn bộ giống A được đo thứ Hai và toàn bộ giống B được đo thứ Ba, chênh lệch có thể do giống, ngày đo hoặc cả hai. Hai yếu tố trùng hoàn toàn nên riêng bảng này chưa đủ để tách chúng. Nếu cả hai giống đều có mặt trong mỗi ngày đo, ta có thể so sánh A với B ngay trong từng ngày rồi xem kết quả có nhất quán giữa các ngày hay không.'
      }
    ],
    terms: [
      ['Experimental unit', 'Đơn vị được phân vào điều kiện thí nghiệm một cách độc lập. Có thể là cả chậu nếu điều kiện được áp dụng theo chậu.'],
      ['Biological replicate', 'Lần lặp trên một đơn vị sinh học độc lập, phù hợp với câu hỏi nghiên cứu.'],
      ['Technical replicate', 'Lần đo hoặc xử lý lặp trên cùng vật liệu để đánh giá biến thiên kỹ thuật.'],
      ['Batch effect', 'Sai khác có hệ thống liên quan đến lô xử lý, ngày đo hoặc thiết bị.'],
      ['Confounding', 'Tình trạng các yếu tố đan xen khiến việc quy khác biệt cho một yếu tố trở nên khó khăn.']
    ],
    check: {
      question: 'Mỗi nhóm có bốn cây độc lập. Mỗi cây cho một mẫu được đo ba lần. Muốn suy luận về khác biệt giữa các cây, cỡ mẫu sinh học mỗi nhóm là bao nhiêu?',
      choices: ['3', '4', '12'],
      correct: 1,
      feedback: [
        'Ba là số lần đo lại trên mỗi mẫu. Hãy đếm các cây khác nhau trong một nhóm.',
        'Đúng. Bốn cây là bốn đơn vị sinh học độc lập. Mỗi cây đóng góp ba số đo có chung nguồn gốc.',
        'Mười hai là số dòng kết quả. Coi cả mười hai dòng độc lập sẽ tạo ra lặp giả.'
      ],
      hints: [
        'Câu hỏi quan tâm đến sự khác nhau giữa những đối tượng nào?',
        'Thử thêm cột mã cây bên cạnh cột kết quả đo.',
        'Gom các hàng trùng mã cây, rồi đếm số mã khác nhau trong một nhóm.'
      ]
    },
    transfer: {
      question: 'Tám người nhóm A đều được đo trên máy 1. Tám người nhóm B đều được đo trên máy 2. Chỉ từ bảng này, bạn có thể phát biểu điều gì?',
      choices: [
        'Mọi khác biệt đều do nhóm vì cỡ mẫu hai nhóm bằng nhau.',
        'Thêm hai cột nhóm và máy vào mô hình sẽ tách được hai ảnh hưởng.',
        'Có thể mô tả chênh lệch quan sát được, nhưng chưa tách được ảnh hưởng của máy và nhóm.'
      ],
      correct: 2,
      feedback: [
        'Cỡ mẫu bằng nhau giúp cân bằng số người. Việc chỉ dùng một máy riêng cho từng nhóm vẫn khiến hai ảnh hưởng trùng nhau.',
        'Biết nhóm là biết ngay máy. Hai cột mã hóa cùng một phân chia nên dữ liệu chưa cho phép ước lượng riêng hai ảnh hưởng.',
        'Đúng. Cần thêm thông tin để tách các ảnh hưởng, chẳng hạn dữ liệu của cả hai nhóm trên cùng máy.'
      ],
      hints: [
        'Hãy phân biệt mô tả điều đã thấy với giải thích nguyên nhân.',
        'Có thể giữ nguyên máy để so sánh hai nhóm trong dữ liệu này không?',
        'Hãy thử giải thích cùng một chênh lệch bằng hai giả thuyết, một về máy và một về nhóm.'
      ]
    },
    next: 'Mở bảng mẫu RNA-seq, chỉ ra đơn vị sinh học, các lần đo chung nguồn và yếu tố có thể gây nhiễu trước khi đọc kết quả thống kê.',
    sources: [
      { title: 'Biostar Handbook · Ch. 24, tr. 243–245', href: 'hoc-biostar.html#hb-243', note: 'So sánh dao động giữa các lần lặp với chênh lệch giữa các nhóm.' },
      { title: 'RNA-Seq by Example · §2.7–2.8, tr. 17', href: 'hoc-biostar.html#rna-17', note: 'Đọc lại câu hỏi về số mẫu lặp sau khi xác định đúng đơn vị độc lập.' },
      { title: 'Holmes & Huber · Modern Statistics for Modern Biology, ch. 13', href: 'https://www.huber.embl.de/msmb/13-chap.html', note: 'Mục 13.3.2 về hai loại mẫu lặp và mục 13.4.1 về yếu tố gây nhiễu.' },
      { title: 'Yu và cộng sự, Genome Biology (2023) · Hình 1a', href: 'https://link.springer.com/article/10.1186/s13059-023-03047-z#Fig1', note: 'Đối chiếu cách phân bố các nhóm giữa các lô trong hai thiết kế.' }
    ]
  },
  {
    id: 'phred',
    title: 'Xác suất sai và thang điểm Phred',
    english: 'Error probability · Phred quality score',
    course: 'Xác suất và thống kê',
    question: 'Điểm chất lượng tăng từ Q20 lên Q30 thì xác suất đọc sai thay đổi bao nhiêu lần?',
    why: 'Mỗi ký tự chất lượng trong bản ghi FASTQ gắn với một vị trí. Đọc được thang điểm giúp bạn chuyển một ký tự thành ước lượng sai số có ý nghĩa.',
    sections: [
      {
        title: 'Ghép hai dòng theo từng vị trí',
        text: 'Trong một bản ghi FASTQ bốn dòng thông dụng, dòng 2 chứa các base được gọi và dòng 4 chứa ký tự chất lượng tương ứng. Ví dụ minh họa, nếu dòng 2 là ACG và dòng 4 là 5?I, ký tự ? mô tả độ tin cậy của C ở giữa. Dấu hỏi ở đây là một mã có giá trị số xác định.'
      },
      {
        title: 'Từ ký tự đến xác suất sai',
        text: 'Với cách mã hóa Phred+33, lấy mã ASCII của ký tự trừ 33 để được Q. Dấu ? có mã 63, vậy Q = 30. Thang Phred được định nghĩa bằng Q = −10 × log₁₀(p), với p là xác suất ước tính gọi sai base. Đổi ngược lại, p = 10^(−Q/10). Tại Q30, p = 10⁻³ = 0,001 = 0,1%.'
      },
      {
        title: 'Mỗi 10 điểm là một bậc mười',
        text: 'Trong ví dụ trên, ba ký tự 5, ? và I có mã ASCII lần lượt là 53, 63 và 73. Chúng tương ứng với Q20, Q30 và Q40. Xác suất sai lần lượt là 1%, 0,1% và 0,01%. Tăng 10 điểm làm xác suất sai giảm 10 lần. Tăng 20 điểm làm xác suất sai giảm 100 lần.'
      },
      {
        title: 'Từ một base sang nhiều vị trí',
        text: 'Giả sử 100 vị trí đều có Q30 và xác suất được ước lượng tốt. Số lỗi kỳ vọng là 100 × 0,001 = 0,1. Nếu thêm giả định các lỗi độc lập, xác suất cả 100 vị trí đều đúng là 0,999¹⁰⁰ ≈ 90,5%. Hai đại lượng này trả lời hai câu hỏi khác nhau. Chất lượng gọi base cũng chưa cho biết mẫu có được ghi đúng nhãn hay không.'
      }
    ],
    terms: [
      ['Base call', 'Kết quả xác định nucleotide ở một vị trí từ tín hiệu đo.'],
      ['Phred+33', 'Quy ước lưu điểm Q bằng ký tự có mã ASCII bằng Q cộng 33. Phải biết quy ước mã hóa của tệp đang đọc.'],
      ['Logarithm', 'Logarit cơ số 10 của một số dương cho biết số mũ cần đặt lên 10 để thu được số đó.'],
      ['Expected errors', 'Số lỗi kỳ vọng, tính bằng tổng các xác suất sai của những vị trí đang xét.']
    ],
    check: {
      question: 'Một vị trí có Q20, vị trí kia có Q30. Tỉ số xác suất sai p(Q20) / p(Q30) bằng bao nhiêu?',
      choices: ['1,5', '100', '10'],
      correct: 2,
      feedback: [
        'Đây là tỉ số 30/20 của hai điểm Q. Xác suất sai liên hệ theo thang logarit.',
        'Hệ số 100 ứng với chênh lệch 20 điểm Q. Ở đây hai điểm cách nhau 10.',
        'Đúng. Với Q20 và Q30, xác suất sai tương ứng là 0,01 và 0,001. Lấy số đầu chia số sau được 10.'
      ],
      hints: [
        'Ta đang so sánh xác suất sai tại từng vị trí.',
        'Dùng p = 10^(−Q/10) cho từng giá trị.',
        'Đổi Q20 thành 10⁻² và Q30 thành 10⁻³ rồi lấy tỉ số.'
      ]
    },
    transfer: {
      question: 'Một đoạn giả định có 50 vị trí Q20 và 50 vị trí Q30. Nếu các điểm được hiệu chuẩn tốt, số lỗi kỳ vọng trên cả đoạn là bao nhiêu?',
      choices: ['0,55 lỗi', '0,10 lỗi', '0,32 lỗi'],
      correct: 0,
      feedback: [
        'Đúng. Cộng 50 × 0,01 và 50 × 0,001 được 0,55. Đây là trung bình dự kiến trên nhiều đoạn tương tự.',
        'Kết quả này coi cả 100 vị trí đều đạt Q30. Một nửa số vị trí có xác suất sai cao hơn.',
        'Lấy trung bình Q rồi đổi ngược thành xác suất cho kết quả xấp xỉ 0,32. Vì thang Q là logarit, cần đổi từng nhóm về xác suất trước khi cộng.'
      ],
      hints: [
        'Tách 100 vị trí thành hai nhóm đồng mức chất lượng.',
        'Mỗi nhóm đóng góp số vị trí nhân với xác suất sai tại một vị trí.',
        'Nhóm Q20 đóng góp 0,50 lỗi kỳ vọng. Tính thêm phần của nhóm Q30.'
      ]
    },
    next: 'Trở lại bản ghi FASTQ, chọn một ký tự chất lượng rồi giải thích vị trí tương ứng, điểm Q và xác suất sai trước khi xem biểu đồ tổng hợp.',
    sources: [
      { title: 'Biostar Handbook · §39.1–39.2, tr. 367–369', href: 'hoc-biostar.html#hb-367', note: 'Nhận diện bốn dòng của bản ghi FASTQ và ý nghĩa dòng chất lượng.' },
      { title: 'Biostar Handbook · §39.5, tr. 371', href: 'hoc-biostar.html#hb-371', note: 'Đối chiếu định nghĩa điểm Phred với ví dụ tính tay.' },
      { title: 'Learn Genomics · FASTQ Files', href: 'https://learngenomics.dev/docs/genomic-file-formats/FASTQ-files/', note: 'Quan sát cách thông tin trình tự và ký tự chất lượng đi thành cặp.' },
      { title: 'Illumina · Quality Scores for Next-Generation Sequencing', href: 'https://support.illumina.com/content/dam/illumina-marketing/documents/products/technotes/technote_Q-Scores.pdf', note: 'Bảng 1 đối chiếu điểm Q và xác suất gọi sai một base.' }
    ]
  },
  {
    id: 'normalization',
    title: 'Số đếm, mẫu số và chuẩn hóa',
    english: 'Counts · Library size · Normalization',
    course: 'Thống kê ứng dụng',
    question: 'Một gene có 100 lượt đếm ở mẫu A và 200 ở mẫu B. Lượng RNA có tăng gấp đôi?',
    why: 'Số đếm chịu ảnh hưởng của lượng dữ liệu thu được và thành phần RNA trong từng mẫu. Xác định mẫu số là bước đầu để so sánh đúng đại lượng.',
    sections: [
      {
        title: 'Hãy hỏi 100 trên tổng số bao nhiêu',
        text: 'Hãy hình dung bạn rút ngẫu nhiên các viên bi từ hai túi có nhiều màu. Nếu số lần rút từ túi B gấp đôi, bạn có thể thấy số bi xanh gấp đôi dù tỉ lệ bi xanh trong hai túi giống nhau. Với RNA-seq, số đếm của một gene cũng phụ thuộc vào tổng số đơn vị đã được đếm trong thư viện.'
      },
      {
        title: 'Đưa hai số đếm về cùng một triệu',
        text: 'Trong ví dụ giả định, mỗi mảnh được gán cho một gene và tổng các số đếm là quy mô thư viện. CPM = số đếm của gene / tổng số đếm của mẫu × 1.000.000. Mẫu A có 100 trên 2 triệu, được 50 CPM. Mẫu B có 200 trên 4 triệu, cũng được 50 CPM. Gene này chiếm cùng tỉ lệ trong hai bảng đếm. Số phân tử RNA tuyệt đối trên mỗi tế bào vẫn chưa biết.'
      },
      {
        title: 'Nếu một thành phần bỗng chiếm phần lớn',
        text: 'Xét mô hình hai hỗn hợp RNA. Gene X đều có 100 phân tử. Tổng RNA được xét là 1.000 phân tử ở hỗn hợp đầu và 2.000 ở hỗn hợp sau do một gene khác tăng mạnh. Tỉ phần của X giảm từ 10% xuống 5% dù lượng X giữ nguyên. Vì vậy, phép chia cho tổng thư viện có thể tạo ấn tượng sai về mức thay đổi tuyệt đối.'
      },
      {
        title: 'Chọn thước đo theo câu hỏi',
        text: 'CPM hữu ích khi minh họa ảnh hưởng của tổng số đếm. Khi so các transcript dài ngắn khác nhau, TPM còn xét độ dài hiệu dụng trước khi quy về một triệu. Khi phân tích biểu hiện khác biệt, các cách như TMM hoặc trung vị tỉ số ước lượng hệ số giữa các mẫu từ nhiều gene. Cần xem liệu dữ liệu có đủ gene làm mốc tương đối ổn định và đọc đúng yêu cầu đầu vào của mô hình.'
      }
    ],
    terms: [
      ['Count', 'Số đơn vị được gán cho một đặc trưng như gene theo quy tắc đếm đã chọn.'],
      ['Library size', 'Quy mô thư viện. Khi đọc bảng, hãy kiểm tra tác giả dùng tổng lượt đọc, tổng mảnh hay tổng số đếm được gán.'],
      ['CPM', 'Counts per million, số đếm quy về một triệu đơn vị theo mẫu số đã xác định.'],
      ['TPM', 'Transcripts per million, đại lượng tương đối có điều chỉnh theo độ dài rồi quy đổi về tổng một triệu.'],
      ['Composition bias', 'Sai lệch do thành phần. Một vài RNA quá dồi dào có thể làm thay đổi tỉ phần quan sát của nhiều RNA khác.']
    ],
    check: {
      question: 'Với cùng quy tắc đếm, gene X có 90 lượt trên 3 triệu ở A và 120 lượt trên 6 triệu ở B. Dòng nào mô tả đúng?',
      choices: [
        'A có 30 CPM, B có 20 CPM. Tỉ phần của X ở B thấp hơn.',
        'B có tỉ phần X cao hơn vì 120 lớn hơn 90.',
        'A và B có cùng CPM vì cả hai đều có hàng triệu lượt đếm.'
      ],
      correct: 0,
      feedback: [
        'Đúng. Chia 90 cho 3 và 120 cho 6 được 30 và 20 CPM. Đây là so sánh tỉ phần trong hai thư viện.',
        'Tổng số đếm của B gấp đôi A. Mức tăng từ 90 lên 120 chưa bù được thay đổi ở mẫu số.',
        'Đơn vị triệu chỉ giúp viết gọn. Tổng số đếm ở hai mẫu khác nhau nên phải tính riêng từng tỉ lệ.'
      ],
      hints: [
        'Câu hỏi yêu cầu so sánh tỉ phần của cùng một gene.',
        'Ghi số đếm gene ở tử số, quy mô từng thư viện ở mẫu số.',
        'Vì mẫu số đã viết theo triệu, chỉ cần so sánh 90/3 với 120/6.'
      ]
    },
    transfer: {
      question: 'Trong một mô hình lý tưởng, số phân tử của mọi RNA trong mỗi tế bào đều tăng gấp đôi. Các điều kiện thu nhận giữ nguyên và hai thư viện có cùng tổng lượt đếm. Bạn dự đoán gì về CPM?',
      choices: [
        'CPM của mọi gene đều tăng gấp đôi.',
        'CPM kỳ vọng của từng gene giữ nguyên vì các tỉ phần giữ nguyên.',
        'CPM giữ nguyên chứng minh lượng RNA tuyệt đối không đổi.'
      ],
      correct: 1,
      feedback: [
        'Nếu mọi CPM cùng tăng gấp đôi, tổng CPM cũng phải tăng gấp đôi. Với cách tính này, tổng luôn là một triệu.',
        'Đúng. Tử và mẫu trong tỉ phần RNA cùng nhân hai. Muốn biết lượng tuyệt đối trên mỗi tế bào cần thêm thông tin độc lập.',
        'Cùng một tỉ phần có thể xuất phát từ hai lượng tuyệt đối khác nhau. Đây chính là trường hợp đề bài mô tả.'
      ],
      hints: [
        'Tách lượng RNA tuyệt đối khỏi tỉ phần của gene trong hỗn hợp.',
        'Giả sử một RNA chiếm 10 trong 100 phân tử lúc đầu.',
        'So sánh 10/100 với 20/200 trước khi quy ra một triệu.'
      ]
    },
    next: 'Mở phần chuẩn hóa của RNA-Seq by Example. Với mỗi đại lượng, ghi rõ quy tắc đếm, mẫu số và câu hỏi mà đại lượng đó có thể trả lời.',
    sources: [
      { title: 'RNA-Seq by Example · §3.3–3.9, tr. 24–26', href: 'hoc-biostar.html#rna-24', note: 'Đối chiếu quy mô thư viện, độ dài hiệu dụng và các hệ số chuẩn hóa.' },
      { title: 'RNA-Seq by Example · §3.14–3.18, tr. 29–32', href: 'hoc-biostar.html#rna-29', note: 'So sánh các đơn vị CPM, RPKM, FPKM và TPM.' },
      { title: 'Akalin · Computational Genomics with R, ch. 8', href: 'https://compgenomr.github.io/book/08-rna-seq-analysis.html', note: 'Mục 8.3.4–8.3.5 giải thích và minh họa các cách chuẩn hóa trong mẫu.' },
      { title: 'Robinson & Oshlack, Genome Biology (2010)', href: 'https://link.springer.com/article/10.1186/gb-2010-11-3-r25', note: 'Xem ví dụ giả định về thành phần RNA và động cơ xây dựng phương pháp TMM.' }
    ]
  },
  {
    id: 'fdr',
    title: 'Độ lớn hiệu ứng và nhiều phép kiểm định',
    english: 'Log₂ fold change · Adjusted p-value · False discovery rate',
    course: 'Thống kê ứng dụng',
    question: 'Trong bảng kết quả hàng nghìn gene, cột nào cho biết thay đổi lớn đến đâu và cột nào giúp chọn danh sách đáng xem xét?',
    why: 'Một thay đổi lớn có thể đi kèm nhiều bất định. Một thay đổi nhỏ cũng có thể được ước lượng rất chính xác. Đọc cả hai khía cạnh giúp bạn viết kết luận vừa sức với dữ liệu.',
    sections: [
      {
        title: 'Đặt nhóm tham chiếu trước khi đọc dấu',
        text: 'Giả sử so B với A và hai mức biểu hiện đã có cùng thang đo. Gene X có mức 20 ở A, 80 ở B. Tỉ số B/A bằng 4 nên log₂FC = log₂(4) = 2. Nếu đổi chiều so sánh, A/B bằng 1/4 và log₂FC = −2. Dấu cho biết hướng. Mỗi một đơn vị trên thang log₂ tương ứng với hệ số hai.'
      },
      {
        title: 'Một giá trị p đang trả lời điều gì?',
        text: 'Giả sử giả thuyết không và các điều kiện của mô hình đều đúng. Giá trị p là xác suất thu được thống kê kiểm định cực đoan ít nhất như giá trị đã quan sát, theo phép kiểm định đã chọn. Chẳng hạn, p = 0,02 cho biết một mức độ bất thường của dữ liệu theo giả thuyết đó. Muốn biết mức thay đổi sinh học, hãy đọc ước lượng hiệu ứng và khoảng tin cậy khi có.'
      },
      {
        title: 'Từ một phép thử đến cả danh sách',
        text: 'Hãy tưởng tượng 1.000 gene đều thực sự không đổi. Nếu các giá trị p dưới giả thuyết không phân bố đều, dùng ngưỡng p thô 0,05 sẽ cho trung bình 50 kết quả dương tính giả. FDR là kỳ vọng của tỉ lệ phát hiện sai trong số phát hiện được chọn, quy ước tỉ lệ bằng 0 khi danh sách rỗng. Đây là đặc tính của cách chọn qua nhiều lần lặp nghiên cứu.'
      },
      {
        title: 'Đọc hai dòng kết quả cạnh nhau',
        text: 'Giả sử dùng hiệu chỉnh Benjamini–Hochberg với ngưỡng FDR 5% và các giả định phù hợp. Gene M có log₂FC = 2, p hiệu chỉnh = 0,18. Gene N có log₂FC = 0,3, p hiệu chỉnh = 0,01. Chỉ N đạt ngưỡng đã chọn, với tỉ số ước lượng khoảng 1,23. M có ước lượng lớn hơn nhưng chưa đủ bằng chứng ở ngưỡng này. Cần đối chiếu thêm độ bất định và bối cảnh sinh học.'
      }
    ],
    terms: [
      ['Contrast', 'Phép so sánh được đặt ra giữa các nhóm hoặc tổ hợp nhóm, bao gồm cả chiều so sánh.'],
      ['Log₂ fold change', 'Logarit cơ số 2 của tỉ số mức biểu hiện. Giá trị 0 tương ứng tỉ số 1.'],
      ['Adjusted p-value', 'Giá trị p đã hiệu chỉnh theo một phương pháp xét nhiều phép thử. Hãy xem phương pháp nào đã được dùng.'],
      ['FDR', 'False discovery rate, kỳ vọng của tỉ lệ dương tính giả trong số các phát hiện được chọn.'],
      ['Benjamini–Hochberg', 'Phương pháp sắp thứ tự các giá trị p để kiểm soát FDR khi các giả định về phép kiểm định và sự phụ thuộc được đáp ứng.']
    ],
    check: {
      question: 'So sánh B với A cho log₂FC = −1 và p hiệu chỉnh BH = 0,03. Nếu chỉ dùng ngưỡng BH 0,05, cách đọc nào phù hợp?',
      choices: [
        'Mức ở B giảm 1% và gene đạt ngưỡng.',
        'Mức ở B ước tính bằng một nửa A và gene đạt ngưỡng.',
        'Mức ở B bằng một nửa A và xác suất kết luận riêng gene này sai là 3%.'
      ],
      correct: 1,
      feedback: [
        'Hãy đổi từ log₂ về tỉ số bằng 2 mũ −1. Mức giảm tương ứng là 50%.',
        'Đúng. Tỉ số ước lượng B/A là 0,5. Giá trị 0,03 nhỏ hơn ngưỡng BH 0,05.',
        'Phần tỉ số đúng. Giá trị p hiệu chỉnh giúp quyết định chọn gene ở một ngưỡng, còn xác suất sai riêng cho gene đó cần một lập luận khác.'
      ],
      hints: [
        'Đọc riêng cột hiệu ứng và cột p hiệu chỉnh.',
        'B là tử số trong tỉ số B/A. Tính 2 mũ −1.',
        'So sánh 0,03 với 0,05 rồi giới hạn kết luận ở tiêu chí chọn danh sách.'
      ]
    },
    transfer: {
      question: 'Một nghiên cứu chọn 80 gene bằng thủ tục kiểm soát FDR ở 5% với các giả định phù hợp. Nhận định nào có căn cứ?',
      choices: [
        'Trong danh sách này chắc chắn có đúng 4 gene dương tính giả.',
        'Mỗi gene được chọn đều có xác suất 95% là phát hiện thật.',
        'Qua các lần lặp nghiên cứu, kỳ vọng của tỉ lệ phát hiện sai được kiểm soát ở mức tối đa 5%.'
      ],
      correct: 2,
      feedback: [
        'Phép nhân 80 × 0,05 cho 4, nhưng số phát hiện sai thực tế trong một danh sách có thể thấp hoặc cao hơn con số đó.',
        'Các gene có thể có mức bằng chứng rất khác nhau. Kiểm soát FDR áp dụng cho cách chọn cả danh sách.',
        'Đúng. Trong mỗi lần lặp, xét tỉ lệ phát hiện sai trong số phát hiện, lấy 0 nếu không có phát hiện. FDR là kỳ vọng của đại lượng ấy.'
      ],
      hints: [
        'FDR mô tả một cá thể, một danh sách cụ thể hay một thủ tục qua nhiều lần lặp?',
        'Hình dung hai nghiên cứu tương tự cho số phát hiện sai khác nhau.',
        'Ở mỗi lần lặp, tính tỉ lệ phát hiện sai trong danh sách rồi xét trung bình dài hạn của các tỉ lệ đó.'
      ]
    },
    next: 'Trở về bảng biểu hiện khác biệt. Viết một câu nêu nhóm tham chiếu, tỉ số ước lượng, phương pháp hiệu chỉnh và điều còn chưa chắc chắn.',
    sources: [
      { title: 'Biostar Handbook · Ch. 24, tr. 245–252', href: 'hoc-biostar.html#hb-245', note: 'Đọc độ lớn hiệu ứng, nhiều phép so sánh, FDR và khoảng tin cậy trong cùng một mạch.' },
      { title: 'RNA-Seq by Example · Ch. 4, tr. 40–45', href: 'hoc-biostar.html#rna-40', note: 'Đối chiếu cách diễn giải giá trị p trong bài toán RNA-seq.' },
      { title: 'RNA-Seq by Example · Tr. 94–96', href: 'hoc-biostar.html#rna-94', note: 'Thử đọc từng cột kết quả trước khi xem diễn giải của sách.' },
      { title: 'Holmes & Huber · Modern Statistics for Modern Biology, ch. 6', href: 'https://www.huber.embl.de/msmb/06-chap.html', note: 'Mục 6.9 đi sâu vào định nghĩa FDR và cách chọn phát hiện.' },
      { title: 'R · Adjust P-values for Multiple Comparisons', href: 'https://stat.ethz.ch/R-manual/R-devel/library/stats/html/p.adjust.html', note: 'Tra mục Details để phân biệt các phương pháp hiệu chỉnh giá trị p.' }
    ]
  }
];

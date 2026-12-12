const nenSinh = [
  {
    id: 'strand',
    title: 'Chiều mạch DNA và tọa độ gene',
    english: 'Strand and genomic coordinates',
    course: 'Sinh học phân tử',
    question: 'Vì sao exon đầu tiên của một bản phiên mã lại có thể nằm bên phải màn hình?',
    why: 'Khi đọc hình gene, bạn cần xác định đầu 5′ trước khi gọi tên exon đầu, vùng đầu bản phiên mã hay vị trí cắt nối. Hãy tìm cả thước tọa độ lẫn mũi tên.',
    sections: [
      {
        title: 'Hai chiều trên cùng một hình',
        text: 'Hình dung một con phố có số nhà tăng từ trái sang phải. Bạn có thể đi dọc phố theo cả hai hướng. Trên hình gene cũng có hai thông tin riêng. Thước đánh số các vị trí trên trình tự tham chiếu, còn mũi tên cho biết chiều phiên mã của gene đang xét.'
      },
      {
        title: 'Vì sao RNA luôn dài ra ở đầu 3′?',
        text: 'Hai mạch DNA chạy ngược chiều nhau. Các ký hiệu 5′ và 3′ xuất phát từ cách đánh số carbon của đường trong nucleotide. RNA polymerase nối nucleotide mới vào nhóm hydroxyl ở đầu 3′ của RNA đang dài ra. Vì vậy enzyme đọc mạch khuôn DNA theo chiều 3′ → 5′ và tổng hợp RNA theo chiều 5′ → 3′.'
      },
      {
        title: 'Dấu cộng và dấu trừ trong chú giải',
        text: 'Trên thước có tọa độ tăng từ trái sang phải, bản phiên mã mang dấu + đi từ trái sang phải. Với dấu −, đầu 5′ nằm bên phải và các tọa độ giảm dần khi đi về đầu 3′. Dấu này mô tả hướng của bản phiên mã so với trình tự tham chiếu. Ở cả hai trường hợp, RNA mới đều được tổng hợp theo chiều 5′ → 3′.'
      },
      {
        title: 'Đọc thử hai exon',
        text: 'Một bản phiên mã giả định trên mạch − có hai exon tại 101–160 và 301–350. Hãy đặt ngón tay ở 350. Đọc qua exon 350 → 301 rồi chuyển sang exon 160 → 101. Trong tệp GTF, từng khoảng vẫn ghi số nhỏ trước. Cột chỉ mạch quyết định cách bạn lần theo các khoảng ấy.'
      },
      {
        title: 'Kiểm tra bằng độ dài',
        text: 'GTF đánh số từ 1 và tính cả hai đầu khoảng. Exon 301–350 dài 350 − 301 + 1 = 50 nucleotide. Exon 101–160 dài 60 nucleotide. Hai đoạn đóng góp tổng cộng 110 nucleotide vào bản phiên mã đã nối. Đổi chiều đọc giữ nguyên độ dài mỗi đoạn. Trước khi so với định dạng khác, hãy kiểm tra quy ước tọa độ của nó.'
      }
    ],
    terms: [
      ['Reference sequence', 'Trình tự tham chiếu dùng làm mốc đánh số vị trí.'],
      ['Template strand', 'Mạch khuôn DNA được RNA polymerase đọc để tổng hợp RNA.'],
      ['Coding strand', 'Mạch DNA có trình tự tương ứng RNA vừa phiên mã ở đoạn đang xét, với T trên DNA tương ứng U trên RNA.'],
      ['Strand', 'Hướng của một đặc điểm được chú giải so với trình tự tham chiếu.'],
      ['Exon', 'Đoạn còn lại trong một bản phiên mã sau khi xử lý cắt nối.']
    ],
    check: {
      question: 'Một bản phiên mã trên mạch − trải từ 420 đến 890 theo tọa độ GTF. Đầu 5′ của bản phiên mã nằm ở đâu?',
      choices: ['Tại 420', 'Tại 890', 'Ở giữa khoảng, tại 655'],
      correct: 1,
      feedback: [
        '420 là đầu có tọa độ nhỏ. Với mạch −, đó là đầu 3′ của bản phiên mã này.',
        'Đúng. Hãy lần theo chiều 5′ → 3′ từ tọa độ lớn 890 về tọa độ nhỏ 420.',
        '655 chỉ là trung điểm của khoảng. Hai đầu bản phiên mã nằm tại hai biên của khoảng đã cho.'
      ],
      hints: [
        'Bạn cần đầu 5′ của RNA theo hướng phiên mã.',
        'GTF luôn đặt tọa độ nhỏ hơn ở cột bắt đầu. Hãy nhìn thêm dấu của mạch.',
        'Với mạch −, mũi tên phiên mã đi từ số lớn về số nhỏ. Đầu xuất phát là đầu 5′.'
      ]
    },
    transfer: {
      question: 'Trên bản đồ có tọa độ tăng sang phải, bản X ở mạch + có exon 10–29 và 80–99. Bản Y ở mạch − có exon 120–139 và 180–199. Đâu là cặp exon đầu tiên của X và Y theo chiều phiên mã?',
      choices: ['10–29 và 120–139', '80–99 và 120–139', '10–29 và 180–199'],
      correct: 2,
      feedback: [
        'Bạn đã chọn đúng exon đầu của X. Bản Y bắt đầu từ phía tọa độ lớn nên cần xét lại exon của Y.',
        'Cặp này nằm ở phía 3′ của mỗi bản phiên mã. Hãy đảo lại hướng lần theo từng mũi tên.',
        'Đúng. X bắt đầu ở 10 và Y ở 199. Tọa độ trong từng khoảng vẫn được ghi theo thứ tự tăng dần.'
      ],
      hints: [
        'Tách hình thành hai bài toán nhỏ, một cho mỗi bản phiên mã.',
        'Đánh dấu phía 5′ của X và Y trên cùng một thước.',
        'Chọn khoảng bên trái cho mạch + và khoảng bên phải cho mạch −.'
      ]
    },
    next: 'Khi đọc sơ đồ bản phiên mã, hãy xác định đầu 5′ trước, sau đó tìm vùng được dịch mã trong các exon.',
    sources: [
      { title: 'Biostar Handbook · §5.2–5.3, tr. 70', href: 'hoc-biostar.html#hb-70', note: 'Đối chiếu hướng của DNA và hai mạch của một gene.' },
      { title: 'Molecular Biology of the Cell · From DNA to RNA', href: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK26887/', note: 'Đọc phần tổng hợp RNA để thấy quan hệ giữa mạch khuôn và đầu đang dài ra.' },
      { title: 'Learn Genomics · GTF/GFF3 Files', href: 'https://learngenomics.dev/docs/genomic-file-formats/GTF-GFF3-files/', note: 'Đối chiếu ba cột start, end và strand trên một bản ghi chú giải.' }
    ]
  },
  {
    id: 'transcript',
    title: 'Gene, bản phiên mã và vùng mã hóa',
    english: 'Gene, transcript, CDS and UTR',
    course: 'Sinh học phân tử và Di truyền',
    question: 'Hai mRNA có độ dài khác nhau có thể mã hóa cùng một chuỗi amino acid không?',
    why: 'Khi xem một bản ghi gene, bạn thường gặp nhiều dòng RNA và protein. Xác định phần nào của RNA được dịch mã sẽ giúp bạn giải thích mối quan hệ giữa các dòng ấy.',
    sections: [
      {
        title: 'Ba câu hỏi cho cùng một hình',
        text: 'Gene nằm ở đâu trên DNA? Từ đó tế bào tạo ra những RNA nào? Trên mỗi mRNA, ribosome dịch đoạn nào thành chuỗi amino acid? Ba câu hỏi hướng tới ba đối tượng khác nhau. Chẳng hạn, một gene tạo RNA vận chuyển đã có sản phẩm chức năng ở dạng RNA.'
      },
      {
        title: 'Đi dọc một mRNA trưởng thành',
        text: 'Ở một mRNA mã hóa protein điển hình, đi từ đầu 5′ bạn sẽ gặp vùng 5′ UTR, vùng mã hóa chính rồi vùng 3′ UTR. Ribosome bắt đầu dịch mã ở bộ ba mở đầu và kết thúc khi gặp bộ ba dừng cùng khung đọc. Hai vùng UTR nằm trong mRNA và có thể ảnh hưởng đến độ bền RNA hay hiệu quả dịch mã.'
      },
      {
        title: 'Exon cho biết phần giữ lại, CDS cho biết phần mã hóa',
        text: 'Khi đọc một sơ đồ, hãy tô riêng những đoạn còn lại trong RNA trưởng thành. Đó là các exon của bản phiên mã đang xét. Sau đó đánh dấu vùng mã hóa trên chính các đoạn ấy. Một exon có thể nằm trọn trong UTR, nằm trọn trong CDS hoặc chứa ranh giới giữa hai vùng.'
      },
      {
        title: 'Thử đổi một đoạn ở đầu 5′',
        text: 'Giả sử mRNA A có 5′ UTR dài 60 nucleotide, còn mRNA B có 5′ UTR dài 110 nucleotide. Cả hai dùng cùng vị trí mở đầu dịch mã, cùng trình tự mã hóa và cùng điểm dừng. Phần chênh 50 nucleotide nằm trước vùng mã hóa chính. Hai bản dự kiến cho cùng chuỗi amino acid dù độ dài RNA khác nhau.'
      },
      {
        title: 'Một giới hạn quan trọng của chú giải',
        text: 'Chú giải cho biết sản phẩm được mã hóa theo mô hình đang xét. Muốn biết trong một mẫu có bao nhiêu protein, ta cần bằng chứng về lượng protein trong mẫu đó. Cùng trình tự mã hóa vẫn có thể đi kèm lượng mRNA, hiệu quả dịch mã và tốc độ phân hủy protein khác nhau.'
      }
    ],
    terms: [
      ['Gene', 'Vùng DNA chứa thông tin tạo một hoặc nhiều sản phẩm RNA có chức năng trực tiếp hoặc tham gia mã hóa protein.'],
      ['Transcript', 'Bản phiên mã RNA. Khi đọc cơ sở dữ liệu, hãy xem bản ghi mô tả RNA ở giai đoạn nào.'],
      ['mRNA', 'RNA thông tin mang trình tự được dịch thành protein.'],
      ['CDS · coding sequence', 'Vùng mã hóa. Cần kiểm tra quy ước ghi bộ ba dừng khi so các định dạng chú giải.'],
      ['UTR · untranslated region', 'Vùng ở đầu 5′ hoặc 3′ của mRNA nằm ngoài vùng mã hóa chính.']
    ],
    check: {
      question: 'Exon đầu của một mRNA trưởng thành nằm hoàn toàn trước bộ ba mở đầu của CDS chính. Exon đó thuộc phần nào?',
      choices: ['5′ UTR', 'Intron đã bị loại', '3′ UTR'],
      correct: 0,
      feedback: [
        'Đúng. Đoạn này còn trong mRNA trưởng thành và nằm trước điểm mở đầu dịch mã.',
        'Intron đã bị loại sẽ vắng mặt trong bản trưởng thành đang xét. Đề bài xác nhận đây là một exon còn lại.',
        '3′ UTR nằm sau bộ ba dừng. Hãy lần theo mRNA từ đầu 5′ tới điểm mở đầu dịch mã.'
      ],
      hints: [
        'Xác định phân tử đang quan sát là mRNA trưởng thành.',
        'Tìm điểm mở đầu của CDS chính, rồi nhìn về đầu 5′.',
        'Đoạn còn trên mRNA ở phía trước điểm mở đầu dịch mã thuộc vùng chưa dịch mã ở đầu 5′.'
      ]
    },
    transfer: {
      question: 'Hai mRNA cùng gene có trình tự CDS giống hệt nhau. Một bản có 3′ UTR dài hơn 120 nucleotide. Chú giải này cho phép dự đoán điều gì?',
      choices: ['Protein của bản dài có thêm 40 amino acid', 'Hai bản có thể mã hóa cùng chuỗi amino acid', 'Hai bản chắc chắn tạo lượng protein bằng nhau'],
      correct: 1,
      feedback: [
        'Phép chia 120 cho 3 chỉ có ý nghĩa nếu đoạn thêm thực sự được dịch trong cùng khung. Đoạn này nằm sau tín hiệu dừng.',
        'Đúng. Hai CDS trùng nhau. Thay đổi ở 3′ UTR có thể liên quan đến điều hòa và cần dữ liệu riêng để đánh giá.',
        'Độ phong phú của protein còn phụ thuộc nhiều quá trình trong tế bào. Bản ghi này mô tả trình tự.'
      ],
      hints: [
        'Câu hỏi yêu cầu điều có thể suy ra từ chú giải.',
        'Đặt phần dài thêm bên cạnh vị trí bộ ba dừng.',
        'So sánh riêng đoạn được ribosome dịch mã và tách câu hỏi về trình tự khỏi câu hỏi về số lượng.'
      ]
    },
    next: 'Dùng hai lớp exon và CDS để xem mỗi kiểu cắt nối làm thay đổi phần nào của bản phiên mã.',
    sources: [
      { title: 'Biostar Handbook · §5.9–5.14, tr. 73–76', href: 'hoc-biostar.html#hb-73', note: 'Theo mạch từ RNA, protein và khung đọc đến định nghĩa gene.' },
      { title: 'Campbell Biology 13e · Chương 17', href: 'https://www.pearson.com/en-us/pearsonplus/p/9780135455890', note: 'Tra mục Gene Expression trong mục lục nhà xuất bản. Đọc sâu bằng bản sách bạn có.' },
      { title: 'NHGRI · Exon', href: 'https://www.genome.gov/genetics-glossary/Exon', note: 'Đối chiếu định nghĩa exon và trường hợp exon nằm ngoài phần mã hóa.' },
      { title: 'Biostar Handbook · RefSeq, tr. 360', href: 'hoc-biostar.html#hb-360', note: 'Tìm cách đặt mã định danh cho các loại bản ghi RNA và protein.' }
    ]
  },
  {
    id: 'splicing',
    title: 'Xử lý RNA và cắt nối thay thế',
    english: 'RNA processing and alternative splicing',
    course: 'Sinh học tế bào',
    question: 'Nếu một đoạn đọc nằm trong exon chung, làm sao biết bản phiên mã nào đã tạo ra nó?',
    why: 'Một gene có thể tạo ra nhiều dạng RNA. Để nhận diện từng dạng, hãy nhìn kỹ phần riêng và các mối nối giữa các exon trước khi diễn giải số đếm.',
    sections: [
      {
        title: 'Một gene, hai cách ghép',
        text: 'Hãy hình dung ba đoạn văn A, B và C. Bản thứ nhất giữ cả ba đoạn theo thứ tự A–B–C. Bản thứ hai nối A trực tiếp với C. Một câu nằm trọn trong A có thể thuộc cả hai bản. Dòng chữ vắt qua chỗ kết thúc A và bắt đầu C lại giúp nhận diện bản thứ hai.'
      },
      {
        title: 'Các đoạn RNA được nối như thế nào?',
        text: 'Trong nhiều gene nhân thực, phức hợp spliceosome nhận diện các vị trí cắt nối trên tiền mRNA. Tùy cách chọn vị trí, những đoạn RNA khác nhau được giữ lại và nối với nhau. Một exon có thể bị bỏ qua, một intron có thể được giữ lại, hoặc ranh giới của một exon có thể thay đổi.'
      },
      {
        title: 'Cùng đếm ba exon vẫn có thể khác nhau',
        text: 'Hai bản đều có ba exon, nhưng exon giữa ở một bản có thể kết thúc sớm hơn. Khi so hình, đặt cả hai hàng trên cùng thước tọa độ và nhìn từng mép exon. Tiếp đó đối chiếu phần thay đổi với CDS. Một thay đổi trong UTR và một thay đổi ở vùng mã hóa đặt ra những câu hỏi khác nhau về sản phẩm.'
      },
      {
        title: 'Đọc bằng chứng ở mối nối',
        text: 'Giả sử chỉ xét A–B–C và A–C, các đoạn mang ký hiệu khác nhau có trình tự phân biệt được. Một đoạn đọc khớp duy nhất qua mối nối A–C ủng hộ bản bỏ qua B. Một đoạn đọc nằm trọn trong B ủng hộ bản giữ B. Đoạn đọc nằm trọn trong C tương thích với cả hai bản.'
      },
      {
        title: 'Một quan sát cho phép kết luận đến đâu?',
        text: 'Thấy mối nối A–C giúp nhận diện một cấu trúc RNA trong mẫu. Muốn so độ phong phú hai dạng, hãy xét toàn bộ bằng chứng, khả năng phân biệt các đoạn và mức bao phủ. Một đoạn đọc riêng lẻ chưa đủ để kết luận dạng nào chiếm ưu thế hay protein nào hiện diện nhiều hơn.'
      }
    ],
    terms: [
      ['Pre-mRNA', 'Tiền RNA thông tin, phân tử còn cần được xử lý để tạo mRNA trưởng thành.'],
      ['Spliceosome', 'Phức hợp RNA và protein tham gia nhận diện, cắt và nối các đoạn tiền mRNA.'],
      ['Transcript isoform', 'Một dạng bản phiên mã của gene. Các dạng có thể khác cả ở điểm bắt đầu hoặc kết thúc phiên mã.'],
      ['Exon skipping', 'Một exon được giữ ở một dạng và bị bỏ qua ở dạng khác.'],
      ['Splice junction', 'Mối nối giữa hai đoạn RNA sau cắt nối.']
    ],
    check: {
      question: 'Hai bản giả định có cấu trúc A–B–C và A–C. Giả sử có thể phân biệt trình tự của A, B và C. Đoạn đọc nào giúp nhận ra riêng bản bỏ qua B?',
      choices: ['Nằm trọn trong A', 'Bắc qua mối nối B–C', 'Bắc qua mối nối A–C'],
      correct: 2,
      feedback: [
        'A có mặt ở cả hai bản. Đoạn đọc này chỉ giúp nhận diện phần chung.',
        'Mối nối B–C cho thấy exon B được giữ ở bản A–B–C.',
        'Đúng. Trong hai cấu trúc đã cho, chỉ bản bỏ qua B đặt A sát C.'
      ],
      hints: [
        'Hãy đặt hai hàng exon trên cùng một thước.',
        'Khoanh những cặp exon đứng sát nhau trong mỗi hàng.',
        'Tìm cặp trở thành hàng xóm sau khi loại exon B.'
      ]
    },
    transfer: {
      question: 'Hai bản RNA đều có exon X, Y và Z. Bản P giữ thêm 24 nucleotide ở cuối Y trước khi nối sang Z, bản Q kết thúc Y sớm hơn. Quan sát nào giúp nhận diện riêng Q trong hai bản này?',
      choices: ['Đoạn đọc khớp duy nhất qua mối nối từ mép Y ngắn sang Z', 'Đoạn đọc nằm giữa Z, giống nhau ở cả hai bản', 'Cả hai bản đều có ba exon'],
      correct: 0,
      feedback: [
        'Đúng. Vị trí kết thúc Y phân biệt hai mối nối dù số exon bằng nhau.',
        'Đoạn giữa Z có cùng trình tự ở hai bản nên có thể bắt nguồn từ P hoặc Q.',
        'Số exon chỉ mô tả một phần cấu trúc. Cần nhìn vào ranh giới cụ thể của Y.'
      ],
      hints: [
        'Tìm phần khác nhau giữa hai bản có cùng số exon.',
        'Đánh dấu hai mép kết thúc của Y rồi nối từng mép sang Z.',
        'Ở bản Q, Y chuyển sang Z ngay trước phần 24 nucleotide mà P giữ thêm.'
      ]
    },
    next: 'So hai bản phiên mã của BCL2L1. Tìm phần khác trước, rồi kiểm tra xem thay đổi đó nằm trong CDS hay trong UTR.',
    sources: [
      { title: 'RNA-Seq by Example · §2.4–2.5, tr. 15–16', href: 'hoc-biostar.html#rna-15', note: 'Đối chiếu các dạng phiên mã và ý nghĩa của đoạn đọc nằm ở exon chung.' },
      { title: 'Biostar Handbook · §5.10, tr. 73–74', href: 'hoc-biostar.html#hb-73', note: 'Quay về phần xử lý RNA để nối câu hỏi dữ liệu với cơ chế tế bào.' },
      { title: 'Liu và cộng sự, 2021 · Hình 1a–e', href: 'https://link.springer.com/article/10.1186/s13046-020-01798-2#Fig1', note: 'So sánh năm kiểu cắt nối, chú ý khác biệt giữa bỏ exon và giữ intron.' },
      { title: 'Learn Genomics · Alternative Splicing', href: 'https://learngenomics.dev/docs/advanced-topics/alternative-splicing/', note: 'Xem cách đối chiếu ranh giới exon trong ví dụ BCL2L1.' }
    ]
  },
  {
    id: 'sample',
    title: 'Từ mẫu sinh học đến đoạn đọc',
    english: 'Sample, library and read',
    course: 'Công nghệ gene',
    question: 'Thư mục có 12 tệp FASTQ. Thí nghiệm này có bao nhiêu mẫu sinh học độc lập?',
    why: 'Để biết mỗi con số trong bảng biểu hiện đại diện cho ai hay cho vật liệu nào, hãy lần từ tệp dữ liệu về mẫu ban đầu và đơn vị được lấy mẫu.',
    sections: [
      {
        title: 'Một chiếc lá có thể tạo ra nhiều tệp',
        text: 'Hãy tưởng tượng ba cây được chọn độc lập, mỗi cây cho một mẫu lá. Một mẫu có thể tạo nhiều thư viện giải trình tự. Một thư viện lại có thể xuất hiện trong nhiều lượt đo. Khi bạn nhìn thấy hàng chục tệp, câu hỏi đầu tiên nên là mỗi tệp bắt nguồn từ cây nào.'
      },
      {
        title: 'Phân biệt vật liệu, lần đo và kết quả',
        text: 'Mẫu là vật liệu sinh học được lấy để khảo sát. Thư viện là tập hợp phân tử đại diện cho phần vật liệu được đưa vào phép giải trình tự. Mỗi lượt đo tạo ra nhiều đoạn đọc. Một đoạn đọc biểu diễn trình tự mà thiết bị ghi nhận, kèm thông tin chất lượng khi được lưu ở dạng FASTQ.'
      },
      {
        title: 'Vì sao có R1 và R2?',
        text: 'Ở kiểu đọc hai đầu, cùng một mảnh phân tử được quan sát từ hai đầu. Khi dữ liệu được lưu tách tệp, R1 và R2 chứa hai phía của các cặp đoạn đọc tương ứng. Chúng cùng góp thông tin về những mảnh đã đo và cùng truy về nguồn mẫu ban đầu.'
      },
      {
        title: 'Giải bài toán 12 tệp',
        text: 'Giả sử mỗi cây cho một mẫu, mỗi mẫu cho một thư viện. Mỗi thư viện được đo hai lượt và mỗi lượt cho hai tệp R1, R2. Ba cây tạo ra 3 × 1 × 2 × 2 = 12 tệp. Trong thiết kế này, khi câu hỏi là sự khác biệt giữa các cây, ta có ba đơn vị sinh học độc lập.'
      },
      {
        title: 'Lần theo bảng thông tin mẫu',
        text: 'Xem lần lượt mã cây, mã mẫu, mã thư viện, mã lượt đo và tên tệp. Hai dòng có mã lượt đo khác nhau vẫn có thể cùng một mã mẫu. Nếu bảng chỉ có tên tệp, hãy tìm thêm mô tả thiết kế nghiên cứu trước khi quyết định số mẫu lặp sinh học. Với dữ liệu ghép cặp, còn cần biết những mẫu nào đến từ cùng một cá thể.'
      }
    ],
    terms: [
      ['Sample', 'Mẫu vật sinh học đại diện cho đối tượng cần khảo sát ở một thời điểm và điều kiện cụ thể.'],
      ['Sequencing library', 'Thư viện phân tử dùng cho giải trình tự, gắn với nguồn mẫu và cách đo.'],
      ['Run', 'Lượt ghi nhận dữ liệu. Trong SRA, bản ghi Run liên kết tệp với thông tin thí nghiệm.'],
      ['Paired-end reads', 'Cặp đoạn đọc ở hai đầu của cùng một mảnh phân tử.'],
      ['Metadata', 'Thông tin mô tả nguồn mẫu, điều kiện và quan hệ giữa các bản ghi dữ liệu.']
    ],
    check: {
      question: 'Bạn có sáu tệp R1 và sáu tệp R2 nhưng thiếu bảng thông tin mẫu. Có thể kết luận chắc chắn điều gì về số cây độc lập?',
      choices: ['Có sáu cây vì có sáu tệp R1', 'Cần biết từng tệp truy về mẫu và cây nào', 'Có mười hai cây vì có mười hai tệp'],
      correct: 1,
      feedback: [
        'Sáu tệp R1 có thể thuộc nhiều lượt đo của cùng một thư viện. Cần đối chiếu nguồn mẫu.',
        'Đúng. Hãy khôi phục quan hệ từ tệp tới thư viện, mẫu và cây trước khi đếm các đơn vị độc lập.',
        'Trong cách lưu tách tệp, R1 và R2 thường đi thành cặp từ một lượt đo. Số tệp phụ thuộc cả cách lưu dữ liệu.'
      ],
      hints: [
        'Đơn vị cần đếm trong câu hỏi là cây.',
        'Một thư viện có thể được ghi nhận ở nhiều lượt đo.',
        'Tìm thông tin liên kết từng lượt đo với mẫu sinh học và cây ban đầu.'
      ]
    },
    transfer: {
      question: 'Bốn người được chọn độc lập, mỗi người cung cấp một mẫu ở hai thời điểm. Mỗi mẫu có một thư viện và hai tệp R1, R2. Có bao nhiêu cặp quan sát trước và sau theo từng người?',
      choices: ['16 cặp', '8 cặp', '4 cặp'],
      correct: 2,
      feedback: [
        '16 là số tệp. Hai tệp R1 và R2 cùng thuộc một lần đo mẫu trong ví dụ này.',
        '8 là số mẫu theo thời điểm. Hai mẫu của cùng một người tạo thành một cặp quan sát.',
        'Đúng. Có bốn người, mỗi người cung cấp một cặp trước và sau. Cần giữ mã cá thể để nhận diện các cặp.'
      ],
      hints: [
        'Xác định yếu tố liên kết hai thời điểm.',
        'Nhóm các dòng theo mã người rồi đếm số thời điểm trong từng nhóm.',
        'Mỗi cá thể có đủ hai thời điểm đóng góp đúng một cặp quan sát.'
      ]
    },
    next: 'Mở phần mẫu lặp và lô đo. Dùng mã cá thể để phân biệt lặp sinh học với các lần đo lại cùng vật liệu.',
    sources: [
      { title: 'Biostar Handbook · §5.4–5.5, tr. 71', href: 'hoc-biostar.html#hb-71', note: 'Định vị đối tượng mà phép giải trình tự quan sát.' },
      { title: 'RNA-Seq by Example · §3.1–3.2, tr. 23', href: 'hoc-biostar.html#rna-23', note: 'Xem cách biểu diễn mẫu và liên hệ với bảng thông tin thí nghiệm.' },
      { title: 'NCBI SRA · Metadata and Submission Overview', href: 'https://www.ncbi.nlm.nih.gov/sra/docs/submitmeta/', note: 'Đọc sơ đồ liên kết Study, Sample, Experiment và Run. Tìm ví dụ nhiều thư viện cùng nguồn mẫu.' },
      { title: 'EMBL-EBI · Number of replicates', href: 'https://www.ebi.ac.uk/training/online/courses/functional-genomics-ii-common-technologies-and-data-analysis-methods/rna-sequencing/performing-a-rna-seq-experiment/design-considerations/number-of-replicates/', note: 'Đối chiếu vai trò của mẫu lặp trong thiết kế RNA-seq.' }
    ]
  },
  {
    id: 'genome',
    title: 'Bối cảnh tế bào và tổ chức hệ gene',
    english: 'Genome organization and cell context',
    course: 'Vi sinh vật và Sinh học tế bào',
    question: 'Một phân tử mRNA dài có thể mang thông tin cho nhiều protein khác nhau không?',
    why: 'Khi chuyển từ dữ liệu người sang vi khuẩn, cách tổ chức gene có thể thay đổi ý nghĩa của một hàng RNA trong sơ đồ. Hãy xác định hệ sống và loại phân tử đang xem.',
    sections: [
      {
        title: 'Bản đồ DNA và ảnh chụp RNA',
        text: 'Hệ gene mô tả toàn bộ vật liệu di truyền. Với các tế bào đang xét ở đây, đó là DNA. Hệ phiên mã mô tả tập hợp RNA hiện diện trong một tế bào hoặc mẫu ở thời điểm cụ thể. Hai mô của cùng một cây có thể chia sẻ phần lớn thông tin DNA nhưng biểu hiện những tập hợp RNA khác nhau.'
      },
      {
        title: 'Một gene nhân thực có thể cho nhiều bản RNA',
        text: 'Trong nhân tế bào người, nhiều gene mã hóa protein có cấu trúc gồm exon và intron. Quá trình xử lý tiền mRNA có thể tạo nhiều bản trưởng thành từ một gene. Khi nhìn thấy nhiều hàng RNA xếp dưới một gene, hãy đối chiếu các exon và vùng mã hóa của từng hàng.'
      },
      {
        title: 'Nhiều gene vi khuẩn có thể được phiên mã chung',
        text: 'Trong một operon điển hình, các gene cùng được phiên mã thành một RNA dài. RNA này có thể chứa nhiều vùng mã hóa với điểm bắt đầu và kết thúc dịch mã riêng. Ribosome có thể tạo ra các chuỗi polypeptide khác nhau từ cùng bản RNA. Đây là một kiểu tổ chức phổ biến ở vi khuẩn, bên cạnh những gene được phiên mã riêng.'
      },
      {
        title: 'Đọc hai sơ đồ giả định',
        text: 'Sơ đồ I cho thấy một gene nhân thực với hai hàng RNA có ranh giới exon khác nhau. Hãy hỏi phần nào của mỗi RNA được dịch mã. Sơ đồ II cho thấy một RNA của operon vi khuẩn với ba vùng mã hóa riêng A, B và C. Hãy tìm ba cặp điểm bắt đầu và dừng dịch mã trên cùng hàng RNA.'
      },
      {
        title: 'Đặt giới hạn cho lời giải thích',
        text: 'Ba gene nằm sát nhau trên DNA mới cho biết vị trí tương đối. Muốn nói chúng được phiên mã chung, cần xem bằng chứng cho một RNA liên tục đi qua các gene đó. Ngược lại, trong một mẫu mô, thiếu tín hiệu RNA của một gene vẫn có thể do mức biểu hiện thấp hoặc giới hạn phép đo. Hãy xác định đúng phân tử làm bằng chứng cho từng kết luận.'
      }
    ],
    terms: [
      ['Genome', 'Hệ gene, toàn bộ thông tin di truyền của hệ đang xét.'],
      ['Transcriptome', 'Hệ phiên mã, tập hợp RNA hiện diện trong bối cảnh tế bào, điều kiện và thời điểm cụ thể.'],
      ['Operon', 'Nhóm gene được tổ chức để có thể phiên mã chung từ một vùng khởi đầu.'],
      ['Polycistronic mRNA', 'mRNA đa cistron, mang thông tin mã hóa nhiều chuỗi polypeptide riêng.'],
      ['Annotation', 'Chú giải xác định vị trí và đặc điểm của gene, RNA, vùng mã hóa cùng các thành phần khác.']
    ],
    check: {
      question: 'Một bản RNA của operon được chú giải có ba vùng mã hóa riêng, mỗi vùng có tín hiệu bắt đầu và dừng dịch mã riêng. Mô tả nào phù hợp nhất?',
      choices: ['Một RNA có thể mã hóa ba chuỗi polypeptide riêng', 'Ba vùng mã hóa bắt buộc phải là ba exon của cùng một protein', 'Mỗi vùng mã hóa chứng minh đã có một RNA riêng'],
      correct: 0,
      feedback: [
        'Đúng. Đây là mô hình mRNA đa cistron. Mỗi vùng mã hóa có thể được dịch thành một sản phẩm riêng.',
        'Trong ví dụ này từng vùng có điểm bắt đầu và dừng riêng. Các exon nối lại để tạo một CDS là mô hình khác.',
        'Cả ba vùng cùng được chú giải trên một RNA. Muốn khẳng định còn có những RNA riêng cần thêm dữ liệu.'
      ],
      hints: [
        'Đếm số hàng RNA và số vùng mã hóa trên mỗi hàng.',
        'Tìm các điểm mở đầu và kết thúc dịch mã riêng biệt.',
        'Một mRNA đa cistron có thể cung cấp nhiều vùng để ribosome dịch mã thành các sản phẩm riêng.'
      ]
    },
    transfer: {
      question: 'Trong cùng một cây, bạn thấy nhiều đoạn đọc RNA của gene G ở lá nhưng chưa thấy đoạn nào trong mẫu rễ. Kết luận nào sát với quan sát nhất?',
      choices: ['Tế bào rễ chắc chắn đã mất gene G trên DNA', 'Phép đo hiện tại phát hiện RNA của G ở lá, còn mẫu rễ cần thêm bằng chứng', 'Mọi tế bào lá đều tạo nhiều protein G hơn mọi tế bào rễ'],
      correct: 1,
      feedback: [
        'Dữ liệu đang xét phản ánh RNA. Để đánh giá sự hiện diện của gene trên DNA, cần bằng chứng ở mức DNA.',
        'Đúng. Mức biểu hiện và giới hạn phát hiện đều có thể ảnh hưởng quan sát ở rễ. Câu trả lời cũng giữ đúng phạm vi mẫu đã đo.',
        'Dữ liệu RNA của toàn mẫu chưa xác định lượng protein ở từng tế bào. Hai bước suy luận ấy đều cần bằng chứng bổ sung.'
      ],
      hints: [
        'Trước tiên hãy gọi tên loại phân tử được đo.',
        'Phân biệt sự hiện diện của gene trên DNA với việc phát hiện RNA trong mẫu.',
        'Phát biểu điều đã quan sát ở lá và rễ, giữ lại câu hỏi về DNA và protein để kiểm tra riêng.'
      ]
    },
    next: 'Khi mở một bản ghi gene, hãy ghi tên loài, bối cảnh tế bào và loại phân tử trước khi so sánh với ví dụ đã học.',
    sources: [
      { title: 'Biostar Handbook · §5.6–5.10, tr. 71–74', href: 'hoc-biostar.html#hb-71', note: 'Đọc lại mối liên hệ giữa hệ gene và RNA trong tế bào.' },
      { title: 'Biology 2e · §16.2, Prokaryotic Gene Regulation', href: 'https://openstax.org/books/biology-2e/pages/16-2-prokaryotic-gene-regulation', note: 'Xem sơ đồ operon và tìm những gene cùng được phiên mã.' },
      { title: 'NHGRI · Genome', href: 'https://www.genome.gov/genetics-glossary/Genome', note: 'Đối chiếu phạm vi hệ gene ở người, gồm DNA trong nhân và trong ty thể.' },
      { title: 'Learn Genomics · RNA Sequencing', href: 'https://learngenomics.dev/docs/next-generation-sequencing/types-of-sequencing/rna-seq/', note: 'Tìm phần giải thích RNA-seq đo điều gì và những giới hạn khi diễn giải.' }
    ]
  }
];

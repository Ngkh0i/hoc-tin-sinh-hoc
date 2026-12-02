const learningTargets = {
 "profiles": [
  {
   "id": "rna",
   "title": "RNA-seq ứng dụng",
   "out": "Báo cáo khám phá một ma trận counts",
   "why": "Dùng kiến thức phiên mã và đường học Biostar để tạo một bảng ghép mẫu, một hình QC và một kết luận có giới hạn.",
   "finish": "pr02.html",
   "book": "sach-3.html",
   "bookLabel": "RNA-Seq by Example",
   "sequence": [
    "DAT",
    "COD",
    "STA",
    "RNA",
    "MAT",
    "BIO",
    "RES",
    "REP"
   ],
   "bridge": "Từ PCR và ảnh gel, bạn đã quen hỏi tín hiệu này thuộc mẫu nào. Trong RNA-seq, câu hỏi đó trở thành phép đối chiếu giữa cột counts và mã thư viện."
  },
  {
   "id": "stats",
   "title": "Thống kê nghiên cứu",
   "out": "Báo cáo so sánh hai nhóm có giải thích nhiễu",
   "why": "Luyện những việc có thể trình bày khi tiếp cận nhóm biostatistics: đọc thiết kế, kiểm tra bảng, phân tích độ nhạy và bàn giao mã.",
   "finish": "pr07.html",
   "book": "https://www.openintro.org/book/os/",
   "bookLabel": "OpenIntro Statistics",
   "sequence": [
    "DAT",
    "BIO",
    "MAT",
    "COD",
    "STA",
    "RES",
    "REP"
   ],
   "bridge": "Từ bảng đếm khuẩn lạc hoặc bảng mẫu, đi đến đơn vị quan sát và mẫu số. Dùng lại kỹ năng đó cho một bảng nghiên cứu công khai có hai nhóm."
  },
  {
   "id": "alg",
   "title": "Thuật toán tin sinh",
   "out": "Một thuật toán căn chỉnh có kiểm thử",
   "why": "Nối bài Rosalind và kiến thức chuỗi với mã nguồn có ví dụ viết tay, ca biên, kết quả tham chiếu và hướng dẫn chạy lại.",
   "finish": "pr05.html",
   "book": "sach-5.html",
   "bookLabel": "Bioinformatics Algorithms · Tập I",
   "sequence": [
    "BIO",
    "DAT",
    "MAT",
    "ALG",
    "COD",
    "GEN",
    "RES",
    "REP"
   ],
   "bridge": "Từ chiều DNA và hai chuỗi ngắn, viết cách chấm điểm bằng tay. Chuyển nó thành thuật toán rồi dùng ca kiểm thử để xem chương trình có giữ đúng quy tắc."
  }
 ],
 "table": [
  [
   "BIO",
   "Phân tử và tế bào",
   [
    12,
    "BIO07",
    "Từ tín hiệu RNA, viết một giả thuyết điều hòa và chỉ ra phép đo còn thiếu để suy ra hoạt tính protein."
   ],
   [
    4,
    "BIO02",
    "Ghi loại mẫu và thành phần tế bào có thể làm thay đổi cách diễn giải một biến đo."
   ],
   [
    9,
    "BIO03",
    "Ghi rõ chiều của chuỗi đầu vào để kiểm tra căn chỉnh bằng ví dụ viết tay."
   ]
  ],
  [
   "DAT",
   "Từ mẫu đến dữ liệu",
   [
    12,
    "DAT01",
    "Lập bảng từ mẫu gốc đến mã thư viện, điều kiện và cột counts. Đánh dấu mã thiếu."
   ],
   [
    12,
    "DAT01",
    "Tạo từ điển biến với đơn vị, nguồn và quy ước dữ liệu thiếu."
   ],
   [
    6,
    "DAT02",
    "Đọc một bản ghi FASTA và tách phần mô tả khỏi chuỗi trước khi tính."
   ]
  ],
  [
   "COD",
   "Lập trình",
   [
    14,
    "COD04",
    "Ghép bảng mẫu bằng khóa, báo mã trùng và kiểm tra sau khi đổi thứ tự các cột."
   ],
   [
    12,
    "COD04",
    "Tạo lại bảng mô tả từ mã nguồn và giữ danh sách hàng bị loại."
   ],
   [
    22,
    "COD06",
    "Viết hàm độc lập và kiểm thử chuỗi rỗng, chuỗi giống nhau, chuỗi có một thay đổi."
   ]
  ],
  [
   "STA",
   "Thống kê",
   [
    16,
    "STA01",
    "Vẽ sơ đồ mẫu độc lập và lần đo lặp, giải thích mẫu số dùng cho so sánh."
   ],
   [
    27,
    "STA08",
    "Giải thích hệ số của biến chính, biến gây nhiễu và giới hạn của thiết kế quan sát."
   ],
   [
    0,
    "STA03",
    "Mở khi so độ bất định của kết quả benchmark trên nhiều bộ dữ liệu."
   ]
  ],
  [
   "RNA",
   "Biểu hiện gene",
   [
    20,
    "RNA04",
    "Bàn giao ma trận counts cùng metadata đã khớp, xác định được nhóm tham chiếu."
   ],
   [
    0,
    "RNA01",
    "Mở khi biến kết quả đến từ một thí nghiệm đo biểu hiện gene."
   ],
   [
    0,
    "RNA03",
    "Mở khi thuật toán phục vụ một bài toán định lượng RNA."
   ]
  ],
  [
   "MAT",
   "Toán",
   [
    6,
    "MAT03",
    "Đổi chiều tỉ số và giải thích dấu của log₂ fold change bằng một ví dụ số."
   ],
   [
    10,
    "MAT05",
    "Dùng bảng đếm để tính xác suất có điều kiện và gọi đúng mẫu số."
   ],
   [
    10,
    "MAT02",
    "Viết và giải thích hàm cho điểm của phép so khớp trên một ví dụ nhỏ."
   ]
  ],
  [
   "REP",
   "Tái lập và bàn giao",
   [
    12,
    "REP05",
    "Lập README đủ để chạy lại bảng và hình từ dữ liệu đầu vào."
   ],
   [
    16,
    "REP05",
    "Lưu dữ liệu được phép dùng, phiên bản và thứ tự bước dựng lại báo cáo."
   ],
   [
    10,
    "REP02",
    "Ghi phiên bản và lệnh chạy để đối chiếu kết quả giữa hai môi trường."
   ]
  ],
  [
   "RES",
   "Phương pháp nghiên cứu",
   [
    8,
    "RES01",
    "Viết chú thích hình phân biệt quan sát, suy luận và một giới hạn."
   ],
   [
    19,
    "RES04",
    "Nêu một giải thích cạnh tranh và thử độ nhạy khi thay cách xử lý dữ liệu thiếu."
   ],
   [
    7,
    "RES03",
    "Chọn một kết quả tham chiếu và viết tiêu chí so sánh trước khi chạy."
   ]
  ],
  [
   "ALG",
   "Thuật toán",
   [
    0,
    "ALG03",
    "Mở khi cần giải thích cách căn chỉnh reads trước lúc tạo bảng counts."
   ],
   [
    0,
    "ALG01",
    "Mở khi cần tự thiết kế một thủ tục tính thay cho phương pháp có sẵn."
   ],
   [
    32,
    "ALG03",
    "Điền bảng quy hoạch động cho hai chuỗi ngắn và truy vết một căn chỉnh tối ưu."
   ]
  ],
  [
   "GEN",
   "Di truyền và tiến hóa",
   [
    0,
    "GEN04",
    "Mở khi cần đối chiếu chức năng gene giữa hai loài."
   ],
   [
    0,
    "GEN06",
    "Mở khi câu hỏi dùng biến di truyền và cần xét cấu trúc quần thể."
   ],
   [
    4,
    "GEN04",
    "Phân biệt kết quả tương đồng trình tự với kết luận về quan hệ tiến hóa."
   ]
  ],
  [
   "MIC",
   "Vi sinh",
   [
    0,
    "MIC01",
    "Dùng số liệu CFU quen thuộc để luyện phân biệt đại lượng đo với số tế bào."
   ],
   [
    0,
    "MIC02",
    "Mở khi biến đầu ra đến từ một phép định danh vi sinh."
   ],
   [
    0,
    "MIC05",
    "Mở khi tập trình tự cần nhãn phân loại vi sinh để đọc kết quả."
   ]
  ],
  [
   "BCH",
   "Hóa sinh",
   [
    0,
    "BCH06",
    "Mở khi cần phép đo protein hoặc hoạt tính để bổ sung cho kết quả RNA."
   ],
   [
    0,
    "BCH06",
    "Mở khi sai số của phép đo sinh hóa có thể ảnh hưởng kết quả thống kê."
   ],
   [
    0,
    "BCH02",
    "Mở khi chuyển từ chuỗi nucleotide sang chuỗi protein."
   ]
  ],
  [
   "VAR",
   "Biến dị",
   [
    0,
    "VAR01",
    "Mở khi câu hỏi chuyển từ lượng RNA sang khác biệt trình tự."
   ],
   [
    0,
    "VAR02",
    "Mở khi chất lượng quan sát biến dị ảnh hưởng đến phân nhóm."
   ],
   [
    0,
    "VAR04",
    "Mở khi dùng truth set để benchmark một phương pháp phân tích biến dị."
   ]
  ],
  [
   "SPC",
   "Chuyên ngành omics",
   [
    0,
    "SPC02",
    "Mở khi dữ liệu thực sự có độ phân giải từng tế bào."
   ],
   [
    0,
    "SPC04",
    "Mở khi có nhiều tế bào của cùng một người trong thiết kế nghiên cứu."
   ],
   [
    0,
    "SPC07",
    "Mở khi câu hỏi mở rộng sang quan hệ giữa trình tự và cấu trúc."
   ]
  ],
  [
   "AIM",
   "AI cho sinh học",
   [
    0,
    "AIM01",
    "Mở khi mục tiêu chuyển thành dự đoán nhãn của mẫu mới."
   ],
   [
    0,
    "AIM02",
    "Mở khi bổ sung mô hình dự đoán cần đánh giá trên người mới."
   ],
   [
    0,
    "AIM06",
    "Mở khi so biểu diễn học được với một thuật toán căn chỉnh đã kiểm thử."
   ]
  ]
 ],
 "names": {
  "BIO07": "Điều hòa biểu hiện và giả thuyết cơ chế",
  "BIO02": "Tế bào, ngăn tế bào và thành phần mẫu",
  "BIO03": "Chiều DNA, bổ sung và hệ tọa độ trình tự",
  "DAT01": "Phép đo sinh học và bảng metadata",
  "DAT02": "Đọc FASTA, FASTQ và chất lượng base",
  "COD04": "Bảng dữ liệu, khóa ghép và dữ liệu thiếu",
  "COD06": "Gỡ lỗi bằng ví dụ nhỏ và kiểm tra có ý nghĩa",
  "STA01": "Đơn vị quan sát và đơn vị thí nghiệm",
  "STA08": "Mô hình tuyến tính, contrast và yếu tố gây nhiễu",
  "STA03": "Biến thiên, ước lượng và bất định",
  "RNA04": "Ma trận counts và khớp metadata",
  "RNA01": "Câu hỏi RNA-seq và lặp sinh học",
  "RNA03": "Hai đường định lượng RNA-seq",
  "MAT03": "Logarithm và log2 fold change",
  "MAT05": "Xác suất có điều kiện từ bảng đếm",
  "MAT02": "Đại số và hàm số để đọc một mô hình",
  "REP05": "Bàn giao một phân tích có thể chạy lại",
  "REP02": "Phiên bản phần mềm và môi trường",
  "RES01": "Đọc một hình trong bài báo",
  "RES04": "Đối chứng và phân tích độ nhạy",
  "RES03": "Chọn mục tiêu tái lập có thể kiểm tra",
  "ALG03": "Dynamic programming qua căn chỉnh hai chuỗi",
  "ALG01": "Từ quy tắc bằng lời tới thuật toán và độ phức tạp",
  "GEN04": "Tương đồng, homology, ortholog và paralog",
  "GEN06": "Cấu trúc quần thể và biến gây nhiễu",
  "MIC01": "Tăng trưởng, pha loãng và đơn vị CFU",
  "MIC02": "Kiểu hình vi sinh và mức chắc chắn khi định danh",
  "MIC05": "Taxonomy, loài, chủng và nhãn cơ sở dữ liệu",
  "BCH06": "Tín hiệu phép đo, đường chuẩn và độ đặc hiệu",
  "BCH02": "Protein, cấu trúc và tương tác phân tử",
  "VAR01": "Biến dị và cách đọc VCF",
  "VAR02": "Độ sâu, chất lượng và tính bất định của variant",
  "VAR04": "Benchmark bằng truth set có phạm vi",
  "SPC02": "Single-cell: counts, QC và doublets",
  "SPC04": "Suy luận single-cell ở cấp mẫu sinh học",
  "SPC07": "Cấu trúc protein, mô hình và bằng chứng chức năng",
  "AIM01": "Biến câu hỏi sinh học thành bài toán dự đoán",
  "AIM02": "Chia dữ liệu và ngăn rò rỉ thông tin",
  "AIM06": "Embedding trình tự và đánh giá theo quan hệ sinh học"
 }
};

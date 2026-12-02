const atlasRegions = [
  {
    "slug": "co-hoi",
    "title": "Cơ hội & sân chơi",
    "desc": "Luyện qua bài chấm tự động, hoàn thành một phân tích và chuyển bài làm thành hồ sơ.",
    "color": "#995b32",
    "children": []
  },
  {
    "slug": "vung-he-song",
    "title": "Hệ sống",
    "desc": "Từ mẫu sinh học, chọn đúng phân tử, tế bào hay quần thể để giải thích điều đã thấy.",
    "color": "#667e4a",
    "children": [
      {
        "slug": "nhanh-bio",
        "title": "Phân tử và tế bào",
        "key": "BIO",
        "desc": "Đọc dữ liệu tin sinh bằng mô hình cơ chế: phân tử nào được đo, trong tế bào nào, qua quá trình nào và bằng chứng cho phép kết luận đến đâu."
      },
      {
        "slug": "nhanh-mic",
        "title": "Vi sinh",
        "key": "MIC",
        "desc": "Nối đếm khuẩn lạc, kiểu hình và sinh lý vi sinh với taxonomy, giải trình tự, hệ gene so sánh và diễn giải microbiome."
      },
      {
        "slug": "nhanh-bch",
        "title": "Hóa sinh và hệ thống",
        "key": "BCH",
        "desc": "Từ nồng độ và phép đo cơ bản đến cơ chế protein, enzyme, dòng chuyển hóa và mô hình động học có khả năng kiểm tra."
      },
      {
        "slug": "nhanh-gen",
        "title": "Di truyền và tiến hóa",
        "key": "GEN",
        "desc": "Hiểu biến dị và quan hệ tiến hóa để diễn giải alignment, cây phát sinh, association và chức năng mà không đánh đồng tương đồng với nhân quả."
      }
    ]
  },
  {
    "slug": "vung-du-lieu",
    "title": "Mẫu và dữ liệu",
    "desc": "Theo dấu một mẫu qua mã mẫu, phép đo và hàng hoặc cột chứa kết quả.",
    "color": "#477889",
    "children": [
      {
        "slug": "nhanh-dat",
        "title": "Từ mẫu đến tệp",
        "key": "DAT",
        "desc": "Nối thao tác phòng thí nghiệm với định dạng, nguồn gốc và chất lượng dữ liệu trước khi chạy quy trình."
      },
      {
        "slug": "nhanh-cod",
        "title": "Lập trình và bảng dữ liệu",
        "key": "COD",
        "desc": "Từ định hướng tệp đến bảng, gỡ lỗi và tái lập; mở đường R và Python theo nhu cầu thay vì bắt học hết mọi công nghệ."
      }
    ]
  },
  {
    "slug": "vung-dinh-luong",
    "title": "Toán và thống kê",
    "desc": "Xác định mẫu số, đơn vị độc lập và phép so sánh trước khi chọn mô hình.",
    "color": "#956c9b",
    "children": [
      {
        "slug": "nhanh-mat",
        "title": "Toán cho dữ liệu",
        "key": "MAT",
        "desc": "Lấp từng viên gạch toán cần dùng, bắt đầu từ đại lượng có thể nhìn và đếm; không yêu cầu học hết giải tích trước khi làm tin sinh."
      },
      {
        "slug": "nhanh-sta",
        "title": "Thống kê và thiết kế",
        "key": "STA",
        "desc": "Đi từ đơn vị thí nghiệm và hình vẽ tới mô hình, bất định và tự phản biện; thống kê được gắn với câu hỏi sinh học trước phần mềm."
      }
    ]
  },
  {
    "slug": "vung-bo-gene",
    "title": "Genome và omics",
    "desc": "Dùng câu hỏi để chọn giữa lượng RNA, khác biệt trình tự, thành phần tế bào và cấu trúc.",
    "color": "#95713a",
    "children": [
      {
        "slug": "nhanh-rna",
        "title": "Biểu hiện gene",
        "key": "RNA",
        "desc": "Làm chủ biểu hiện gene bằng thiết kế thí nghiệm, mô hình đếm và giới hạn sinh học."
      },
      {
        "slug": "nhanh-var",
        "title": "Biến dị trình tự",
        "key": "VAR",
        "desc": "Hiểu cách một khác biệt trình tự trở thành bản ghi biến thể, kết quả benchmark và nhận định nghiên cứu."
      },
      {
        "slug": "nhanh-spc",
        "title": "Chuyên ngành omics",
        "key": "SPC",
        "desc": "Khám phá có chọn lọc single-cell, chromatin, microbiome và sinh học cấu trúc; không buộc học hết mọi nhánh."
      }
    ]
  },
  {
    "slug": "vung-mo-hinh",
    "title": "Thuật toán và AI",
    "desc": "Phát biểu đầu vào, đầu ra, cách kiểm tra kết quả và tình huống phương pháp dễ sai.",
    "color": "#526f8d",
    "children": [
      {
        "slug": "nhanh-alg",
        "title": "Thuật toán sinh học",
        "key": "ALG",
        "desc": "Mở từng hộp đen bằng ví dụ tính tay, cài đặt nhỏ và benchmark; đi sâu khi câu hỏi nghiên cứu cần, không biến mọi công cụ thành yêu cầu tự viết lại."
      },
      {
        "slug": "nhanh-aim",
        "title": "Machine learning cho sinh học",
        "key": "AIM",
        "desc": "Chuyển kiến thức AIO sang sinh học bằng câu hỏi, nhãn, đơn vị độc lập, baseline và đánh giá; các kiến trúc nâng cao là nhánh tự chọn sau năng lực kiểm chứng."
      }
    ]
  },
  {
    "slug": "vung-nghien-cuu",
    "title": "Thực hành nghiên cứu",
    "desc": "Nối một câu trong kết luận với dữ liệu gốc, phép xử lý và giới hạn của thiết kế.",
    "color": "#40836e",
    "children": [
      {
        "slug": "nhanh-rep",
        "title": "Tái lập và bàn giao",
        "key": "REP",
        "desc": "Tập thói quen giữ dấu vết, quản lý môi trường, kiểm tra workflow và bàn giao từ dự án nhỏ đầu tiên."
      },
      {
        "slug": "nhanh-res",
        "title": "Đọc và làm nghiên cứu",
        "key": "RES",
        "desc": "Biến kiến thức thành khả năng đánh giá bằng chứng, tái lập, phản biện và thiết kế nghiên cứu có phạm vi."
      }
    ]
  }
];
const atlasBooks = [
  {
    "id": "handbook",
    "slug": "biostar",
    "title": "The Biostar Handbook",
    "desc": "Trục thực hành chính từ phép đo, tệp và chất lượng số liệu đến phân tích có thể giải thích.",
    "related": [
      "scripting",
      "rnaseq",
      "buffalo",
      "algorithms-1",
      "akalin",
      "pevsner"
    ]
  },
  {
    "id": "scripting",
    "slug": "sach-2",
    "title": "The Art of Bioinformatics Scripting",
    "desc": "Cầu nối từ lệnh chạy được một lần đến quy trình lặp lại cho nhiều mẫu.",
    "related": [
      "handbook",
      "buffalo",
      "rnaseq"
    ]
  },
  {
    "id": "rnaseq",
    "slug": "sach-3",
    "title": "RNA-Seq by Example",
    "desc": "Nhánh thực hành biểu hiện gene, từ thiết kế mẫu đến đọc và phản biện kết quả.",
    "related": [
      "handbook",
      "akalin",
      "buffalo",
      "pevsner"
    ]
  },
  {
    "id": "corona",
    "slug": "sach-4",
    "title": "Corona Virus Genome Analysis",
    "desc": "Đọc một ví dụ lịch sử về bằng chứng công bố, nguồn dữ liệu và giới hạn của diễn giải.",
    "related": [
      "buffalo",
      "handbook"
    ]
  },
  {
    "id": "algorithms-1",
    "slug": "sach-5",
    "title": "Bioinformatics Algorithms · Volume I",
    "desc": "Đi vào cách nghĩ của người viết thuật toán bằng các bài tính tay, quy nạp và kiểm thử.",
    "related": [
      "handbook",
      "algorithms-2",
      "pevsner"
    ]
  },
  {
    "id": "algorithms-2",
    "slug": "sach-6",
    "title": "Bioinformatics Algorithms · Volume II",
    "desc": "Mở rộng sang cây quan hệ, phân cụm, chỉ mục chuỗi và mô hình xác suất.",
    "related": [
      "algorithms-1",
      "akalin",
      "handbook"
    ]
  },
  {
    "id": "akalin",
    "slug": "sach-7",
    "title": "Computational Genomics with R",
    "desc": "Nối thao tác dữ liệu với thống kê, RNA-seq, epigenomics và tích hợp đa lớp bằng R.",
    "related": [
      "rnaseq",
      "buffalo",
      "algorithms-2",
      "pevsner"
    ]
  },
  {
    "id": "buffalo",
    "slug": "sach-8",
    "title": "Bioinformatics Data Skills",
    "desc": "Cách tổ chức, kiểm tra và bàn giao công việc phân tích sao cho người đọc lần lại được nguồn và các bước.",
    "related": [
      "scripting",
      "handbook",
      "akalin"
    ]
  },
  {
    "id": "pevsner",
    "slug": "sach-9",
    "title": "Bioinformatics and Functional Genomics",
    "desc": "Sách tra cứu rộng để đặt kết quả tính toán vào cơ chế phân tử và sinh học hệ gene.",
    "related": [
      "handbook",
      "algorithms-1",
      "rnaseq",
      "akalin"
    ]
  }
];

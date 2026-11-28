window.studyProjects = [
  {
    "id": "DA06",
    "title": "Đọc tín hiệu chất lượng trong FASTQ",
    "units": [
      "HP01",
      "HP03",
      "HP04",
      "HP10",
      "HP11"
    ],
    "question": "Nếu hai base cuối suy giảm chất lượng, lọc theo số lỗi kỳ vọng sẽ giữ được bao nhiêu read?",
    "abstract": "Sáu read ngắn được thiết kế để cùng bắt đầu với điểm cao nhưng có phần đuôi khác nhau. Báo cáo kết nối ký tự FASTQ, xác suất đọc sai và hai quyết định riêng biệt: xem theo chu kỳ hay lọc cả read. Người học nộp một bảng theo read, hai đồ thị và một đoạn biện luận ngưỡng.",
    "hypothesis": "Các chu kỳ muộn có trung vị Phred thấp hơn. Nới ngưỡng số lỗi kỳ vọng làm số read giữ lại tăng hoặc giữ nguyên, với mức tăng phụ thuộc phân bố chất lượng.",
    "background": [
      {
        "term": "FASTQ và FASTA",
        "text": "FASTA chứa tên và trình tự. Mỗi bản ghi FASTQ ở gói này có bốn dòng: tên bắt đầu bằng @, trình tự, dấu + và chuỗi chất lượng. Mỗi base khớp đúng một ký tự chất lượng; cắt trình tự đòi hỏi cắt chất lượng ở cùng vị trí.",
        "hp": "HP01"
      },
      {
        "term": "Phred+33",
        "text": "Lấy mã ASCII trừ 33 để đọc Q. '5' có mã 53 nên Q20 và xác suất sai 10⁻². 'I' cho Q40. Chênh 10 điểm tương ứng chênh mười lần xác suất sai theo mô hình.",
        "hp": "HP10"
      },
      {
        "term": "Lỗi kỳ vọng và FastQC",
        "text": "Kỳ vọng cho một read là tổng các xác suất sai ở từng base. FastQC là phần mềm tóm tắt các phân bố theo chu kỳ và nhiều chỉ báo khác. Hình trong bài tự tính trung vị và số read đạt để trả lời câu hỏi hẹp hơn.",
        "hp": "HP11"
      }
    ],
    "source": {
      "name": "NCBI SRA · định dạng tệp",
      "url": "https://www.ncbi.nlm.nih.gov/sra/docs/submitformats/",
      "description": "Tệp reads.fastq dùng sáu read mô phỏng, mỗi read sáu base và mã Phred+33. Mở mục FASTQ của SRA để xem cấu trúc bản ghi và quy ước chất lượng có thể gặp. Tệp học do khóa học tạo.",
      "extra": [
        [
          "FastQC · biểu đồ chất lượng theo vị trí",
          "https://www.bioinformatics.babraham.ac.uk/projects/fastqc/Help/3%20Analysis%20Modules/2%20Per%20Base%20Sequence%20Quality.html"
        ]
      ]
    },
    "steps": [
      {
        "title": "Kiểm định tệp",
        "action": "Đánh số bốn dòng của read A, nối từng base với ký tự ngay dưới nó. Đổi một ký tự '5' thành mã số Q và xác suất. Đếm số read và độ dài trước khi tổng hợp.",
        "check": "6 bản ghi × 6 base; '5' → 20 → 0,01."
      },
      {
        "title": "Giải một read bằng tay",
        "action": "Read A có bốn 'I' và hai '5'. Cộng 4 × 0,0001 + 2 × 0,01. Với ngưỡng 0,1, viết quyết định giữ/bỏ rồi đối chiếu danh sách các read còn lại.",
        "check": "A có 0,0204 lỗi kỳ vọng và được giữ; kết quả là một kỳ vọng nên có thể là số thập phân."
      },
      {
        "title": "Dựng hai góc nhìn",
        "action": "Lấy trung vị Q theo từng cột. Chuyển sang tính theo hàng để vẽ số read giữ ở bốn ngưỡng. Đặt tên đơn vị cho từng trục; ghi cả mẫu số sáu.",
        "check": "Chu kỳ 5 và 6 có trung vị 15; ngưỡng 0,10 giữ A, E, F."
      },
      {
        "title": "Thử nhiễu có kiểm soát",
        "action": "Trong bản sao dữ liệu, thay hai dấu ! cuối C bằng dấu +. Dự đoán trước khi chạy lại và ghi bảng thay đổi. Trình bày tại sao không thể tính số lỗi quan sát nếu thiếu trình tự chuẩn.",
        "check": "C chuyển từ 2,0004 xuống 0,2004; ở ngưỡng 0,25 nhóm giữ tăng thêm đúng một read."
      }
    ],
    "results": "Trung vị Q của sáu chu kỳ lần lượt là 40, 40, 40, 40, 15, 15. Các ngưỡng 0,01 / 0,10 / 0,25 / 1,00 giữ 1 / 3 / 5 / 5 trong sáu read.",
    "limitation": "Xác suất là ước lượng của hệ thống gọi base. Chưa có nhãn đúng/sai hoặc chi phí lỗi cho phân tích tiếp theo, vì vậy dữ liệu này chưa xác lập ngưỡng tối ưu ngoài thí nghiệm.",
    "challenge": "Hai read có cùng Q trung bình có nhất thiết cùng lỗi kỳ vọng? So Q=[10,30] với [20,20], báo cả hai phép cộng và lý do.",
    "rubric": [
      {
        "criterion": "Giải mã đủ sáu read, kiểm chiều dài và Q",
        "points": 20
      },
      {
        "criterion": "Tính đúng lỗi kỳ vọng và minh chứng bằng tay",
        "points": 30
      },
      {
        "criterion": "Vẽ hai hình có trục và mẫu số; thử đổi read C",
        "points": 30
      },
      {
        "criterion": "Viết kết luận phân biệt xác suất và lỗi thực",
        "points": 20
      }
    ],
    "workflowLabels": [
      "6 read FASTQ • 36 base",
      "Q từng base → P(sai)",
      "Tổng lỗi kỳ vọng/read",
      "Ngưỡng 0,10 • giữ 3/6"
    ],
    "workflow": "study-projects/DA06/quy-trinh.png",
    "figure": "study-projects/DA06/ket-qua.png",
    "report": "study-projects/DA06/BAO-CAO.md",
    "notebook": "colab/DA06.ipynb",
    "zip": "goi-do-an/DA06.zip"
  },
  {
    "id": "DA07",
    "title": "Vì sao phổ k-mer có thể cho hai bản lắp?",
    "units": [
      "HP03",
      "HP06",
      "HP07",
      "HP11"
    ],
    "question": "Một phổ gồm bảy 3-mer cho phép khôi phục duy nhất trình tự ban đầu hay không?",
    "abstract": "Biến từng 3-mer thành một cạnh, rồi liệt kê tất cả trình tự tuyến tính sử dụng đúng đa tập cạnh. Một quan sát 4-mer độc lập giúp kiểm tra khả năng phân giải. Bài yêu cầu chứng minh bằng hai chuỗi cụ thể và một phép kiểm phổ ngược.",
    "hypothesis": "Nếu hai vòng đi qua cùng một nút, có thể đổi thứ tự đi qua các vòng mà vẫn bảo toàn phổ 3-mer. Một đoạn dài đi qua mối nối sẽ phân biệt hai khả năng.",
    "background": [
      {
        "term": "k-mer và đa tập",
        "text": "Một chuỗi dài L có L−k+1 cửa sổ liên tiếp dài k. Đa tập lưu cả số lần xuất hiện. Nếu xóa số lần lặp, bài toán thu hồi thông tin sẽ khác.",
        "hp": "HP06"
      },
      {
        "term": "Nút và cạnh có hướng",
        "text": "3-mer ATG tạo cạnh AT → TG: hai base đầu là nút đi và hai base cuối là nút đến. Chồng hai base và nối thêm đúng base cuối để kéo dài chuỗi.",
        "hp": "HP07"
      },
      {
        "term": "Đường Euler và khả năng nhận diện",
        "text": "Một đường Euler dùng mỗi bản sao cạnh đúng một lần. Điều kiện tồn tại đường đi và điều kiện nghiệm duy nhất là hai câu hỏi riêng. Mô hình này xét một chuỗi tuyến tính biết đầu AT.",
        "hp": "HP11"
      }
    ],
    "source": {
      "name": "Compeau, Pevzner & Tesler · de Bruijn graphs",
      "url": "https://doi.org/10.1038/nbt.2023",
      "description": "Bài tổng quan của tác giả giới thiệu cách biểu diễn lắp ráp bằng đồ thị. Đọc ví dụ nút và cạnh trước khi gán nhãn cho hình. kmers.tsv là đa tập nhỏ do khóa học tạo để kiểm hết mọi nghiệm."
    },
    "steps": [
      {
        "title": "Xây đồ thị",
        "action": "Viết bảy cạnh từ kmers.tsv. Đếm bước đi cho từng cạnh và chỉ ra nút rẽ. Đặt thẻ ở AT, theo cạnh ATG và ghi chữ G mới vào cuối.",
        "check": "Đường AT → TG → GA → AT sử dụng ATG, TGA, GAT rồi trở lại điểm rẽ."
      },
      {
        "title": "Khôi phục hai ứng viên",
        "action": "Vẽ hai vòng có điểm chung AT. Đi vòng qua TG trước, qua TC sau, cuối cùng dùng cạnh ATT. Đổi thứ tự hai vòng và ghi hai chuỗi.",
        "check": "Mỗi cách dùng 7 cạnh và sinh 9 ký tự; cả hai đều bắt đầu bằng AT và kết thúc bằng TT."
      },
      {
        "title": "Bắt lỗi bằng chiều ngược",
        "action": "Trượt cửa sổ 3 trên từng ứng viên. So cả số lần xuất hiện của từng k-mer với bảng đầu vào. Thử tìm trường hợp số nút đúng nhưng đa tập cạnh sai.",
        "check": "Hai bộ đếm phải bằng nhau trên toàn bộ bảy nhãn. Tập hợp thông thường bỏ sót lỗi đếm lặp."
      },
      {
        "title": "Bổ sung quan sát",
        "action": "Giả sử cùng phân tử còn có một đoạn dài bốn base GATC. Tìm trực tiếp trên hai ứng viên. Đổi đoạn quan sát thành TGAT và dự báo khả năng phân giải.",
        "check": "GATC giữ một ứng viên; TGAT có ở cả hai nên dù dài bằng nhau vẫn không phân giải được thứ tự vòng."
      }
    ],
    "results": "Hai nghiệm là ATCATGATT và ATGATCATT. Chỉ ATGATCATT chứa GATC. Bảy 3-mer ban đầu chưa đủ để chọn một trình tự duy nhất.",
    "limitation": "Giả định biết chiều, đầu chuỗi, số lần k-mer, cùng với điều kiện không có lỗi. Liệt kê bằng quay lui chỉ thích hợp phổ rất nhỏ; chi phí có thể tăng nhanh khi thêm nhánh.",
    "challenge": "Giải thích vì sao xáo thứ tự các hàng bảng đầu vào không đổi nghiệm. Đề xuất một 4-mer chỉ giữ nghiệm thứ nhất và chứng minh bằng hai phép tìm chuỗi.",
    "rubric": [
      {
        "criterion": "Lập đúng đủ các cạnh và chiều",
        "points": 20
      },
      {
        "criterion": "Dựng hai chuỗi và kiểm đa tập ngược",
        "points": 35
      },
      {
        "criterion": "Thử hai quan sát 4-mer và giải thích",
        "points": 25
      },
      {
        "criterion": "Nêu giả định và giới hạn của quay lui",
        "points": 20
      }
    ],
    "workflowLabels": [
      "7 cạnh có số lần",
      "AT nối hai vòng",
      "2 đường Euler từ AT",
      "Đo thêm GATC • 1 nghiệm"
    ],
    "workflow": "study-projects/DA07/quy-trinh.png",
    "figure": "study-projects/DA07/ket-qua.png",
    "report": "study-projects/DA07/BAO-CAO.md",
    "notebook": "colab/DA07.ipynb",
    "zip": "goi-do-an/DA07.zip"
  },
  {
    "id": "DA08",
    "title": "Giao khoảng BED và số base thực sự được phủ",
    "units": [
      "HP04",
      "HP05",
      "HP07",
      "HP12"
    ],
    "question": "Ba peak chồng lên vùng A có thể cho tổng số bp giao lớn hơn chiều dài A bằng cách nào?",
    "abstract": "Một bộ BED nhỏ cho phép nhìn cùng dữ liệu theo ba đơn vị: số cặp giao, tổng chiều dài các giao và số base duy nhất được phủ. Báo cáo dựng lại phép giao bằng công thức và phép hợp bằng thuật toán quét.",
    "hypothesis": "Nếu hai peak phủ một số base giống nhau trong cùng vùng đích, tổng chiều dài các giao theo cặp vượt số base duy nhất được phủ.",
    "background": [
      {
        "term": "BED và khoảng nửa mở",
        "text": "Trên một chromosome, [10,20) mô tả các vị trí 10 đến 19, rộng 10 bp. Hai đoạn [10,20) và [20,25) có biên chung nhưng độ dài giao bằng 0.",
        "hp": "HP05"
      },
      {
        "term": "Giao và hợp",
        "text": "Hai khoảng [a,b),[c,d) có độ dài giao max(0,min(b,d)−max(a,c)). Lấy hợp những giao rồi mới cộng sẽ đếm mỗi vị trí nhiều nhất một lần.",
        "hp": "HP07"
      },
      {
        "term": "Tỷ lệ phủ",
        "text": "Mẫu số là chiều dài vùng đích. Đếm số peak phù hợp câu hỏi có bao nhiêu khoảng gặp vùng, còn unique_bp/width trả lời bao nhiêu phần của vùng được phủ.",
        "hp": "HP12"
      }
    ],
    "source": {
      "name": "UCSC Genome Browser · định dạng BED",
      "url": "https://genome.ucsc.edu/FAQ/FAQformat.html#format1",
      "description": "Đọc mô tả chromStart và chromEnd trong mục BED. Hai tệp targets.bed và peaks.bed nằm trên chrDemo, một hệ tọa độ mô phỏng; ba cột đầu tuân quy ước BED. Cột bốn là nhãn."
    },
    "steps": [
      {
        "title": "Vẽ trục tọa độ",
        "action": "Kẻ trục từ 5 đến 49 bp, đánh các khoảng trên hai tầng. Gạch bên trái, mở bên phải. So sánh start của B và end của P3.",
        "check": "B bắt đầu ở 24, P3 kết thúc ở 24; không có bp giao giữa hai khoảng."
      },
      {
        "title": "Tính giao cho A",
        "action": "Tính ba giao với P1, P2, P3. Ghi đoạn thay vì chỉ ghi số rồi đánh dấu những base nằm trong hai giao đầu.",
        "check": "[10,15), [12,18), [18,20) có chiều dài 5, 6, 2 bp; phần [12,15) bị tính hai lần."
      },
      {
        "title": "Gộp và kiểm bằng tập hợp",
        "action": "Sắp giao theo tọa độ trái. Khi điểm trái mới không lớn hơn điểm phải hiện tại, mở rộng điểm phải. Đối chiếu bằng liệt kê tập các vị trí nguyên trên ví dụ nhỏ.",
        "check": "A phủ 10/10 bp, B phủ 3/8 bp và C phủ 0/6 bp. Độ phủ duy nhất luôn nằm trong [0,1]."
      },
      {
        "title": "Thử biên ở vị trí C",
        "action": "Trong bản sao, đổi end của P5 từ 40 thành 41. Giữ bộ đích cố định, tiên đoán mọi thay đổi.",
        "check": "C từ 0 lên 1 bp giao; A và B giữ nguyên. Mức thay đổi phát sinh từ đúng một base thuộc [40,41)."
      }
    ],
    "results": "A có 3 cặp giao với tổng 13 bp nhưng chỉ 10 bp duy nhất. B có 1 cặp phủ 37,5% vùng. C không có bp giao dù một peak kết thúc ngay tại đầu của C.",
    "limitation": "Các khoảng phải dùng cùng bộ tham chiếu, chromosome và hệ tọa độ. Khoảng giao vật lý chưa cung cấp bằng chứng điều hòa gene; dữ liệu không có cường độ hoặc mẫu lặp.",
    "challenge": "Bổ sung P6 giống hệt P1. Dự báo hits, pair_bp, unique_bp của A và giải thích vì sao mẫu số theo gene khác mẫu số theo peak.",
    "rubric": [
      {
        "criterion": "Đọc đúng BED và phản ví dụ ở biên",
        "points": 20
      },
      {
        "criterion": "Tính tay ba giao và chỉ ra 3 bp lặp",
        "points": 30
      },
      {
        "criterion": "Kiểm hợp bằng hai cách và perturbation một base",
        "points": 30
      },
      {
        "criterion": "Diễn giải theo đơn vị và giới hạn sinh học",
        "points": 20
      }
    ],
    "workflowLabels": [
      "3 vùng • 5 peak",
      "Cắt phần giao theo cặp",
      "Gộp phần trùng trên trục",
      "Vùng A • 13 → 10 bp"
    ],
    "workflow": "study-projects/DA08/quy-trinh.png",
    "figure": "study-projects/DA08/ket-qua.png",
    "report": "study-projects/DA08/BAO-CAO.md",
    "notebook": "colab/DA08.ipynb",
    "zip": "goi-do-an/DA08.zip"
  },
  {
    "id": "DA09",
    "title": "Độ ổn định của nhánh qua bốn trình tự rbcL",
    "units": [
      "HP05",
      "HP08",
      "HP09",
      "HP10"
    ],
    "question": "Nếu chỉ đọc 60 nt thay cho 300 nt, tỷ lệ lần lấy mẫu còn đủ thông tin để tách bốn cây thay đổi thế nào?",
    "abstract": "Theo dõi phiếu của từng cột so sánh ở bốn CDS lục lạp rồi lấy mẫu lại các cột tại hai độ dài. Thí nghiệm tách hai nguyên nhân dễ nhầm: xuất hiện tín hiệu ủng hộ nhánh khác và thiếu cột đủ thông tin để kết luận.",
    "hypothesis": "Cửa sổ ngắn có thể tạo nhiều lần hòa khi lấy mẫu lại dù các cột có tín hiệu vẫn ủng hộ cùng một cách tách.",
    "background": [
      {
        "term": "Cột tương đồng",
        "text": "Bốn trình tự bắt đầu ở đầu CDS rbcL theo cùng hướng. Bài sử dụng cửa sổ 300 nt bằng nhau, giả định các cột tương ứng ở đoạn này qua so sánh theo vị trí. Với đoạn có chèn/xóa phải kiểm chứng căn chỉnh lại.",
        "hp": "HP08"
      },
      {
        "term": "Quartet và cột 2–2",
        "text": "Bốn lá A, B, C, D có ba cách tách hai cặp không gốc. Cột G,G,A,A cho một phiếu AB|CD. Cột G,G,G,A vẫn biến thiên nhưng chưa phân biệt cách tách đôi theo quy tắc này.",
        "hp": "HP09"
      },
      {
        "term": "Bootstrap phi tham số",
        "text": "Giữ bốn loài cố định và lấy các cột có hoàn lại cho đến đủ độ dài cũ. Lặp, ghi nhánh có số phiếu lớn nhất hoặc đánh dấu hòa. Hòa khi không có cột 2–2 cũng phải vào mẫu số.",
        "hp": "HP10"
      }
    ],
    "source": {
      "name": "NCBI RefSeq · bốn bản ghi lục lạp",
      "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1",
      "description": "Mở FEATURES, tìm rbcL, đối chiếu tọa độ CDS và strand với records.tsv. A = Arabidopsis thaliana (NC_000932.1), B = Brassica rapa (NC_040849.1), C = Oryza sativa (NC_001320.1), D = Zea mays (NC_001666.2). Bốn lát cắt 300 nt được giữ nguyên từ gói DA02.",
      "extra": [
        [
          "RefSeq Brassica rapa",
          "https://www.ncbi.nlm.nih.gov/nuccore/NC_040849.1"
        ],
        [
          "RefSeq Oryza sativa",
          "https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1"
        ],
        [
          "RefSeq Zea mays",
          "https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2"
        ],
        [
          "Felsenstein · bootstrap trên cây",
          "https://doi.org/10.1111/j.1558-5646.1985.tb00420.x"
        ]
      ]
    },
    "steps": [
      {
        "title": "Nhận diện bốn hàng",
        "action": "Đọc bốn accession cùng phiên bản rồi đối chiếu đúng thứ tự A–D. Kiểm độ dài bằng nhau, nucleotide hợp lệ và vị trí đầu đều lấy từ đầu CDS.",
        "check": "4 hàng, 300 cột, 1 gene lục lạp; 300 cột không đồng nghĩa với 300 gene độc lập."
      },
      {
        "title": "Cho phiếu theo cột",
        "action": "Lấy ba cột tự dựng G,G,A,A; G,A,G,A; G,G,G,A. Cho mỗi cột một phiếu hoặc xếp loại khác. Chạy trên 300 cột và tô màu vị trí có thông tin.",
        "check": "Ba ví dụ lần lượt cho AB|CD, AC|BD và nhóm khác; 24/300 cột thật cho AB|CD."
      },
      {
        "title": "Lấy mẫu với hoàn lại",
        "action": "Giữ cả bốn ký tự trong một cột khi rút. Chạy 1.000 lần với seed 2711. Ghi rõ cách xử lý hòa khi không tìm được người thắng duy nhất.",
        "check": "Tổng ba số lần thắng và số lần hòa bắt buộc bằng 1.000 cho từng cửa sổ."
      },
      {
        "title": "So cửa sổ ngắn",
        "action": "Chạy 60 cột đầu bằng cùng seed. Tách dòng hòa khỏi dòng ủng hộ nhánh đối thủ. So lần nữa sau khi đổi seed để xem vai trò của dao động Monte Carlo.",
        "check": "Mốc gốc là 982 lần AB|CD, 18 lần hòa và 0 lần nhánh khác thắng trong 60 nt."
      }
    ],
    "results": "Ở 300 nt, 24 cột 2–2 đều bỏ phiếu AB|CD, 276 cột còn lại thuộc nhóm khác. Trong 1.000 lần bootstrap có 1.000 lần AB|CD thắng; với 60 nt chỉ còn 982 lần thắng và 18 lần hòa.",
    "limitation": "Đây là quy tắc bỏ phiếu cột 2–2 trên một locus và chỉ bốn loài. Tỷ lệ bootstrap là độ ổn định có điều kiện của quy tắc; một cây loài cần thêm locus, căn chỉnh phù hợp và mô hình tiến hóa.",
    "challenge": "Tìm cửa sổ 60 nt có ít cột 2–2 nhất. Dự đoán tần suất hòa từ (1−m/60)^60, với m là số cột ủng hộ duy nhất trong cửa sổ, và đối chiếu chạy lại.",
    "rubric": [
      {
        "criterion": "Truy được bốn accession và thứ tự lá",
        "points": 20
      },
      {
        "criterion": "Chấm cột phát sinh chủng loại và ghi mẫu số",
        "points": 30
      },
      {
        "criterion": "Thực hiện bootstrap, báo cả số hòa và độ nhạy",
        "points": 30
      },
      {
        "criterion": "Phân biệt nhánh gene và cây loài",
        "points": 20
      }
    ],
    "workflowLabels": [
      "4 RefSeq • cùng gene",
      "300 cột • 24 phiếu 2–2",
      "1.000 lần lấy mẫu cột",
      "300 nt: 0 hòa • 60 nt: 18 hòa"
    ],
    "workflow": "study-projects/DA09/quy-trinh.png",
    "figure": "study-projects/DA09/ket-qua.png",
    "report": "study-projects/DA09/BAO-CAO.md",
    "notebook": "colab/DA09.ipynb",
    "zip": "goi-do-an/DA09.zip"
  },
  {
    "id": "DA10",
    "title": "Làm giàu chức năng khi thay đổi tập nền",
    "units": [
      "HP05",
      "HP10",
      "HP13",
      "HP17"
    ],
    "question": "Một tập chọn cố định có vẻ giàu chức năng hơn bao nhiêu khi đưa cả các gene chưa từng được đo vào nền?",
    "abstract": "Dùng danh mục 40 gene mô phỏng và một nhãn chức năng để kiểm định đuôi trên của phân phối siêu bội. Bài yêu cầu truy rõ bốn số N, K, n, k, mô tả cơ chế chọn mẫu và viết lại phát biểu sau khi sửa tập nền.",
    "hypothesis": "Khi các gene thêm vào nền đều không mang nhãn, số gene có nhãn kỳ vọng giảm, làm tỷ số làm giàu tăng dù tập chọn không thay đổi.",
    "background": [
      {
        "term": "Chú giải chức năng",
        "text": "Một mục chức năng nối gene với một nhóm có ý nghĩa sinh học. Phép thử cần danh tính gene nhất quán và phiên bản chú giải. Cột term trong bài là một nhãn giả lập để cô lập ảnh hưởng của tập nền.",
        "hp": "HP05"
      },
      {
        "term": "Quần thể nền",
        "text": "Tập các gene có cơ hội đi vào danh sách chọn. Khi thiết bị chỉ nhận ra 20 gene, 20 gene chưa đo có xác suất được chọn bằng 0 theo thiết kế. Đưa chúng vào nền làm thay đổi giả thuyết không.",
        "hp": "HP13"
      },
      {
        "term": "Đuôi siêu bội",
        "text": "Rút n gene không hoàn lại từ N gene, K gene mang nhãn. Cộng P(X=j) từ j=k tới min(n,K). Enrichment fold bằng số quan sát chia kỳ vọng nK/N.",
        "hp": "HP10"
      }
    ],
    "source": {
      "name": "Gene Ontology Consortium · enrichment analysis",
      "url": "https://geneontology.org/docs/go-enrichment-analysis/",
      "description": "Đọc phần REFERENCE LIST để nhận diện danh sách nền khi dùng PANTHER. Tệp genes.tsv dùng 40 mã g01–g40 tự tạo, ba cột nhị phân measured, selected, term. Không gửi các mã giả đến dịch vụ GO."
    },
    "steps": [
      {
        "title": "Khóa danh sách đầu vào",
        "action": "Kiểm tra gene duy nhất, giá trị 0/1 và mọi gene được chọn đều nằm trong measured. Vẽ sơ đồ 40 gene trong danh mục, khoanh 20 gene đo được.",
        "check": "Danh sách chọn có 6 gene, gồm 4 gene mang nhãn; 7 gene có nhãn đều được đo."
      },
      {
        "title": "Tính theo nền đo được",
        "action": "Ghi N=20, K=7, n=6, k=4. Tính kỳ vọng 6×7/20 và fold; xác suất đuôi cộng j=4,5,6. Giải thích mẫu số là số cách chọn sáu trong hai mươi.",
        "check": "Kỳ vọng 2,1 và fold xấp xỉ 1,905; p một phía xấp xỉ 0,07766."
      },
      {
        "title": "Kiểm độ nhạy của nền",
        "action": "Tính lại với N=40. Giữ nguyên số gene mang nhãn và tập chọn. Ghi bảng trước/sau cùng hai đường kỳ vọng và quan sát.",
        "check": "Kỳ vọng giảm còn 1,05, fold tăng lên 3,810; p xấp xỉ 0,00500."
      },
      {
        "title": "Phản biện kết quả",
        "action": "Viết câu kết luận áp dụng cho tập gene có thể được chọn. Nêu lý do cả hai phép tính số học đều chạy đúng nhưng một thiết kế nền không phù hợp câu hỏi.",
        "check": "Dữ liệu chỉ có một nhãn mô phỏng. Khi thử đồng thời nhiều nhóm thực, cần xử lý số phép thử và ghi phiên bản chú giải."
      }
    ],
    "results": "Trên nền đo được, 4 gene có nhãn so với kỳ vọng 2,10 cho fold 1,9048 và p=0,077657. Trên toàn danh mục, số quan sát vẫn là 4, còn kỳ vọng giảm xuống 1,05, fold 3,8095 và p=0,004997.",
    "limitation": "Giả thuyết không coi mỗi tập n gene trong nền là đồng khả năng. Với dữ liệu thật, độ dài gene, độ biểu hiện hoặc thiên lệch phát hiện có thể ảnh hưởng đến chọn gene. Một nhãn mô phỏng chưa đại diện toàn ontology.",
    "challenge": "Giữ N=40 nhưng gắn nhãn cho 7 gene chưa đo. Tính lại K và kỳ vọng. Dự đoán vì sao fold trở về giá trị của nền 20 dù giá trị p có thể khác.",
    "rubric": [
      {
        "criterion": "Xác minh nguồn đo và bốn số N,K,n,k",
        "points": 20
      },
      {
        "criterion": "Tính kỳ vọng, fold và xác suất đúng chiều",
        "points": 30
      },
      {
        "criterion": "Lập hai mô hình nền và thí nghiệm đổi 7 nhãn",
        "points": 30
      },
      {
        "criterion": "Bàn sai lệch chọn mẫu và đa kiểm định",
        "points": 20
      }
    ],
    "workflowLabels": [
      "40 gene • 20 đo được",
      "Tập chọn • 4/6 có nhãn",
      "Đổi N từ 20 thành 40",
      "Kỳ vọng • 2,10 → 1,05"
    ],
    "workflow": "study-projects/DA10/quy-trinh.png",
    "figure": "study-projects/DA10/ket-qua.png",
    "report": "study-projects/DA10/BAO-CAO.md",
    "notebook": "colab/DA10.ipynb",
    "zip": "goi-do-an/DA10.zip"
  },
  {
    "id": "DA11",
    "title": "Methyl hóa vùng phụ thuộc cách đặt trọng số",
    "units": [
      "HP10",
      "HP11",
      "HP14",
      "HP17"
    ],
    "question": "Hai cách tính methyl hóa vùng cho cùng một mẫu có thể lệch nhau đến đâu nếu một CpG có độ phủ gấp mười?",
    "abstract": "Từ số lượt đọc methyl hóa và chưa methyl hóa, tính cả trung bình theo CpG và tỷ lệ gộp theo lượt đọc. Khớp tập vị trí giữa hai mẫu, xử lý mẫu số 0 và thử thay đổi ngưỡng độ phủ trước khi diễn giải khác biệt.",
    "hypothesis": "Tại mẫu A, CpG có độ phủ cao đồng thời có tỷ lệ methyl hóa cao, nên tỷ lệ gộp theo read cao hơn trung bình theo vị trí.",
    "background": [
      {
        "term": "CpG và số đếm",
        "text": "CpG mô tả C đứng trước G trên một mạch. Trong bảng, m và u là số lượt gọi methyl hóa và chưa methyl hóa cho cùng vị trí ở cùng mẫu. Độ phủ tại vị trí là m+u.",
        "hp": "HP14"
      },
      {
        "term": "Đại lượng cần ước tính",
        "text": "Trung bình m/(m+u) theo vị trí cho mỗi vị trí trọng số bằng nhau. Tổng m chia tổng (m+u) cho mỗi lượt đọc trọng số bằng nhau. Hai con số trả lời hai câu hỏi lấy mẫu khác nhau.",
        "hp": "HP10"
      },
      {
        "term": "Thiếu dữ liệu và ngưỡng",
        "text": "m=u=0 cho mẫu số 0, tức chưa quan sát. Muốn so hai mẫu trên cùng vị trí, một site phải có đủ độ phủ ở cả hai. Độ phủ lớn không thay thế số mẫu sinh học độc lập.",
        "hp": "HP11"
      }
    ],
    "source": {
      "name": "Bismark · bảng methylation và coverage",
      "url": "https://felixkrueger.github.io/Bismark/options/methylation-extraction/",
      "description": "Đọc mục coverage output để nhận ra số lượt methylated và unmethylated. counts.tsv là bảng tổng hợp mô phỏng hai mẫu × bốn CpG; cột site mang mã quy ước, không phải tọa độ thực."
    },
    "steps": [
      {
        "title": "Đọc trường hợp mẫu số 0",
        "action": "Tính độ phủ mỗi mẫu tại CpG4. Viết một câu riêng cho A và B. Đánh dấu các vị trí đủ dữ liệu ở cả hai mẫu trước khi tính tỷ lệ.",
        "check": "Ở A, CpG4 có 0+0 lượt; ở B là 0+10. Mẫu A thiếu dữ liệu còn B quan sát tỷ lệ bằng 0."
      },
      {
        "title": "Tính tay hai cách cho A",
        "action": "Giữ CpG1–3. Tính (0,9+0,1+0,9)/3. Sau đó tính (9+1+90)/(10+10+100). Nêu yếu tố nào được cho trọng số cao.",
        "check": "Trung bình vị trí bằng 63,33%; tỷ lệ gộp bằng 83,33%. CpG3 đóng góp 100/120 lượt cho đại lượng thứ hai."
      },
      {
        "title": "So với B",
        "action": "Lặp phép tính cùng ba CpG cho mẫu B. Vẽ hai cột theo mỗi mẫu và so chênh lệch A trừ B bằng điểm phần trăm.",
        "check": "Ở B, các CpG có cùng độ phủ nên cả hai kết quả đều là 60%. Hai chênh lệch lần lượt 3,33 và 23,33 điểm phần trăm."
      },
      {
        "title": "Thay điều kiện đủ dữ liệu",
        "action": "Tăng ngưỡng từ 1 lên 10 rồi 11 ở cả hai mẫu. Ghi cả số vị trí chung sau mỗi lần. Đặt ký hiệu thiếu nếu không còn vị trí.",
        "check": "Số site chung lần lượt 3, 3, 0; tại ngưỡng 11 kết quả phải báo thiếu cho cả hai mẫu."
      }
    ],
    "results": "Mẫu A cho 63,33% khi cân bằng CpG và 83,33% khi cân bằng read. Mẫu B cho 60% theo cả hai cách. Tăng ngưỡng độ phủ lên 11 làm mất toàn bộ site có thể so chung.",
    "limitation": "Hai mẫu mô phỏng chỉ minh họa lựa chọn trọng số. Chưa có lặp sinh học hoặc mô hình sai số chuyển đổi nên không thể kiểm định biến đổi methyl hóa ở quần thể.",
    "challenge": "Chia đồng thời m và u của CpG3, mẫu A, cho 10. Tính kết quả nào thay đổi và giải thích cách giữ tỷ lệ tại site nhưng thay trọng số vùng.",
    "rubric": [
      {
        "criterion": "Phân biệt thiếu dữ liệu và methyl hóa 0%",
        "points": 25
      },
      {
        "criterion": "Tính và diễn giải được hai đại lượng",
        "points": 30
      },
      {
        "criterion": "Giữ site chung và kiểm tra ba ngưỡng",
        "points": 25
      },
      {
        "criterion": "Trình bày đơn vị, lặp sinh học và giới hạn",
        "points": 20
      }
    ],
    "workflowLabels": [
      "2 mẫu × 4 CpG",
      "Ghép vị trí có độ phủ",
      "Mỗi site hay mỗi read?",
      "Mẫu A • 63,3% và 83,3%"
    ],
    "workflow": "study-projects/DA11/quy-trinh.png",
    "figure": "study-projects/DA11/ket-qua.png",
    "report": "study-projects/DA11/BAO-CAO.md",
    "notebook": "colab/DA11.ipynb",
    "zip": "goi-do-an/DA11.zip"
  },
  {
    "id": "DA12",
    "title": "Từ tọa độ tinh thể đến bản đồ tiếp xúc crambin",
    "units": [
      "HP05",
      "HP10",
      "HP15",
      "HP18"
    ],
    "question": "Hai amino acid xa nhau trên chuỗi có thể gần nhau trong cấu trúc crambin đến mức nào?",
    "abstract": "Phân tích 46 tọa độ Cα từ cấu trúc thực nghiệm 1CRN. Dựng một ma trận tiếp xúc đối xứng nhưng đếm mỗi cặp duy nhất một lần, khảo sát ba ngưỡng khoảng cách rồi quay lại bản ghi PDB để đặt giới hạn cho suy luận.",
    "hypothesis": "Trong cấu trúc gấp cuộn sẽ có cặp cách nhau nhiều vị trí trên chuỗi nhưng có khoảng cách Cα không quá 8 Å. Tăng ngưỡng khoảng cách làm số tiếp xúc tăng.",
    "background": [
      {
        "term": "Carbon alpha (Cα)",
        "text": "Mỗi amino acid chuẩn có carbon alpha trong khung chính. Đại diện mỗi residue bằng một điểm Cα giúp dựng bản đồ hình học thô. Điểm này bỏ qua hướng và tương tác riêng của chuỗi bên.",
        "hp": "HP15"
      },
      {
        "term": "Khoảng cách Euclid",
        "text": "Độ xa trong không gian là căn bậc hai của tổng bình phương chênh tọa độ x, y, z. Tọa độ PDB dùng Å; 1 Å bằng 0,1 nm. Độ xa trong trình tự lại tính bằng số vị trí |j−i|.",
        "hp": "HP10"
      },
      {
        "term": "Ma trận tiếp xúc",
        "text": "Ghi 1 nếu cặp thỏa khoảng cách đã chọn và đủ xa theo trình tự. Hình biểu diễn cả (i,j) và (j,i) vì khoảng cách đối xứng. Bảng đếm chỉ lấy i<j để mỗi cặp đóng góp một lần.",
        "hp": "HP15"
      }
    ],
    "source": {
      "name": "RCSB Protein Data Bank · 1CRN",
      "url": "https://www.rcsb.org/structure/1CRN",
      "description": "Trong mục Experimental Data, tra phương pháp tinh thể học tia X và độ phân giải 1,5 Å. Trong 3D View, chọn chuỗi A và xem hai residue 3 và 46. ca.tsv lưu tọa độ Cα chuỗi A trích ngày 28/11/2026 từ tệp PDB chính thức.",
      "extra": [
        [
          "Tệp tọa độ gốc 1CRN",
          "https://files.rcsb.org/download/1CRN.pdb"
        ]
      ]
    },
    "steps": [
      {
        "title": "Đối chiếu tọa độ",
        "action": "Kiểm 46 mã vị trí từ 1 đến 46 trong ca.tsv. So một hàng với dòng ATOM có tên nguyên tử CA của chuỗi A. Phân biệt CA trong trường tên nguyên tử với mã ký hiệu ion calcium.",
        "check": "Mỗi residue chỉ có một hàng. Tệp có ba tọa độ tính bằng Å cho mỗi hàng."
      },
      {
        "title": "Xác định tập cặp đủ điều kiện",
        "action": "Chỉ xét i<j và j−i≥5. Từ 46 vị trí, số cặp theo từng khoảng cách d là 46−d. Cộng từ d=5 đến 45 để kiểm số cặp trước lọc khoảng cách.",
        "check": "Có 861 cặp đủ điều kiện. Ma trận đối xứng có thể hiện hai chấm cho mỗi cặp."
      },
      {
        "title": "Dựng bản đồ tiếp xúc",
        "action": "Dùng khoảng cách Euclid cho các cặp, giữ d≤8 Å. Khoanh cặp có độ cách xa nhất trên chuỗi; tìm hai chấm đối xứng tương ứng trên hình.",
        "check": "Cặp 3–46 cách 43 vị trí nhưng chỉ cách 6,148 Å theo Cα. Bản đồ có 67 cặp duy nhất đạt ngưỡng."
      },
      {
        "title": "Phản biện lựa chọn ngưỡng",
        "action": "So ba ngưỡng 6, 8 và 10 Å trên cùng tập 861 cặp. Xem lại cấu trúc 3D một cặp mới xuất hiện. Viết chú thích nêu đơn vị, đại diện nguyên tử và bộ lọc dọc chuỗi.",
        "check": "Số cặp phải tăng không giảm, lần lượt 23, 67, 180. Một tiếp xúc hình học không tự xác lập liên kết hóa học."
      }
    ],
    "results": "Trong 861 cặp có |j−i|≥5, có 23 / 67 / 180 cặp nằm trong ngưỡng 6 / 8 / 10 Å. Ở 8 Å, cặp 3–46 có khoảng cách theo chuỗi lớn nhất (43 vị trí) và khoảng cách không gian 6,148 Å.",
    "limitation": "Một cấu trúc tinh thể là ảnh chụp trong điều kiện đo. Khoảng cách giữa hai Cα không xác định năng lượng liên kết, động học hoặc chức năng. Độ phân giải của dữ liệu không đồng nghĩa với sai số của từng khoảng cách.",
    "challenge": "Lặp với điều kiện j−i≥10. Dự báo số cặp đủ điều kiện từ tổng 46−d rồi kiểm bằng code. So cả số tuyệt đối và tỷ lệ nhằm tránh đổi mẫu số ngầm.",
    "rubric": [
      {
        "criterion": "Truy đúng bản ghi, chuỗi, nguyên tử và đơn vị",
        "points": 20
      },
      {
        "criterion": "Kiểm số cặp bằng công thức độc lập",
        "points": 30
      },
      {
        "criterion": "Vẽ ma trận, tìm cặp cụ thể, so ba ngưỡng",
        "points": 30
      },
      {
        "criterion": "Diễn giải hình học và giới hạn cấu trúc",
        "points": 20
      }
    ],
    "workflowLabels": [
      "PDB 1CRN • chuỗi A",
      "46 điểm Cα trong 3D",
      "861 cặp xa ≥5 vị trí",
      "8 Å • 67 cặp tiếp xúc"
    ],
    "workflow": "study-projects/DA12/quy-trinh.png",
    "figure": "study-projects/DA12/ket-qua.png",
    "report": "study-projects/DA12/BAO-CAO.md",
    "notebook": "colab/DA12.ipynb",
    "zip": "goi-do-an/DA12.zip"
  }
];

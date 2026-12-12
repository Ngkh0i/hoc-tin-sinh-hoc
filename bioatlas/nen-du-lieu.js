const nenDuLieu = [
  {
    id: "files",
    title: "Tệp, đường dẫn và bảng mẫu",
    english: "File, path & metadata",
    course: "Tin học",
    question: "Một bảng có bốn dòng. Bạn dựa vào đâu để nói có ba mẫu?",
    why: "Trước khi đếm, bạn cần mở đúng tệp và hiểu mỗi hàng đại diện cho điều gì. Hai bảng cùng tên có thể mô tả hai đợt thu thập khác nhau.",
    sections: [
      {
        title: "Tìm đúng cuốn sổ",
        text: "Hãy hình dung mỗi dự án là một ngăn tủ. Bên trong có ngăn dữ liệu gốc, ngăn kết quả và một cuốn sổ mô tả mẫu. Tên samples.tsv chỉ cho biết tên cuốn sổ. Đường dẫn data/samples.tsv còn cho biết phải mở ngăn nào, tính từ nơi bạn đang đứng."
      },
      {
        title: "Đổi chỗ đứng, đổi cách chỉ đường",
        text: "Trong terminal Unix, pwd cho biết thư mục hiện tại. Giả sử bạn đang ở /home/lan/atlas. Từ đây, data/samples.tsv và /home/lan/atlas/data/samples.tsv trỏ đến cùng tệp. Nếu bạn chuyển vào thư mục data, đường dẫn tương đối đến tệp đó rút còn samples.tsv. Đường dẫn tuyệt đối vẫn bắt đầu từ dấu / ở gốc."
      },
      {
        title: "Đọc tiêu đề trước khi đếm",
        text: "Trong một bảng TSV, các cột cách nhau bằng ký tự tab. Giả sử hàng đầu ghi sample_id và count. Ba hàng bên dưới lần lượt ghi A và 12, B và 18, C và 30. Cột đầu nhận diện mẫu. Cột sau ghi giá trị đo. Sổ mô tả đi kèm cần cho biết count đếm gì, đơn vị nào và mỗi mã được cấp cho đối tượng nào."
      },
      {
        title: "Bốn, ba hay sáu mươi?",
        text: "Nếu cả bốn dòng đều kết thúc bằng ký tự xuống dòng, wc -l data/samples.tsv trả về 4. Bỏ hàng tiêu đề còn 3 bản ghi. Cộng cột count được 60. Cả ba số đều đúng cho ba câu hỏi khác nhau. Khi dòng cuối thiếu ký tự xuống dòng, wc -l còn có thể trả về 3 dù mắt bạn vẫn thấy bốn dòng."
      },
      {
        title: "Thử thay một chi tiết",
        text: "Giờ thêm một lần đo mẫu A được 15. Bảng có bốn bản ghi và ba mã mẫu. Muốn biết có bao nhiêu đơn vị sinh học độc lập, hãy tra bảng mô tả để xem A, B, C có cùng xuất phát từ một đối tượng hay không. Khi còn thiếu thông tin ấy, câu báo cáo chính xác là “Có bốn lần đo trên ba mã mẫu”."
      }
    ],
    terms: [
      ["Working directory", "Thư mục làm mốc để chương trình tìm một đường dẫn tương đối."],
      ["Relative path", "Đường dẫn tính từ thư mục đang làm việc. Trong Unix, .. chỉ thư mục cha."],
      ["Header", "Hàng tiêu đề mô tả tên các cột."],
      ["Record", "Một bản ghi. Trong bảng đơn giản của bài, mỗi hàng dữ liệu là một bản ghi."],
      ["Metadata", "Thông tin mô tả dữ liệu, chẳng hạn mã đối tượng, thời điểm, đơn vị và cách ghi nhận."]
    ],
    check: {
      question: "Tệp có hàng tiêu đề và bốn lần đo mang mã A, A, B, C. Mỗi dòng đều kết thúc bằng ký tự xuống dòng. Theo thứ tự, wc -l cho bao nhiêu, có bao nhiêu bản ghi và bao nhiêu mã khác nhau?",
      choices: ["4, 4, 3", "5, 4, 3", "5, 3, 3"],
      correct: 1,
      feedback: [
        "Bạn đã đếm đúng các lần đo và các mã. Hàng tiêu đề cũng góp một ký tự xuống dòng cho wc -l.",
        "Có năm ký tự xuống dòng, bốn hàng dữ liệu và ba mã khác nhau. Hai lần đo A cùng mang một mã.",
        "Hai dòng A là hai bản ghi riêng. Chỉ gộp chúng khi câu hỏi yêu cầu đếm số mã khác nhau."
      ],
      hints: [
        "Viết ra ba nhãn riêng cho ba số cần tìm.",
        "Đếm cả hàng tiêu đề ở bước đầu. Đến bước hai mới bỏ hàng đó.",
        "Đọc dãy A, A, B, C hai lần. Lần đầu đếm từng vị trí, lần sau chỉ đếm mỗi mã một lần."
      ]
    },
    transfer: {
      question: "Bạn đang ở /home/lan/atlas/reports. Tệp cần mở là /home/lan/atlas/data/visits.tsv. Mỗi hàng dữ liệu ghi một lượt khám, cùng người có thể quay lại. Đường dẫn và cách đếm số người nào phù hợp nếu mỗi người có một mã duy nhất?",
      choices: [
        "data/visits.tsv và đếm mã người khác nhau",
        "../data/visits.tsv và đếm mọi lượt khám",
        "../data/visits.tsv và đếm mã người khác nhau"
      ],
      correct: 2,
      feedback: [
        "Cách đếm phù hợp. Đường dẫn này lại đi tìm thư mục data bên trong reports. Hãy về atlas trước.",
        "Bạn đã tìm đúng tệp. Một người đến hai lần sẽ đóng góp hai lượt khám nhưng chỉ một mã người.",
        "Hai dấu chấm đưa bạn lên atlas. Trong bảng visits.tsv, cột mã người cho phép gộp các lượt khám của cùng một người."
      ],
      hints: [
        "Tách câu hỏi thành vị trí tệp và đối tượng cần đếm.",
        "Hai thư mục reports và data nằm cùng cấp. Dấu .. đưa bạn lên thư mục cha.",
        "Thử hình dung một người đến khám hai lần. Số lượt tăng thêm một, còn số người thì sao?"
      ]
    },
    next: "Mở bài Unix ở trang 183. Trước khi chạy thử, hãy dự đoán số dòng, số bản ghi và số mã mẫu. Sau đó đối chiếu từng con số với câu hỏi ban đầu.",
    sources: [
      {
        title: "Biostar Handbook · The Unix bootcamp, tr. 183–208",
        href: "hoc-biostar.html#hb-183",
        note: "Tra cách tìm thư mục hiện tại ở trang 188, đường dẫn ở trang 192 và phép đếm ở trang 202."
      },
      {
        title: "BioAtlas · Buổi đầu, phần 3",
        href: "buoi-dau-biostar.html#thu",
        note: "Thử lại bảng có ba mã A, B, C và kiểm tra dự đoán."
      },
      {
        title: "Vince Buffalo · Bioinformatics Data Skills, chương 2",
        href: "https://www.oreilly.com/library/view/bioinformatics-data-skills/9781449367480/ch02.html",
        note: "Xem cách tổ chức thư mục và ghi lại bối cảnh của một dự án."
      },
      {
        title: "Software Carpentry · Navigating Files and Directories",
        href: "https://swcarpentry.github.io/shell-novice/02-filedir.html",
        note: "Luyện cách tìm đường dẫn từ nhiều vị trí xuất phát."
      },
      {
        title: "GNU Coreutils · §6.1, wc",
        href: "https://www.gnu.org/software/coreutils/manual/coreutils.pdf#page=54",
        note: "Kiểm tra trường hợp dòng cuối thiếu ký tự xuống dòng trong hướng dẫn chính thức."
      }
    ]
  },
  {
    id: "accession",
    title: "Định danh và phiên bản",
    english: "Gene ID, accession & version",
    course: "Cơ sở dữ liệu sinh học",
    question: "Cùng nói về BCL2L1, vì sao có nơi ghi 598, nơi khác lại ghi NM_001317919.2?",
    why: "Khi tra cứu lại một bài báo, bạn cần tìm đúng đối tượng mà tác giả đã so sánh. Chọn đúng tên gene mới là bước đầu.",
    sections: [
      {
        title: "Một tên gọi, nhiều đối tượng để tra",
        text: "Hãy tưởng tượng trang thông tin gene như một mục lục. Từ mục BCL2L1 ở người, bạn có thể đi đến nhiều bản phiên mã, rồi từ một bản phiên mã mã hóa protein đi đến sản phẩm tương ứng. Mỗi lần chuyển trang, hãy đọc tiêu đề và tự hỏi mình đang xem gene, RNA hay protein."
      },
      {
        title: "Đọc mã từ trái sang phải",
        text: "Trong NCBI Gene, số 598 là Gene ID của BCL2L1 ở người. Trong RefSeq, tiền tố NM_ nhận diện một bản ghi mRNA thuộc nhóm trình tự tham chiếu được tuyển chọn. NP_ nhận diện một bản ghi protein tương ứng thuộc nhóm này. Phần số sau dấu chấm đánh dấu phiên bản trình tự của chính bản ghi đó."
      },
      {
        title: "Theo dấu một bản phiên mã có thật",
        text: "Mở bản ghi NM_001317919.2 ở NCBI Nucleotide. Tiêu đề ghi Homo sapiens, BCL2L1, transcript variant 3, mRNA. Mở tiếp NP_001304848.1 ở NCBI Protein. Trang này ghi sản phẩm Bcl-X(L) và liên kết ngược về NM_001317919.2. Liên kết qua lại giúp kiểm tra rằng bạn đã ghép đúng hai bản ghi."
      },
      {
        title: "Vì sao vừa là biến thể 3 vừa là phiên bản 2?",
        text: "Số 3 trong tên transcript variant 3 phân biệt bản phiên mã này với các bản phiên mã khác của gene. Số 2 trong đuôi .2 cho biết phiên bản của trình tự NM_001317919. Khi trình tự thay đổi, phiên bản tăng. Một lần sửa chú thích có thể giữ nguyên trình tự và số phiên bản. Vì thế nên lưu thêm ngày tra cứu nếu kết luận dựa vào phần chú thích."
      },
      {
        title: "Ghi đủ để người khác tìm lại",
        text: "Một dòng sổ học có thể ghi “Homo sapiens · BCL2L1 · Gene ID 598 · RefSeq NM_001317919.2 · sản phẩm NP_001304848.1 · đối chiếu 12/12/2026”. Nếu dùng cả bộ chú giải, ghi thêm tên bộ, bản phát hành và phiên bản hệ gene tham chiếu. Một mã trình tự đơn lẻ chỉ định được một phần của bộ dữ liệu ấy."
      }
    ],
    terms: [
      ["Gene symbol", "Ký hiệu gene, ví dụ BCL2L1. Ghi kèm loài khi tra cứu."],
      ["Gene ID", "Mã số của một mục gene trong NCBI Gene."],
      ["Accession", "Mã truy cập của bản ghi, ví dụ NM_001317919."],
      ["Accession.version", "Mã kèm phiên bản trình tự, ví dụ NM_001317919.2."],
      ["Release", "Đợt phát hành của cả bộ dữ liệu hoặc bộ chú giải."],
      ["Assembly", "Bản lắp ráp hệ gene dùng làm hệ tọa độ khi định vị các đặc điểm trên genome."]
    ],
    check: {
      question: "Bạn muốn dẫn chính xác trình tự mRNA của biến thể 3 đang học. Mã nào đưa người đọc đến đúng phiên bản đó?",
      choices: ["NM_001317919.2", "Gene ID 598", "NP_001304848.1"],
      correct: 0,
      feedback: [
        "NM_ chỉ mRNA trong ví dụ RefSeq này. Đuôi .2 giữ lại phiên bản trình tự đã được đối chiếu.",
        "598 mở được mục gene BCL2L1. Từ đó còn nhiều bản phiên mã để lựa chọn.",
        "NP_001304848.1 mở sản phẩm protein. Hãy tìm liên kết về mRNA trên trang đó."
      ],
      hints: [
        "Khoanh đối tượng được yêu cầu trước khi nhìn dãy số.",
        "Tìm tiền tố của bản ghi mRNA trong RefSeq.",
        "Giữ cả phần sau dấu chấm để người đọc tra đúng phiên bản trình tự."
      ]
    },
    transfer: {
      question: "Hai nhóm trích cùng một trình tự RefSeq với cùng mã và cùng đuôi phiên bản. Họ lại ghi hai tên mô tả chức năng khác nhau. Bạn kiểm tra điều gì trước?",
      choices: [
        "Chọn mô tả dài hơn vì chứa nhiều thuật ngữ hơn.",
        "Đối chiếu ngày truy cập, lịch sử chú thích và nguồn của từng mô tả.",
        "Kết luận ngay rằng hai nhóm đã dùng hai phiên bản trình tự khác nhau."
      ],
      correct: 1,
      feedback: [
        "Độ dài câu mô tả chưa cho biết bằng chứng hay thời điểm cập nhật. Hãy mở lại nguồn của mỗi mô tả.",
        "Có thể phần chú thích đã được cập nhật trong khi trình tự vẫn giữ nguyên. Ngày, nguồn và lịch sử bản ghi giúp kiểm tra khả năng này.",
        "Hai mã kèm phiên bản đang trùng nhau. Sự khác biệt ở phần mô tả cần được kiểm tra riêng."
      ],
      hints: [
        "Điều thay đổi trong đề là chuỗi ký tự của trình tự hay phần giải thích?",
        "Đuôi phiên bản theo dõi thay đổi ở trình tự. Chú thích có thể được cập nhật riêng.",
        "Tìm bằng chứng cho biết mỗi nhóm đã đọc phần mô tả ở đâu và vào thời điểm nào."
      ]
    },
    next: "Trở lại hình hai bản phiên mã BCL2L1. Ghi rõ mã RNA, mã protein và một nhận định về lượng protein trong mẫu mà bản ghi tham chiếu chưa thể xác nhận.",
    sources: [
      {
        title: "Biostar Handbook · Biological data sources, tr. 278–284",
        href: "hoc-biostar.html#hb-278",
        note: "Tìm cách chọn nguồn dữ liệu và đọc phần về tên gọi ở trang 282."
      },
      {
        title: "Biostar Handbook · The GenBank format, tr. 356–361",
        href: "hoc-biostar.html#hb-356",
        note: "Đối chiếu quy ước đặt tên RefSeq ở trang 360."
      },
      {
        title: "NCBI Gene · BCL2L1, Gene ID 598",
        href: "https://www.ncbi.nlm.nih.gov/gene/598/",
        note: "Kiểm tra loài và xem các bản ghi RefSeq liên quan đến gene."
      },
      {
        title: "NCBI Nucleotide · NM_001317919.2",
        href: "https://www.ncbi.nlm.nih.gov/nuccore/NM_001317919.2",
        note: "Xác nhận tên biến thể bản phiên mã và phiên bản trình tự."
      },
      {
        title: "NCBI Protein · NP_001304848.1",
        href: "https://www.ncbi.nlm.nih.gov/protein/NP_001304848.1",
        note: "Tìm liên kết về mRNA tham chiếu của Bcl-X(L)."
      },
      {
        title: "NCBI · Sequence Identifiers",
        href: "https://www.ncbi.nlm.nih.gov/genbank/sequenceids/",
        note: "Đối chiếu ý nghĩa của accession và phần phiên bản sau dấu chấm."
      }
    ]
  },
  {
    id: "script",
    title: "Thao tác có thể kiểm tra lại",
    english: "Shell, script & provenance",
    course: "Lập trình",
    question: "Một tháng sau, bạn có thể chứng minh con số 3 trong báo cáo đến từ đâu?",
    why: "Lưu câu lệnh giúp bạn làm lại một thao tác. Muốn kiểm tra kết quả, bạn còn cần đúng đầu vào, quy ước của bảng và một ví dụ đã biết đáp án.",
    sections: [
      {
        title: "Viết lời giải cho người sẽ làm lại",
        text: "Bạn nhờ một người đếm số mã trong sổ. Họ cần biết cuốn sổ nào, cột nào chứa mã, hàng nào là tiêu đề và phải làm gì khi gặp mã lặp. Shell nhận lệnh của bạn. Script lưu các lệnh thành một tệp để lần sau có thể dùng đúng trình tự ấy với đầu vào được chỉ định."
      },
      {
        title: "Theo dõi từng bước bằng tay",
        text: "Xét bảng TSV giả lập có tiêu đề, mã ở cột đầu, mỗi hàng ứng với một lần đo. Bốn mã theo thứ tự là A, B, A, C. Bỏ tiêu đề còn bốn hàng. Giữ cột mã được A, B, A, C. Sắp xếp và chỉ giữ mỗi mã một lần được A, B, C. Đếm danh sách cuối cho kết quả 3."
      },
      {
        title: "Đọc một dòng lệnh Unix",
        text: "Với bảng trên, thử đọc từ trái sang phải dòng tail -n +2 data/visits.tsv | cut -f1 | sort -u | wc -l. Mỗi dấu | chuyển đầu ra của bước trước sang bước sau. tail bắt đầu ở dòng 2, cut lấy trường đầu phân cách bằng tab, sort -u giữ các giá trị phân biệt sau khi sắp xếp, wc -l đếm ký tự xuống dòng của danh sách cuối."
      },
      {
        title: "Đổi đầu vào mà vẫn giữ được lý do",
        text: "Nếu lưu dòng lệnh vào dem-ma.sh để chạy bằng Bash, có thể thay data/visits.tsv bằng \"$1\". Khi gọi bash dem-ma.sh data/visits.tsv, Bash dùng đối số đầu tiên làm đường dẫn. Cặp dấu ngoặc kép giữ tên có khoảng trắng thành một đối số. Ghi chú ngay đầu tệp rằng mã phải ở cột 1, tệp có một hàng tiêu đề và mọi mã đều phải có giá trị."
      },
      {
        title: "Đặt một cái bẫy cho chính lời giải",
        text: "Thêm lượt đo B lần nữa. Đáp án vẫn phải là 3. Thêm mã mới D, đáp án phải lên 4. Nếu một hàng thiếu mã, bước lọc có thể giữ giá trị rỗng như một nhóm riêng. Lúc đó hãy dừng, xác định những hàng thiếu mã và hỏi quy ước xử lý trước khi báo cáo. Dòng lệnh minh họa chỉ phù hợp với bảng đã thỏa các điều kiện trên."
      },
      {
        title: "Để lại dấu vết cho lần sau",
        text: "Trong sổ, ghi câu hỏi, bản đầu vào, thư mục chạy, phiên bản script và công cụ, cách gọi, kết quả dự kiến, kết quả quan sát được và mọi cảnh báo. Nếu AI đề nghị đổi một lệnh, hãy yêu cầu nó dự đoán kết quả ở hai trường hợp B và D. Dùng đáp án tính tay để kiểm tra lời đề nghị trước khi áp dụng."
      }
    ],
    terms: [
      ["Shell", "Chương trình diễn giải lệnh, chẳng hạn Bash."],
      ["Script", "Tệp chứa các lệnh được lưu để thực hiện lại."],
      ["Argument", "Đối số được truyền cho lệnh, chẳng hạn đường dẫn tới tệp đầu vào."],
      ["Pipe", "Ký hiệu | nối đầu ra chuẩn của lệnh trước với đầu vào chuẩn của lệnh sau."],
      ["Provenance", "Thông tin cho phép lần từ kết quả về dữ liệu gốc và các bước tạo ra kết quả."],
      ["Test case", "Ví dụ nhỏ có đáp án dự kiến để thử một đặc điểm của lời giải."]
    ],
    check: {
      question: "Hai cách làm đều trả về 3 khi bảng chỉ có A, B, C. Một cách đếm hàng, một cách đếm mã khác nhau. Thử nghiệm nào phân biệt được hai cách?",
      choices: [
        "Đổi thứ tự thành C, B, A.",
        "Thêm mã mới D vào cuối bảng.",
        "Thêm một lần đo B vào cuối bảng."
      ],
      correct: 2,
      feedback: [
        "Cả hai cách vẫn cho 3 sau khi đổi thứ tự. Phép thử này chưa làm lộ sự khác nhau.",
        "Một hàng mới mang mã mới khiến cả hai kết quả cùng lên 4.",
        "Thêm B tạo hàng thứ tư, còn danh sách mã vẫn là A, B, C. Hai dự đoán khác nhau giúp bạn xác định thao tác thực tế."
      ],
      hints: [
        "Muốn phân biệt hai cách làm, hãy tạo đầu vào khiến chúng dự đoán hai số khác nhau.",
        "Có thể tăng số hàng mà vẫn giữ nguyên số mã khác nhau.",
        "Chọn một mã đã có trong bảng rồi tưởng tượng người đó quay lại."
      ]
    },
    transfer: {
      question: "Một bảng mới chuyển cột mã người sang vị trí thứ hai. Cột đầu ghi ngày khám. Script vẫn chạy và trả về 8. Bạn sẽ làm gì trước khi báo cáo số người?",
      choices: [
        "Kiểm tra tiêu đề, đổi bước chọn cột, thử bảng nhỏ có hai người khám cùng ngày rồi ghi lại thay đổi.",
        "Báo cáo 8 người vì câu lệnh đã chạy đến cuối.",
        "Giữ nguyên cách chọn cột và chỉ đổi tên tệp kết quả."
      ],
      correct: 0,
      feedback: [
        "Hai người khám cùng ngày có một ngày chung và hai mã riêng. Ví dụ này kiểm tra được bước chọn cột mới, còn nhật ký cho biết lý do thay đổi.",
        "Với cấu trúc mới, cột đầu chứa ngày. Con số 8 có thể là số ngày khác nhau.",
        "Tên tệp kết quả giúp nhận diện tệp. Cột đưa vào phép đếm vẫn phải được chọn lại theo tiêu đề mới."
      ],
      hints: [
        "Theo dõi xem bước cut đang chuyển thông tin gì sang bước sau.",
        "So cột 1 trong bảng cũ và bảng mới. Đối tượng cần đếm nằm ở đâu?",
        "Tạo hai hàng có ngày giống nhau nhưng có hai mã người khác nhau. Dự đoán số ngày và số người riêng."
      ]
    },
    next: "Đọc mục 1.2 của The Art of Bioinformatics Scripting rồi mở mục 1.3.9. Viết một ghi chú giải thích điều kiện đầu vào và giữ lại bảng thử có một mã lặp để kiểm tra lần sau.",
    sources: [
      {
        title: "Biostar Handbook · Data analysis with Unix, tr. 215–230",
        href: "hoc-biostar.html#hb-215",
        note: "Xem cách kết hợp các phép sắp xếp và đếm ở trang 226–228."
      },
      {
        title: "The Art of Bioinformatics Scripting · §1.2, tr. 8–11",
        href: "hoc-biostar.html#sh-8",
        note: "Đọc lý do lưu script và cách viết ghi chú cho người dùng sau."
      },
      {
        title: "The Art of Bioinformatics Scripting · §1.3, tr. 12–19",
        href: "hoc-biostar.html#sh-12",
        note: "Tra biến, lỗi khi chạy và cách nhận tham số ở mục 1.3.9, trang 17."
      },
      {
        title: "Software Carpentry · Pipes and Filters",
        href: "https://swcarpentry.github.io/shell-novice/04-pipefilter.html",
        note: "Theo dõi đầu ra trung gian và thử giải thích từng dấu nối."
      },
      {
        title: "Software Carpentry · Shell Scripts",
        href: "https://swcarpentry.github.io/shell-novice/06-script.html",
        note: "Luyện chuyển một chuỗi lệnh thành tệp nhận đối số."
      }
    ]
  }
];

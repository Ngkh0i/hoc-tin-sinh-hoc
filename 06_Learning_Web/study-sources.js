// Nội dung tra cứu của giáo trình, dùng được khi mở web ngoại tuyến.
window.studySources = {
  "books": [
    {
      "id": "BA1",
      "title": "Compeau & Pevzner · Bioinformatics Algorithms, tập I (ấn bản 2)",
      "focus": "Một bài toán sinh học được viết thành đầu vào, đầu ra và tiêu chí đúng rồi mới chọn thuật toán. Tập I nối cửa sổ ngắn, motif, lắp ráp và căn chỉnh với bài toán đếm hoặc tìm đường.",
      "locator": "Chương 1, hình 1.2, tr. in 8 (PDF 33). Chương 3, hình 3.16, tr. in 137 (PDF 162).",
      "question": "Nếu hai đoạn giống nhau chồng lấp, điều gì trong thuật toán buộc cả hai được ghi nhận?",
      "application": "Ở HP06, đánh dấu từng vị trí bắt đầu của AA trong AAAA. Ở HP07, chuyển các cửa sổ thành cạnh có số lần xuất hiện và kiểm lại bằng cách trượt cửa sổ trên chuỗi lắp.",
      "figurePrompt": "Trong hình 1.2, mỗi ô của mảng COUNT tương ứng một vị trí hay một từ duy nhất? Nếu một từ xuất hiện ở hai vị trí, hai ô ấy liên hệ thế nào?",
      "figureAnswer": "Mỗi ô đại diện một vị trí bắt đầu hợp lệ. Hai vị trí mang cùng k-mer nhận cùng giá trị tần số của từ đó trong toàn chuỗi.",
      "limitation": "Số vị trí mang giá trị tối đa có thể lớn hơn số k-mer khác nhau đạt cực đại. Cần nói rõ bài đang yêu cầu vị trí hay tập từ.",
      "transfer": "Không nhìn ví dụ sách, tạo bảng cho ATATA với k=2. Có 4 cửa sổ, hai từ khác nhau AT và TA, mỗi từ xuất hiện 2 lần."
    },
    {
      "id": "BA2",
      "title": "Compeau & Pevzner · Bioinformatics Algorithms, tập II (ấn bản 2)",
      "focus": "Tập II bắt đầu lại số trang và tiếp tục từ chương 7. Ý tưởng xuyên suốt là chọn biểu diễn, khoảng cách và tiêu chí tối ưu trước khi diễn giải cây, cụm hay chuỗi trạng thái ẩn.",
      "locator": "Chương 8, hình 8.3–8.4, tr. in 74–75 (PDF 97–98). Phép đo distortion ở tr. in 82 (PDF 105).",
      "question": "Hai gene có cùng xu thế theo thời gian liệu có nhất thiết gần nhau theo mọi thước đo?",
      "application": "Dùng HP09 để hiểu khoảng cách, HP13 để đọc hàng của ma trận biểu hiện, HP16 để kiểm điều gì thay đổi khi thay khoảng cách hoặc cách chuẩn hóa.",
      "figurePrompt": "Ở hình 8.4, đọc một hàng theo thời điểm. So dấu các giá trị của hai hàng trong cùng cụm. Đổi thứ tự hiển thị hai hàng có làm đổi quỹ đạo của từng gene không?",
      "figureAnswer": "Hàng là gene, cột là thời điểm; nhóm hàng nhấn mạnh xu hướng thay đổi. Đổi vị trí hiển thị hai hàng không đổi chuỗi số của mỗi gene.",
      "limitation": "Màu sắc và khoảng cách phụ thuộc phép biến đổi và thang điểm. Cùng cụm gợi giả thuyết về đáp ứng chung, chưa đủ xác lập cùng chức năng.",
      "transfer": "Với a=(1,2,3), b=(10,20,30), c=(1,2,2), tính khoảng cách Euclid từ a. c gần a hơn dù b tăng cùng tỷ lệ. Giải thích thước đo phù hợp khi chú ý hình dạng hay mức tuyệt đối."
    },
    {
      "id": "PFG",
      "title": "Jonathan Pevsner · Bioinformatics and Functional Genomics (ấn bản 3)",
      "focus": "Lần theo câu hỏi chức năng qua DNA, transcript, protein, cấu trúc và phép đo. Mỗi bước đổi thực thể, định danh và loại bằng chứng nên cũng đổi giới hạn kết luận.",
      "locator": "Chương 2, hình 2.4, tr. in 26 (PDF 62) và bảng 2.8, tr. in 37 (PDF 73).",
      "question": "Khi mở cùng một tên gene ở hai cơ sở dữ liệu, làm sao biết các bản ghi hỗ trợ cùng một phát biểu?",
      "application": "Từ HP01 đến HP05, ghi dòng riêng cho locus, transcript và protein. Tới HP15, thêm PDB ID, loài, phương pháp đo và phần cấu trúc được quan sát.",
      "figurePrompt": "Theo một nhánh từ DNA đến protein trong hình 2.4 rồi xác định vị trí bản ghi mRNA và protein tương ứng. Bảng 2.8 cho thấy mỗi loại có mã nào?",
      "figureAnswer": "Nhánh sinh học và loại bản ghi tương ứng phải được theo từng bước. Đọc cột thực thể và cột mã cùng nhau; một gene có thể liên kết nhiều transcript và nhiều sản phẩm.",
      "limitation": "Bản ghi trình tự cung cấp bằng chứng về danh tính; nó không trực tiếp đo lượng RNA, lượng protein hoặc tốc độ enzyme trong một mẫu.",
      "transfer": "Mở rbcL-201 của Arabidopsis và 8RUC của rau bina, dựng hai hàng có kho, loài, thực thể, mã, đơn vị và câu hỏi. Đánh dấu nơi cần căn chỉnh mới có thể nối chúng."
    },
    {
      "id": "BDS",
      "title": "Vince Buffalo · Bioinformatics Data Skills (ấn bản 1)",
      "focus": "Quy trình đáng tin bắt đầu từ dữ liệu gốc bất biến, lịch sử mã và phép kiểm đầu vào. Cùng nguyên tắc ấy giúp bắt lỗi ở FASTQ, khoảng hệ gene và chuỗi công đoạn.",
      "locator": "Chương 5, hình 5-2, tr. in 79 (PDF 109). Chương 6, tr. in 115 (PDF 145). Chương 10, tr. in 339–344 (PDF 369–374).",
      "question": "Người khác có thể chỉ ra chính xác mã nào và nội dung dữ liệu nào tạo ra bảng này không?",
      "application": "HP04 lưu manifest. HP11 đối chiếu ID, cặp đọc và chất lượng. HP17 kiểm bộ mẫu nhỏ có đáp án trước khi xuất báo cáo lớn.",
      "figurePrompt": "Ở hình 5-2, theo mũi tên từ commit mới tới commit cha. Nếu cùng đường dẫn có nội dung khác nhau ở hai commit, cần yếu tố nào để biết phiên bản muốn đọc?",
      "figureAnswer": "Chọn commit cùng đường dẫn tệp. Tên tệp chỉ cho biết vị trí trong cây làm việc; lịch sử commit giúp xác định lần ghi nào đang được truy lại.",
      "limitation": "Commit chỉ bao phủ nội dung đã đưa vào kho. Dữ liệu thô ở ngoài kho cần nguồn, phiên bản và checksum riêng.",
      "transfer": "Viết manifest cho hai tệp cùng tên ở hai thư mục. Ghi SHA-256, đường dẫn tương đối, accession.version và commit của mã. Diễn giải trường nào đổi khi sửa đúng một byte."
    },
    {
      "id": "CGR",
      "title": "Altuna Akalin · Computational Genomics with R",
      "focus": "Liên kết thiết kế, xử lý dữ liệu theo khoảng, thống kê và diễn giải phép đo. Trước mỗi phép chuẩn hóa, xác định đại lượng gốc, mẫu số và đơn vị lặp sinh học.",
      "locator": "Chương 3, hình 3.9, tr. in 81 (PDF 104). Chương 8, §8.3.5.3, tr. in 258 (PDF 281).",
      "question": "Một hiệu ứng được xem là hiếm dưới mô hình nào? Một count cao liên quan độ dài gene và quy mô thư viện ra sao?",
      "application": "HP10 dựng phân bố dưới H0 bằng ví dụ ghép cặp riêng của lớp. HP13 tự tính CPM rồi TPM để biết giả định nào thay đổi. HP14 trở lại tử số và mẫu số ở từng CpG.",
      "figurePrompt": "Ở hình 3.9, phân bố được tạo bằng cách nào? Đặt giá trị quan sát trong hình cạnh phần đuôi và giải thích cần biết thêm điều gì để chọn một hoặc hai phía.",
      "figureAnswer": "Phân bố minh họa độ chênh trung bình khi ngẫu nhiên hóa theo giả thuyết không. Mức cực đoan phụ thuộc thống kê và giả thuyết đối đã định trước.",
      "limitation": "Ví dụ hình của sách và bài đổi dấu theo cặp của lớp dùng thiết kế khác nhau. Quy tắc tráo nhãn phải tuân theo đơn vị có thể trao đổi của bài đang làm.",
      "transfer": "Hai cặp có hiệu 2 và 4. Liệt kê bốn cách đổi dấu. Với thống kê trung bình hiệu và kiểm định hai phía dùng trị tuyệt đối, kết quả đúng là p=2/4."
    },
    {
      "id": "GE",
      "title": "Vijai Singh & Pawan K. Dhar (chủ biên) · Genome Engineering via CRISPR-Cas9 System",
      "focus": "Các chương tổng quan đưa ra nhiều phát biểu ở mức bằng chứng khác nhau. Chương lịch sử là ví dụ để đọc đúng điều một quan sát ban đầu cho phép suy ra rồi đối chiếu với nghiên cứu sau.",
      "locator": "Chương 1, §1.3, hình 1.2, tr. in 3 (PDF 13); phần diễn giải tiếp ở tr. in 4 (PDF 14).",
      "question": "Làm thế nào phân biệt một mốc phát hiện, một lời giải thích được đề xuất và một kết luận được kiểm chứng?",
      "application": "Trong HP18, xây bảng mốc – quan sát – loại bằng chứng – câu hỏi còn mở trước khi viết phần thảo luận và dẫn nghiên cứu gốc.",
      "figurePrompt": "Trong hình 1.2, tìm mốc đầu chuỗi lịch sử và một mốc muộn hơn có dẫn nghiên cứu. Ở từng mốc, điều gì được quan sát và điều gì chỉ được diễn giải ở nghiên cứu sau?",
      "figureAnswer": "Hình hệ thống hóa thời gian. Ghi đúng phát hiện gắn với từng trích dẫn rồi kiểm bài gốc trước khi gán ý nghĩa nhân quả cho mốc đó.",
      "limitation": "Thứ tự trước–sau trên trục thời gian không tự chứng minh quan hệ nhân quả hoặc mức ảnh hưởng. Hình lịch sử không cung cấp số liệu lặp để ước lượng một hiệu ứng.",
      "transfer": "Viết lại một câu từ phần thảo luận thành hai câu tách biệt: một câu về dữ kiện quan sát được và một câu về giả thuyết. Với mỗi câu ghi loại minh chứng cần tra."
    },
    {
      "id": "PLANT",
      "title": "Alok, Kumar & Shekhawat (chủ biên) · Basics of CRISPR/Cas Mediated Plant Genome Editing",
      "focus": "Các chương trường hợp thực vật giúp phân biệt chức năng được đề xuất, chỉ dấu trung gian và kết cục đo ở cây. Theo chuỗi trích dẫn để kiểm loài, điều kiện lấy mẫu và số đơn vị độc lập.",
      "locator": "Chương 10, tr. in 204 (PDF 211). Chương 11, hình 1, tr. in 229 (PDF 236), diễn giải tr. in 228–232 (PDF 235–239).",
      "question": "Một hình minh họa phản ứng ở màng tế bào hỗ trợ phần nào của lập luận về tính trạng toàn cây?",
      "application": "HP18 dùng sơ đồ để viết giả thuyết, rồi lập bảng trích số liệu kiểu hình từ bài gốc. Bảng chiều dài rễ trong HP18 là dữ liệu riêng do lớp tự tạo.",
      "figurePrompt": "Trong hình 1 chương 11, phân biệt ranh giới màng, vùng tế bào và mũi tên chức năng. Có trục đo, cỡ mẫu hoặc thanh sai số cho một kết cục toàn cây trong hình này không?",
      "figureAnswer": "Hình trình bày vị trí và chức năng được đề xuất trong mô hình sinh lý. Muốn biết mức thay đổi chiều dài rễ hoặc sinh khối phải tra hình số liệu của nghiên cứu có phép đo ấy.",
      "limitation": "Tổng quan gộp bằng chứng từ nhiều nguồn. Tránh gán một cỡ mẫu hoặc một kết quả định lượng cho mọi loài trong hình.",
      "transfer": "Vẽ bảng bốn cột cho một phát biểu của chương: loài, chỉ dấu được đo, kết cục kiểu hình, nghiên cứu gốc. Nếu chưa thấy phép đo trực tiếp, ghi rõ trường còn thiếu."
    }
  ],
  "resources": {
    "refseq": {
      "name": "NCBI RefSeq · bộ trình tự tham chiếu",
      "url": "https://www.ncbi.nlm.nih.gov/refseq/about/",
      "what": "NCBI tập hợp trình tự genome, transcript và protein có chú giải. Bản ghi giúp xác định thực thể đang phân tích khi tên gene có nhiều bí danh.",
      "steps": [
        "Đọc mục Distinguishing Features và xác định loại phân tử cần cho câu hỏi.",
        "Dùng đường dẫn NC_000932.1 trong thẻ lục lạp để thấy một bản ghi cụ thể.",
        "So mã truy xuất cùng phiên bản với trường organism, tiêu đề và nguồn chú giải."
      ],
      "record": "Sổ nguồn ghi RefSeq, accession.version, sinh vật, loại phân tử, ngày xem và lý do chọn.",
      "trap": "Một bản RefSeq có thể được tạo bằng nhiều cách. Đọc phương thức chú giải khi đánh giá một phát biểu về chức năng."
    },
    "chloroplast": {
      "name": "NCBI Nucleotide · lục lạp Arabidopsis",
      "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1",
      "what": "Bản ghi tham chiếu của toàn bộ hệ gene lục lạp Arabidopsis thaliana. Có thể xem cùng một trình tự dưới dạng FASTA hoặc bản ghi có chú giải.",
      "steps": [
        "Mở trang, kiểm tra tiêu đề và mã NC_000932.1.",
        "Ở dạng GenBank, tìm ORGANISM và FEATURES để phân biệt loài với các vùng được chú giải.",
        "Chuyển sang FASTA, chép dòng tiêu đề và giải thích vì sao danh sách feature biến mất."
      ],
      "record": "Ghi accession.version, dạng hiển thị, ngày và dữ kiện mình tự đọc. Đánh dấu ví dụ mô phỏng trong lớp ở cột riêng.",
      "trap": "Một genome có thể chứa nhiều gene. Mã toàn bộ lục lạp chưa xác định một gene hay một mẫu RNA."
    },
    "ensembl": {
      "name": "Ensembl · transcript rbcL-201",
      "url": "https://plants.ensembl.org/Arabidopsis_thaliana/Transcript/Summary?t=ATCG00490.1",
      "what": "Trang chú giải bản phiên mã rbcL của Arabidopsis thaliana. Nó nối gene, exon và bản dịch của cùng thực thể để người học kiểm tra đơn vị.",
      "steps": [
        "Tìm ATCG00490.1 và ghi mã gene mẹ ATCG00490.",
        "Ghi chiều dài transcript, số exon và chiều dài bản dịch. Bản ghi dùng trong bài có 1 exon, 1.440 nt, 479 aa.",
        "Theo liên kết gene hoặc protein, kiểm tiêu đề và đơn vị sau khi chuyển trang."
      ],
      "record": "Lưu tên loài, mã gene, transcript, bộ lắp ráp hoặc bản phát hành được hiển thị, đơn vị nt/aa và ngày truy cập.",
      "trap": "rbcL-201 ở đây là transcript một exon. Mô hình hai exon trong HP02 là bài mô phỏng khác."
    },
    "fasta": {
      "name": "NCBI GenBank · hướng dẫn FASTA nucleotide",
      "url": "https://www.ncbi.nlm.nih.gov/genbank/fastaformat/",
      "what": "NCBI mô tả quy tắc nhận tệp FASTA nucleotide. Đây là tài liệu quy cách lưu bản ghi có tên và chuỗi base.",
      "steps": [
        "Tìm definition line, SeqID và ký hiệu > trong ví dụ nguồn.",
        "Tự viết một tiêu đề và ngắt một trình tự trên hai dòng. Đếm số tiêu đề rồi đếm ký tự trình tự.",
        "Đánh dấu quy định riêng khi nộp dữ liệu vào GenBank và quy tắc cơ bản cần cho parser của lớp."
      ],
      "record": "Ghi định dạng, số bản ghi, chính sách xử lý N và nguồn URL. Nếu tự tạo, dùng nhãn mô phỏng.",
      "trap": "Dấu > chia bản ghi. Số dòng sau tiêu đề có thể lớn hơn một. FASTA không lưu chất lượng từng lần gọi base."
    },
    "fastq": {
      "name": "NCBI SRA · định dạng FASTQ",
      "url": "https://www.ncbi.nlm.nih.gov/sra/docs/submitformats/",
      "what": "SRA lưu dữ liệu giải trình tự. Mục FASTQ files chỉ cách nhận diện read và cách ghép chuỗi base với chuỗi chất lượng.",
      "steps": [
        "Đến mục FASTQ files rồi xác định tên, chuỗi, dấu + và dòng chất lượng trong ví dụ.",
        "Lập hai cột vị trí–ký hiệu, kiểm số ký hiệu chất lượng bằng số base của read.",
        "Nếu có hai tệp paired-end, tìm ID đôi và thông tin mate. Ghi riêng quy ước mã hóa chất lượng."
      ],
      "record": "Ghi mã run nếu dùng dữ liệu công khai, loại single/paired, encoding nếu biết, số read và cách lấy tập con.",
      "trap": "Ký tự @ có thể xuất hiện trong chuỗi chất lượng. Khi đọc ví dụ FASTQ bốn dòng, phải biết đang ở trường nào."
    },
    "fastqc": {
      "name": "Babraham Bioinformatics · đọc báo cáo FastQC",
      "url": "https://www.bioinformatics.babraham.ac.uk/projects/fastqc/Help/3%20Analysis%20Modules/2%20Per%20Base%20Sequence%20Quality.html",
      "what": "FastQC tổng hợp thống kê của tệp đọc. Trên trang trợ giúp có ví dụ biểu đồ chất lượng theo vị trí và diễn giải từng dấu đồ thị.",
      "steps": [
        "Xác định trục x là vị trí/nhóm vị trí theo chiều dài read và trục y là điểm Q.",
        "Chọn một hộp, đọc đường trung vị đỏ, khoảng tứ phân vị và đường trung bình xanh.",
        "Mô tả xu hướng ở đuôi đọc. Đối chiếu độ dài và số read còn tới được vùng đó trước khi diễn giải cảnh báo."
      ],
      "record": "Ghi tên mô-đun, tên tệp, phiên bản phần mềm nếu chạy, vị trí quan sát và nhận xét bằng đơn vị Q.",
      "trap": "Một biểu đồ gộp không thể cho biết chuỗi base của một read cụ thể. Cảnh báo là câu hỏi cần kiểm lại."
    },
    "seqio": {
      "name": "Biopython · SeqIO",
      "url": "https://biopython.org/wiki/SeqIO",
      "what": "Thư viện Python đọc và ghi bản ghi trình tự thành đối tượng SeqRecord. Tài liệu giải thích lựa chọn parser tùy định dạng và số bản ghi.",
      "steps": [
        "Tìm đoạn SeqIO.parse và xem tham số chỉ định định dạng.",
        "Đọc FASTA mô phỏng có hai tiêu đề, xuất record.id và len(record.seq) cho từng bản ghi.",
        "So số bản ghi với số dòng tiêu đề, thử một record ngắt chuỗi qua hai dòng."
      ],
      "record": "Lưu định dạng truyền vào, số bản ghi, độ dài từng chuỗi và phiên bản Biopython nếu dùng.",
      "trap": "SeqIO.read thích hợp khi kỳ vọng đúng một bản ghi. Kiểm tình huống tệp rỗng và nhiều bản ghi."
    },
    "git": {
      "name": "Pro Git · ghi thay đổi vào kho",
      "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
      "what": "Tài liệu Git mô tả thư mục làm việc, vùng chuẩn bị và commit. Ba trạng thái giải thích vì sao một thay đổi nhìn thấy được chưa chắc đã có trong bản tái lập.",
      "steps": [
        "Ở một dự án thực hành lưu cục bộ, sửa một dòng ghi chú rồi đọc git status.",
        "Đối chiếu git diff trước và git diff --staged sau khi đưa riêng tệp ghi chú vào vùng chuẩn bị.",
        "Sau commit, ghi mã phiên bản cùng bảng kết quả để tra được bản mã đã chạy."
      ],
      "record": "Ghi mã commit, trạng thái thay đổi chưa ghi và cách nhận diện đầu vào dữ liệu.",
      "trap": "Commit ghi nội dung đã chuẩn bị trong kho. Một tệp dữ liệu nằm ngoài kho cần định danh độc lập."
    },
    "airway": {
      "name": "Bioconductor · dữ liệu RNA-seq airway",
      "url": "https://bioconductor.org/packages/release/data/experiment/html/airway.html",
      "what": "Bộ dữ liệu giáo dục cung cấp số đếm theo gene và thông tin mẫu từ nghiên cứu Himes và cộng sự. Dữ liệu xét bốn dòng tế bào cơ trơn đường thở và điều kiện dexamethasone.",
      "steps": [
        "Ngay HP01, đọc mô tả để tách loại phân tử, điều kiện và đơn vị sinh học. Ghi mã nghiên cứu GEO GSE52778.",
        "Mở vignette HTML ở mục Documentation. Tìm bảng mẫu và nhận diện cột cell, dex trước khi xem số đếm.",
        "Ở HP13, dùng các khóa mẫu để khớp cột bảng count với hàng colData và xác định cặp theo dòng tế bào."
      ],
      "record": "Lưu GSE52778, tên/phiên bản gói airway, tài liệu của Himes và cộng sự, mô tả tập mẫu được chọn và đơn vị hàng/cột.",
      "trap": "GEO Series mô tả nghiên cứu gốc. Xác định tập con và phép đếm của đối tượng airway trước khi gọi chúng là cùng một bảng."
    },
    "blast": {
      "name": "NCBI BLAST · chọn phép tìm kiếm",
      "url": "https://www.ncbi.nlm.nih.gov/blast/BLAST_guide.pdf",
      "what": "Hướng dẫn của nhóm BLAST dùng loại truy vấn, kho đích và mục đích so sánh để chọn phép tìm kiếm tương đồng cục bộ.",
      "steps": [
        "Viết ra truy vấn là nucleotide hay protein và loại đối tượng cần tìm.",
        "Đọc bảng chọn chương trình, xác định loại chuỗi thực sự được đối sánh.",
        "Khi xem bảng kết quả của bài, ghi riêng identity, độ dài căn chỉnh, độ phủ và cơ sở dữ liệu."
      ],
      "record": "Ghi loại truy vấn/đích, tên kho, thời điểm tra, chương trình, mã truy vấn có phiên bản.",
      "trap": "Một vùng giống ngắn có thể cho identity cao. Cần đối chiếu độ phủ và bằng chứng chú giải khi bàn về chức năng."
    },
    "bed": {
      "name": "UCSC Genome Browser · quy ước BED",
      "url": "https://genome.ucsc.edu/FAQ/FAQformat.html#format1",
      "what": "UCSC mô tả các cột BED cho khoảng trên trình tự tham chiếu. Quy tắc mở ở cuối giúp kiểm độ dài và giao khoảng.",
      "steps": [
        "Tìm BED format rồi đọc ý nghĩa chrom, chromStart, chromEnd.",
        "Vẽ sáu base, gán chỉ số 0 đến 5 và tô [2,5).",
        "Viết lại đoạn đã tô dưới dạng 1-based đóng rồi so độ dài ở cả hai hệ."
      ],
      "record": "Ghi hệ tọa độ, tên bộ tham chiếu, contig và một ví dụ một base đã kiểm.",
      "trap": "Hai khoảng [0,2) và [2,4) chạm ở biên nhưng không có base chung."
    },
    "vcf": {
      "name": "GA4GH · đặc tả VCF",
      "url": "https://samtools.github.io/hts-specs/",
      "what": "Nhóm chuẩn hóa công bố đặc tả VCF theo phiên bản. Header của tệp quyết định phiên bản cần tra khi giải nghĩa cột.",
      "steps": [
        "Đọc dòng ##fileformat của tệp, mở bản đặc tả tương ứng.",
        "Tra ý nghĩa POS, REF, ALT rồi tìm định nghĩa các trường INFO/FORMAT cần dùng trong header.",
        "Với SNV của bài, đọc lại REF từ tham chiếu rồi đối chiếu khoảng BED một base."
      ],
      "record": "Ghi phiên bản VCF, mã tham chiếu và trường đã trích. Phân biệt bản ghi biến thể với cá thể mang allele.",
      "trap": "Biến thể đa allele hoặc indel cần xử lý riêng, bảng ví dụ SNV một base chỉ kiểm được trường hợp đơn giản."
    },
    "pdb": {
      "name": "RCSB PDB · cấu trúc 8RUC",
      "url": "https://www.rcsb.org/structure/8RUC",
      "what": "Bản ghi cấu trúc thực nghiệm RuBisCO rau bina đi kèm mô hình ba chiều, phương pháp, độ phân giải và bài báo gốc.",
      "steps": [
        "Trong Experimental Data Snapshot ghi X-ray diffraction và 1.60 Å.",
        "Đọc phần Literature để phân biệt số tiểu đơn vị trong asymmetric unit và biological assembly.",
        "Mở hiển thị 3D ở chế độ Assembly 1, so với mô tả phân tử và ghi chú phần quan sát được."
      ],
      "record": "Ghi PDB 8RUC, loài, phương pháp, độ phân giải, chế độ hiển thị và ngày xem.",
      "trap": "Bản tham chiếu rbcL-201 trong Ensembl ở một loài khác. Tránh gộp hai mã vào cùng một hàng như cùng một mẫu."
    },
    "groupfold": {
      "name": "scikit-learn · GroupKFold",
      "url": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GroupKFold.html",
      "what": "Bộ chia kiểm định chéo giữ các quan sát cùng group ở một phía trong từng fold. Group cần được chọn theo đối tượng mà bài toán dự định khái quát.",
      "steps": [
        "Xác định mục tiêu là cây mới, lô mới hay ảnh khác của cùng cây.",
        "Tạo nhóm theo mục tiêu rồi kiểm giao nhóm train/test rỗng trong từng fold.",
        "Đếm số nhóm và tỷ lệ lớp ở từng fold. Chỉ fit các bước tiền xử lý trên train."
      ],
      "record": "Ghi số fold, biến group, số đơn vị độc lập, phân bố nhãn và thước đo.",
      "trap": "Nếu chỉ có hai nhóm, không thể tạo năm fold khác nhóm. Số fold bị chặn bởi số nhóm phân biệt."
    },
    "assembly": {
      "name": "Compeau & Pevzner · tái dựng chuỗi bằng đồ thị",
      "url": "https://www.bioinformaticsalgorithms.org/bioinformatics-chapter-3",
      "what": "Chương trực tuyến của tác giả đi từ bài toán tái dựng đến đồ thị overlap và de Bruijn. Theo thứ tự này để xác định mỗi đỉnh và cạnh đại diện cho đối tượng nào.",
      "steps": [
        "Tìm Lesson 3.2, ghi đầu vào và đầu ra.",
        "Xem Lesson 3.3 và 3.5; vẽ đồ thị cho ba cửa sổ AT, TA, AT.",
        "Trượt cửa sổ trên lời giải ATAT và so lại đa tập cạnh."
      ],
      "record": "Ghi k, dữ liệu tự tạo, quy ước đỉnh/cạnh và các tần số thu hồi.",
      "trap": "Chỉ giữ các nhãn k-mer phân biệt sẽ làm mất số lần xuất hiện của từ lặp."
    },
    "tree": {
      "name": "Compeau & Pevzner · đọc đường đi giữa hai lá",
      "url": "https://www.bioinformaticsalgorithms.org/faq-chapter-7",
      "what": "Câu hỏi đầu của FAQ chương 7 giải thích khoảng cách trên cây có trọng số. Bài học áp dụng nguyên tắc cho một ví dụ tự tạo.",
      "steps": [
        "Tìm phần distance between two leaves rồi lần theo đường duy nhất giữa hai lá.",
        "Vẽ một nút O nối A, B, C với cạnh dài lần lượt 1, 2, 3. Tổng độ dài đường A–C bằng 4.",
        "Lập ma trận ba cặp rồi kiểm từng khoảng cách bằng cách quay về cây."
      ],
      "record": "Ghi tên lá, đơn vị độ dài cạnh và cây đã có gốc chưa.",
      "trap": "Khoảng cách có trọng số đo bằng tổng độ dài cạnh, không phải số nút đi qua."
    },
    "methyl": {
      "name": "Akalin · đọc bảng số đếm methyl hóa",
      "url": "https://compgenomr.github.io/book/10-bs-seq-analysis.html",
      "what": "Bản web của tác giả có bảng CpG kèm số lượt gọi C/T, độ phủ và tỷ lệ. Có thể kiểm một hàng bằng phép chia.",
      "steps": [
        "Tới mục 10.4.1, tìm hàng có coverage 12, numCs 3, numTs 9 trong ví dụ.",
        "Tính 3/(3+9) = 25%. So với cột freqC ở cùng vị trí trong bảng trước.",
        "Đọc hình 10.1 và phân biệt phân bố tỷ lệ ở nhiều CpG với độ phủ của một CpG."
      ],
      "record": "Ghi vị trí, strand, nguồn, hai số đếm và mẫu số trước phần trăm.",
      "trap": "3/12 và 30/120 có cùng tỷ lệ nhưng độ phủ khác nhau. Giữ riêng cả số mẫu sinh học."
    },
    "miappe": {
      "name": "MIAPPE · mô tả phép đo kiểu hình thực vật",
      "url": "https://www.miappe.org/",
      "what": "MIAPPE là chuẩn cộng đồng để mô tả thí nghiệm kiểu hình cây. Danh sách trường giúp lần về đúng vật liệu, điều kiện, đơn vị quan sát và biến đo.",
      "steps": [
        "Mở Quick overview hoặc field list trong Primers, tìm observation unit và observed variable.",
        "Trong ví dụ của lớp, ghi mỗi cây vào một hàng cùng đơn vị mm và thời điểm đo rễ.",
        "Đọc bài gốc đã chọn, điền trường có thể kiểm lại và đánh dấu trường còn thiếu."
      ],
      "record": "Ghi vật liệu, đơn vị quan sát, phương pháp, đơn vị đo, thời gian, điều kiện và nguồn.",
      "trap": "Tên tính trạng giống nhau có thể đi kèm phương pháp hoặc đơn vị khác nhau. So từng trường trước khi gộp bảng."
    }
  },
  "chapters": {
    "HP01": {
      "bridge": {
        "from": [],
        "field": "Sinh học phân tử × đo lường",
        "why": "Một câu hỏi quyết định ta mở kho nào. Để hỏi một gene nằm ở đâu, ta cần bản ghi trình tự kèm chú giải. Để hỏi mô nào có nhiều RNA hơn, ta cần mẫu, đơn vị đo và thiết kế so sánh."
      },
      "terms": [
        {
          "term": "Accession.version",
          "meaning": "Mã truy xuất đi kèm phiên bản trình tự. Số sau dấu chấm giúp truy lại đúng chuỗi đã dùng.",
          "example": "NC_000932.1 định danh một bản trình tự lục lạp Arabidopsis thaliana. Hãy giữ cả phần .1 trong sổ."
        },
        {
          "term": "Metadata",
          "meaning": "Thông tin cho biết một con số hoặc tệp được tạo từ đâu, trong điều kiện nào.",
          "example": "Mã cây, mô lá, thời điểm lấy mẫu và mã lần chạy giúp phát hiện hai hàng cùng một cây."
        },
        {
          "term": "Đơn vị sinh học độc lập",
          "meaning": "Thực thể cung cấp lần lặp sinh học cho phép so sánh.",
          "example": "Hai lá trên cùng cây chia sẻ nhiều yếu tố. Đếm hai cây theo mã P1, P2 dù có bốn lần đọc máy."
        }
      ],
      "diagram": {
        "title": "Từ bốn phép đọc về hai cây",
        "steps": [
          {
            "label": "Cây P1",
            "value": "Lá 1 và lá 2"
          },
          {
            "label": "Cây P2",
            "value": "Lá 1 và lá 2"
          },
          {
            "label": "Bảng ghi",
            "value": "4 hàng mô"
          },
          {
            "label": "Cỡ mẫu cây",
            "value": "2 cây"
          }
        ],
        "caption": "Mỗi nhánh biểu diễn hai phép đo cùng cây. Khi đơn vị độc lập là cây, bốn hàng chỉ cho hai đơn vị.",
        "image": "study-sources/HP01.svg",
        "alt": "Từ bốn phép đọc về hai cây. Mỗi nhánh biểu diễn hai phép đo cùng cây. Khi đơn vị độc lập là cây, bốn hàng chỉ cho hai đơn vị."
      },
      "recall": [
        {
          "question": "Ba cây, mỗi cây đo hai lần. Bảng có bao nhiêu hàng và bao nhiêu cây độc lập?",
          "answer": "Sáu hàng, ba cây. Tạo khóa plant_id riêng với mã lần đo trước khi tính trung bình."
        },
        {
          "question": "Có thể dùng NC_000932.1 để kết luận cây nào có nhiều RNA hơn không? Cần thêm gì?",
          "answer": "Bản ghi xác định trình tự tham chiếu. Để so lượng RNA còn cần dữ liệu biểu hiện trên các mẫu, nhóm so sánh và đơn vị đo."
        }
      ],
      "resourceIds": [
        "refseq",
        "chloroplast",
        "airway"
      ],
      "bookIds": [
        "PFG",
        "CGR"
      ],
      "reading": [
        "Pevsner, chương 2, hình 2.4, tr. in 26 (PDF 62).",
        "Akalin, §2.1, tr. in 23–25 (PDF 46–48)."
      ]
    },
    "HP02": {
      "bridge": {
        "from": [
          "HP01"
        ],
        "field": "Di truyền học × số học",
        "why": "Bản ghi gene chứa các đoạn có thể được phiên mã, cắt nối và dịch mã. Ghi loại phân tử cùng chiều đọc trước khi thực hiện phép chia cho ba."
      },
      "terms": [
        {
          "term": "Exon",
          "meaning": "Phần được giữ lại trong RNA trưởng thành của một bản phiên mã.",
          "example": "Trong mô hình, exon thứ nhất kết thúc bằng G, exon tiếp theo bắt đầu bằng CU. Ba ký tự này có thể cùng thuộc một codon."
        },
        {
          "term": "CDS",
          "meaning": "Phần mã hóa được đọc theo từng bộ ba trong khung dịch. Quy ước bao gồm codon kết thúc tùy định dạng, bài này ghi rõ có tính.",
          "example": "ATCG00490.1 có 1.440 nt và 479 aa. Theo mô hình CDS gồm cả codon dừng, 1.440/3 = 480 bộ ba, một bộ là tín hiệu kết thúc."
        },
        {
          "term": "Mạch mã hóa",
          "meaning": "Mạch DNA viết theo chiều 5′→3′ có trình tự tương ứng với RNA ở phần được phiên mã, với T ở vị trí RNA mang U.",
          "example": "DNA ATG GCT TAA tương ứng RNA AUG GCU UAA và peptide Met–Ala."
        }
      ],
      "diagram": {
        "title": "Ghép hai exon rồi mới chia bộ ba",
        "steps": [
          {
            "label": "Exon 1",
            "value": "AUGG"
          },
          {
            "label": "Exon 2",
            "value": "CUUAA"
          },
          {
            "label": "RNA đã nối",
            "value": "AUG GCU UAA"
          },
          {
            "label": "Sản phẩm",
            "value": "Met · Ala"
          }
        ],
        "caption": "Dữ liệu RNA tự tạo. G ở cuối exon thứ nhất và CU ở đầu exon thứ hai tạo GCU. UAA kết thúc dịch mã.",
        "image": "study-sources/HP02.svg",
        "alt": "Ghép hai exon rồi mới chia bộ ba. Dữ liệu RNA tự tạo. G ở cuối exon thứ nhất và CU ở đầu exon thứ hai tạo GCU. UAA kết thúc dịch mã."
      },
      "recall": [
        {
          "question": "Nếu lấy từng exon chia ba riêng, bộ ba nào biến mất?",
          "answer": "GCU nằm qua mối nối nên bị mất. Hãy ghép đúng thứ tự của cùng transcript, xác định CDS rồi mới dịch."
        },
        {
          "question": "Bản ghi rbcL-201 có 479 aa. Vì sao 479 × 3 nhỏ hơn 1.440 đúng ba base?",
          "answer": "Bộ ba kết thúc chiếm ba nucleotide nhưng không mã hóa amino acid. Với transcript khác, còn cần đối chiếu UTR, CDS và quy ước của bản ghi."
        }
      ],
      "resourceIds": [
        "ensembl",
        "chloroplast"
      ],
      "bookIds": [
        "PFG"
      ],
      "reading": [
        "Pevsner, chương 2, hình 2.4, tr. in 26 (PDF 62)."
      ]
    },
    "HP03": {
      "bridge": {
        "from": [
          "HP01",
          "HP02"
        ],
        "field": "Cấu trúc tệp × lập trình",
        "why": "Một dòng văn bản chưa hẳn là một trình tự. Tách bản ghi trước khi đếm để tránh đưa ký tự của tiêu đề hoặc điểm chất lượng vào phép tính."
      },
      "terms": [
        {
          "term": "FASTA",
          "meaning": "Định dạng trình tự. Mỗi bản ghi bắt đầu bằng dòng tiêu đề có dấu >, rồi đến một hay nhiều dòng trình tự.",
          "example": "Với >la_01 rồi AC và GT trên hai dòng, parser nên trả một ID la_01 và chuỗi ACGT."
        },
        {
          "term": "FASTQ",
          "meaning": "Định dạng giữ cả base và chất lượng theo vị trí. Dạng bốn dòng thường gặp gồm @tên, chuỗi, +, chuỗi chất lượng.",
          "example": "@r1 / ACGT / + / III! có bốn base và bốn ký hiệu chất lượng. Dấu / ở đây biểu diễn xuống dòng."
        },
        {
          "term": "Parser",
          "meaning": "Bộ đọc áp dụng quy tắc định dạng để tách một tệp thành nhiều bản ghi có trường dữ liệu.",
          "example": "SeqIO.parse trả từng SeqRecord. Một vòng lặp đếm hai bản ghi dù một trình tự nằm trên ba dòng."
        },
        {
          "term": "Lát cắt [a:b]",
          "meaning": "Lấy phần bắt đầu ở chỉ số a và dừng ngay trước b.",
          "example": "ACGT[1:3] cho CG khi thao tác trên chuỗi Python viết trong dấu nháy."
        }
      ],
      "diagram": {
        "title": "Bốn dòng, hai trường song song",
        "steps": [
          {
            "label": "Tên đọc",
            "value": "@r1"
          },
          {
            "label": "Trình tự",
            "value": "A C G T"
          },
          {
            "label": "Dòng phân cách",
            "value": "+"
          },
          {
            "label": "Chất lượng",
            "value": "I I I !"
          }
        ],
        "caption": "Ví dụ FASTQ tự tạo. Bốn base ghép một–một với bốn ký hiệu chất lượng. Dùng tên bản ghi để giữ quan hệ khi đọc tệp.",
        "image": "study-sources/HP03.svg",
        "alt": "Bốn dòng, hai trường song song. Ví dụ FASTQ tự tạo. Bốn base ghép một–một với bốn ký hiệu chất lượng. Dùng tên bản ghi để giữ quan hệ khi đọc tệp."
      },
      "recall": [
        {
          "question": "Một FASTA có ba dòng bắt đầu bằng >, dòng trình tự lần lượt dài 1, 2, 4 dòng. Có bao nhiêu bản ghi?",
          "answer": "Ba. Nối các dòng trình tự trong từng bản ghi trước khi đo chiều dài."
        },
        {
          "question": "ACGT đi với III trong một FASTQ bốn dòng. Tại sao parser phải báo lỗi?",
          "answer": "Có bốn base và chỉ ba giá trị chất lượng. Không thể ghép đúng một giá trị cho từng vị trí."
        }
      ],
      "resourceIds": [
        "fasta",
        "fastq",
        "seqio"
      ],
      "bookIds": [
        "BDS",
        "BA1"
      ],
      "reading": [
        "Buffalo, chương 10, tr. in 339–344 (PDF 369–374).",
        "Compeau & Pevzner I, chương 1, hình 1.2, tr. in 8 (PDF 33)."
      ]
    },
    "HP04": {
      "bridge": {
        "from": [
          "HP03"
        ],
        "field": "Quản lý phiên bản × tính toàn vẹn",
        "why": "Muốn người khác kiểm tra con số trong notebook, cần chỉ đúng nội dung tệp đầu vào và đúng phiên bản mã. Hai định danh này có vai trò khác nhau."
      },
      "terms": [
        {
          "term": "Checksum",
          "meaning": "Giá trị tính từ chuỗi byte bằng thuật toán đã ghi. Đổi một ký tự hay kiểu xuống dòng có thể đổi giá trị.",
          "example": "Tính SHA-256 cho tệp FASTA ngay sau tải rồi đối chiếu lại trước khi chạy; hai lần phải dùng cùng thuật toán."
        },
        {
          "term": "Commit",
          "meaning": "Bản ghi của Git gắn với một trạng thái được lưu và lịch sử cha của nó.",
          "example": "Đính mã commit vào kết quả để tìm được phiên bản parser đang dùng lúc tạo bảng."
        },
        {
          "term": "Manifest",
          "meaning": "Bảng kê cho phép đối chiếu từng đầu vào, mã nguồn và sản phẩm.",
          "example": "Một hàng ghi input.fa, SHA-256, accession.version, ngày lấy và nguồn URL."
        }
      ],
      "diagram": {
        "title": "Hai đường kiểm tra trước khi công bố",
        "steps": [
          {
            "label": "Dữ liệu",
            "value": "input.fa"
          },
          {
            "label": "Vân tay",
            "value": "SHA-256"
          },
          {
            "label": "Mã xử lý",
            "value": "commit Git"
          },
          {
            "label": "Sổ chạy",
            "value": "tệp + mã + lệnh"
          }
        ],
        "caption": "Một mã commit tái hiện mã nguồn đã lưu. Checksum nhận diện nội dung tệp đầu vào dù đường dẫn của tệp thay đổi.",
        "image": "study-sources/HP04.svg",
        "alt": "Hai đường kiểm tra trước khi công bố. Một mã commit tái hiện mã nguồn đã lưu. Checksum nhận diện nội dung tệp đầu vào dù đường dẫn của tệp thay đổi."
      },
      "recall": [
        {
          "question": "Tệp tải hai lần cùng tên, kết quả SHA-256 khác nhau. Cần ghi gì trước khi chạy tiếp?",
          "answer": "Giữ cả hai checksum, kiểm kích thước, nguồn, ngày và phiên bản. Nếu thay đổi chỉ do xuống dòng, ghi bước chuẩn hóa trước khi tạo checksum mới."
        },
        {
          "question": "Đổi tên input.fa thành data.fa mà giữ nguyên nội dung. Điều gì đổi?",
          "answer": "Đường dẫn trong manifest đổi. SHA-256 của các byte trong tệp giữ nguyên."
        }
      ],
      "resourceIds": [
        "git",
        "fasta"
      ],
      "bookIds": [
        "BDS",
        "PFG"
      ],
      "reading": [
        "Buffalo, chương 5, hình 5-2, tr. in 79 (PDF 109), chương 6, tr. in 115 (PDF 145)."
      ]
    },
    "HP05": {
      "bridge": {
        "from": [
          "HP01",
          "HP02",
          "HP04"
        ],
        "field": "Quản trị dữ liệu × sinh học phân tử",
        "why": "Tên gene có thể giống nhau giữa nhiều loài. Dấu vết tin cậy giữ loài, loại phân tử và mã từng bản ghi xuyên suốt khi chuyển cơ sở dữ liệu."
      },
      "terms": [
        {
          "term": "Locus",
          "meaning": "Vị trí hoặc vùng gene trong hệ gene với một hệ tọa độ cụ thể.",
          "example": "ATCG00490 là mã gene rbcL của A. thaliana ở lục lạp. Đối chiếu vùng Pt và chiều thuận trong Ensembl Plants."
        },
        {
          "term": "Transcript ID",
          "meaning": "Định danh của một bản phiên mã được chú giải.",
          "example": "ATCG00490.1 liên kết về gene ATCG00490. Ghi nguyên ID và tên trường, vì dấu chấm có thể có ý nghĩa riêng theo từng kho."
        },
        {
          "term": "Cross-reference",
          "meaning": "Liên kết từ một bản ghi đến mã liên quan ở kho khác. Hai mã có thể mô tả hai thực thể khác loại.",
          "example": "Từ transcript rbcL-201 xem cột UniProt. Ghi cả kho đích và loại protein trước khi sử dụng."
        }
      ],
      "diagram": {
        "title": "Theo một gene qua ba loại bản ghi",
        "steps": [
          {
            "label": "Hệ gene",
            "value": "NC_000932.1"
          },
          {
            "label": "Gene",
            "value": "ATCG00490"
          },
          {
            "label": "Transcript",
            "value": "ATCG00490.1"
          },
          {
            "label": "Bản dịch",
            "value": "479 aa"
          }
        ],
        "caption": "Ví dụ công khai ở Arabidopsis thaliana. Đọc các nhãn RefSeq, Gene và Transcript trên đúng trang nguồn trước khi ghép bảng.",
        "image": "study-sources/HP05.svg",
        "alt": "Theo một gene qua ba loại bản ghi. Ví dụ công khai ở Arabidopsis thaliana. Đọc các nhãn RefSeq, Gene và Transcript trên đúng trang nguồn trước khi ghép bảng."
      },
      "recall": [
        {
          "question": "Một bảng khóa theo gene, bảng khác khóa theo transcript. Vì sao ghép thẳng theo tên rbcL có thể nguy hiểm?",
          "answer": "Khác cấp thực thể và khác loài có thể cùng tên. Dùng bảng ánh xạ có loài, nguồn và loại ID, kiểm cả quan hệ một–nhiều."
        },
        {
          "question": "Ở trang rbcL-201 có thể kiểm lại độ dài 1.440 nt thế nào?",
          "answer": "Tọa độ một-based bao gồm hai đầu là 54.958–56.397 của một exon. Lấy 56.397 − 54.958 + 1 = 1.440."
        }
      ],
      "resourceIds": [
        "ensembl",
        "refseq",
        "chloroplast"
      ],
      "bookIds": [
        "PFG"
      ],
      "reading": [
        "Pevsner, chương 2, bảng 2.8, tr. in 37 (PDF 73)."
      ]
    },
    "HP06": {
      "bridge": {
        "from": [
          "HP02",
          "HP03",
          "HP05"
        ],
        "field": "Tổ hợp × đo độ tin cậy",
        "why": "Một chuỗi có hai lớp thông tin khác nhau gồm ký hiệu và độ tin cậy của mỗi lần gọi base. Khi chuỗi có N hoặc Q thấp, hãy giải thích chính sách đếm trước khi so sánh mẫu."
      },
      "terms": [
        {
          "term": "k-mer",
          "meaning": "Đoạn liên tiếp dài k trong cùng một bản ghi. Các cửa sổ có thể chồng nhau.",
          "example": "AAAA với k = 2 sinh AA ở các vị trí bắt đầu 0, 1, 2, tổng cộng ba cửa sổ."
        },
        {
          "term": "Phred Q",
          "meaning": "Điểm log tương ứng với xác suất gọi sai p theo Q = −10 log₁₀(p).",
          "example": "Q20 tương ứng 0,01 còn Q30 tương ứng 0,001. Với Phred+33, ký hiệu I là Q40."
        },
        {
          "term": "FastQC",
          "meaning": "Phần mềm tóm tắt nhiều đặc trưng chất lượng của một tệp đọc. Biểu đồ theo vị trí gộp nhiều read.",
          "example": "Trong Per Base Sequence Quality, vạch đỏ biểu thị trung vị, hộp chứa 50% điểm Q ở giữa. Đọc trục x là vị trí hoặc nhóm vị trí."
        },
        {
          "term": "Base mơ hồ",
          "meaning": "Ký hiệu cho phép nhiều khả năng nucleotide tại một vị trí. Chính sách đưa vào mẫu số cần được công bố.",
          "example": "GCGN có 3 base G/C. Chia cho cả 4 ký tự được 75%, chia cho 3 base xác định được 100%."
        }
      ],
      "diagram": {
        "title": "Cùng một FASTQ qua hai cách đọc",
        "steps": [
          {
            "label": "Base",
            "value": "A C G T"
          },
          {
            "label": "Phred+33",
            "value": "I I I !"
          },
          {
            "label": "Q theo vị trí",
            "value": "40 40 40 0"
          },
          {
            "label": "Lớp báo cáo",
            "value": "FastQC gộp read"
          }
        ],
        "caption": "Dữ liệu minh họa chỉ có một read. Để vẽ hộp phân bố ở một vị trí, FastQC gộp điểm của nhiều read có vị trí ấy.",
        "image": "study-sources/HP06.svg",
        "alt": "Cùng một FASTQ qua hai cách đọc. Dữ liệu minh họa chỉ có một read. Để vẽ hộp phân bố ở một vị trí, FastQC gộp điểm của nhiều read có vị trí ấy."
      },
      "recall": [
        {
          "question": "Q30 và Q20 chênh 10 điểm. Xác suất gọi sai thay đổi ra sao?",
          "answer": "Từ 1/100 ở Q20 xuống 1/1.000 ở Q30, giảm mười lần. Không cộng thêm 10% độ chính xác."
        },
        {
          "question": "Có thể mở FASTA để khôi phục biểu đồ chất lượng theo từng base ban đầu không?",
          "answer": "FASTA chỉ mang trình tự và tiêu đề. Hãy tìm FASTQ hoặc dữ liệu gốc còn lưu điểm chất lượng."
        },
        {
          "question": "Trong đoạn ACGNA, có bao nhiêu cửa sổ độ dài 2 hoàn toàn xác định?",
          "answer": "AC, CG đạt. GN và NA có N. Kết quả 2/4 cửa sổ đạt, cần ghi cả mẫu số."
        }
      ],
      "resourceIds": [
        "fastq",
        "fastqc",
        "fasta"
      ],
      "bookIds": [
        "BDS",
        "BA1"
      ],
      "reading": [
        "Buffalo, chương 10, tr. in 341–344 (PDF 371–374).",
        "Compeau & Pevzner I, chương 1, tr. in 7–9 (PDF 32–34)."
      ]
    },
    "HP07": {
      "bridge": {
        "from": [
          "HP03",
          "HP06"
        ],
        "field": "Thuật toán đồ thị × cấu trúc chuỗi",
        "why": "Khi một k-mer lặp, một sơ đồ chỉ giữ các k-mer khác nhau sẽ mất số lần xuất hiện. Biểu diễn mỗi lần xuất hiện bằng một cạnh cho phép kiểm tra giả thuyết lắp chuỗi bằng cách đếm lại."
      },
      "terms": [
        {
          "term": "Đồ thị de Bruijn",
          "meaning": "Trong mô hình k-mer ở bài này, đỉnh là các (k−1)-mer, cạnh có hướng từ tiền tố đến hậu tố của một k-mer.",
          "example": "Cạnh ATG đi từ AT đến TG. Thêm G vào AT thu lại nhãn ATG."
        },
        {
          "term": "Đa cạnh",
          "meaning": "Hai hay nhiều cạnh cùng nối một cặp đỉnh theo cùng chiều. Mỗi cạnh vẫn có thể đại diện một quan sát.",
          "example": "ATAT với k = 2 cho AT hai lần. Cạnh A→T mang số lần 2."
        },
        {
          "term": "Đường đi Euler",
          "meaning": "Đường đi dùng mỗi cạnh đúng một lần, tính cả số bản sao cạnh.",
          "example": "Với AT, TA, AT, đường đi A→T→A→T dùng đủ ba cạnh, ghép thành ATAT."
        }
      ],
      "diagram": {
        "title": "Giữ đủ hai lần xuất hiện của AT",
        "steps": [
          {
            "label": "Cửa sổ",
            "value": "AT · TA · AT"
          },
          {
            "label": "A → T",
            "value": "2 cạnh AT"
          },
          {
            "label": "T → A",
            "value": "1 cạnh TA"
          },
          {
            "label": "Đường đi",
            "value": "A → T → A → T"
          }
        ],
        "caption": "Mỗi mũi tên tương ứng một k-mer dài 2. Ghép ký tự đầu với mỗi ký tự đi tới rồi trượt cửa sổ lại để kiểm tra.",
        "image": "study-sources/HP07.svg",
        "alt": "Giữ đủ hai lần xuất hiện của AT. Mỗi mũi tên tương ứng một k-mer dài 2. Ghép ký tự đầu với mỗi ký tự đi tới rồi trượt cửa sổ lại để kiểm tra."
      },
      "recall": [
        {
          "question": "Nếu gộp hai cạnh AT thành một cạnh không có trọng số, mất thông tin nào?",
          "answer": "Mất số lần AT xuất hiện. Đường đi có thể kết thúc sau hai cạnh dù dữ liệu có ba cửa sổ."
        },
        {
          "question": "Chuỗi TATA có cùng đa tập 2-mer với ATAT không?",
          "answer": "TATA cho TA hai lần và AT một lần; ATAT đảo hai tần số đó. Tập từ khác nhau giống nhau nhưng đa tập khác nhau."
        }
      ],
      "resourceIds": [
        "assembly",
        "seqio"
      ],
      "bookIds": [
        "BA1"
      ],
      "reading": [
        "Compeau & Pevzner I, chương 3, hình 3.16, tr. in 137 (PDF 162)."
      ]
    },
    "HP08": {
      "bridge": {
        "from": [
          "HP06",
          "HP07"
        ],
        "field": "Thuật toán × suy luận chức năng",
        "why": "Kết quả tìm vùng giống nhau chỉ có ý nghĩa khi biết cả số cột khớp và phần truy vấn được bao phủ. Cùng một tỷ lệ identity có thể xuất hiện trong các đoạn dài rất khác nhau."
      },
      "terms": [
        {
          "term": "HSP",
          "meaning": "Một đoạn căn chỉnh cục bộ đạt điểm cao giữa truy vấn và trình tự đích.",
          "example": "Một HSP chiếm 20 vị trí trên truy vấn 100 aa. Hãy đánh dấu đoạn được so trên thanh đủ 100 aa."
        },
        {
          "term": "Identity",
          "meaning": "Tỷ lệ cột có ký tự giống hệt trong vùng căn chỉnh theo quy ước của báo cáo.",
          "example": "18 cột khớp trong 20 cột cho identity 90%; ghi rõ mẫu số là 20 cột."
        },
        {
          "term": "Query coverage",
          "meaning": "Phần truy vấn nằm trong vùng căn chỉnh. Với nhiều HSP phải xét hợp các khoảng theo đúng chỉ số báo cáo.",
          "example": "20 vị trí khác nhau trên truy vấn dài 100 aa cho 20% độ phủ."
        }
      ],
      "diagram": {
        "title": "Cùng vùng khớp, hai mẫu số",
        "steps": [
          {
            "label": "Truy vấn",
            "value": "100 aa"
          },
          {
            "label": "Vùng căn chỉnh",
            "value": "20 cột"
          },
          {
            "label": "Giống hệt",
            "value": "18 cột"
          },
          {
            "label": "Kết quả",
            "value": "90% · 20%"
          }
        ],
        "caption": "Ví dụ giả lập một HSP không có gap. Identity = 18/20, độ phủ truy vấn = 20/100. Hai mẫu số trả lời hai câu hỏi khác nhau.",
        "image": "study-sources/HP08.svg",
        "alt": "Cùng vùng khớp, hai mẫu số. Ví dụ giả lập một HSP không có gap. Identity = 18/20, độ phủ truy vấn = 20/100. Hai mẫu số trả lời hai câu hỏi khác nhau."
      },
      "recall": [
        {
          "question": "Hit A khớp 18/20, hit B khớp 75/100 trên cùng truy vấn 100 aa. Hit nào có phủ rộng hơn?",
          "answer": "Hit B phủ 100% nếu căn chỉnh đủ 100 vị trí, còn A phủ 20%. A có identity cao hơn trong vùng ngắn."
        },
        {
          "question": "Hai HSP phủ vị trí 1–20 và 11–30 trên truy vấn 100 aa. Độ phủ hợp là bao nhiêu?",
          "answer": "Có 30 vị trí khác nhau trong hợp 1–30 nên 30%. Cộng hai độ dài sẽ đếm hai lần vùng 11–20."
        }
      ],
      "resourceIds": [
        "blast"
      ],
      "bookIds": [
        "PFG",
        "BA1"
      ],
      "reading": [
        "Pevsner, chương 3, hình 3.20, tr. in 97 (PDF 133), chương 4, tr. in 121 (PDF 157)."
      ]
    },
    "HP09": {
      "bridge": {
        "from": [
          "HP07",
          "HP08"
        ],
        "field": "So sánh chuỗi × tiến hóa",
        "why": "Khoảng cách giữa hai lá trên cây là tổng độ dài các cạnh trên đường nối. Để diễn giải hướng thời gian, ta cần thêm thông tin định gốc."
      },
      "terms": [
        {
          "term": "p-distance",
          "meaning": "Phần vị trí khác nhau trong các cột có thể so sánh theo quy tắc xử lý gap đã chọn.",
          "example": "AAAA và AAAT khác một trong bốn cột, p = 0,25. Đây là tỷ lệ quan sát, chưa hiệu chỉnh nhiều lần thay tại một vị trí."
        },
        {
          "term": "Ma trận khoảng cách",
          "meaning": "Bảng khoảng cách giữa từng cặp đối tượng. Với cùng phép đo đối xứng, đường chéo bằng 0 và hai nửa phản chiếu.",
          "example": "A–B = 1, A–C = 2, B–C = 3 trong đơn vị số thay khác quan sát."
        },
        {
          "term": "Cây chưa định gốc",
          "meaning": "Cây thể hiện liên kết giữa các lá mà chưa chỉ ra hướng tổ tiên–hậu duệ.",
          "example": "Xoay nhánh quanh nút giữ nguyên đường đi A–B. Muốn định gốc cần giả định như nhóm ngoài phù hợp."
        }
      ],
      "diagram": {
        "title": "Ba chuỗi và ba khoảng cách",
        "steps": [
          {
            "label": "A",
            "value": "AAAA"
          },
          {
            "label": "B",
            "value": "AAAT"
          },
          {
            "label": "C",
            "value": "ACCA"
          },
          {
            "label": "Số cột khác",
            "value": "AB=1 · AC=2 · BC=3"
          }
        ],
        "caption": "Cả ba chuỗi đều dài 4 ký tự và không có gap. Tính từng ô bằng cách so cột; chia cho 4 để được p-distance.",
        "image": "study-sources/HP09.svg",
        "alt": "Ba chuỗi và ba khoảng cách. Cả ba chuỗi đều dài 4 ký tự và không có gap. Tính từng ô bằng cách so cột; chia cho 4 để được p-distance."
      },
      "recall": [
        {
          "question": "Nếu đổi C thành ACTA, khoảng cách A–C và B–C có đổi không?",
          "answer": "AC vẫn bằng 2 vì C và T khác A ở cột 2,3. BC vẫn bằng 3 vì thêm chênh lệch ở cột 4. Khoảng cách tóm lược mất thông tin chi tiết ký tự."
        },
        {
          "question": "Từ A–B nhỏ nhất có thể nói A là tổ tiên của B không?",
          "answer": "Chỉ kết luận A và B gần nhau theo phép đo đã chọn. Định gốc và diễn giải tổ tiên cần thêm bằng chứng."
        }
      ],
      "resourceIds": [
        "tree",
        "blast"
      ],
      "bookIds": [
        "BA2",
        "PFG"
      ],
      "reading": [
        "Compeau & Pevzner II, chương 7, hình 7.3, tr. in 6 (PDF 29).",
        "Pevsner, chương 7, tr. in 245 (PDF 281)."
      ]
    },
    "HP10": {
      "bridge": {
        "from": [
          "HP01",
          "HP04"
        ],
        "field": "Thiết kế thí nghiệm × thống kê",
        "why": "Số lần gắn nhãn lại phụ thuộc đơn vị trao đổi được. Với các cặp mô cùng cây, ta xét đổi chiều hiệu trong từng cây, nhờ đó giữ lại cấu trúc ghép cặp."
      },
      "terms": [
        {
          "term": "Hiệu ghép cặp",
          "meaning": "Hiệu giữa hai điều kiện đo trên cùng đơn vị. Quy ước chiều phép trừ quyết định dấu.",
          "example": "Chọn lá − rễ. Cây P1 có hiệu +2 và cây P2 có hiệu +4. Trung bình hiệu bằng +3."
        },
        {
          "term": "Giả thuyết không",
          "meaning": "Mô hình dùng làm mốc để tính phân bố thống kê nếu không có hiệu ứng đang xét.",
          "example": "Bài minh họa giả định dưới H0 có thể đổi hai nhãn trong mỗi cặp với xác suất bằng nhau."
        },
        {
          "term": "p-value hai phía",
          "meaning": "Xác suất dưới mô hình H0 quan sát một thống kê có độ cực đoan ít nhất bằng giá trị thu được, theo quy tắc hai phía đã định.",
          "example": "Bốn giá trị trung bình hiệu sau đổi dấu là −3, −1, 1, 3. Hai giá trị có |trung bình| ≥ 3, p = 2/4."
        }
      ],
      "diagram": {
        "title": "Liệt kê đủ bốn cách đổi dấu",
        "steps": [
          {
            "label": "−2, −4",
            "value": "−3"
          },
          {
            "label": "+2, −4",
            "value": "−1"
          },
          {
            "label": "−2, +4",
            "value": "+1"
          },
          {
            "label": "+2, +4",
            "value": "+3"
          }
        ],
        "caption": "Bốn tổ hợp có trọng số bằng nhau theo giả định trao đổi nhãn trong từng cặp. Mốc quan sát là +3; hai đầu phân bố đạt ngưỡng hai phía.",
        "image": "study-sources/HP10.svg",
        "alt": "Liệt kê đủ bốn cách đổi dấu. Bốn tổ hợp có trọng số bằng nhau theo giả định trao đổi nhãn trong từng cặp. Mốc quan sát là +3; hai đầu phân bố đạt ngưỡng hai phía."
      },
      "recall": [
        {
          "question": "Nếu giữ nguyên dữ liệu nhưng dùng một phía theo chiều tăng đã định trước, p chính xác bằng bao nhiêu?",
          "answer": "Chỉ +3 đạt điều kiện T ≥ 3, nên 1/4. Chiều kiểm định cần chọn trước khi nhìn kết quả."
        },
        {
          "question": "Tách hai lần đọc kỹ thuật của mỗi cây thành hai cây độc lập gây lỗi gì?",
          "answer": "Làm tăng giả tạo số đơn vị và cho phép các hoán vị không phù hợp thiết kế. Gộp hoặc mô hình hóa lặp kỹ thuật trong cùng cây."
        }
      ],
      "resourceIds": [
        "airway"
      ],
      "bookIds": [
        "CGR",
        "BA2"
      ],
      "reading": [
        "Akalin, chương 3, hình 3.9, tr. in 81 (PDF 104)."
      ]
    },
    "HP11": {
      "bridge": {
        "from": [
          "HP06",
          "HP07"
        ],
        "field": "Đo lường × lắp ráp hệ gene",
        "why": "Chất lượng mỗi base và số lần nhìn thấy một vùng là hai loại bằng chứng riêng. Một biểu đồ trung bình có thể che đoạn hệ gene chưa hề được đọc."
      },
      "terms": [
        {
          "term": "Read",
          "meaning": "Chuỗi ngắn do máy đọc được từ một phân tử trong thư viện. Mỗi base có thể có điểm chất lượng.",
          "example": "Hai read dài 3 phủ vị trí 1–3 và 3–5 trên một tham chiếu dài 6."
        },
        {
          "term": "Độ sâu",
          "meaning": "Số read bao phủ một vị trí theo quy tắc lọc đang dùng.",
          "example": "Ở vị trí 3, cả hai read chồng nhau nên độ sâu bằng 2. Ở vị trí 6, độ sâu bằng 0."
        },
        {
          "term": "Độ rộng phủ",
          "meaning": "Tỷ lệ vị trí đạt một ngưỡng độ sâu đã nêu.",
          "example": "Trong 6 vị trí có 5 vị trí đạt ≥1 và 1 vị trí đạt ≥2. Báo cả mẫu số và ngưỡng."
        }
      ],
      "diagram": {
        "title": "Trung bình 1× vẫn có vị trí trống",
        "steps": [
          {
            "label": "Tham chiếu",
            "value": "1 2 3 4 5 6"
          },
          {
            "label": "Read R1",
            "value": "1–3"
          },
          {
            "label": "Read R2",
            "value": "3–5"
          },
          {
            "label": "Độ sâu",
            "value": "1 1 2 1 1 0"
          }
        ],
        "caption": "Tổng độ sâu 6 chia cho 6 vị trí cho 1×. Ngưỡng ≥1 chỉ phủ 5/6 vị trí; riêng vị trí 6 chưa được quan sát.",
        "image": "study-sources/HP11.svg",
        "alt": "Trung bình 1× vẫn có vị trí trống. Tổng độ sâu 6 chia cho 6 vị trí cho 1×. Ngưỡng ≥1 chỉ phủ 5/6 vị trí; riêng vị trí 6 chưa được quan sát."
      },
      "recall": [
        {
          "question": "Nếu cả hai read cùng phủ 1–3 thì độ sâu trung bình và độ rộng ≥1 là gì?",
          "answer": "Độ sâu là 2,2,2,0,0,0 nên trung bình vẫn 1×; độ rộng giảm còn 3/6."
        },
        {
          "question": "Từ Q30 của một base có thể suy ra vùng đó đạt độ sâu 30× không?",
          "answer": "Q30 đo xác suất gọi sai 0,001 của base. Độ sâu cần đếm các read thực sự bao phủ vị trí."
        }
      ],
      "resourceIds": [
        "fastqc",
        "fastq"
      ],
      "bookIds": [
        "BDS",
        "CGR",
        "BA1"
      ],
      "reading": [
        "Akalin, chương 7, hình 7.2, tr. in 238 (PDF 261).",
        "Buffalo, chương 10, tr. in 341–344 (PDF 371–374)."
      ]
    },
    "HP12": {
      "bridge": {
        "from": [
          "HP02",
          "HP05",
          "HP11"
        ],
        "field": "Hệ tọa độ × chú giải biến thể",
        "why": "Một số nguyên chỉ đại diện đúng vị trí khi biết trình tự tham chiếu và quy ước hai đầu. Chuyển hệ tọa độ trước khi đối chiếu allele."
      },
      "terms": [
        {
          "term": "BED",
          "meaning": "Bảng khoảng với điểm đầu 0-based được lấy, điểm cuối bị loại.",
          "example": "Khoảng BED [2,5) chứa các chỉ số 2,3,4. Trong chuỗi ACGTAC nó lấy GTA."
        },
        {
          "term": "VCF POS",
          "meaning": "Vị trí 1-based của base tham chiếu đầu tiên được ghi ở REF trong bản ghi biến thể.",
          "example": "SNV POS=3, REF=G khớp G trong ACGTAC. Trong BED, cùng base là [2,3)."
        },
        {
          "term": "REF và ALT",
          "meaning": "Allele trong bản tham chiếu và allele thay thế được báo cáo. Kiểm REF là phép thử lệch tọa độ hữu ích.",
          "example": "Bài tự tạo ghi G→A tại POS=3; đọc nucleotide của cùng bản tham chiếu ở vị trí ấy trước khi nối bảng."
        }
      ],
      "diagram": {
        "title": "Một vị trí, hai cách đánh số",
        "steps": [
          {
            "label": "DNA",
            "value": "A C G T A C"
          },
          {
            "label": "1-based",
            "value": "1 2 3 4 5 6"
          },
          {
            "label": "0-based",
            "value": "0 1 2 3 4 5"
          },
          {
            "label": "SNV tại G",
            "value": "POS=3 · BED [2,3)"
          }
        ],
        "caption": "Ví dụ SNV tự tạo. Chỉ số 2 của Python là base thứ ba. Với indel cần xét toàn bộ REF, quy ước neo và biểu diễn biến thể.",
        "image": "study-sources/HP12.svg",
        "alt": "Một vị trí, hai cách đánh số. Ví dụ SNV tự tạo. Chỉ số 2 của Python là base thứ ba. Với indel cần xét toàn bộ REF, quy ước neo và biểu diễn biến thể."
      },
      "recall": [
        {
          "question": "Đoạn 1-based đóng 3–5 chuyển sang BED thế nào?",
          "answer": "Lấy start − 1 và giữ end, thành [2,5), độ dài 3. Kiểm cả ba ký tự GTA."
        },
        {
          "question": "Hai VCF ghi cùng POS và ALT nhưng khác bản dựng. Có ghép trực tiếp được không?",
          "answer": "Phải đối chiếu contig, phiên bản tham chiếu và REF; nếu cần chuyển tọa độ thì kiểm lại allele và chiều sau chuyển."
        }
      ],
      "resourceIds": [
        "bed",
        "vcf"
      ],
      "bookIds": [
        "BDS",
        "PFG",
        "CGR"
      ],
      "reading": [
        "Buffalo, chương 9, hình 9-2, tr. in 267 (PDF 297).",
        "Pevsner, chương 9, tr. in 408–410 (PDF 444–446)."
      ]
    },
    "HP13": {
      "bridge": {
        "from": [
          "HP05",
          "HP10",
          "HP11"
        ],
        "field": "Biểu hiện gene × phân tích thành phần",
        "why": "Một thư viện có số lượt đếm hữu hạn. Tỷ phần của một gene có thể đổi chỉ vì một gene khác thu được nhiều lượt hơn. Luôn ghi mẫu số và kiểm thiết kế trước khi giải thích."
      },
      "terms": [
        {
          "term": "Count matrix",
          "meaning": "Bảng các lượt đếm gán cho đặc trưng theo mẫu với một quy tắc đếm xác định.",
          "example": "G1 có 20 lượt ở mẫu A và 20 ở B; trong bảng hai gene, G2 có 80 và 180 lượt."
        },
        {
          "term": "CPM",
          "meaning": "Số đếm trên một triệu lượt. Trong ví dụ giản lược, lấy count chia tổng cột rồi nhân một triệu.",
          "example": "G1 đạt 200.000 CPM ở A và 100.000 CPM ở B do tổng lượt đếm tăng từ 100 lên 200."
        },
        {
          "term": "TPM",
          "meaning": "Đơn vị tính sau khi chia count cho chiều dài phù hợp của đặc trưng rồi chuẩn hóa tổng các giá trị đã chỉnh chiều dài về một triệu.",
          "example": "Trong mô hình hai gene, RPK lần lượt 10 và 30. TPM lần lượt 250.000 và 750.000."
        }
      ],
      "diagram": {
        "title": "G1 giữ nguyên 20 lượt đọc",
        "steps": [
          {
            "label": "A · G1/G2",
            "value": "20 / 80"
          },
          {
            "label": "B · G1/G2",
            "value": "20 / 180"
          },
          {
            "label": "Tổng A/B",
            "value": "100 / 200"
          },
          {
            "label": "CPM của G1",
            "value": "200.000 / 100.000"
          }
        ],
        "caption": "Số liệu là mô phỏng tự tạo. Tổng và CPM thuộc hai thư viện cùng bảng. Chỉ riêng thay đổi tỷ phần chưa xác định lượng RNA tuyệt đối trong tế bào.",
        "image": "study-sources/HP13.svg",
        "alt": "G1 giữ nguyên 20 lượt đọc. Số liệu là mô phỏng tự tạo. Tổng và CPM thuộc hai thư viện cùng bảng. Chỉ riêng thay đổi tỷ phần chưa xác định lượng RNA tuyệt đối trong tế bào."
      },
      "recall": [
        {
          "question": "Thêm cùng một hệ số 2 cho tất cả count của mẫu A. CPM của G1 thay đổi thế nào?",
          "answer": "40/(40 + 160) × 10⁶ vẫn là 200.000; tỷ phần giữ nguyên."
        },
        {
          "question": "Từ hai cột mô phỏng có thể kiểm định sự khác biệt sinh học ngay không?",
          "answer": "Chưa đủ lặp độc lập để ước lượng biến thiên giữa mẫu. Dùng metadata để xác định đơn vị và cặp, như trường cell và dex trong airway."
        }
      ],
      "resourceIds": [
        "airway"
      ],
      "bookIds": [
        "CGR",
        "BA2",
        "PFG"
      ],
      "reading": [
        "Akalin, §8.3.5.3, tr. in 258 (PDF 281).",
        "Compeau & Pevzner II, chương 8, hình 8.4, tr. in 75 (PDF 98)."
      ]
    },
    "HP14": {
      "bridge": {
        "from": [
          "HP10",
          "HP11",
          "HP12"
        ],
        "field": "Biểu sinh × xác suất lấy mẫu",
        "why": "Một tỷ lệ methyl hóa cần đi kèm hai số đếm và vị trí. Độ phủ quyết định độ nhạy với một quan sát bổ sung, còn số mẫu sinh học quyết định phạm vi suy luận giữa các nhóm."
      },
      "terms": [
        {
          "term": "CpG",
          "meaning": "Cytosine đứng ngay trước guanine theo chiều đọc 5′→3′ trên cùng mạch DNA.",
          "example": "Trong ACGCGT có hai C của CpG ở vị trí 2 và 4 theo hệ 1-based."
        },
        {
          "term": "Tỷ lệ methyl hóa quan sát",
          "meaning": "Trong bảng đã phân loại các lượt đọc hợp lệ, chia lượt methyl hóa cho tổng lượt methyl hóa và không methyl hóa.",
          "example": "2/4 và 20/40 đều bằng 50%. Ghi cặp tử số/mẫu số vào bảng thay vì chỉ lưu phần trăm."
        },
        {
          "term": "Độ phủ tại locus",
          "meaning": "Số quan sát hợp lệ tại vị trí sau những bước lọc đã công bố.",
          "example": "Thêm một lượt không methyl hóa cho 2/4 ra 2/5 = 40%; cùng thay đổi cho 20/40 ra 20/41 ≈ 48,8%."
        }
      ],
      "diagram": {
        "title": "Bằng tỷ lệ, khác sức nặng của một lượt",
        "steps": [
          {
            "label": "Locus A",
            "value": "2 / 4 = 50%"
          },
          {
            "label": "Locus B",
            "value": "20 / 40 = 50%"
          },
          {
            "label": "A + 1 lượt âm",
            "value": "2 / 5 = 40%"
          },
          {
            "label": "B + 1 lượt âm",
            "value": "20 / 41 ≈ 48,8%"
          }
        ],
        "caption": "Ví dụ bảng đếm tự tạo. Hai locus có cùng tỷ lệ ban đầu, nhưng mức thay đổi do một quan sát phụ thuộc mẫu số ban đầu.",
        "image": "study-sources/HP14.svg",
        "alt": "Bằng tỷ lệ, khác sức nặng của một lượt. Ví dụ bảng đếm tự tạo. Hai locus có cùng tỷ lệ ban đầu, nhưng mức thay đổi do một quan sát phụ thuộc mẫu số ban đầu."
      },
      "recall": [
        {
          "question": "Tại locus không có read hợp lệ, nên điền 0% hay thiếu dữ liệu?",
          "answer": "Ghi thiếu dữ liệu hoặc NA vì mẫu số bằng 0. Giá trị 0% cần mẫu số dương và tử số bằng 0."
        },
        {
          "question": "Một locus có tới 400 lượt trên một cây. Có 400 cây độc lập để so hai quần thể không?",
          "answer": "Chỉ có một cây. Read tăng thông tin trong cây đó; kết luận giữa các quần thể cần lặp sinh học phù hợp."
        }
      ],
      "resourceIds": [
        "methyl",
        "bed"
      ],
      "bookIds": [
        "CGR"
      ],
      "reading": [
        "Akalin, chương 10, §10.4.4, tr. in 374 (PDF 397)."
      ]
    },
    "HP15": {
      "bridge": {
        "from": [
          "HP02",
          "HP05",
          "HP08"
        ],
        "field": "Hóa sinh × cấu trúc thực nghiệm",
        "why": "Từ chú giải chức năng đến mô hình 3D cần giữ đúng loài, chuỗi và phép đo. Một mô hình tinh thể có thể chỉ chứa phần phân tử duy nhất theo đối xứng tinh thể."
      },
      "terms": [
        {
          "term": "PDB ID",
          "meaning": "Định danh bản ghi cấu trúc trong Protein Data Bank. Mỗi bản ghi có phương pháp và siêu dữ liệu riêng.",
          "example": "8RUC là bản ghi RuBisCO rau bina (Spinacia oleracea), xác định bằng nhiễu xạ tia X."
        },
        {
          "term": "Asymmetric unit",
          "meaning": "Phần cấu trúc tinh thể tối thiểu dùng để tạo tinh thể qua các phép đối xứng.",
          "example": "Theo mô tả của 8RUC, phần bất đối xứng chứa L4S4, gồm bốn tiểu đơn vị lớn và bốn tiểu đơn vị nhỏ."
        },
        {
          "term": "Biological assembly",
          "meaning": "Tập hợp phân tử được mô tả là dạng lắp sinh học cho bản ghi.",
          "example": "RuBisCO ở ví dụ này có dạng L8S8. Chọn Biological Assembly khi câu hỏi yêu cầu đếm tiểu đơn vị của phức."
        },
        {
          "term": "Độ phân giải cấu trúc",
          "meaning": "Đại lượng mô tả thang chi tiết của dữ liệu nhiễu xạ. Chất lượng cục bộ còn phụ thuộc vùng và độ phù hợp dữ liệu.",
          "example": "8RUC công bố 1,60 Å. Ghi phương pháp, độ phân giải và các vùng quan tâm trong báo cáo."
        }
      ],
      "diagram": {
        "title": "Từ L₄S₄ trong tinh thể đến phức L₈S₈",
        "steps": [
          {
            "label": "Bản ghi",
            "value": "8RUC · rau bina"
          },
          {
            "label": "Đơn vị bất đối",
            "value": "4 L + 4 S"
          },
          {
            "label": "Phức sinh học",
            "value": "8 L + 8 S"
          },
          {
            "label": "Phương pháp",
            "value": "Tia X · 1,60 Å"
          }
        ],
        "caption": "L và S lần lượt là tiểu đơn vị lớn và nhỏ. Ký hiệu minh họa số tiểu đơn vị; tọa độ nguyên tử và hình dạng thật xem trong RCSB PDB.",
        "image": "study-sources/HP15.svg",
        "alt": "Từ L₄S₄ trong tinh thể đến phức L₈S₈. L và S lần lượt là tiểu đơn vị lớn và nhỏ. Ký hiệu minh họa số tiểu đơn vị; tọa độ nguyên tử và hình dạng thật xem trong RCSB PDB."
      },
      "recall": [
        {
          "question": "Màn hình báo có 8 chuỗi, bài báo mô tả 16 tiểu đơn vị. Nên kiểm gì trước?",
          "answer": "Xem đang hiển thị Asymmetric Unit hay Biological Assembly. Với 8RUC, hai chế độ tương ứng L4S4 và L8S8."
        },
        {
          "question": "Có thể dùng mã gene lục lạp Arabidopsis làm định danh mẫu tinh thể 8RUC không?",
          "answer": "Cần ghi riêng mã cấu trúc và loài rau bina. Nếu so sánh với Arabidopsis phải nêu chuỗi đối chiếu, căn chỉnh và giới hạn suy luận."
        }
      ],
      "resourceIds": [
        "pdb",
        "ensembl"
      ],
      "bookIds": [
        "PFG",
        "BA1"
      ],
      "reading": [
        "Pevsner, chương 13, hình 13.10, tr. in 605 (PDF 641)."
      ]
    },
    "HP16": {
      "bridge": {
        "from": [
          "HP10",
          "HP13"
        ],
        "field": "Học máy × thiết kế đánh giá",
        "why": "Lúc chia dữ liệu, hãy mô phỏng đối tượng sẽ gặp khi triển khai. Nếu dự đoán cho cây mới, các ảnh của một cây phải vào cùng một phía của phép chia."
      },
      "terms": [
        {
          "term": "Data leakage",
          "meaning": "Thông tin ngoài phạm vi được phép khi dự đoán lọt vào quá trình huấn luyện hay chọn mô hình.",
          "example": "Đưa ảnh thứ nhất cây P1 vào train và ảnh thứ hai của P1 vào test có thể giúp mô hình nhận diện cây thay vì đặc trưng cần học."
        },
        {
          "term": "Group split",
          "meaning": "Cách chia giữ toàn bộ quan sát của cùng một đơn vị trong một tập hoặc fold.",
          "example": "Nếu mục tiêu là cây mới, dùng plant_id làm group. Hai tập xuyên suốt một fold phải có giao nhóm rỗng."
        },
        {
          "term": "Baseline",
          "meaning": "Mô hình đơn giản để so sánh trên cùng phép chia và cùng thước đo.",
          "example": "Trong test gồm 8 âm, 2 dương, dự đoán tất cả âm đúng 8/10 nhưng recall lớp dương bằng 0."
        }
      ],
      "diagram": {
        "title": "Giữ các ảnh cùng cây ở một phía",
        "steps": [
          {
            "label": "Train",
            "value": "P1a · P1b"
          },
          {
            "label": "Train",
            "value": "P2a · P2b"
          },
          {
            "label": "Test",
            "value": "P3a · P3b"
          },
          {
            "label": "Giao nhóm",
            "value": "∅"
          }
        ],
        "caption": "Mỗi cây có hai ảnh. Trong minh họa chỉ P3 nằm ở tập đánh giá. Khi đánh giá rộng hơn, luân phiên nhóm và báo biến thiên giữa các fold.",
        "image": "study-sources/HP16.svg",
        "alt": "Giữ các ảnh cùng cây ở một phía. Mỗi cây có hai ảnh. Trong minh họa chỉ P3 nằm ở tập đánh giá. Khi đánh giá rộng hơn, luân phiên nhóm và báo biến thiên giữa các fold."
      },
      "recall": [
        {
          "question": "Chuẩn hóa bằng trung bình toàn bộ dữ liệu trước khi chia có vấn đề gì?",
          "answer": "Thông tin phân bố từ test lọt vào phép biến đổi. Ước lượng trung bình và độ lệch trên train của từng fold, rồi dùng chúng để biến đổi test."
        },
        {
          "question": "Dự đoán toàn âm trên 8 âm + 2 dương. Accuracy và recall dương?",
          "answer": "Accuracy = 8/10 = 80%. Recall dương = TP/(TP+FN) = 0/2 = 0%. Nêu cả hai để giải thích điều baseline thật sự làm được."
        }
      ],
      "resourceIds": [
        "groupfold",
        "airway"
      ],
      "bookIds": [
        "CGR",
        "BA2"
      ],
      "reading": [
        "Akalin, chương 5, hình 5.8, tr. in 171 (PDF 194).",
        "Compeau & Pevzner II, chương 8, tr. in 82 (PDF 105)."
      ]
    },
    "HP17": {
      "bridge": {
        "from": [
          "HP04",
          "HP10",
          "HP16"
        ],
        "field": "Kỹ nghệ phần mềm × kiểm định nghiên cứu",
        "why": "Một bảng trông giống lần chạy trước vẫn có thể gắn nhầm đầu vào. Viết định danh từng đầu vào vào bảng kết quả và đặt phép kiểm tra độc lập cho các quan hệ quan trọng."
      },
      "terms": [
        {
          "term": "Provenance",
          "meaning": "Dấu vết từ kết quả trở về nguồn dữ liệu, phiên bản mã, thông số và môi trường tạo ra nó.",
          "example": "Bảng đếm cho biết sample_id, accession.version, SHA-256 và mã commit, đủ để tìm lại đầu vào tương ứng."
        },
        {
          "term": "Invariant",
          "meaning": "Điều kiện phải luôn đúng nếu đầu vào và biến đổi hợp lệ.",
          "example": "Với bốn bản ghi FASTQ hợp lệ, số read đầu vào = số giữ + số loại. Bài có 4 = 3 + 1."
        },
        {
          "term": "Fixture",
          "meaning": "Bộ dữ liệu nhỏ có kết quả mong đợi được chuẩn bị độc lập để bắt lỗi.",
          "example": "Dùng hai read dài 4 và 3, kiểm parser trả hai ID duy nhất và tổng độ dài 7."
        }
      ],
      "diagram": {
        "title": "Một phép kiểm chặn mất read",
        "steps": [
          {
            "label": "Đầu vào",
            "value": "4 read"
          },
          {
            "label": "Giữ lại",
            "value": "3 read"
          },
          {
            "label": "Loại",
            "value": "1 read"
          },
          {
            "label": "Điều kiện",
            "value": "4 = 3 + 1"
          }
        ],
        "caption": "Có thể thỏa số lượng dù gắn nhầm ID. Vì vậy cần một phép kiểm thứ hai trên tập ID hoặc cặp ID–checksum.",
        "image": "study-sources/HP17.svg",
        "alt": "Một phép kiểm chặn mất read. Có thể thỏa số lượng dù gắn nhầm ID. Vì vậy cần một phép kiểm thứ hai trên tập ID hoặc cặp ID–checksum."
      },
      "recall": [
        {
          "question": "Nhánh lọc trả 3 giữ và 0 loại từ 4 đầu vào. Pipeline nên làm gì?",
          "answer": "Báo lỗi trước khi xuất kết quả cuối, liệt kê ID đầu vào chưa được phân loại. Không tự sửa tổng bằng cách đoán nhãn."
        },
        {
          "question": "Hai pipeline đều ghi 4 = 3 + 1 nhưng tráo mẫu P1/P2. Cần phép kiểm độc lập nào?",
          "answer": "Đối chiếu khóa mẫu và checksum của từng tệp với manifest, đồng thời kiểm một fixture có ID và kết quả chờ sẵn."
        }
      ],
      "resourceIds": [
        "git",
        "seqio"
      ],
      "bookIds": [
        "BDS",
        "CGR"
      ],
      "reading": [
        "Buffalo, chương 6, tr. in 115 (PDF 145), chương 12, tr. in 395 (PDF 425)."
      ]
    },
    "HP18": {
      "bridge": {
        "from": [
          "HP01",
          "HP10",
          "HP17"
        ],
        "field": "Sinh lý thực vật × lập luận bằng chứng",
        "why": "Một hình cơ chế giúp đề xuất cách giải thích. Để đánh giá kết luận về tăng trưởng, lần theo đúng phép đo kiểu hình, đối chứng và số đơn vị độc lập trong công trình gốc."
      },
      "terms": [
        {
          "term": "Kiểu hình",
          "meaning": "Đặc điểm có thể quan sát hoặc đo trong điều kiện xác định.",
          "example": "Trong bảng minh họa của lớp, đo chiều dài rễ bằng mm sau cùng thời gian. Nêu rõ loài, điều kiện và thời điểm khi viện dẫn nghiên cứu."
        },
        {
          "term": "Chỉ dấu trung gian",
          "meaning": "Đại lượng phản ánh một bước trong cơ chế được đề xuất. Nó có thể thay đổi mà kết cục cuối chưa được đo.",
          "example": "Tín hiệu ion là một chỉ dấu sinh lý. Kết luận về tăng trưởng cần một đại lượng như khối lượng hoặc chiều dài được đo trực tiếp."
        },
        {
          "term": "Phạm vi kết luận",
          "meaning": "Tập đối tượng, điều kiện và đại lượng mà thiết kế và dữ liệu hỗ trợ.",
          "example": "Hai nhóm cây trong một điều kiện nuôi chỉ cung cấp bằng chứng cho điều kiện đó, trong giới hạn biến thiên và thiết kế."
        },
        {
          "term": "Nghiên cứu gốc",
          "meaning": "Công trình mô tả phép đo và phân tích đã tạo bằng chứng. Tổng quan dẫn nhiều công trình để tổng hợp.",
          "example": "Từ chú thích trong chương về stress mặn, truy lại bài gốc và trích tên hình, đơn vị y, số cây cùng cách lấy trung bình."
        }
      ],
      "diagram": {
        "title": "Từ hình cơ chế tới kết luận có giới hạn",
        "steps": [
          {
            "label": "Câu hỏi",
            "value": "Rễ dài hơn?"
          },
          {
            "label": "Đo trực tiếp",
            "value": "A: 8, 10, 12 mm"
          },
          {
            "label": "Đối chiếu",
            "value": "B: 10, 12, 14 mm"
          },
          {
            "label": "Hiệu TB",
            "value": "12 − 10 = 2 mm"
          }
        ],
        "caption": "Số đo do lớp tự tạo, mỗi số thuộc một cây khác nhau trong ví dụ. Không gán số liệu này cho bất cứ nghiên cứu nào trong hai sách.",
        "image": "study-sources/HP18.svg",
        "alt": "Từ hình cơ chế tới kết luận có giới hạn. Số đo do lớp tự tạo, mỗi số thuộc một cây khác nhau trong ví dụ. Không gán số liệu này cho bất cứ nghiên cứu nào trong hai sách."
      },
      "recall": [
        {
          "question": "Trung bình nhóm B cao hơn 2 mm. Có thể kết luận cây chịu mặn tốt hơn trong mọi môi trường không?",
          "answer": "Chỉ mô tả được khác biệt chiều dài rễ của sáu cây trong ví dụ. Kiểm điều kiện, phân nhóm, độ bất định và kết cục thích hợp trước khi mở rộng phát biểu."
        },
        {
          "question": "Nguồn A là sơ đồ tổng quan, nguồn B là hình số liệu của bài gốc. Ghi gì cho mỗi nguồn?",
          "answer": "A dùng để diễn đạt cơ chế đề xuất và dẫn đến nghiên cứu gốc. Ở B ghi loài, đơn vị, thời điểm, đối chứng, n sinh học cùng dấu hiệu biến thiên trên hình."
        }
      ],
      "resourceIds": [
        "miappe",
        "airway",
        "git"
      ],
      "bookIds": [
        "GE",
        "PLANT",
        "CGR"
      ],
      "reading": [
        "Singh & Dhar (chủ biên), chương 1, hình 1.2, tr. in 3 (PDF 13).",
        "Alok và cộng sự (chủ biên), chương 11, hình 1, tr. in 229 (PDF 236)."
      ]
    }
  }
};

window.studyPractice = {
 "lessons": {
  "HP01": {
   "title": "Đếm bản ghi khi FASTA xuống dòng",
   "aim": "Tách tên bản ghi khỏi các dòng trình tự, rồi kiểm tổng số base và số phân tử.",
   "prediction": "Nếu chuyển hai base xuống một dòng mới, có thêm một bản ghi hay thêm hai base không?",
   "intervention": "Chọn cách xuống dòng khác ở ô đầu. Sau đó tự thêm một tiêu đề >c và một base A.",
   "result": "Hai cách xuống dòng đều có 2 bản ghi, 6 base. Thêm bản ghi một base tạo 3 bản ghi, 7 base.",
   "explanation": "Đếm ký hiệu mở đầu để tìm số phân tử. Nối các dòng trình tự trong từng bản ghi trước khi đo độ dài. Một tệp FASTA không có cột chất lượng cho từng base.",
   "prior": [],
   "notebook": "colab/HP01.ipynb",
   "trace": [
    "line.startswith('>') kích hoạt bản ghi a. Dòng AC kế tiếp thêm hai nucleotide vào a.",
    "Sau khi đọc dòng GT, records['a'] là ACGT. Dòng >b chuyển ID hiện hành sang b.",
    "len(records)=2 đếm khóa; sum(map(len, records.values()))=4+2 đếm base."
   ],
   "codeAnchor": "hp01-05",
   "recall": [
    {
     "q": "Dòng nào tạo một phân tử mới?",
     "a": "Dòng định nghĩa mở đầu bằng > và có ID."
    },
    {
     "q": "Những gì cần ghi để truy đúng phiên bản dữ liệu?",
     "a": "Cơ sở dữ liệu, accession.version hoặc ID tương ứng, ngày lấy và quy ước của bản trích."
    }
   ]
  },
  "HP02": {
   "title": "Tìm phần nào của mRNA làm đổi độ dài peptide",
   "aim": "Phân biệt CDS, hai UTR và codon kết thúc trên tọa độ transcript.",
   "prediction": "Nếu kéo dài UTR 3′ thêm ba base và giữ nguyên tọa độ CDS, sản phẩm nào dài thêm?",
   "intervention": "Chọn transcript có UTR dài. Tự thử sửa điểm cuối CDS từ 11 xuống 10 và đọc lỗi của phép kiểm khung.",
   "result": "Hai transcript dài 13 và 16 nt; cùng CDS 9 nt, cùng peptide 2 aa.",
   "explanation": "Lát cắt [2:11] dùng đầu trái từ 0 và bỏ đầu phải. Kiểm codon đầu, codon cuối và số bộ ba trước khi diễn giải chiều dài.",
   "prior": [
    "HP01"
   ],
   "notebook": "colab/HP02.ipynb",
   "trace": [
    "start−1 bằng 2: base thứ ba trên giấy nằm ở chỉ số 2. end=11 bỏ ký tự thứ 12.",
    "Lát cắt là ATGGCTTAA. Chia thành ATG, GCT, TAA; đây là hai codon có amino acid và một stop.",
    "Ghép thêm AAA sau vị trí 11 chỉ làm đổi len(transcript). Đối chiếu ba biến trả về để nhận biết điều đó."
   ],
   "codeAnchor": "hp02-05",
   "recall": [
    {
     "q": "Tọa độ đóng 3…11 có mấy base?",
     "a": "11 − 3 + 1 = 9 base."
    },
    {
     "q": "Một CDS chứa 9 nt và có một stop cuối sẽ dịch toàn bộ thành mấy amino acid?",
     "a": "Hai amino acid; bộ ba thứ ba là tín hiệu dừng."
    }
   ]
  },
  "HP03": {
   "title": "Viết hàm GC có mẫu số rõ ràng",
   "aim": "Đếm base G/C và số base xác định bằng Python.",
   "prediction": "Chèn thêm hai ký tự N vào chuỗi có làm thay đổi số base có thể dùng để tính GC%?",
   "intervention": "Chuyển từ ACNGT sang ACNGTNN. Tự thử chuỗi NNN và giải thích trường hợp chia cho 0.",
   "result": "Cả hai có 4 base xác định, 2 base G/C và GC bằng 50%.",
   "explanation": "Mẫu số là số nucleotide xác định. Nếu câu hỏi đổi thành tỷ lệ G/C trên tất cả vị trí ghi được, hai chuỗi sẽ cho 2/5 và 2/7.",
   "prior": [
    "HP01",
    "HP02"
   ],
   "notebook": "colab/HP03.ipynb",
   "trace": [
    "Lọc từng ký tự: từ ACNGT giữ A, C, G, T. len(valid) bằng 4.",
    "Mỗi kiểm base in 'GC' tạo True/False; khi sum, True được tính là 1. Hai lần đúng đưa tử số lên 2.",
    "Nhân tỷ số 2/4 với 100 ở cuối giữ ý nghĩa phần trăm. Với chuỗi toàn N, nhánh lỗi báo không có mẫu số."
   ],
   "codeAnchor": "hp03-05",
   "recall": [
    {
     "q": "N biểu thị điều gì?",
     "a": "Một nucleotide chưa xác định ở vị trí đó."
    },
    {
     "q": "Tại sao trả lỗi cho NNN?",
     "a": "Không có base xác định để ước lượng GC theo định nghĩa của bài."
    }
   ]
  },
  "HP04": {
   "title": "Một tệp FASTA, hai kiểu xuống dòng",
   "aim": "Phân biệt nhận diện byte bằng SHA-256 với so sánh nội dung sinh học.",
   "prediction": "Hai bản đọc bằng splitlines() có giống nhau không? Mã băm của hai tệp thì sao?",
   "intervention": "So bản sao nguyên vẹn với bản lưu lại bằng CRLF. Tự thay ký tự T thành A và kiểm hai phép so.",
   "result": "Bản sao cho hai cờ 1 và 1. Sau đổi xuống dòng, cờ cùng byte bằng 0 nhưng nội dung dòng bằng 1.",
   "explanation": "Để tái lập đúng tệp tải, ghi SHA-256 trước bước chuẩn hóa. Khi đánh giá chuỗi, ghi thêm bộ quy tắc đọc FASTA và cách xử lý khoảng trắng.",
   "prior": [
    "HP01"
   ],
   "notebook": "colab/HP04.ipynb",
   "trace": [
    "Xem repr(candidate) để thấy ký tự kết dòng vốn khó nhìn trong giao diện.",
    "sha256().digest() trả giá trị trên toàn bộ byte; thay LF bằng CRLF làm chuỗi byte dài hơn.",
    "splitlines() bỏ dấu kết dòng ở từng dòng: cả hai bản còn tiêu đề >demo và trình tự ACGT."
   ],
   "codeAnchor": "hp04-05",
   "recall": [
    {
     "q": "Biến nào cần ghi để nhận đúng tệp?",
     "a": "Tên nguồn, phiên bản, SHA-256 và ngày tải."
    },
    {
     "q": "Vì sao hai cờ có thể lệch?",
     "a": "Một cờ so byte, cờ kia so các dòng sau khi tách ký tự kết dòng."
    }
   ]
  },
  "HP05": {
   "title": "Nối bảng bằng định danh thay vì thứ tự dòng",
   "aim": "Kiểm mỗi khóa gene–transcript trước khi ghép phiên bản và độ dài.",
   "prediction": "Nếu tệp thứ hai đảo hàng, cùng một transcript có được gán cùng độ dài không?",
   "intervention": "Đảo hai hàng metadata. Sau đó đặt hai ID giống nhau và giải thích việc từ chối bảng.",
   "result": "Hai kiểu thứ tự cho 1.300 nt ở NM_105581.3 và 1.557 nt ở NM_001334400.1.",
   "explanation": "Dùng từ điển để tra bằng khóa. So cả tập ID và số ID duy nhất giúp phát hiện ghi đè dữ liệu khi tên trùng.",
   "prior": [
    "HP02",
    "HP04"
   ],
   "notebook": "colab/HP05.ipynb",
   "trace": [
    "dict(metadata) biến từng cặp ID, độ dài thành một khóa và một giá trị. Một ID lặp có thể bị ghi đè.",
    "So số khóa với số hàng để bắt ID lặp; so hai tập ID để bắt ID thừa hoặc thiếu.",
    "Vòng cuối đi theo thứ tự query đã cố định. Đổi thứ tự metadata vì vậy không đổi hai chiều dài xuất ra."
   ],
   "codeAnchor": "hp05-05",
   "recall": [
    {
     "q": "Accession.version giữ ý nghĩa gì?",
     "a": "Cả định danh bản ghi và phiên bản trình tự."
    },
    {
     "q": "Vì sao zip(hai_bang) nguy hiểm?",
     "a": "Kết quả phụ thuộc thứ tự dòng dù hai bảng có cùng tập ID."
    }
   ]
  },
  "HP06": {
   "title": "Trượt một cửa sổ để đếm k-mer",
   "aim": "Phân biệt số lượt xuất hiện và số chuỗi k-mer khác nhau.",
   "prediction": "Tăng k từ 2 lên 3 làm thay đổi bao nhiêu cửa sổ trên chuỗi dài 5?",
   "intervention": "Chuyển k từ 2 sang 3. Thử k bằng chiều dài chuỗi và dự đoán số cửa sổ còn lại.",
   "result": "Với k=2 có 4 lượt, 2 loại; với k=3 có 3 lượt, 2 loại.",
   "explanation": "Liệt kê AT, TA, AT, TA. Đổi sang ATA, TAT, ATA. Công thức n−k+1 đếm lượt khi 1 ≤ k ≤ n.",
   "prior": [
    "HP02",
    "HP03",
    "HP05"
   ],
   "notebook": "colab/HP06.ipynb",
   "trace": [
    "range(len(seq)-k+1) với n=5, k=2 sinh chỉ số bắt đầu 0, 1, 2, 3.",
    "Mỗi lát seq[i:i+k] lấy k ký tự. Với ATATA, bốn cửa sổ là AT, TA, AT, TA.",
    "Counter gộp các lần gặp: số cửa sổ là tổng số lần, còn số loại là số khóa."
   ],
   "codeAnchor": "hp06-05",
   "recall": [
    {
     "q": "K-mer có thể xuất hiện lại tại cùng một locus?",
     "a": "Một loại k-mer có thể xuất hiện ở nhiều vị trí chồng lấp trên cùng đoạn."
    },
    {
     "q": "Có mấy 5-mer trong ATATA?",
     "a": "Một lượt; nó bao phủ cả đoạn."
    }
   ]
  },
  "HP07": {
   "title": "Điền bảng khoảng cách chỉnh sửa",
   "aim": "Dùng quy hoạch động để đếm ít nhất bao nhiêu lần thêm, bớt hoặc thay một ký tự.",
   "prediction": "Từ ACG sang AG cần mấy bước? Nếu lại thêm một T ở cuối chuỗi đích thì sao?",
   "intervention": "Đổi đích từ AG sang AGT và vẽ bảng 4 × 4. Thử đích trống để kiểm hàng biên.",
   "result": "Chi phí lần lượt là 1 và 2. Đích trống cần 3 lần xóa.",
   "explanation": "Ba ô ứng viên đại diện cho xóa, thêm và khớp/thay. Chọn min ở mỗi ô chỉ đúng vì trạng thái chứa chi phí tối ưu của tiền tố trước.",
   "prior": [
    "HP03",
    "HP06"
   ],
   "notebook": "colab/HP07.ipynb",
   "trace": [
    "Với đích AG, hàng đầu là [0,1,2]. Để tạo A từ tiền tố A, truy ngược ô chéo có chi phí 0.",
    "Qua ký tự C của nguồn, cập nhật hàng bằng ba lựa chọn. Khi so AC với A, chỉ cần bỏ C.",
    "Sau ký tự G cuối, row[-1] là khoảng cách của cả hai chuỗi. Chỉ giữ hai hàng đủ cho chi phí, không lưu đường truy vết."
   ],
   "codeAnchor": "hp07-05",
   "recall": [
    {
     "q": "Hàng đầu tiên của bảng mang giá trị nào?",
     "a": "0, 1, …, độ dài đích; đó là chi phí thêm vào chuỗi ban đầu rỗng."
    },
    {
     "q": "Có bắt buộc chỉ có một lịch chỉnh sửa tối ưu?",
     "a": "Không, hai đường đi khác nhau có thể có cùng chi phí."
    }
   ]
  },
  "HP08": {
   "title": "Hai kết quả tìm kiếm có cùng độ giống?",
   "aim": "Phân biệt identity trên phần căn chỉnh với độ phủ truy vấn.",
   "prediction": "Hit giống cả 20/20 vị trí có bao phủ nhiều truy vấn hơn hit giống 72/80 không?",
   "intervention": "Đổi giữa hai hit. Giữ 72 vị trí giống và thay chiều dài truy vấn từ 100 lên 200 để kiểm lại cover.",
   "result": "Hit ngắn có identity 100%, cover 20%; hit dài có identity 90%, cover 80%.",
   "explanation": "Một đoạn bảo tồn ngắn có thể cho identity cao. Để chuyển nhận định sang toàn protein cần xem kiến trúc miền, phạm vi căn chỉnh và nguồn chú giải.",
   "prior": [
    "HP05",
    "HP07"
   ],
   "notebook": "colab/HP08.ipynb",
   "trace": [
    "Trong bộ (20,20,100), hai số đầu nói về đoạn căn chỉnh, số cuối là cả truy vấn.",
    "Tính identity = 20/20 và cover = 20/100. Ca này mỗi cột căn có một base query. Khi query có gap, hãy đếm vị trí query thực, và lấy hợp tọa độ nếu nhiều HSP chồng nhau.",
    "Trong bộ (72,80,100), 8/80 cột còn lại khác. Thay riêng độ dài truy vấn chỉ ảnh hưởng cover."
   ],
   "codeAnchor": "hp08-05",
   "recall": [
    {
     "q": "Mẫu số của identity ở bài này là gì?",
     "a": "Số cột của đoạn căn chỉnh đang xét."
    },
    {
     "q": "Gộp hai đoạn trên cùng query cần lưu ý gì?",
     "a": "Gộp các vị trí được phủ và tránh đếm hai lần phần giao nhau."
    }
   ]
  },
  "HP09": {
   "title": "Thay quy tắc xử lý ký tự chưa biết",
   "aim": "Tính khoảng cách p trên các cột cùng dùng được.",
   "prediction": "ACNT với AGGT có bao nhiêu cột dùng được? Nếu thay N bằng G thì sao?",
   "intervention": "Đổi N thành G ở chuỗi thứ nhất. Thử thêm một cột có N ở cả hai chuỗi và xem mẫu số có đổi.",
   "result": "Ban đầu 1/3 ≈ 0,3333; sau khi xác định được base G là 1/4 = 0,25.",
   "explanation": "Số cột khác giữ ở 1 trong khi số cột thông tin tăng. Với hai loài riêng lẻ chưa thể suy ra topology cây; các cột thiếu ở những cặp khác có thể không trùng nhau.",
   "prior": [
    "HP08"
   ],
   "notebook": "colab/HP09.ipynb",
   "trace": [
    "zip ghép thành (A,A), (C,G), (N,G), (T,T). Bộ lọc bỏ cột thứ ba.",
    "Ba cột còn lại có một lần khác, ở cột thứ hai. Đếm diff và len(pairs) riêng trước khi chia.",
    "Nếu thay N bằng G, cột thứ ba trở thành một cột giống. Mẫu số tăng dù diff vẫn là 1."
   ],
   "codeAnchor": "hp09-05",
   "recall": [
    {
     "q": "Có nên tính N và N là một vị trí khớp theo quy ước này?",
     "a": "Không, cả hai nucleotide đều chưa xác định."
    },
    {
     "q": "Mẫu số bằng 0 biểu thị gì?",
     "a": "Cặp chuỗi chưa có cột đủ thông tin để tính khoảng cách."
    }
   ]
  },
  "HP10": {
   "title": "Hoán đổi nhãn trong cặp",
   "aim": "Tính xác suất hoán vị chính xác ở một ví dụ nhỏ.",
   "prediction": "Với 2 cặp đều tăng, bao nhiêu trong 4 phép đổi dấu cực đoan ít nhất bằng quan sát?",
   "intervention": "Thêm cặp thứ ba cũng tăng. Liệt kê các cấu hình và tìm giá trị p nhỏ nhất đạt được nếu các chênh lệch đều dương.",
   "result": "Hai cặp cho 2/4 = 0,5; ba cặp cho 2/8 = 0,25.",
   "explanation": "Trong ví dụ, chỉ tất cả cùng dấu mới đạt biên của trị tuyệt đối. Ít cặp tạo ra lớp giá trị p rời rạc; lặp kỹ thuật trên cùng mẫu không tự tạo cặp sinh học mới.",
   "prior": [
    "HP03",
    "HP04"
   ],
   "notebook": "colab/HP10.ipynb",
   "trace": [
    "Với [2,4], product sinh bốn cấu hình dấu. Tổng có thể là −6, −2, 2 hoặc 6.",
    "Trị tuyệt đối quan sát là 6. Các tổng ±6 đều được tính cực đoan trong kiểm hai phía.",
    "Lấy 2 chia 4. Khi kiểm bằng trung bình, chia cả hai vế so sánh cho cùng n cho cùng tập cực đoan."
   ],
   "codeAnchor": "hp10-05",
   "recall": [
    {
     "q": "Phép đổi dấu đang đổi cái gì?",
     "a": "Đổi nhãn hai điều kiện bên trong từng cặp."
    },
    {
     "q": "Giá trị p là xác suất giả thuyết không đúng?",
     "a": "Không. Nó đo độ cực đoan của thống kê theo giả thuyết và phép trao đổi đã chọn."
    }
   ]
  },
  "HP11": {
   "title": "Từ FASTQ đến phân bố điểm chất lượng",
   "aim": "Đọc đủ bốn dòng của một read FASTQ Phred+33; xác định base có Q dưới ngưỡng.",
   "prediction": "Chuỗi I!5? có đúng một vị trí Q<20? Điều gì xảy ra nếu chỉ nhận Q≥30?",
   "intervention": "Đổi ngưỡng từ 20 sang 30. Tự bỏ dấu ? cuối và dự đoán phép kiểm hỏng tại đâu.",
   "result": "Các điểm lần lượt 40, 0, 20, 30. Có 3/4 base đạt Q20 và 2/4 đạt Q30.",
   "explanation": "Q20 tương ứng xác suất lỗi 0,01 theo mô hình Phred; ngưỡng là một quyết định phân tích. Bốn điểm của một read không đủ để kết luận chất lượng thư viện hoặc chọn cách cắt đọc.",
   "prior": [
    "HP07",
    "HP08",
    "HP10"
   ],
   "notebook": "colab/HP11.ipynb",
   "trace": [
    "Ghép A↔I, C↔!, G↔5, T↔?. Nếu mất một ký tự điểm, phép kiểm độ dài phải dừng trước khi tính.",
    "ord('5') = 53; trừ 33 được Q20. Tương tự I, !, ? có điểm 40, 0, 30.",
    "Xét cả điểm ở biên vì mã dùng >=. Kết quả Q20 vì thế giữ cả G có ký tự điểm '5'."
   ],
   "codeAnchor": "hp11-05",
   "recall": [
    {
     "q": "FASTA có dòng điểm chất lượng không?",
     "a": "Không. FASTQ thêm thông tin chất lượng theo từng base."
    },
    {
     "q": "FastQC khác FASTQ thế nào?",
     "a": "FASTQ là định dạng dữ liệu; FastQC là công cụ phân tích nhiều chỉ số chất lượng đọc."
    }
   ]
  },
  "HP12": {
   "title": "Vẽ đúng hai đầu một khoảng tọa độ",
   "aim": "Chuyển POS của biến thể SNV thành khoảng BED rồi phát hiện biên phải.",
   "prediction": "Một SNV ở POS=11 có chạm vùng BED [7,10) không? Nếu ở POS=10 thì sao?",
   "intervention": "Đổi POS từ 10 sang 11. Tự chọn POS=8 và kiểm cả biên trái.",
   "result": "POS=10 cho [9,10) chồng 1 nt. POS=11 cho [10,11) chồng 0 nt.",
   "explanation": "Trừ 1 ở mép trái. Công thức giao hai khoảng nửa mở là max(0, min(end) − max(start)). Biến thể phức tạp đòi hỏi đọc REF, ALT và quy ước biểu diễn riêng.",
   "prior": [
    "HP05",
    "HP10",
    "HP11"
   ],
   "notebook": "colab/HP12.ipynb",
   "trace": [
    "Lấy POS=10. start=9, end=10 biểu diễn base thứ mười theo quy ước đánh từ một.",
    "Vùng mục tiêu [7,10) nhận cuối nhỏ nhất 10 và đầu lớn nhất 9: giao dài 1.",
    "POS=11 có start=10. Cùng mép 10 cho min(end)−max(start)=0, nên không có base chung."
   ],
   "codeAnchor": "hp12-05",
   "recall": [
    {
     "q": "BED [7,10) dài bao nhiêu?",
     "a": "3 nt; tương ứng các vị trí 8, 9, 10 theo cách đếm từ 1."
    },
    {
     "q": "Hai khoảng chỉ chung một điểm biên có chồng base?",
     "a": "Không, điểm biên phải bị loại trong hệ nửa mở."
    }
   ]
  },
  "HP13": {
   "title": "Khi số đếm tăng mà CPM giảm",
   "aim": "Ghép đúng hai thư viện của mỗi đơn vị sinh học và đổi sang cùng thang.",
   "prediction": "Gene tăng từ 10 lên 20 fragment nhưng tổng thư viện tăng từ 100 lên 400. Chênh lệch CPM mang dấu nào?",
   "intervention": "Chuyển sang cặp đối chứng 20/400 và xử lý 10/100. Đảo tên hai điều kiện và kiểm điều xảy ra với dấu.",
   "result": "Cặp đầu +10 fragment nhưng −50.000 CPM. Cặp sau −10 fragment nhưng +50.000 CPM.",
   "explanation": "CPM trả lời về tỷ phần trong thư viện. Trên ví dụ hai cặp, trung bình chênh lệch CPM bằng 0; hai cặp là hai đơn vị ghép, bốn thư viện là bốn số đo. Phép tả này không ước lượng p hay thay thế mô hình count.",
   "prior": [
    "HP10",
    "HP11"
   ],
   "notebook": "colab/HP13.ipynb",
   "trace": [
    "Giữ đúng cặp điều kiện rồi gán a,total_a cho đối chứng và b,total_b cho xử lý.",
    "Cặp thứ nhất có tỷ phần 0,1 và 0,05. Hiệu b−a ở thang tỷ phần là −0,05.",
    "Nhân 10⁶ cho −50.000 CPM. Trong cùng cặp, phép trừ số thô 20−10 lại cho +10 fragment."
   ],
   "codeAnchor": "hp13-05",
   "recall": [
    {
     "q": "Tổng của sáu gene trích có dùng làm tổng thư viện gốc được không?",
     "a": "Chỉ khi sáu gene bao phủ toàn bộ các fragment theo định nghĩa; ở ĐA04 phải dùng tổng được cung cấp."
    },
    {
     "q": "Muốn biết thay đổi tuyệt đối số transcript trong tế bào cần thêm gì?",
     "a": "Một thiết kế đo tuyệt đối hoặc chuẩn ngoài phù hợp, cùng thông tin số tế bào."
    }
   ]
  },
  "HP14": {
   "title": "Methyl hóa trung bình theo mẫu hay theo read?",
   "aim": "Tách hai cách gộp có trọng số sinh học khác nhau.",
   "prediction": "Với hai mẫu 1/2 và 8/10, đại lượng nào lớn hơn: trung bình hai mẫu hay tỷ lệ khi gộp mọi read?",
   "intervention": "Tăng độ phủ riêng mẫu thứ nhất thành 5/10, giữ nguyên tỷ lệ của nó. Độ nhạy của hai cách gộp khác nhau thế nào?",
   "result": "Lúc đầu là 65% theo mẫu và 75% theo read. Khi hai mẫu đều phủ 10, cả hai bằng 65%.",
   "explanation": "Cách thứ nhất cho mỗi mẫu một phiếu; cách thứ hai cho mỗi read một phiếu. Chênh lệch do độ phủ. Để suy ra khác biệt giữa điều kiện cần có đơn vị sinh học và mô hình sai số phù hợp.",
   "prior": [
    "HP10",
    "HP11"
   ],
   "notebook": "colab/HP14.ipynb",
   "trace": [
    "Trong equal_sample, hai tỷ lệ là 0,5 và 0,8. Mỗi tỷ lệ nhân trọng số 1/2.",
    "Trong pooled, cộng riêng 1+8 và 2+10. Nhóm có 10 read góp trọng số 10/12.",
    "Đặt cả hai mẫu ở độ phủ 10. Trọng số trong hai phép tính trở về 1/2 và kết quả gặp nhau ở 65%."
   ],
   "codeAnchor": "hp14-05",
   "recall": [
    {
     "q": "0/0 và 0/10 khác nhau thế nào?",
     "a": "0/0 thiếu phép đo; 0/10 có phép đo và quan sát 0 read methyl hóa."
    },
    {
     "q": "Nếu đọc sâu gấp đôi riêng một mẫu, trung bình theo mẫu có đổi khi tỷ lệ giữ nguyên?",
     "a": "Không, trọng số mỗi mẫu vẫn bằng nhau."
    }
   ]
  },
  "HP15": {
   "title": "Gán nhãn bề mặt và thử đúng điểm biên",
   "aim": "Đọc SASA theo Å², nêu cách chọn nhãn và độ nhạy với ngưỡng.",
   "prediction": "Tại ngưỡng ≥30 Å², residue có SASA chính xác 30 được xếp lớp nào?",
   "intervention": "Đổi ngưỡng thành 31 Å² và theo dõi đúng một residue đổi lớp. Tự so hai quy tắc >30 và ≥30.",
   "result": "Ngưỡng 30 tạo 2 bề mặt và 1 lõi; ngưỡng 31 tạo 1 bề mặt và 2 lõi.",
   "explanation": "Nhãn được tính từ tọa độ và quy tắc. Nếu lấy SASA làm đặc trưng để dự báo chính nhãn này, kết quả có thể chỉ lặp lại phép ngưỡng hóa.",
   "prior": [
    "HP05",
    "HP08"
   ],
   "notebook": "colab/HP15.ipynb",
   "trace": [
    "Lập ba phép so 29≥30, 30≥30, 31≥30. Hai phép sau đúng.",
    "sum cộng số lần đúng thành số residue bề mặt. Số residue lõi là tổng ba trừ hai.",
    "Khi ngưỡng lên 31 chỉ residue 30 đổi nhãn. Cùng tọa độ ban đầu có thể sinh hai bộ nhãn theo định nghĩa."
   ],
   "codeAnchor": "hp15-05",
   "recall": [
    {
     "q": "Đơn vị SASA là gì?",
     "a": "Diện tích; ở đây là Å²."
    },
    {
     "q": "Tại sao ghi chain, cách tính và ngưỡng trong phương pháp?",
     "a": "Đơn vị phân tích, tọa độ cấu trúc và quy tắc cùng quyết định nhãn."
    }
   ]
  },
  "HP16": {
   "title": "Đếm lại precision và recall từ bốn ô",
   "aim": "Đọc đúng lớp dương trước khi đánh giá một quy tắc trên họ giữ riêng.",
   "prediction": "Mô hình đoán mọi residue là bề mặt có recall bao nhiêu? Hãy dự đoán cả precision.",
   "intervention": "Chuyển giữa quy tắc hydropathy và baseline đa số; tự thiết kế trường hợp FN=0 nhưng có nhiều FP.",
   "result": "Hydropathy có precision ≈81,97%, recall ≈79,37%, accuracy ≈75,76%. Baseline có precision ≈63,64%, recall 100%, accuracy ≈63,64%.",
   "explanation": "Mẫu số precision là số dự đoán dương, mẫu số recall là số thật dương. Nhiều residue cùng chain không tạo ra nhiều họ độc lập để đo khả năng áp dụng trên họ khác.",
   "prior": [
    "HP03",
    "HP09",
    "HP10",
    "HP15"
   ],
   "notebook": "colab/HP16.ipynb",
   "trace": [
    "Đặt nhãn dương là bề mặt rồi gán lần lượt tp,fp,fn,tn; giữ đúng thứ tự nhãn của ĐA05.",
    "Precision chọn 50 từ 61 dự đoán dương; recall chọn 50 từ 63 residue thật dương.",
    "Accuracy tính cả 25 TN nên tử số là 75. Baseline toàn dương tìm đủ 63 residue trong nhóm thật dương."
   ],
   "codeAnchor": "hp16-05",
   "recall": [
    {
     "q": "Những ô nào được cộng ở mẫu số recall?",
     "a": "TP + FN."
    },
    {
     "q": "Có thể tái lấy mẫu residue ở 1 chain để đo bất định giữa họ?",
     "a": "Phải có nhiều họ độc lập để khảo sát bất định giữa họ. Bootstrap residue chỉ dùng thông tin bên trong chain đã thấy."
    }
   ]
  },
  "HP17": {
   "title": "Một phép thử bắt được lỗi đảo nhãn",
   "aim": "Kiểm tra hai bất biến của một pipeline ghép cặp.",
   "prediction": "Khi đổi thứ tự dòng, hiệu trung bình phải giữ nguyên. Khi đảo nhãn, hiệu trung bình phải đổi dấu. Hai kết quả có cùng đúng không?",
   "intervention": "Thử hai cách bố trí đầu vào. Sau đó sửa hàm để dùng abs() cho hiệu rồi chạy phép tự kiểm.",
   "result": "Hoán đổi thứ tự hai hàng cho 2 và −2 như ban đầu. Nếu dùng trị tuyệt đối, ca đảo chiều mất dấu và bị kiểm thử phát hiện.",
   "explanation": "Một kiểm thử bất biến bảo vệ phép nối ID; một kiểm thử thuận nghịch bảo vệ chiều contrast. Khi hiệu bằng 0, riêng phép đảo dấu không phân biệt được bug này.",
   "prior": [
    "HP03",
    "HP04",
    "HP05",
    "HP10"
   ],
   "notebook": "colab/HP17.ipynb",
   "trace": [
    "Kiểm hai ID A,B duy nhất. Trong A, hiệu xử lý trừ đối chứng là 5−2; trong B là 8−7.",
    "Trung bình hai hiệu bằng 2. Dùng lại cùng hai dòng, đổi thứ tự hai điều kiện để lấy −2.",
    "Phép trừ có dấu được kiểm qua cả độ lớn và chiều. Thử thay bằng trị tuyệt đối để thấy kiểm gốc từ chối hướng đảo."
   ],
   "codeAnchor": "hp17-05",
   "recall": [
    {
     "q": "Tại sao dùng mẫu có hiệu khác 0?",
     "a": "Hiệu 0 giữ nguyên cả khi hàm mất dấu."
    },
    {
     "q": "Hàm chạy không báo lỗi đã đủ để tái lập chưa?",
     "a": "Cần cố định input, quy ước và phép đối chiếu đầu ra có khả năng phát hiện sai."
    }
   ]
  },
  "HP18": {
   "title": "Đơn vị suy luận của một nghiên cứu thực vật",
   "aim": "Tách số cá thể mang dữ liệu khỏi số quả được đo trên từng cá thể.",
   "prediction": "Nếu cây thứ hai đóng góp nhiều quả hơn, trung bình trên mọi quả có còn bằng trung bình các cây?",
   "intervention": "So cây A [2] và cây B [6,6,6] với tình huống mỗi cây được đo một quả. Tự viết hai câu kết luận, mỗi câu ghi rõ đơn vị.",
   "result": "Khi lặp không cân bằng, trung bình theo quả 5 mm, theo cây 4 mm; đo cân bằng cho cả hai là 4 mm.",
   "explanation": "Đối tượng được lấy mẫu và tầng lặp quyết định trọng số. Muốn kiểm định khác biệt giữa điều kiện cần xác định đơn vị phân bổ điều kiện, số cây độc lập và mô hình lặp trong cây.",
   "prior": [
    "HP10",
    "HP17"
   ],
   "notebook": "colab/HP18.ipynb",
   "trace": [
    "per_fruit duyệt mọi kích thước: (2+6+6+6)/4=5 mm.",
    "per_plant tính trước trung bình A=2, B=6 mm; rồi trung bình hai cây thành 4 mm.",
    "Mỗi cây một quả làm hai mẫu số cùng trọng số theo cây. Đây là tính chất của thiết kế cân bằng đang xét."
   ],
   "codeAnchor": "hp18-05",
   "recall": [
    {
     "q": "Có mấy đơn vị cây ở cả hai trường hợp?",
     "a": "Hai. Thêm số quả từ cùng cây không làm tăng số cây."
    },
    {
     "q": "Cần thêm cột gì để người khác giữ được cấu trúc lặp?",
     "a": "ID cây, ID quả, điều kiện nếu có, đơn vị đo và thông tin lấy mẫu."
    }
   ]
  }
 },
 "projects": {
  "DA01": {
   "title": "AP1 · kiểm độ dài một isoform từ bản ghi đến sản phẩm",
   "question": "Khi hai transcript cùng gene, một transcript dài hơn có nhất thiết cho peptide dài hơn?",
   "hypothesis": "Nếu phần dài thêm nằm trong CDS có cùng cách đọc, chiều dài peptide có thể tăng. Đối chiếu CDS và hai UTR để kiểm điều kiện ấy trên hai isoform.",
   "prior": [
    "HP01",
    "HP02",
    "HP03",
    "HP04",
    "HP05"
   ],
   "sources": [
    {
     "name": "NCBI Gene · AP1",
     "url": "https://www.ncbi.nlm.nih.gov/gene/843244",
     "use": "Chọn GeneID 843244 của Arabidopsis. Dùng danh sách transcript RefSeq để khóa loài và gene."
    },
    {
     "name": "RefSeq NM_105581.3",
     "url": "https://www.ncbi.nlm.nih.gov/nuccore/NM_105581.3",
     "use": "Đọc CDS, protein_id và chiều dài trên bản ghi. Ghép với records.tsv trong ZIP bằng accession.version."
    },
    {
     "name": "RefSeq NM_001334400.1",
     "url": "https://www.ncbi.nlm.nih.gov/nuccore/NM_001334400.1",
     "use": "So bản ghi thứ hai theo đúng trường của bản đầu và giữ cả phiên bản."
    }
   ],
   "steps": [
    {
     "title": "Vẽ hai thanh transcript",
     "action": "Từ records.tsv trên bàn làm việc, ghi hai mép CDS theo hệ tọa độ 1-based đóng. Tô riêng phần trước đầu 248 và sau điểm cuối.",
     "code": "from pathlib import Path\nfrom analyze import analyze\nrows = analyze(Path('.'))\nfor row in rows:\n    print(row[0], row[2:7])",
     "expected": "NM_105581.3 cho (1300,247,771,282,256); NM_001334400.1 cho (1557,247,705,605,234).",
     "why": "Thứ tự năm số là tổng nt, UTR5 nt, CDS nt, UTR3 nt, số aa. Cùng một ID gene chưa xác định riêng từng transcript."
    },
    {
     "title": "Theo codon dừng",
     "action": "Lấy lát cắt CDS của isoform thứ nhất. Đọc ba ký tự cuối trước khi trừ stop khỏi số bộ ba.",
     "code": "from pathlib import Path\nfrom analyze import read_fasta\nseq = read_fasta(Path('transcripts.fasta'))['NM_105581.3']\ncds = seq[247:1018]\nprint(len(cds), cds[-3:] in {'TAA','TAG','TGA'}, len(cds)//3-1)",
     "expected": "771 nt, True, 256 aa. Cột tọa độ cuối 1018 giữ nguyên ở chỉ số dừng của Python.",
     "why": "Một stop chiếm ba base nhưng không gắn thêm amino acid vào peptide."
    },
    {
     "title": "Phân rã phần chênh lệch",
     "action": "Tính isoform 2 trừ isoform 1 theo từng miền. Viết một câu cân bằng đơn vị nt và một câu với aa.",
     "code": "print((605-282) + (705-771), (705-771)//3)",
     "expected": "Toàn transcript +257 nt; peptide −22 aa. UTR3 tăng 323 nt và CDS giảm 66 nt.",
     "why": "Tổng thay đổi bằng thay đổi từng miền. Dữ liệu chú giải này không đo nồng độ RNA hoặc chức năng protein."
    },
    {
     "title": "Làm sai một tọa độ có kiểm soát",
     "action": "Trên chuỗi đang ở trong RAM, kết thúc tại 1017 rồi kiểm tính chia hết. Cuối cùng chạy lệnh đóng gói ở đúng thư mục chứa analyze.py.",
     "code": "bad = seq[247:1017]\nprint(len(bad)%3)\n# Trong terminal: python analyze.py --verify",
     "expected": "Số dư là 2. Gói nguyên vẹn cho hai dòng transcript đúng phiên bản.",
     "why": "Lỗi lệch một base được phát hiện trước khi diễn giải. Sửa tại dữ liệu thử giữ nguồn gốc bản ghi."
    }
   ],
   "critique": "Sự khác biệt giữa hai chú giải là một quan sát. Để khẳng định thay đổi biểu hiện theo mô hoặc hiệu ứng kiểu hình cần một phép đo riêng.",
   "deliverable": "Viết tóm tắt 100 từ. Kèm bảng hai ID, hình ba vùng có tỷ lệ, phép cân bằng 323−66=257 và một ca tọa độ sai. Tiêu chí qua bài là người đọc tự tìm được CDS và tái tạo 256/234 aa.",
   "recall": [
    {
     "q": "Base trước CDS đầu tại 248 dài bao nhiêu?",
     "a": "247 nt."
    },
    {
     "q": "Nếu UTR3 dài thêm mà CDS giữ nguyên, đại lượng nào chắc chắn giữ trên mô hình?",
     "a": "Chiều dài peptide dịch từ CDS đó."
    }
   ],
   "figure": {
    "src": "study-practice/DA01.svg",
    "alt": "Hai transcript có cùng 247 nt UTR5. Phần CDS rút từ 771 xuống 705 nt trong khi UTR3 tăng từ 282 lên 605 nt.",
    "caption": "Hai transcript có cùng 247 nt UTR5. Phần CDS rút từ 771 xuống 705 nt trong khi UTR3 tăng từ 282 lên 605 nt."
   },
   "guideNotebook": "colab/DA01-tung-buoc.ipynb"
  },
  "DA02": {
   "title": "rbcL · kiểm độ nhạy của khoảng cách theo cửa sổ",
   "question": "Cặp nào giống nhất theo số cột so sánh và thứ hạng có ổn định khi tăng đoạn quan sát?",
   "hypothesis": "Số sai khác tích lũy không giảm trên các tiền tố lồng nhau khi giữ nguyên cột. Tỷ lệ sai khác và cặp đứng đầu có thể đổi.",
   "prior": [
    "HP06",
    "HP07",
    "HP08",
    "HP09"
   ],
   "sources": [
    {
     "name": "RefSeq lục lạp lúa",
     "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1",
     "use": "Tra feature CDS rbcL của lúa và đối chiếu ID trong records.tsv."
    },
    {
     "name": "RefSeq lục lạp ngô",
     "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2",
     "use": "Kiểm gene và chiều trên bản ghi ngô; phân biệt độ dài genome với 300 nt được trích."
    },
    {
     "name": "RefSeq Arabidopsis",
     "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1",
     "use": "Dùng cặp với Brassica NC_040849.1 để kiểm một ô ma trận và vị trí codon."
    }
   ],
   "steps": [
    {
     "title": "Chốt 4 chuỗi cùng mốc",
     "action": "Đọc FASTA rút gọn và bảng chú giải. Xác minh bộ khóa accession, chiều CDS và độ dài trước khi so.",
     "code": "from pathlib import Path\nfrom analyze import read_fasta, distances\nseqs=read_fasta(Path('rbcl_300.fasta'))\nprint(sorted({len(s) for s in seqs.values()}), len(seqs))",
     "expected": "[300], 4. Mỗi FASTA là 300 nt đầu CDS đã định hướng.",
     "why": "Nếu so hai đầu bất kỳ trên hai lục lạp, cùng số cột không đảm bảo cùng vị trí sinh học."
    },
    {
     "title": "Tính một ô ma trận",
     "action": "Chọn Arabidopsis và Brassica rồi đếm số cột khác ở ba vị trí trong codon.",
     "code": "rows=list(distances(seqs,300))\npair=next(r for r in rows if {r[0],r[1]}=={'NC_000932.1','NC_040849.1'})\nprint(pair[3:])",
     "expected": "(0, 1, 5, 6, 0.02). Có sáu cặp riêng cho bốn loài.",
     "why": "Sai khác ở vị trí thứ ba thường gặp trong cặp đang xét. Muốn biết ảnh hưởng amino acid phải dịch đúng codon."
    },
    {
     "title": "Thử hai độ dài",
     "action": "Dự đoán số khác và p cho lúa–ngô ở hai đoạn lồng nhau. Kiểm luôn cặp nhỏ nhất của cả sáu cặp.",
     "code": "for n in (90,300):\n    group=list(distances(seqs,n))\n    top=min(r[-1] for r in group)\n    print(n, [(r[0],r[1],r[-2]) for r in group if r[-1]==top])",
     "expected": "90 nt cho lúa–ngô, 0 khác; 300 nt cho Arabidopsis–Brassica, 6 khác. Lúa–ngô lúc này có 16 khác.",
     "why": "Nên lưu mọi cặp cùng min để phát hiện hòa. Một locus có thể thiếu vị trí thông tin ở tiền tố ngắn."
    },
    {
     "title": "Dựng kiểm chứng",
     "action": "Chọn một hàng trong expected.tsv và tái lập bằng cách so hai chuỗi trực tiếp, độc lập với hàm distances.",
     "code": "a,b=seqs['NC_001320.1'],seqs['NC_001666.2']\nassert [sum(x!=y for x,y in zip(a[:n],b[:n])) for n in (90,300)]==[0,16]",
     "expected": "Hai cửa sổ cho 0/90 và 16/300 (5,33%).",
     "why": "Kết quả là khoảng cách quan sát trong đoạn. Cây loài cần thêm lựa chọn locus, mô hình và đánh giá bất định."
    }
   ],
   "critique": "Cơ sở để so từng cột nằm ở vùng, chiều và căn chỉnh. Nếu thay loài hoặc gene có indel, cần kiểm lại tính tương ứng trước khi đếm.",
   "deliverable": "Nộp một ma trận 4×4 có đơn vị, một đồ thị khoảng cách theo cửa sổ, một hàng tính tay và đoạn thảo luận vì sao cặp đứng đầu đổi.",
   "recall": [
    {
     "q": "Sáu cặp đến từ đâu?",
     "a": "4×3/2 = 6, loại đường chéo và cặp đảo."
    },
    {
     "q": "Nếu bỏ vị trí ba trên 300 nt, có bao nhiêu cột còn lại?",
     "a": "200 cột; khoảng cách phải dùng mẫu số mới."
    }
   ],
   "figure": {
    "src": "study-practice/DA02.svg",
    "alt": "Cửa sổ 90 và 300 nt cho hai thứ hạng khác nhau. Mỗi điểm ghi số sai khác và số cột quan sát.",
    "caption": "Cửa sổ 90 và 300 nt cho hai thứ hạng khác nhau. Mỗi điểm ghi số sai khác và số cột quan sát."
   },
   "guideNotebook": "colab/DA02-tung-buoc.ipynb"
  },
  "DA03": {
   "title": "Lọc chất lượng · tính đủ cả vị trí chưa gọi",
   "question": "Lọc base Q30 làm thay đổi độ đúng và khả năng có kết luận trên tám vị trí như thế nào?",
   "hypothesis": "Khi một phần tín hiệu ALT nằm trong nhóm Q thấp, lọc có thể làm giảm dương giả đồng thời tăng số vị trí không thể kết luận.",
   "prior": [
    "HP10",
    "HP11",
    "HP12",
    "HP14"
   ],
   "sources": [
    {
     "name": "Đặc tả VCF",
     "url": "https://samtools.github.io/hts-specs/",
     "use": "Tra ý nghĩa DP, ALT và ký hiệu dữ liệu thiếu. Hai bảng pileup.tsv/truth.tsv của bài do khóa học mô phỏng; đặc tả chỉ cung cấp thuật ngữ."
    },
    {
     "name": "RefSeq lục lạp Arabidopsis",
     "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1",
     "use": "Dùng bản ghi thật để định vị hệ tọa độ rbcL. Lượt read và nhãn chuẩn trong bài là dữ liệu tổng hợp."
    }
   ],
   "steps": [
    {
     "title": "Lần một vị trí qua bộ lọc",
     "action": "Mở hàng V4 ở pileup.tsv. Ghi riêng số REF và ALT còn ở Q30 trước khi nhìn nhãn ở truth.tsv.",
     "code": "from pathlib import Path\nfrom fractions import Fraction\nfrom analyze import read_tsv, score\np=read_tsv(Path('pileup.tsv')); t=read_tsv(Path('truth.tsv'))\nprint(next(r for r in p if r['id']=='V4'))",
     "expected": "Ở V4 có 3 REF và 2 ALT ở Q30; cộng thêm các base Q10 cho 3 REF và 6 ALT.",
     "why": "DP ở Q30 bằng 5 và ở Q0 bằng 9; tỷ lệ ALT 2/5 không đủ để kết luận nếu cần ít nhất 6 lượt."
    },
    {
     "title": "Khóa ngưỡng rồi mới chấm",
     "action": "Chạy cả 8 vị trí ở DP≥6, ALT/DP≥1/4. Ghép nhãn bằng ID; nhìn kết quả của V4 khi lật Q.",
     "code": "for q in (0,30):\n    rows, tally = score(p,t,q,Fraction(1,4),6)\n    print(q, next(r for r in rows if r[0]=='V4'), dict(tally))",
     "expected": "Q0 có TP3 FP3 FN1 TN1; Q30 có TP2 FP1 FN1 TN2, NC_pos1 và NC_neg1. V4 từ TP sang NC_pos.",
     "why": "Trước tiên kiểm độ phủ rồi mới xét tỷ lệ. Một vị trí không đủ phủ phải giữ trạng thái thiếu thông tin."
    },
    {
     "title": "Đổi câu hỏi, đổi mẫu số",
     "action": "Dùng sáu ô sau lọc, tính precision, tỷ lệ phát hiện trên mọi vị trí dương và độ phủ của quyết định.",
     "code": "_,c=score(p,t,30,Fraction(1,4),6)\nprint(c['TP']/(c['TP']+c['FP']))\nprint(c['TP']/(c['TP']+c['FN']+c['NC_pos']))\nprint((len(p)-c['NC_pos']-c['NC_neg'])/len(p))",
     "expected": "Lần lượt 2/3, 2/4 và 6/8. Recall trên riêng các vị trí đã gọi là 2/3.",
     "why": "Hai tỷ số cùng bằng 2/3 ở bộ này nhưng mẫu số biểu diễn hai nhóm hoàn toàn khác nhau."
    },
    {
     "title": "Kiểm thử không phụ thuộc thứ tự",
     "action": "Đảo danh sách truth rồi so hai Counter. Trong báo cáo ghi một lợi ích của lọc và một cái giá đo được.",
     "code": "assert score(p,t,30,Fraction(1,4),6)[1] == score(p,list(reversed(t)),30,Fraction(1,4),6)[1]",
     "expected": "Hai bảng đếm giống nhau. Dương giả giảm từ 3 xuống 1 trong khi phát hiện trên mọi vị trí dương giảm từ 3/4 xuống 2/4.",
     "why": "Một ngưỡng tốt cho dữ liệu giả lập chưa đảm bảo hiệu năng trên mẫu sinh học hoặc công cụ gọi thật."
    }
   ],
   "critique": "Nêu loại sai lệch nếu rút bỏ toàn bộ vị trí NC trước khi chấm. Tám vị trí đều được giữ trong báo cáo bất kể có kết luận hay chưa.",
   "deliverable": "Bàn giao bảng tám vị trí có DP, ALT, quyết định và truth; sơ đồ sáu ô; ba chỉ số có tử/mẫu; một ví dụ V4 đủ để kiểm quy tắc ưu tiên độ phủ.",
   "recall": [
    {
     "q": "Nếu tất cả locus dương đều NC thì phát hiện trên toàn bộ dương là bao nhiêu?",
     "a": "Bằng 0 nếu có ít nhất một locus dương."
    },
    {
     "q": "Tại sao cần truth riêng với mã ID?",
     "a": "Nó cho nhãn độc lập để chấm sau khi khóa quy tắc, kể cả locus thiếu độ phủ."
    }
   ],
   "figure": {
    "src": "study-practice/DA03.svg",
    "alt": "Sau lọc Q30, sáu vị trí có quyết định và hai vị trí chưa đủ độ phủ. Mỗi ô cho một số lượng locus.",
    "caption": "Sau lọc Q30, sáu vị trí có quyết định và hai vị trí chưa đủ độ phủ. Mỗi ô cho một số lượng locus."
   },
   "guideNotebook": "colab/DA03-tung-buoc.ipynb"
  },
  "DA04": {
   "title": "airway · lần một hiệu ứng từ run ID đến bốn cặp",
   "question": "Đảo chiều giữa số đếm và CPM có xuất hiện trong cùng dòng tế bào, và một dòng có kéo dấu trung bình qua 0 không?",
   "hypothesis": "Quy mô thư viện có thể làm dấu thay đổi count khác dấu thay đổi tỷ phần. Các dòng tế bào phải được so theo cặp để giữ khác biệt cá thể.",
   "prior": [
    "HP10",
    "HP11",
    "HP13",
    "HP14",
    "HP17",
    "HP18"
   ],
   "sources": [
    {
     "name": "GEO GSE52778",
     "url": "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE52778",
     "use": "Đọc phần tóm tắt nghiên cứu để biết đối tượng, xử lý dexamethasone và cách ghi metadata."
    },
    {
     "name": "Bioconductor airway",
     "url": "https://bioconductor.org/packages/airway/",
     "use": "Dùng bảng tám thư viện từ bốn dòng của bộ airway. counts.tsv trích sáu gene để tính tay; tổng thư viện lấy từ ma trận đầy đủ."
    }
   ],
   "steps": [
    {
     "title": "Chốt đơn vị lặp",
     "action": "Tạo bảng hai run mỗi dòng theo metadata. Viết dưới bảng tên đơn vị độc lập và chiều contrast.",
     "code": "from pathlib import Path\nfrom analyze import read_table, paired_table\n_,samples=read_table(Path('samples.tsv'))\nprint([(r['run_id'],r['dex']) for r in samples if r['cell']=='N61311'])",
     "expected": "N61311 gồm SRR1039508 (untrt) và SRR1039509 (trt); có bốn dòng, tám thư viện.",
     "why": "Đổi thứ tự hàng phải giữ nguyên phép ghép. Đổi nhãn trt/untrt làm đổi dấu hiệu ứng."
    },
    {
     "title": "Tính một cặp bằng tay",
     "action": "Từ hàng ENSG00000000003 của N61311, ghi hai số đếm và mẫu số cùng thư viện. Chỉ làm tròn khi trình bày.",
     "code": "a=679/20637971*1e6\nb=448/18809481*1e6\nprint(round(a,4),round(b,4),round(b-a,4))",
     "expected": "32,9005 và 23,8178 CPM; xử lý trừ đối chứng bằng −9,0827 CPM.",
     "why": "Lấy tổng sáu gene trích thay tổng thư viện sẽ làm cả thang đo sai."
    },
    {
     "title": "Truy sang bốn chênh lệch",
     "action": "Tách cả bốn dòng cho cùng gene, tính trung bình và bỏ lần lượt từng dòng. Giữ xử lý và đối chứng của một dòng đi chung.",
     "code": "import csv,io,statistics\nout=paired_table(Path('counts.tsv'),Path('samples.tsv'))\nrows=list(csv.DictReader(io.StringIO(out),delimiter='\\t'))\nd=[float(r['delta_CPM']) for r in rows if r['gene_id']=='ENSG00000000003']\nprint(len(rows), round(statistics.mean(d),4), [round(statistics.mean(d[:i]+d[i+1:]),4) for i in range(4)])",
     "expected": "24 hàng; trung bình xấp xỉ −10,6053 CPM. Bốn giá trị bỏ từng dòng đều âm, khoảng −11,63 đến −9,73 CPM.",
     "why": "Đây là phép kiểm độ nhạy của trung bình mô tả. Khoảng biến thiên leave-one-pair-out không phải khoảng tin cậy 95%."
    },
    {
     "title": "Đặt cạnh kết quả toàn ma trận",
     "action": "Mở DESeq2-doi-chieu.tsv và phân biệt log₂FC của mô hình ~cell+dex với CPM của một cặp. Đổi một log₂FC sang tỷ số.",
     "code": "print(round(2**(-0.381254),3))",
     "expected": "Tỷ số ước lượng khoảng 0,768. Báo padj ≈ 0,001197 cho ENSG00000000003 từ phiên tham chiếu.",
     "why": "Các dòng là bốn đơn vị ghép và mô hình dùng 63.677 hàng đầu vào; sáu gene dùng cho phần tính tay không thể thay phiên phân tích ấy."
    }
   ],
   "critique": "Làm rõ các yếu tố ngoài điều kiện có thể ảnh hưởng số đếm. Với bốn dòng, bất định giữa cá thể và phạm vi áp dụng phải được trình bày trong thảo luận.",
   "deliverable": "Nộp hình ghép cặp, bảng 24 hàng và hai đoạn kết quả riêng cho CPM mô tả và suy luận DESeq2. Đánh dấu đơn vị ở mọi con số và lần theo được một hàng đến run.",
   "recall": [
    {
     "q": "Có bao nhiêu đơn vị ghép?",
     "a": "Bốn dòng tế bào; mỗi dòng có hai thư viện."
    },
    {
     "q": "Một log₂FC âm tự động là thay đổi đáng kể?",
     "a": "Cần đi kèm bất định, phép thử, hiệu chỉnh nhiều phép thử và thiết kế."
    }
   ],
   "figure": {
    "src": "study-practice/DA04.svg",
    "alt": "Gene ENSG00000000003 ở dòng N61311 giảm từ 32,9005 xuống 23,8178 CPM. Bốn cặp cùng giảm.",
    "caption": "Gene ENSG00000000003 ở dòng N61311 giảm từ 32,9005 xuống 23,8178 CPM. Bốn cặp cùng giảm."
   },
   "guideNotebook": "colab/DA04-tung-buoc.ipynb"
  },
  "DA05": {
   "title": "Bề mặt protein · kiểm quy tắc khi giữ riêng một họ",
   "question": "Quy tắc dùng hydropathy có dự đoán bề mặt tốt hơn mốc đa số khi gặp một họ mới?",
   "hypothesis": "Loại amino acid có thể mang thông tin về bề mặt, nhưng mức cải thiện so với mốc đa số có thể khác nhau giữa các họ.",
   "prior": [
    "HP08",
    "HP09",
    "HP10",
    "HP15",
    "HP16",
    "HP17",
    "HP18"
   ],
   "sources": [
    {
     "name": "RCSB PDB · 1PLC",
     "url": "https://www.rcsb.org/structure/1PLC",
     "use": "Xác định chain A của plastocyanin. Tọa độ tinh thể cấp bằng chứng thực nghiệm; nhãn bề mặt được tính thêm."
    },
    {
     "name": "Biopython · SASA",
     "url": "https://biopython.org/docs/1.86/api/Bio.PDB.SASA.html",
     "use": "Tra đầu dò và thuật toán Shrake–Rupley trước khi đọc cột sasa_A2 trong residues.tsv."
    },
    {
     "name": "ExPASy ProtScale",
     "url": "https://web.expasy.org/protscale/pscale/Hphob.Doolittle.html",
     "use": "Kiểm thang hydropathy và dấu của điểm trước khi dùng loại amino acid dự đoán nhãn."
    }
   ],
   "steps": [
    {
     "title": "Chốt khóa residue và nhãn",
     "action": "Nhìn một hàng residues.tsv. Đặt nhãn surface cho SASA ≥30 Å² trên chain cô lập, sau đó giữ nguyên toàn bộ PF00127 ngoài train.",
     "code": "import csv\nfrom pathlib import Path\nfrom analyze import metrics,predict\nwith Path('residues.tsv').open(encoding='utf8') as f:\n    rows=list(csv.DictReader(f,delimiter='\\t'))\ntest=[r for r in rows if r['pfam']=='PF00127']\nprint(len(rows)-len(test),len(test))",
     "expected": "143 residue train và 99 residue test; 99 nằm trên một chain của họ giữ riêng.",
     "why": "Cột sasa_A2 và label chỉ dùng chấm. Lộ thông tin nhãn khi dùng chúng để dự báo nhãn."
    },
    {
     "title": "Giải hai quy tắc trên cùng test",
     "action": "Đa số train là surface. Nhập amino acid vào hàm predict đã cố định trước khi nhìn nhãn. Chấm hai quy tắc trên đúng 99 hàng.",
     "code": "base=metrics(test,['surface']*len(test))\nmodel=metrics(test,[predict(r['aa']) for r in test])\nprint(base,model)",
     "expected": "Theo thứ tự TP,FP,FN,TN, baseline là (63,36,0,0); hydropathy là (50,11,13,25).",
     "why": "Giữ nguyên tập test và định nghĩa lớp dương khiến hai ma trận đối chiếu được trực tiếp."
    },
    {
     "title": "Đọc một nhầm lẫn đến dòng nguồn",
     "action": "Lọc các FP, sau đó lấy hai biến ít nhất để giải thích sai lệch: amino acid và diện tích trong đúng chain.",
     "code": "fp=[r for r in test if r['label']=='core' and predict(r['aa'])=='surface']\nprint(len(fp), [(r['pdb_id'],r['chain'],r['residue_id'],r['aa'],r['sasa_A2']) for r in fp[:1]])",
     "expected": "Có 11 FP. Lọc ngược label=surface, predict=core cho 13 FN.",
     "why": "Hai residue cùng loại có thể chịu môi trường cấu trúc khác nhau. Quy tắc chỉ nhận loại amino acid nên cho chúng cùng dự đoán."
    },
    {
     "title": "Đổi họ và viết phạm vi suy luận",
     "action": "Chấm accuracy trên PF00321 bằng lệnh trong ZIP rồi so thứ hạng hai quy tắc. Tính lại precision và recall cho PF00127 bằng tay.",
     "code": "tp,fp,fn,tn=model\nprint(round(tp/(tp+fp),3),round(tp/(tp+fn),3))\n# Trong terminal: python analyze.py --holdout PF00321",
     "expected": "PF00127 có precision 0,820 và recall 0,794. Ở họ crambin, hydropathy đúng 32/46, baseline 36/46.",
     "why": "Việc xếp hạng đổi trên một họ khác phản bác kết luận luôn tốt hơn. Lấy mẫu lại residue trong một chain không ước lượng được khác biệt giữa các họ."
    }
   ],
   "critique": "Thảo luận ảnh hưởng của chain cô lập, ngưỡng SASA tuyệt đối và họ test. Ba chain không đủ để đại diện cho các họ protein thực vật.",
   "deliverable": "Nộp thiết kế tách họ, hai ma trận có tên trục/lớp dương, một FP và một FN truy được tới PDB, cùng một đoạn giải thích thay đổi thứ hạng.",
   "recall": [
    {
     "q": "Độ đúng 75/99 đến từ đâu?",
     "a": "50 TP + 25 TN trên 99 residue."
    },
    {
     "q": "Vì sao 99 residue ở một chain chưa phải 99 protein để kiểm tính khái quát?",
     "a": "Chúng chia sẻ bối cảnh cấu trúc và họ; số họ giữ riêng ở lượt này là một."
    }
   ],
   "figure": {
    "src": "study-practice/DA05.svg",
    "alt": "Trên 99 residue của một chain giữ riêng, hydropathy có 50 TP, 11 FP, 13 FN và 25 TN.",
    "caption": "Trên 99 residue của một chain giữ riêng, hydropathy có 50 TP, 11 FP, 13 FN và 25 TN."
   },
   "guideNotebook": "colab/DA05-tung-buoc.ipynb"
  }
 }
};

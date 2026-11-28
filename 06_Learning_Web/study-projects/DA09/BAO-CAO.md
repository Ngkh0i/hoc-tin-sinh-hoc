# DA09 · Độ ổn định của nhánh qua bốn trình tự rbcL

## Tóm tắt

Theo dõi phiếu của từng cột so sánh ở bốn CDS lục lạp rồi lấy mẫu lại các cột tại hai độ dài. Thí nghiệm tách hai nguyên nhân dễ nhầm: xuất hiện tín hiệu ủng hộ nhánh khác và thiếu cột đủ thông tin để kết luận.

## Câu hỏi và giả thuyết

**Câu hỏi.** Nếu chỉ đọc 60 nt thay cho 300 nt, tỷ lệ lần lấy mẫu còn đủ thông tin để tách bốn cây thay đổi thế nào?

**Giả thuyết kiểm tra.** Cửa sổ ngắn có thể tạo nhiều lần hòa khi lấy mẫu lại dù các cột có tín hiệu vẫn ủng hộ cùng một cách tách.

## Kiến thức nền và điểm đọc

**Cột tương đồng.** Bốn trình tự bắt đầu ở đầu CDS rbcL theo cùng hướng. Bài sử dụng cửa sổ 300 nt bằng nhau, giả định các cột tương ứng ở đoạn này qua so sánh theo vị trí. Với đoạn có chèn/xóa phải kiểm chứng căn chỉnh lại. Học phần nền: HP08.

**Quartet và cột 2–2.** Bốn lá A, B, C, D có ba cách tách hai cặp không gốc. Cột G,G,A,A cho một phiếu AB|CD. Cột G,G,G,A vẫn biến thiên nhưng chưa phân biệt cách tách đôi theo quy tắc này. Học phần nền: HP09.

**Bootstrap phi tham số.** Giữ bốn loài cố định và lấy các cột có hoàn lại cho đến đủ độ dài cũ. Lặp, ghi nhánh có số phiếu lớn nhất hoặc đánh dấu hòa. Hòa khi không có cột 2–2 cũng phải vào mẫu số. Học phần nền: HP10.

- **HP05 · Cơ sở dữ liệu sinh học**. PFG ch. 2, tr. 19, 31, 34, 36; APPLIED §1.5, tr. 17.
- **HP08 · Căn chỉnh trình tự và BLAST**. BA1 ch. 5, tr. 255, 264; PFG ch. 3–4, tr. 96–101, 121; APPLIED §3.1 và §3.3–3.5.
- **HP09 · Tiến hóa phân tử và phát sinh chủng loại**. BA2 ch. 7, tr. 5, 27, 33; PFG ch. 6–7, tr. 205, 245; APPLIED ch. 4, tr. 55.
- **HP10 · Xác suất và thống kê sinh học**. CGR ch. 3, tr. 67, 83, 89; APPLIED phụ lục A–B, tr. 151–153. Holmes & Huber, ch. 6, §6.3–6.9.

## Dữ liệu và công cụ

Mở FEATURES, tìm rbcL, đối chiếu tọa độ CDS và strand với records.tsv. A = Arabidopsis thaliana (NC_000932.1), B = Brassica rapa (NC_040849.1), C = Oryza sativa (NC_001320.1), D = Zea mays (NC_001666.2). Bốn lát cắt 300 nt được giữ nguyên từ gói DA02.

- [NCBI RefSeq · bốn bản ghi lục lạp](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1)
- [RefSeq Brassica rapa](https://www.ncbi.nlm.nih.gov/nuccore/NC_040849.1)
- [RefSeq Oryza sativa](https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1)
- [RefSeq Zea mays](https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2)
- [Felsenstein · bootstrap trên cây](https://doi.org/10.1111/j.1558-5646.1985.tb00420.x)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA09.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Nhận diện bốn hàng

Đọc bốn accession cùng phiên bản rồi đối chiếu đúng thứ tự A–D. Kiểm độ dài bằng nhau, nucleotide hợp lệ và vị trí đầu đều lấy từ đầu CDS.

**Mốc đối chiếu.** 4 hàng, 300 cột, 1 gene lục lạp; 300 cột không đồng nghĩa với 300 gene độc lập.

### 2. Cho phiếu theo cột

Lấy ba cột tự dựng G,G,A,A; G,A,G,A; G,G,G,A. Cho mỗi cột một phiếu hoặc xếp loại khác. Chạy trên 300 cột và tô màu vị trí có thông tin.

**Mốc đối chiếu.** Ba ví dụ lần lượt cho AB|CD, AC|BD và nhóm khác; 24/300 cột thật cho AB|CD.

### 3. Lấy mẫu với hoàn lại

Giữ cả bốn ký tự trong một cột khi rút. Chạy 1.000 lần với seed 2711. Ghi rõ cách xử lý hòa khi không tìm được người thắng duy nhất.

**Mốc đối chiếu.** Tổng ba số lần thắng và số lần hòa bắt buộc bằng 1.000 cho từng cửa sổ.

### 4. So cửa sổ ngắn

Chạy 60 cột đầu bằng cùng seed. Tách dòng hòa khỏi dòng ủng hộ nhánh đối thủ. So lần nữa sau khi đổi seed để xem vai trò của dao động Monte Carlo.

**Mốc đối chiếu.** Mốc gốc là 982 lần AB|CD, 18 lần hòa và 0 lần nhánh khác thắng trong 60 nt.

## Kết quả mẫu

Ở 300 nt, 24 cột 2–2 đều bỏ phiếu AB|CD, 276 cột còn lại thuộc nhóm khác. Trong 1.000 lần bootstrap có 1.000 lần AB|CD thắng; với 60 nt chỉ còn 982 lần thắng và 18 lần hòa.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Đây là quy tắc bỏ phiếu cột 2–2 trên một locus và chỉ bốn loài. Tỷ lệ bootstrap là độ ổn định có điều kiện của quy tắc; một cây loài cần thêm locus, căn chỉnh phù hợp và mô hình tiến hóa.

**Phản biện độc lập.** Tìm cửa sổ 60 nt có ít cột 2–2 nhất. Dự đoán tần suất hòa từ (1−m/60)^60, với m là số cột ủng hộ duy nhất trong cửa sổ, và đối chiếu chạy lại.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Truy được bốn accession và thứ tự lá | 20 |
| Chấm cột phát sinh chủng loại và ghi mẫu số | 30 |
| Thực hiện bootstrap, báo cả số hòa và độ nhạy | 30 |
| Phân biệt nhánh gene và cây loài | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

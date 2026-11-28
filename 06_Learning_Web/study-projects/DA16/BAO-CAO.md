# DA16 · Bootstrap theo người hiến trên dữ liệu airway

## Tóm tắt

Từ tám thư viện RNA-seq đã đếm, chuẩn hóa theo triệu, lấy tỷ số log₂ theo từng người rồi liệt kê đủ các mẫu bootstrap bốn cặp. Bảng kết quả lưu hiệu ứng cá thể lẫn khoảng phân vị.

## Câu hỏi và giả thuyết

**Câu hỏi.** Chiều thay đổi biểu hiện một gene có đồng nhất trên bốn cặp mẫu xử lý dexamethasone?

**Giả thuyết kiểm tra.** Bốn hiệu ứng cùng âm nên lấy lại mẫu từ bốn người vẫn cho trung bình âm.

## Kiến thức nền và điểm đọc

**CPM.** Số đếm chia số đếm được gán của thư viện rồi nhân 10⁶. Hai thư viện khác độ sâu cần mẫu số riêng. Học phần nền: HP25.

**Tỷ số trong cặp.** So xử lý và đối chứng của cùng người. Log₂ của tỷ số 0,5 là −1. Học phần nền: HP25.

**Bootstrap phân vị.** Rút người hiến có hoàn lại. Hai phân vị 2,5% và 97,5% của trung bình các lượt tạo khoảng mô tả. Học phần nền: HP26.

- **HP25 · Ghép cặp mẫu và kiểm tra khả năng tách hiệu ứng**. 
- **HP26 · Bootstrap theo cặp và khoảng phần trăm**. 

## Dữ liệu và công cụ

CGR chương 3, trang PDF 98–100 trình bày bootstrap. TSV là dữ liệu đếm thực trích bộ airway trên Bioconductor, chọn ENSG00000000003 và bốn người, hai điều kiện. Cột library là tổng assigned counts của thư viện tương ứng, run là mã SRR, donor là mã tế bào/người hiến. Lượt bootstrap và hình do khóa học biên soạn.

- [NCBI GEO · GSE52778](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE52778)
- [Bioconductor · airway](https://bioconductor.org/packages/airway/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA16.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Đọc một cặp

Tra cặp N61311. Đổi 679/20.637.971 và 448/18.809.481 sang CPM bằng cách nhân 10⁶.

**Mốc đối chiếu.** Đối chứng ≈32,90 CPM, xử lý ≈23,82 CPM. Đây là hai phép đo của cùng người.

### 2. Tính hiệu ứng

Chia CPM xử lý cho đối chứng rồi lấy log₂. Làm đủ bốn cặp và vẽ mỗi thanh theo tên người.

**Mốc đối chiếu.** Log₂(23,82/32,90)≈−0,466. Trung bình bốn log₂ ratio là −0,46284.

### 3. Rút lại bốn người

Mỗi vị trí của mẫu lại có 4 lựa chọn. Một người có thể lặp nhiều lần nhưng cả cặp đi cùng nhau.

**Mốc đối chiếu.** 4⁴=256 lượt có thứ tự. Có một lượt chỉ gồm N61311, trung bình lượt đó bằng −0,46607.

### 4. Đọc khoảng

Sắp 256 trung bình; dùng nội suy tuyến tính lấy hai phân vị. So khoảng với mốc 0 và kiểm histogram.

**Mốc đối chiếu.** Khoảng phân vị 95% từ −0,54476 đến −0,38359 log₂. Cột histogram đếm số lượt rút.

## Kết quả mẫu

Cả bốn người cho tỷ số biểu hiện dưới 1. Trung bình −0,46284 log₂ tương ứng trung bình nhân tỷ số xấp xỉ 0,726.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Chỉ bốn người, một gene, CPM đơn giản. Khoảng mô tả tính lại mẫu quan sát; tổng assigned counts có thể chịu ảnh hưởng thành phần thư viện.

**Phản biện độc lập.** Đổi CONFIDENCE thành 0.80 rồi so độ rộng. Giải thích vì sao tăng số lượt tính nhân tạo không làm tăng từ bốn người lên 256 người.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Truy nguồn gene và xác định cặp | 20 |
| Tính CPM và tỷ số một cặp | 30 |
| Kiểm 256 lượt cùng khoảng phân vị | 25 |
| Phân biệt số lần bootstrap và số người | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **donor, run, dex, gene, count, library**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

# DA17 · Họ kiểm định và quyết định sau hiệu chỉnh FDR

## Tóm tắt

Thực hiện Benjamini–Hochberg (BH) cho hai họ kiểm định định trước. So công thức theo hạng, p hiệu chỉnh và điểm cắt lớn nhất để giải thích vì sao danh sách thay đổi.

## Câu hỏi và giả thuyết

**Câu hỏi.** Giữ p của từng gene cố định nhưng kiểm thêm bốn gene có đổi danh sách qua ngưỡng?

**Giả thuyết kiểm tra.** Mở rộng họ kiểm định có thể làm một gene không còn qua α dù p gốc giữ nguyên.

## Kiến thức nền và điểm đọc

**Họ kiểm định.** Tập giả thuyết được xử lý chung trong một quyết định đã định trước. Học phần nền: HP27.

**FDR.** Kỳ vọng của tỷ lệ phát hiện sai trong các phát hiện, với tỷ lệ quy ước 0 nếu không phát hiện. Học phần nền: HP27.

**BH step-up.** Sắp p tăng dần, lấy hạng lớn nhất i thỏa pᵢ≤iα/m rồi giữ tới hạng đó. Học phần nền: HP27.

- **HP27 · Hiệu chỉnh Benjamini–Hochberg và họ giả thuyết**. 

## Dữ liệu và công cụ

CGR chương 3, trang PDF 107 giới thiệu Benjamini–Hochberg. Mười p-value trong TSV là dữ liệu mô phỏng cố định. Tên G1–G10 chỉ là nhãn, cột family cho biết sáu kiểm định cốt lõi và bốn kiểm định bổ sung.

- [Akalin · Computational Genomics with R](https://compgenomr.github.io/book/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA17.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Định nghĩa tập so

Viết sẵn hai họ trước khi xem kết quả. Đếm m=6 và m=10. Sắp p rồi gắn lại tên gene.

**Mốc đối chiếu.** G1 có p=0,003, nhỏ nhất; G3 có p=0,018, đứng hạng 3 từ nhỏ lên.

### 2. Tính ngưỡng BH

Ở hạng 3, so p=0,018 với 3×0,05/m. Mở rộng phép so cho từng hạng để tìm hạng cuối thỏa.

**Mốc đối chiếu.** Với 6 phép, 0,025 đủ lớn. Với 10 phép, 0,015 nhỏ hơn 0,018.

### 3. Tính p hiệu chỉnh

Từ cuối danh sách đi ngược. Ở hạng i lấy số nhỏ nhất của 1 và mọi m×pⱼ/j với j≥i. So q đủ độ chính xác với α trước khi làm tròn để trình bày.

**Mốc đối chiếu.** G3 hiệu chỉnh 0,036 ở họ 6 và 0,060 ở họ 10. G4 họ 6 đạt 0,051. Với họ chỉ có p=0,050000004, q vẫn vượt 0,05 dù hiển thị tám chữ số thành 0,05000000.

### 4. Đọc đường tới hạn

Hình phóng lớn vùng p thấp. Tìm điểm ngoài cùng bên phải nằm dưới đường ngưỡng trong mỗi ô.

**Mốc đối chiếu.** Họ 6 giữ G1,G2,G3. Họ 10 chỉ giữ G1 với p hiệu chỉnh 0,03.

## Kết quả mẫu

Tại α=0,05, số phát hiện từ 3 xuống 1. G3 có cùng p gốc trong cả hai họ; thay đổi đến từ số giả thuyết và thứ hạng.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Dữ liệu giả không gắn nhãn giả thuyết thật/sai nên không đo được FDP thực tế của hai danh sách. Bảo đảm BH phụ thuộc giả định về p và cấu trúc phụ thuộc.

**Phản biện độc lập.** Đặt ALPHA=0.02. Dự báo G1 có qua trong từng họ không rồi đối chiếu hình, giải thích vì sao không nên chọn họ sau khi nhìn p.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Định trước họ và mẫu số m | 20 |
| Giải BH cả hai họ bằng tay | 30 |
| Đọc trục phóng đại và p hiệu chỉnh | 25 |
| Thử α mới và bàn luận FDR | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **gene, family, p**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

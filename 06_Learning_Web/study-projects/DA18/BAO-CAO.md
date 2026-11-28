# DA18 · Lệch thành phần thư viện và trung vị tỷ số

## Tóm tắt

So chuẩn hóa theo tổng với hệ số kích thước tính từ trung vị tỷ số trên ma trận sáu gene. Số 0 và gene trội được giữ rõ để học quy tắc chọn mẫu tham chiếu.

## Câu hỏi và giả thuyết

**Câu hỏi.** Khi một gene chiếm phần lớn thư viện B, cách chuẩn hóa nào phục hồi tỷ số của nhóm gene ổn định?

**Giả thuyết kiểm tra.** Trung vị của các tỷ số ổn định trước một gene trội khi phần lớn gene còn giữ cùng tỷ lệ.

## Kiến thức nền và điểm đọc

**Trung bình nhân.** Với hai mẫu, lấy √(A×B) của từng gene để tạo tham chiếu. Học phần nền: HP29.

**Hệ số kích thước.** Ở mỗi mẫu, lấy trung vị các tỷ số count/tham chiếu dương. Học phần nền: HP29.

**Tỷ số đã chuẩn hóa.** Lấy count B/sB chia count A/sA. Nếu mẫu số bằng 0, không báo fold hữu hạn. Học phần nền: HP29.

- **HP29 · Chuẩn hóa RNA-seq bằng trung vị của các tỷ số**. 

## Dữ liệu và công cụ

CGR chương 8, trang PDF 288, 290 giải thích chuẩn hóa thư viện. Sáu gene ký hiệu và hai cột đếm là dữ liệu tự biên soạn minh họa biến thể median-of-ratios cơ bản. Không có mẫu sinh học lặp.

- [Akalin · Computational Genomics with R](https://compgenomr.github.io/book/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA18.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Kiểm tổng thư viện

Cộng từng cột TSV, bao gồm g6=(0,10). Tìm gene đóng góp nhiều nhất vào mẫu B.

**Mốc đối chiếu.** Tổng A=200, B=1010. Riêng g5 đóng góp 800/1010≈79,2% ở B.

### 2. Dựng tham chiếu

Với g1=(10,20), lấy √200≈14,142. Giữ các gene có tham chiếu dương, rồi lập hai tỷ số của g1.

**Mốc đối chiếu.** 10/14,142≈0,7071 và 20/14,142≈1,4142. g6 có tham chiếu 0 nên không dùng để ước hệ số.

### 3. Chuẩn hóa

Lấy trung vị của 5 tỷ số hợp lệ mỗi cột. Tính lại fold của g1 bằng cả hai phương pháp.

**Mốc đối chiếu.** Trung vị cho (20/1,4142)/(10/0,7071)=1. Chuẩn theo tổng cho (20/1010)/(10/200)=0,3960.

### 4. Phản biện bằng gene trội

Đối chiếu hai cột của g5 trong hình. Với g6 hãy ghi cả count chuẩn hóa A, B và tình trạng của tỷ số B/A.

**Mốc đối chiếu.** g5 có fold 4,0 theo trung vị và 1,58416 theo tổng. Với g6, count sau chia hệ số là 0 và 7,071068. Cả hai fold B/A đều chưa xác định.

## Kết quả mẫu

g1–g4 đều có fold 1 theo trung vị và 0,39604 theo tổng. Với g6, cột B còn 10/√2 ≈ 7,071068 sau chuẩn hóa bằng trung vị. Hai ô B/A của g6 hiện null trong JSON và hình ghi A = 0.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Khi đa số gene thực sự thay đổi cùng chiều, giả định nền ổn định có thể sai. Một mẫu mỗi nhóm không cung cấp độ biến thiên sinh học cho kiểm định biểu hiện.

**Phản biện độc lập.** Đặt EXCLUDE='g5', ghi lại hai tổng, hai hệ số và fold của g1. Giải thích dấu vết g6 còn để lại với cách chuẩn theo tổng.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Xác định dữ liệu và xử lý số 0 | 20 |
| Tính tham chiếu và hệ số | 30 |
| So fold g1 và g5 dưới hai cách | 25 |
| Kiểm bỏ g5 và nêu giả định | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **gene, sample_A, sample_B**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

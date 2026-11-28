# DA23 · Tương tác dòng cây × môi trường và đơn vị quan sát

## Tóm tắt

Tổ chức mô phỏng 2×2 với ba cây mỗi ô, hai lá mỗi cây. Từ phép đo lá xây hiệu ứng ở cấp cây, ước lượng hiệu số của hai chênh lệch và bỏ lần lượt từng cây để thử độ nhạy.

## Câu hỏi và giả thuyết

**Câu hỏi.** Hai dòng có đáp ứng giống nhau giữa hai môi trường khi một cây cung cấp nhiều lá đo?

**Giả thuyết kiểm tra.** Dòng T tăng chiều dài lá giữa hai môi trường nhiều hơn dòng C trong bảng đã cho.

## Kiến thức nền và điểm đọc

**Đơn vị lặp.** Cây là đơn vị độc lập giả định; hai lá trong cùng cây là các phép đo lồng nhau. Học phần nền: HP44.

**Tương tác cộng.** (T₁−T₀)−(C₁−C₀) trên thang cm. Thể hiện hai mức đáp ứng khác nhau theo thang này. Học phần nền: HP43.

**Bỏ một cây.** Đánh giá ước lượng khi loại khỏi mẫu toàn bộ phép đo của một cây, lần lượt qua từng cây. Học phần nền: HP44.

- **HP43 · Tương tác nhóm × thời điểm trong số đo ghép cặp**. 
- **HP44 · Mẫu số và độ nhạy của bằng chứng kiểu hình**. 

## Dữ liệu và công cụ

PLANT chương 10, trang PDF 211–214 (bối cảnh đậu tương); GE chương 12, trang PDF 134–139 (bối cảnh cây ăn quả). Các chương cung cấp bối cảnh đọc kết quả tính trạng; toàn bộ thiết kế đo chiều dài, 24 số và phương pháp phân tích ở đây do khóa học mô phỏng. Nguồn không báo các con số này.

- [Alok, Kumar & Shekhawat · Basics of CRISPR/Cas Mediated Plant Genome Editing](https://doi.org/10.1201/9781003247685)
- [Singh & Dhar · Genome Engineering via CRISPR-Cas9 System](https://shop.elsevier.com/books/genome-engineering-via-crispr-cas9-system/singh/978-0-12-818140-9)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA23.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Xác định mẫu số

Trong TSV, nhóm theo line/environment/plant để gom hai lá. Tính riêng cho cây đầu có hai giá trị 9 và 11 cm.

**Mốc đối chiếu.** Cây đó trung bình 10 cm. 24 lá thuộc 12 cây, mỗi ô thiết kế có 3 cây.

### 2. Dựng bảng 2×2

Tính trung bình ba cây ở mỗi ô. Đặt C,T ở hai hàng và môi trường 0,1 ở hai cột để nhìn dấu tương phản.

**Mốc đối chiếu.** C có 12 và 14 cm; T có 13 và 19 cm.

### 3. Tính tương tác

Trong dòng T, môi trường 1 so với 0 tăng 6 cm. Trong dòng C tăng 2 cm. Lấy hiệu của hai đáp ứng.

**Mốc đối chiếu.** (19−13)−(14−12)=4 cm. Mỗi đường trong hình nối hai trung bình cùng dòng.

### 4. Kiểm độ nhạy

Lần lượt bỏ toàn bộ lá của từng cây, tính lại đúng công thức. Ví dụ bỏ cây thấp nhất trong C0 nâng C0 từ 12 lên 13.

**Mốc đối chiếu.** Khi C0=13, hiệu tương tác thành 5 cm. Qua 12 lượt, khoảng từ 3 đến 5 cm.

## Kết quả mẫu

Trong mô phỏng, tương tác dương 4 cm và giữ dấu ở cả 12 lượt bỏ một cây. Các điểm mờ trên hình là trung bình từng cây, điểm nối là trung bình từng ô.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Lá chung cây có tương quan. Thiết kế mô phỏng không đo được hiệu quả của một can thiệp thật; khả năng suy rộng còn tùy phân bổ cây, điều kiện môi trường và biến thiên sinh học.

**Phản biện độc lập.** Thêm bản sao của hai phép đo lá ở một cây trong bản nháp và so hai cách cho trọng số. Giải thích vì sao nhân bản lá không làm tăng số cây. Khi thử trên mã chuẩn hãy giữ quy tắc hai lá/cây hoặc sửa quy tắc kiểm đầu vào có ghi lý do.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Tra bối cảnh sách và đơn vị độc lập | 20 |
| Tính đúng bốn ô từ số lá | 30 |
| Tính 4 cm cùng khoảng độ nhạy | 25 |
| Bàn giả lặp và phạm vi suy luận | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **line, environment, plant, leaf, value**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

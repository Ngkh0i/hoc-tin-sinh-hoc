# DA22 · Ghép RNA–protein và đảo dấu tương quan giữa hai nhóm

## Tóm tắt

Dùng hai bảng đặt cạnh nhau nhưng có ID theo thứ tự khác nhau. Ghép theo khóa, kiểm quan hệ một-một, sau đó so Pearson toàn bộ, riêng nhóm và sau khi trừ trung bình nhóm.

## Câu hỏi và giả thuyết

**Câu hỏi.** Tương quan RNA–protein dương khi gộp mẫu có còn dương trong mỗi nhóm?

**Giả thuyết kiểm tra.** Mức nền khác nhau giữa nhóm có thể tạo tương quan gộp dương trong khi liên hệ trong nhóm âm.

## Kiến thức nền và điểm đọc

**Khóa mẫu.** Mã đại diện đơn vị xuất hiện trong hai lớp đo. Một ID phải ghép được với đúng một giá trị mỗi lớp. Học phần nền: HP41.

**Tương quan Pearson.** Mức đồng biến tuyến tính bằng hiệp phương sai chia tích độ lệch chuẩn; cần cả hai biến có độ biến thiên. Học phần nền: HP40.

**Trừ trung bình nhóm.** Lấy mỗi phép đo trừ trung bình trong nhóm tương ứng rồi tính tương quan của phần dư. Học phần nền: HP41.

- **HP39 · Khoảng cách biểu hiện và phân cụm phân cấp**. 
- **HP40 · Tự dựng trục chính từ bảng biểu hiện**. 
- **HP41 · Ghép mẫu đa omics và nghịch lý tương quan gộp**. 

## Dữ liệu và công cụ

CGR chương 11, trang PDF 419, 422 giới thiệu tích hợp nhiều lớp omics. TSV có tám mẫu A/B, cặp cột rna_id/rna và protein_id/protein mang thứ tự riêng. Các trị số là đơn vị mô phỏng, hai nhóm được đặt để có mức nền khác nhau.

- [Akalin · Computational Genomics with R](https://compgenomr.github.io/book/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA22.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Kiểm khóa trước khi ghép

Đếm tám ID duy nhất mỗi lớp và kiểm hai tập ID bằng nhau. Ghi ví dụ một hàng có tên RNA và protein khác nhau.

**Mốc đối chiếu.** A1 có RNA=1 và protein=4 sau khi tra theo ID. Cặp theo dòng có thể thuộc hai mẫu khác.

### 2. Chia theo nhóm

Với nhóm A, RNA=(1,2,3,4), protein tương ứng=(4,3,1,2). Hai trung bình đều là 2,5.

**Mốc đối chiếu.** Mẫu A1 sau trừ trung bình thành (−1,5;+1,5); đóng góp tích lệch −2,25.

### 3. Tính hệ số

Nhóm A có tổng tích lệch −4, tổng bình phương lệch mỗi lớp là 5. Lặp ở B rồi so với cách gộp thẳng.

**Mốc đối chiếu.** rA=−4/√(5×5)=−0,8; rB=−1. r gộp theo ID là +0,909524.

### 4. Đọc hai đám điểm

Ở hình trái, hai nhóm xa nhau theo cả hai trục. Ở hình phải, các nhóm đã về gốc, đọc hướng dốc trong nhóm; thử ghép sai theo hàng.

**Mốc đối chiếu.** Pearson sau trừ trung bình là −0,9. Ghép theo hàng cho −0,119048, bất đồng với cả kết quả đúng.

## Kết quả mẫu

Tương quan toàn mẫu +0,909524 đổi dấu thành −0,9 sau điều chỉnh trung bình nhóm. Mỗi màu đại diện một nhóm, mỗi điểm là một ID ghép đủ hai lớp.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Điều chỉnh theo nhóm quan sát không loại bỏ các yếu tố gây nhiễu khác. Tương quan không xác định chiều tác động giữa RNA và protein.

**Phản biện độc lập.** Đảo thứ tự riêng các cặp protein_id/protein trong TSV, giữ nguyên cặp ID–giá trị. Trước khi chạy, dự đoán hệ số nào bất biến, hệ số nào có thể đổi và nêu lý do.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Kiểm duy nhất và đồng nhất ID | 20 |
| Tính r nhóm A bằng tay | 30 |
| Đọc hình gộp và sau điều chỉnh | 25 |
| Thử xáo hàng và bàn nhiễu | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **rna_id, batch, rna, protein_id, protein**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

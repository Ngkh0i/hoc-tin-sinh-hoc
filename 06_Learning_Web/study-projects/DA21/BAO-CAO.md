# DA21 · Chọn ngưỡng trước khi mở họ protein giữ lại

## Tóm tắt

So sai số quyết định và xác suất dự báo theo họ protein ký hiệu. Tính đường hiệu năng trên A,B, khóa ngưỡng rồi mở C đúng một lần. Ma trận nhầm lẫn diễn giải những trường hợp mô hình mắc lỗi.

## Câu hỏi và giả thuyết

**Câu hỏi.** Quy tắc chọn ngưỡng trên hai họ có giữ nguyên chất lượng khi áp cho một họ mới?

**Giả thuyết kiểm tra.** Ngưỡng tốt nhất trên A,B có thể giảm độ đặc hiệu ở họ C.

## Kiến thức nền và điểm đọc

**Balanced accuracy.** Trung bình độ nhạy TP/(TP+FN) và độ đặc hiệu TN/(TN+FP). Mỗi lớp có cùng trọng lượng. Học phần nền: HP37.

**Tập giữ lại theo họ.** Mọi thành viên một họ đi cùng một phía của ranh giới đánh giá, giảm việc chia hai bản gần nhau vào hai tập. Học phần nền: HP37.

**Brier.** Trung bình (p−y)² của xác suất p và nhãn 0/1. Giá trị nhỏ hơn cho sai số bình phương trung bình nhỏ hơn. Học phần nền: HP36.

- **HP36 · Hiệu chuẩn xác suất dự báo**. 
- **HP37 · Ngưỡng quyết định và kiểm định theo nhóm**. 

## Dữ liệu và công cụ

CGR chương 5, trang PDF 183–184 trình bày ma trận nhầm lẫn và thước đo phân lớp. 14 mẫu họ A,B,C với nhãn và điểm mô phỏng, không phải dự báo chức năng thật. Quy tắc giữ nguyên họ, lưới ngưỡng và dữ liệu là biến thể sư phạm của khóa học.

- [Akalin · Computational Genomics with R](https://compgenomr.github.io/book/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA21.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Tách tập theo họ

Khóa trước A,B làm tập lựa chọn và C làm tập đánh giá. Nhãn 1 nếu score≥ngưỡng. Đặt lưới 0,4; 0,5; 0,6; 0,7.

**Mốc đối chiếu.** A+B có tám mẫu, C có sáu mẫu; C có ba mẫu mỗi lớp.

### 2. Chọn ngưỡng

Trên A+B ở 0,5, bốn mẫu dương có điểm ≥0,55 và bốn âm ≤0,40. Lặp cho bốn ngưỡng, chọn độ chính xác cân bằng lớn nhất.

**Mốc đối chiếu.** Ở ngưỡng 0,5, độ nhạy và độ đặc hiệu đều là 1. Ở 0,4 một mẫu âm gọi nhầm, độ chính xác cân bằng 0,875.

### 3. Chấm họ C

Áp ngưỡng 0,5 đã khóa cho sáu dòng C. Lập bảng 2×2 trước khi đọc đồ thị.

**Mốc đối chiếu.** TP=3, FP=2, FN=0, TN=1. Độ chính xác cân bằng là (3/3+1/3)/2=2/3.

### 4. Đánh giá xác suất

Với C1 có nhãn 0, điểm 0,35, đóng góp Brier là 0,1225. Tính thêm năm hạng rồi chia 6.

**Mốc đối chiếu.** Brier(C)=0,210783. Thanh FP=2 bên phải cho thấy giảm độ đặc hiệu.

## Kết quả mẫu

Chất lượng cân bằng từ 1,000 ở ngưỡng được chọn trên A+B xuống 0,666667 ở C. Cả hai sai lầm đều ở lớp âm.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Ba họ mô phỏng quá ít để ước lượng hiệu năng ngoài quần thể. Nếu dùng kết quả C để chọn lại ngưỡng thì C trở thành dữ liệu phát triển.

**Phản biện độc lập.** Dùng lưới không có 0,5 để khảo sát độ phân giải trên A+B. Ghi quy tắc hòa, khóa lại ngưỡng, so C trong thảo luận thăm dò và đề xuất thêm họ đánh giá độc lập.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Giữ nguyên ranh giới họ | 20 |
| Tính đường hiệu năng và khóa ngưỡng | 30 |
| Tính 2×2 và Brier trên C | 25 |
| Nhận diện rò rỉ khi chọn lại | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **family, id, y, score**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

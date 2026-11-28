# DA24 · Tổng hợp bằng chứng từ ba đoàn hệ có kết quả trái chiều

## Tóm tắt

Từ hiệu trung bình và sai số chuẩn của ba đoàn hệ cùng đơn vị, dựng forest plot, ước lượng theo trọng số nghịch phương sai, tính mức bất nhất và lập bảng bỏ từng đoàn hệ.

## Câu hỏi và giả thuyết

**Câu hỏi.** Trung bình gộp theo độ chính xác có bền khi bỏ một đoàn hệ?

**Giả thuyết kiểm tra.** Một hiệu ứng gộp gần 0 có thể che hai đoàn hệ cùng độ chính xác nhưng ngược dấu.

## Kiến thức nền và điểm đọc

**Sai số chuẩn SE.** Độ bất định của một ước lượng. SE nhỏ làm trọng số nghịch phương sai lớn. Học phần nền: HP45.

**Trọng số nghịch phương sai.** w=1/SE². Ước lượng gộp bằng tổng w×hiệu ứng chia tổng w khi các nghiên cứu độc lập và mô hình hiệu ứng chung phù hợp. Học phần nền: HP45.

**Cochran Q.** Tổng w×(hiệu từng đoàn hệ−hiệu gộp)². Đọc cùng các ước lượng thành phần và Q có k−1 bậc tự do dưới mô hình. Học phần nền: HP45.

- **HP45 · Tổng hợp hiệu ứng và kiểm tra độ nhạy giữa nghiên cứu**. 

## Dữ liệu và công cụ

CGR chương 3, trang PDF 105, 122 đặt nền về khoảng bất định. Phương pháp nghịch phương sai theo Cochrane Handbook chương 10, mục 10.3; forest plot và phép bỏ từng đoàn hệ tự biên soạn. Ba hiệu trung bình A,B,C và SE là ví dụ mô phỏng theo đơn vị cm.

- [Cochrane Handbook · phân tích và trình bày kết quả](https://training.cochrane.org/handbook/current/chapter-10)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA24.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Kiểm khả năng gộp

Đọc effect và SE. Mọi hiệu cùng chiều so sánh, cùng cm và SE dương. Ghi điều kiện độc lập giữa ba đoàn hệ.

**Mốc đối chiếu.** A:+1±0,5; B:+2±1; C:−1±0,5 cm, ở đây ± biểu diễn SE, chưa phải khoảng 95%.

### 2. Tính trung bình có trọng số

Trọng số 1/0,5²=4, 1/1²=1, 1/0,5²=4. Tính tổng tích và chia tổng trọng số.

**Mốc đối chiếu.** (4×1+1×2+4×(−1))/9=2/9≈0,2222 cm. SE gộp=√(1/9)=1/3 cm.

### 3. Tính khoảng và độ nhạy

Dùng cận xấp xỉ chuẩn 0,2222±1,96/3. Bỏ C làm hai nghiên cứu còn lại đều mang hiệu dương.

**Mốc đối chiếu.** Khoảng 95% [−0,43111;0,87556] cm. Bỏ C cho 6/5=1,2 cm; bỏ A cho −2/5=−0,4 cm.

### 4. Đọc bất nhất trên hình

So chiều dài từng thanh và vị trí so với mốc 0. Đọc Q cạnh các phép bỏ A,B,C trước khi nêu kết luận.

**Mốc đối chiếu.** Q=11,55556 với 2 bậc tự do. Bỏ B cho 0 vì A,C có trọng số bằng nhau và ngược dấu.

## Kết quả mẫu

Kết quả gộp 0,2222 cm có khoảng 95% giao 0. Ước lượng bỏ từng đoàn hệ từ −0,4 đến +1,2 cm chỉ ra kết luận nhạy với thành phần đoàn hệ.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Mô hình hiệu ứng chung giả sử một hiệu ứng cơ sở. Dị biệt cao và chỉ ba nghiên cứu khiến việc diễn giải một con số gộp có thể gây hiểu nhầm. Không suy ra sự đồng nhất từ khoảng giao 0.

**Phản biện độc lập.** Trong TSV, tăng SE của C lên 1 cm. Tính lại trọng số trước khi chạy, đối chiếu hiệu ứng và khoảng. Viết một câu kết luận giữ nguyên cả bất đồng giữa các đoàn hệ.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Làm rõ chiều hiệu ứng, đơn vị, độc lập | 20 |
| Tái tạo trọng số, hiệu và khoảng | 30 |
| Kiểm Q và ba lần bỏ đoàn hệ | 25 |
| Đánh giá độ nhạy khi độ chính xác đổi | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **cohort, effect, se, unit**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

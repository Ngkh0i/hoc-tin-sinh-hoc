# DA19 · Giải ngược một phổ khối tiền tố có nhiều nghiệm

## Tóm tắt

Dựng đồ thị có hướng trên bảy khối lượng danh nghĩa, gắn ký tự vào cạnh rồi liệt kê mọi đường đi từ 0 đến 241 Da. So mức mơ hồ do trình tự và do đồng khối I/L.

## Câu hỏi và giả thuyết

**Câu hỏi.** Từ tập đỉnh khối lượng, có thể xác định bao nhiêu cách viết peptide phù hợp thư viện khối lượng cho trước?

**Giả thuyết kiểm tra.** Một đường khối lượng có thể sinh hai cách viết, và nhiều đường khác nhau có thể đạt cùng khối lượng cuối.

## Kiến thức nền và điểm đọc

**Đỉnh tiền tố.** Mỗi nút là tổng khối lượng phần đầu đã tích lũy trong mô hình đơn giản, tính bằng Da. Học phần nền: HP34.

**Cạnh có nhãn.** Nối hai đỉnh tăng dần khi chênh lệch bằng khối lượng danh nghĩa của một acid amin trong bảng cho. Học phần nền: HP34.

**Đồng khối.** I và L cùng khối lượng ở độ phân giải này, hai nhãn cùng tạo được bước 113 Da. Học phần nền: HP34.

- **HP34 · Từ phổ khối đến các đường đi peptide**. 

## Dữ liệu và công cụ

BA1 chương 4, trang PDF 220–221, 229 đối chiếu peptide và phổ khối lượng. Đồ án chuyển ý tưởng phổ thành bài toán đường đi trong tập đỉnh tiền tố mô phỏng, với G=57, A=71, I/L=113 Da. Các đỉnh không mang cường độ; đây là tập ứng viên, mỗi đường có thể chỉ dùng một tập con đỉnh.

- [Compeau & Pevzner · Bioinformatics Algorithms](https://www.bioinformaticsalgorithms.org/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA19.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Đọc bảy đỉnh

Sắp 0,57,71,113,128,184,241. Đánh dấu nút 0 với đường rỗng và chọn 241 làm điểm đích.

**Mốc đối chiếu.** Có hai nhãn từ 0 đến 113 (I, L), một nhãn từ 0 đến 57 (G).

### 2. Lập đồ thị

Lấy hiệu từng cặp đỉnh theo chiều tăng. Ghép cạnh khi chênh lệch thuộc bảng khối lượng.

**Mốc đối chiếu.** Đi đường 0→57→128→241: chênh lần lượt 57, 71 và 113, cho GAI hoặc GAL.

### 3. Tích lũy đường đi

Duyệt các nút tăng dần. Nối từng đường đến nút đầu với từng nhãn cạnh đi ra. Dự đoán số đường tới 128.

**Mốc đối chiếu.** 0→57→128 và 0→71→128 tạo GA và AG. Có hai đường; ở nút 184 có bốn.

### 4. Gộp nhãn đồng khối

Thay L bằng I ở từng kết quả rồi đếm số chuỗi đại diện. So với biểu đồ số đường ở đỉnh cuối.

**Mốc đối chiếu.** Tám cách viết kết thúc tại 241 nhưng chỉ còn bốn chuỗi đại diện khi gộp I/L.

## Kết quả mẫu

Tám chuỗi có nhãn chia thành bốn lớp AGI, AIG, GAI, IAG. Hình trục ngang là đỉnh khối lượng, trục đứng là số đường tích lũy; cột cao không biểu diễn cường độ ion.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Thư viện bốn chữ và khối lượng nguyên đã lược bỏ điện tích, loại ion, sai số máy và nhiễu. Có nghiệm ở đồ thị này chỉ chứng minh tương thích mô hình.

**Phản biện độc lập.** Đặt DROP=71, dự đoán các đường mất trước khi chạy. Lập bảng lớp còn lại và nêu một loại bằng chứng độc lập có thể giúp thu hẹp nghiệm.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Phân biệt đỉnh, cạnh và khối lượng | 20 |
| Tính chuỗi từ ít nhất hai đường | 30 |
| Chứng minh tám cách và bốn lớp | 25 |
| Phản biện mô hình phổ tiền tố | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **peak, mass**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

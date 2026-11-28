# DA13 · Chấm cửa sổ motif dưới hai phân bố nền

## Tóm tắt

Từ bốn từ ba ký tự đã căn cột, dựng profile, đặt mốc 0 bit rồi thay tần suất nền. Kết quả cho thấy một từ có thể đổi dấu dù profile và trình tự được giữ nguyên.

## Câu hỏi và giả thuyết

**Câu hỏi.** Chấm cùng một cửa sổ trong hai nền nucleotide cho hai kết luận giống nhau đến đâu?

**Giả thuyết kiểm tra.** GCG bớt bất thường khi G và C vốn phổ biến trong nền.

## Kiến thức nền và điểm đọc

**Profile.** Mỗi cột chứa bốn xác suất A,C,G,T. Cùng ký tự C có thể có xác suất khác ở cột 1 và cột 2. Học phần nền: HP20.

**Giả đếm α.** Cộng vào từng ô đếm trước khi chia tổng. Bốn chữ làm mẫu số tăng 4α. Học phần nền: HP20.

**Điểm log-odds.** Cộng log₂(P chữ ở cột/P chữ trong nền). Mốc 0 tương ứng tỷ số 1. Học phần nền: HP20.

- **HP19 · Tìm gần đúng bằng hạt giống và xác minh**. 
- **HP20 · Từ ma trận đếm đến điểm log-odds**. 

## Dữ liệu và công cụ

BA1 chương 2, trang PDF 112–113 giải thích profile và pseudocount. Bảng TSV, hai nền và các ví dụ là biến thể tự biên soạn. Bốn từ train để lập profile, bốn dòng test để minh họa chấm điểm. Một số từ trùng train nên điểm này không đánh giá năng lực tổng quát hóa.

- [Compeau & Pevzner · Bioinformatics Algorithms](https://www.bioinformaticsalgorithms.org/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA13.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Tách dữ liệu

Đếm chữ trong ACA, ACC, GCA, ACG theo cột. Kiểm cùng chiều và cùng chiều dài trước khi zip các vị trí.

**Mốc đối chiếu.** Cột 1 có ba A, một G. Cột 2 có bốn C.

### 2. Thêm giả đếm

Chọn α=1. Tính mẫu số 4+4=8 rồi lấy riêng các xác suất ứng với ACA.

**Mốc đối chiếu.** P₁(A)=4/8, P₂(C)=5/8, P₃(A)=3/8.

### 3. Đổi nền

Với nền đều, các tỷ số của ACA là 2, 2,5 và 1,5. Lấy log₂ của tích.

**Mốc đối chiếu.** log₂(7,5)=2,9069 bit. Làm lại bằng nền A/T=0,1 và C/G=0,4 cho 4,8727 bit.

### 4. Đọc hình

So hai cột của từng từ với đường ngang 0. Kiểm GCG trước khi kết luận dựa vào thứ hạng.

**Mốc đối chiếu.** GCG từ +1,3219 thành −0,7123 bit; tỷ số quan sát/nền chuyển từ >1 thành <1.

## Kết quả mẫu

ACA dẫn đầu ở cả hai nền. GCG đổi dấu, còn TTA từ −1,4150 lên +2,5507 bit. So hai cột tại cùng nhãn để đọc ảnh hưởng của nền.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Bốn từ rất ít. Các cột được coi độc lập và nền độc lập giữa vị trí. Điểm dương dùng để so dưới mô hình đã chọn.

**Phản biện độc lập.** Đổi ALPHA thành 0.5, tiên đoán vị trí vốn có ô đếm 0 thay đổi thế nào. So lại thứ hạng với bảng chuẩn và đề xuất một tập test độc lập.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Kiểm bảng đếm cột và mẫu số | 20 |
| Tính tay đủ ba số hạng của ACA | 30 |
| Đọc dấu GCG và thay α | 25 |
| Nêu giả định độc lập và cách kiểm trên từ mới | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **role, name, word**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

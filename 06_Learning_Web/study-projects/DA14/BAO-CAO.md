# DA14 · Độ phủ có thay đổi cách đọc điểm căn chỉnh?

## Tóm tắt

Triển khai hai phiên bản quy hoạch động trên cùng chuỗi, lần ngược đường tối ưu, tính tỷ lệ phủ truy vấn. Hai cặp đối sánh cô lập ảnh hưởng của điểm đầu, cuối và phạt khoảng trống.

## Câu hỏi và giả thuyết

**Câu hỏi.** Một đoạn khớp tuyệt đối có giá trị bằng một đối sánh trải hết truy vấn không?

**Giả thuyết kiểm tra.** Đoạn ACGT được căn cục bộ điểm cao hơn toàn cục, nhưng chỉ đại diện một nửa truy vấn.

## Kiến thức nền và điểm đọc

**Căn toàn cục.** Dùng hai chuỗi từ đầu đến cuối, kể cả khoảng trống biên. Học phần nền: HP22.

**Căn cục bộ.** Cho phép đặt lại ô về 0 để chọn đoạn con đạt điểm cao nhất. Học phần nền: HP23.

**Độ phủ truy vấn.** Số ký tự truy vấn thực sự đi qua trong đoạn căn chia chiều dài toàn truy vấn. Học phần nền: HP23.

- **HP22 · Căn chỉnh toàn cục và truy ngược đường đi**. 
- **HP23 · Căn chỉnh cục bộ, điểm dừng và độ phủ**. 

## Dữ liệu và công cụ

BA1 chương 5, trang PDF 280, 283–285 đặt bài toán căn cục bộ cạnh toàn cục. Ba chuỗi ký hiệu do giáo trình đặt, không phải nhãn gene hay mẫu thật.

- [Compeau & Pevzner · Bioinformatics Algorithms](https://www.bioinformaticsalgorithms.org/)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA14.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Chốt thang điểm

Đọc ba chuỗi TSV; ghi khớp +2, sai −1, khoảng trống −2. Đánh số chỉ số truy vấn bắt đầu 0.

**Mốc đối chiếu.** TTACGTGG dài 8, ACGT dài 4. Cửa sổ [2,6) chứa đúng 4 ký tự.

### 2. Dựng bảng DP

Mỗi ô chọn chéo+cặp, trên+gap, trái+gap. Cục bộ cho thêm ứng viên 0, toàn cục khởi tạo biên cộng dồn gap.

**Mốc đối chiếu.** Căn toàn cục hit1 giống bốn ký tự, thêm bốn gap biên. Tổng 4×2−4×2=0.

### 3. Traceback

Lần từ cực đại về điểm 0 đối với cục bộ, hoặc từ góc cuối về gốc đối với toàn cục. Ghi cả hai dòng căn.

**Mốc đối chiếu.** Hit1 cục bộ ACGT/ACGT có điểm 8 và phủ (6−2)/8=50%.

### 4. So hai đối sánh

Dùng hai biểu đồ để đối chiếu điểm và độ phủ của hit1/hit2. Mô tả tình huống một số đo đơn lẻ che khuất được.

**Mốc đối chiếu.** Hit2 khớp 7, sai 1, đạt 7×2−1=13 và phủ 8/8 ở cả hai chế độ.

## Kết quả mẫu

Hit1 đạt 0 hoặc 8 tùy chế độ; hit2 đạt 13 và phủ toàn bộ. Một đoạn ngắn khớp 100% vẫn chỉ phủ nửa truy vấn.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Điểm tuyến tính minh họa truy hồi DP. Thư viện tra cứu thực tế thường xử lý chi phí mở/kéo dài gap và đánh giá nền thống kê riêng.

**Phản biện độc lập.** Thay phạt gap của cặp thứ nhất, dự đoán điểm toàn cục rồi chạy. Dùng hai dòng alignment để kiểm xem đường đi có thay đổi.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Khai báo thang điểm và tọa độ | 20 |
| Tái tạo các điểm 0, 8, 13 | 30 |
| Dẫn hai dòng căn và mẫu số độ phủ | 25 |
| So độ nhạy khi thay gap | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **name, sequence**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

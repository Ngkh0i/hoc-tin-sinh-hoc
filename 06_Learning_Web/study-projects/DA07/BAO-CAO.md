# DA07 · Vì sao phổ k-mer có thể cho hai bản lắp?

## Tóm tắt

Biến từng 3-mer thành một cạnh, rồi liệt kê tất cả trình tự tuyến tính sử dụng đúng đa tập cạnh. Một quan sát 4-mer độc lập giúp kiểm tra khả năng phân giải. Bài yêu cầu chứng minh bằng hai chuỗi cụ thể và một phép kiểm phổ ngược.

## Câu hỏi và giả thuyết

**Câu hỏi.** Một phổ gồm bảy 3-mer cho phép khôi phục duy nhất trình tự ban đầu hay không?

**Giả thuyết kiểm tra.** Nếu hai vòng đi qua cùng một nút, có thể đổi thứ tự đi qua các vòng mà vẫn bảo toàn phổ 3-mer. Một đoạn dài đi qua mối nối sẽ phân biệt hai khả năng.

## Kiến thức nền và điểm đọc

**k-mer và đa tập.** Một chuỗi dài L có L−k+1 cửa sổ liên tiếp dài k. Đa tập lưu cả số lần xuất hiện. Nếu xóa số lần lặp, bài toán thu hồi thông tin sẽ khác. Học phần nền: HP06.

**Nút và cạnh có hướng.** 3-mer ATG tạo cạnh AT → TG: hai base đầu là nút đi và hai base cuối là nút đến. Chồng hai base và nối thêm đúng base cuối để kéo dài chuỗi. Học phần nền: HP07.

**Đường Euler và khả năng nhận diện.** Một đường Euler dùng mỗi bản sao cạnh đúng một lần. Điều kiện tồn tại đường đi và điều kiện nghiệm duy nhất là hai câu hỏi riêng. Mô hình này xét một chuỗi tuyến tính biết đầu AT. Học phần nền: HP11.

- **HP03 · Python cho Tin sinh học**. APPLIED §1.3–1.4, tr. 7–15; BA1 ch. 1, tr. 7–8. Mã Python và kiểm thử do Hub soạn. Buffalo, ch. 10, tr. 339–344.
- **HP06 · Phân tích trình tự**. BA1 ch. 1, tr. 7–8, 59; APPLIED §1.2 và §2.2–2.3. Buffalo, ch. 10, tr. 339–344.
- **HP07 · Thuật toán Tin sinh học**. BA1 ch. 1, tr. 7–8; ch. 3, tr. 115, 131–138; ch. 5, tr. 236. BA2 ch. 9 là phần mở rộng chỉ mục.
- **HP11 · Giải trình tự thế hệ mới và lắp ráp hệ gene**. BA1 ch. 3, tr. 115, 131–138; APPLIED §1.6, tr. 21; CGR §7.1–7.2, tr. 237–239. Buffalo, ch. 10, tr. 341–344.

## Dữ liệu và công cụ

Bài tổng quan của tác giả giới thiệu cách biểu diễn lắp ráp bằng đồ thị. Đọc ví dụ nút và cạnh trước khi gán nhãn cho hình. kmers.tsv là đa tập nhỏ do khóa học tạo để kiểm hết mọi nghiệm.

- [Compeau, Pevzner & Tesler · de Bruijn graphs](https://doi.org/10.1038/nbt.2023)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA07.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Xây đồ thị

Viết bảy cạnh từ kmers.tsv. Đếm bước đi cho từng cạnh và chỉ ra nút rẽ. Đặt thẻ ở AT, theo cạnh ATG và ghi chữ G mới vào cuối.

**Mốc đối chiếu.** Đường AT → TG → GA → AT sử dụng ATG, TGA, GAT rồi trở lại điểm rẽ.

### 2. Khôi phục hai ứng viên

Vẽ hai vòng có điểm chung AT. Đi vòng qua TG trước, qua TC sau, cuối cùng dùng cạnh ATT. Đổi thứ tự hai vòng và ghi hai chuỗi.

**Mốc đối chiếu.** Mỗi cách dùng 7 cạnh và sinh 9 ký tự; cả hai đều bắt đầu bằng AT và kết thúc bằng TT.

### 3. Bắt lỗi bằng chiều ngược

Trượt cửa sổ 3 trên từng ứng viên. So cả số lần xuất hiện của từng k-mer với bảng đầu vào. Thử tìm trường hợp số nút đúng nhưng đa tập cạnh sai.

**Mốc đối chiếu.** Hai bộ đếm phải bằng nhau trên toàn bộ bảy nhãn. Tập hợp thông thường bỏ sót lỗi đếm lặp.

### 4. Bổ sung quan sát

Giả sử cùng phân tử còn có một đoạn dài bốn base GATC. Tìm trực tiếp trên hai ứng viên. Đổi đoạn quan sát thành TGAT và dự báo khả năng phân giải.

**Mốc đối chiếu.** GATC giữ một ứng viên; TGAT có ở cả hai nên dù dài bằng nhau vẫn không phân giải được thứ tự vòng.

## Kết quả mẫu

Hai nghiệm là ATCATGATT và ATGATCATT. Chỉ ATGATCATT chứa GATC. Bảy 3-mer ban đầu chưa đủ để chọn một trình tự duy nhất.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Giả định biết chiều, đầu chuỗi, số lần k-mer, cùng với điều kiện không có lỗi. Liệt kê bằng quay lui chỉ thích hợp phổ rất nhỏ; chi phí có thể tăng nhanh khi thêm nhánh.

**Phản biện độc lập.** Giải thích vì sao xáo thứ tự các hàng bảng đầu vào không đổi nghiệm. Đề xuất một 4-mer chỉ giữ nghiệm thứ nhất và chứng minh bằng hai phép tìm chuỗi.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Lập đúng đủ các cạnh và chiều | 20 |
| Dựng hai chuỗi và kiểm đa tập ngược | 35 |
| Thử hai quan sát 4-mer và giải thích | 25 |
| Nêu giả định và giới hạn của quay lui | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

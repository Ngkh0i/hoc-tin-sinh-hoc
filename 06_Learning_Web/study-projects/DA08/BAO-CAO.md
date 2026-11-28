# DA08 · Giao khoảng BED và số base thực sự được phủ

## Tóm tắt

Một bộ BED nhỏ cho phép nhìn cùng dữ liệu theo ba đơn vị: số cặp giao, tổng chiều dài các giao và số base duy nhất được phủ. Báo cáo dựng lại phép giao bằng công thức và phép hợp bằng thuật toán quét.

## Câu hỏi và giả thuyết

**Câu hỏi.** Ba peak chồng lên vùng A có thể cho tổng số bp giao lớn hơn chiều dài A bằng cách nào?

**Giả thuyết kiểm tra.** Nếu hai peak phủ một số base giống nhau trong cùng vùng đích, tổng chiều dài các giao theo cặp vượt số base duy nhất được phủ.

## Kiến thức nền và điểm đọc

**BED và khoảng nửa mở.** Trên một chromosome, [10,20) mô tả các vị trí 10 đến 19, rộng 10 bp. Hai đoạn [10,20) và [20,25) có biên chung nhưng độ dài giao bằng 0. Học phần nền: HP05.

**Giao và hợp.** Hai khoảng [a,b),[c,d) có độ dài giao max(0,min(b,d)−max(a,c)). Lấy hợp những giao rồi mới cộng sẽ đếm mỗi vị trí nhiều nhất một lần. Học phần nền: HP07.

**Tỷ lệ phủ.** Mẫu số là chiều dài vùng đích. Đếm số peak phù hợp câu hỏi có bao nhiêu khoảng gặp vùng, còn unique_bp/width trả lời bao nhiêu phần của vùng được phủ. Học phần nền: HP12.

- **HP04 · Linux, Git và quản lý dữ liệu**. APPLIED §1.4, tr. 15 (terminal); PFG ch. 1, tr. 14 (tái lập). Bài Git do Hub soạn. Buffalo, ch. 2, tr. 21; ch. 5, tr. 67; ch. 6, tr. 115.
- **HP05 · Cơ sở dữ liệu sinh học**. PFG ch. 2, tr. 19, 31, 34, 36; APPLIED §1.5, tr. 17.
- **HP07 · Thuật toán Tin sinh học**. BA1 ch. 1, tr. 7–8; ch. 3, tr. 115, 131–138; ch. 5, tr. 236. BA2 ch. 9 là phần mở rộng chỉ mục.
- **HP12 · Hệ gene và phân tích biến thể**. PFG ch. 9, tr. 408–410, 417 (SNV, indel, biến thể cấu trúc, VCF, diễn giải); CGR ch. 6, tr. 203 (khoảng hệ gene); APPLIED §5.1–5.3, tr. 75–80. Buffalo, ch. 9, tr. 263–264.

## Dữ liệu và công cụ

Đọc mô tả chromStart và chromEnd trong mục BED. Hai tệp targets.bed và peaks.bed nằm trên chrDemo, một hệ tọa độ mô phỏng; ba cột đầu tuân quy ước BED. Cột bốn là nhãn.

- [UCSC Genome Browser · định dạng BED](https://genome.ucsc.edu/FAQ/FAQformat.html#format1)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA08.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Vẽ trục tọa độ

Kẻ trục từ 5 đến 49 bp, đánh các khoảng trên hai tầng. Gạch bên trái, mở bên phải. So sánh start của B và end của P3.

**Mốc đối chiếu.** B bắt đầu ở 24, P3 kết thúc ở 24; không có bp giao giữa hai khoảng.

### 2. Tính giao cho A

Tính ba giao với P1, P2, P3. Ghi đoạn thay vì chỉ ghi số rồi đánh dấu những base nằm trong hai giao đầu.

**Mốc đối chiếu.** [10,15), [12,18), [18,20) có chiều dài 5, 6, 2 bp; phần [12,15) bị tính hai lần.

### 3. Gộp và kiểm bằng tập hợp

Sắp giao theo tọa độ trái. Khi điểm trái mới không lớn hơn điểm phải hiện tại, mở rộng điểm phải. Đối chiếu bằng liệt kê tập các vị trí nguyên trên ví dụ nhỏ.

**Mốc đối chiếu.** A phủ 10/10 bp, B phủ 3/8 bp và C phủ 0/6 bp. Độ phủ duy nhất luôn nằm trong [0,1].

### 4. Thử biên ở vị trí C

Trong bản sao, đổi end của P5 từ 40 thành 41. Giữ bộ đích cố định, tiên đoán mọi thay đổi.

**Mốc đối chiếu.** C từ 0 lên 1 bp giao; A và B giữ nguyên. Mức thay đổi phát sinh từ đúng một base thuộc [40,41).

## Kết quả mẫu

A có 3 cặp giao với tổng 13 bp nhưng chỉ 10 bp duy nhất. B có 1 cặp phủ 37,5% vùng. C không có bp giao dù một peak kết thúc ngay tại đầu của C.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Các khoảng phải dùng cùng bộ tham chiếu, chromosome và hệ tọa độ. Khoảng giao vật lý chưa cung cấp bằng chứng điều hòa gene; dữ liệu không có cường độ hoặc mẫu lặp.

**Phản biện độc lập.** Bổ sung P6 giống hệt P1. Dự báo hits, pair_bp, unique_bp của A và giải thích vì sao mẫu số theo gene khác mẫu số theo peak.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Đọc đúng BED và phản ví dụ ở biên | 20 |
| Tính tay ba giao và chỉ ra 3 bp lặp | 30 |
| Kiểm hợp bằng hai cách và perturbation một base | 30 |
| Diễn giải theo đơn vị và giới hạn sinh học | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

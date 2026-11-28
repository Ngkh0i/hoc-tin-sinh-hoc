# DA11 · Methyl hóa vùng phụ thuộc cách đặt trọng số

## Tóm tắt

Từ số lượt đọc methyl hóa và chưa methyl hóa, tính cả trung bình theo CpG và tỷ lệ gộp theo lượt đọc. Khớp tập vị trí giữa hai mẫu, xử lý mẫu số 0 và thử thay đổi ngưỡng độ phủ trước khi diễn giải khác biệt.

## Câu hỏi và giả thuyết

**Câu hỏi.** Hai cách tính methyl hóa vùng cho cùng một mẫu có thể lệch nhau đến đâu nếu một CpG có độ phủ gấp mười?

**Giả thuyết kiểm tra.** Tại mẫu A, CpG có độ phủ cao đồng thời có tỷ lệ methyl hóa cao, nên tỷ lệ gộp theo read cao hơn trung bình theo vị trí.

## Kiến thức nền và điểm đọc

**CpG và số đếm.** CpG mô tả C đứng trước G trên một mạch. Trong bảng, m và u là số lượt gọi methyl hóa và chưa methyl hóa cho cùng vị trí ở cùng mẫu. Độ phủ tại vị trí là m+u. Học phần nền: HP14.

**Đại lượng cần ước tính.** Trung bình m/(m+u) theo vị trí cho mỗi vị trí trọng số bằng nhau. Tổng m chia tổng (m+u) cho mỗi lượt đọc trọng số bằng nhau. Hai con số trả lời hai câu hỏi lấy mẫu khác nhau. Học phần nền: HP10.

**Thiếu dữ liệu và ngưỡng.** m=u=0 cho mẫu số 0, tức chưa quan sát. Muốn so hai mẫu trên cùng vị trí, một site phải có đủ độ phủ ở cả hai. Độ phủ lớn không thay thế số mẫu sinh học độc lập. Học phần nền: HP11.

- **HP10 · Xác suất và thống kê sinh học**. CGR ch. 3, tr. 67, 83, 89; APPLIED phụ lục A–B, tr. 151–153. Holmes & Huber, ch. 6, §6.3–6.9.
- **HP11 · Giải trình tự thế hệ mới và lắp ráp hệ gene**. BA1 ch. 3, tr. 115, 131–138; APPLIED §1.6, tr. 21; CGR §7.1–7.2, tr. 237–239. Buffalo, ch. 10, tr. 341–344.
- **HP14 · Hệ biểu sinh**. CGR ch. 9 (ChIP-seq); ch. 10 §10.1–10.4, tr. 367–370; §10.4.4, tr. 374 (lọc CpG); APPLIED §5.1–5.3 (tọa độ).
- **HP17 · Nghiên cứu tái lập và quy trình phân tích**. PFG ch. 1, tr. 14; CGR §2.1, tr. 23–25. Bài kiểm pipeline do Hub soạn. Buffalo, ch. 6, tr. 115; ch. 12, tr. 395.

## Dữ liệu và công cụ

Đọc mục coverage output để nhận ra số lượt methylated và unmethylated. counts.tsv là bảng tổng hợp mô phỏng hai mẫu × bốn CpG; cột site mang mã quy ước, không phải tọa độ thực.

- [Bismark · bảng methylation và coverage](https://felixkrueger.github.io/Bismark/options/methylation-extraction/)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA11.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Đọc trường hợp mẫu số 0

Tính độ phủ mỗi mẫu tại CpG4. Viết một câu riêng cho A và B. Đánh dấu các vị trí đủ dữ liệu ở cả hai mẫu trước khi tính tỷ lệ.

**Mốc đối chiếu.** Ở A, CpG4 có 0+0 lượt; ở B là 0+10. Mẫu A thiếu dữ liệu còn B quan sát tỷ lệ bằng 0.

### 2. Tính tay hai cách cho A

Giữ CpG1–3. Tính (0,9+0,1+0,9)/3. Sau đó tính (9+1+90)/(10+10+100). Nêu yếu tố nào được cho trọng số cao.

**Mốc đối chiếu.** Trung bình vị trí bằng 63,33%; tỷ lệ gộp bằng 83,33%. CpG3 đóng góp 100/120 lượt cho đại lượng thứ hai.

### 3. So với B

Lặp phép tính cùng ba CpG cho mẫu B. Vẽ hai cột theo mỗi mẫu và so chênh lệch A trừ B bằng điểm phần trăm.

**Mốc đối chiếu.** Ở B, các CpG có cùng độ phủ nên cả hai kết quả đều là 60%. Hai chênh lệch lần lượt 3,33 và 23,33 điểm phần trăm.

### 4. Thay điều kiện đủ dữ liệu

Tăng ngưỡng từ 1 lên 10 rồi 11 ở cả hai mẫu. Ghi cả số vị trí chung sau mỗi lần. Đặt ký hiệu thiếu nếu không còn vị trí.

**Mốc đối chiếu.** Số site chung lần lượt 3, 3, 0; tại ngưỡng 11 kết quả phải báo thiếu cho cả hai mẫu.

## Kết quả mẫu

Mẫu A cho 63,33% khi cân bằng CpG và 83,33% khi cân bằng read. Mẫu B cho 60% theo cả hai cách. Tăng ngưỡng độ phủ lên 11 làm mất toàn bộ site có thể so chung.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Hai mẫu mô phỏng chỉ minh họa lựa chọn trọng số. Chưa có lặp sinh học hoặc mô hình sai số chuyển đổi nên không thể kiểm định biến đổi methyl hóa ở quần thể.

**Phản biện độc lập.** Chia đồng thời m và u của CpG3, mẫu A, cho 10. Tính kết quả nào thay đổi và giải thích cách giữ tỷ lệ tại site nhưng thay trọng số vùng.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Phân biệt thiếu dữ liệu và methyl hóa 0% | 25 |
| Tính và diễn giải được hai đại lượng | 30 |
| Giữ site chung và kiểm tra ba ngưỡng | 25 |
| Trình bày đơn vị, lặp sinh học và giới hạn | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

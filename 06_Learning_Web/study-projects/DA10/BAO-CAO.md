# DA10 · Làm giàu chức năng khi thay đổi tập nền

## Tóm tắt

Dùng danh mục 40 gene mô phỏng và một nhãn chức năng để kiểm định đuôi trên của phân phối siêu bội. Bài yêu cầu truy rõ bốn số N, K, n, k, mô tả cơ chế chọn mẫu và viết lại phát biểu sau khi sửa tập nền.

## Câu hỏi và giả thuyết

**Câu hỏi.** Một tập chọn cố định có vẻ giàu chức năng hơn bao nhiêu khi đưa cả các gene chưa từng được đo vào nền?

**Giả thuyết kiểm tra.** Khi các gene thêm vào nền đều không mang nhãn, số gene có nhãn kỳ vọng giảm, làm tỷ số làm giàu tăng dù tập chọn không thay đổi.

## Kiến thức nền và điểm đọc

**Chú giải chức năng.** Một mục chức năng nối gene với một nhóm có ý nghĩa sinh học. Phép thử cần danh tính gene nhất quán và phiên bản chú giải. Cột term trong bài là một nhãn giả lập để cô lập ảnh hưởng của tập nền. Học phần nền: HP05.

**Quần thể nền.** Tập các gene có cơ hội đi vào danh sách chọn. Khi thiết bị chỉ nhận ra 20 gene, 20 gene chưa đo có xác suất được chọn bằng 0 theo thiết kế. Đưa chúng vào nền làm thay đổi giả thuyết không. Học phần nền: HP13.

**Đuôi siêu bội.** Rút n gene không hoàn lại từ N gene, K gene mang nhãn. Cộng P(X=j) từ j=k tới min(n,K). Enrichment fold bằng số quan sát chia kỳ vọng nK/N. Học phần nền: HP10.

- **HP05 · Cơ sở dữ liệu sinh học**. PFG ch. 2, tr. 19, 31, 34, 36; APPLIED §1.5, tr. 17.
- **HP10 · Xác suất và thống kê sinh học**. CGR ch. 3, tr. 67, 83, 89; APPLIED phụ lục A–B, tr. 151–153. Holmes & Huber, ch. 6, §6.3–6.9.
- **HP13 · Hệ phiên mã và RNA-seq**. CGR §8.3.1–8.3.9, tr. 253–277; PFG ch. 11, tr. 479; APPLIED §6.9, tr. 103. Holmes & Huber, ch. 8 và 13.
- **HP17 · Nghiên cứu tái lập và quy trình phân tích**. PFG ch. 1, tr. 14; CGR §2.1, tr. 23–25. Bài kiểm pipeline do Hub soạn. Buffalo, ch. 6, tr. 115; ch. 12, tr. 395.

## Dữ liệu và công cụ

Đọc phần REFERENCE LIST để nhận diện danh sách nền khi dùng PANTHER. Tệp genes.tsv dùng 40 mã g01–g40 tự tạo, ba cột nhị phân measured, selected, term. Không gửi các mã giả đến dịch vụ GO.

- [Gene Ontology Consortium · enrichment analysis](https://geneontology.org/docs/go-enrichment-analysis/)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA10.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Khóa danh sách đầu vào

Kiểm tra gene duy nhất, giá trị 0/1 và mọi gene được chọn đều nằm trong measured. Vẽ sơ đồ 40 gene trong danh mục, khoanh 20 gene đo được.

**Mốc đối chiếu.** Danh sách chọn có 6 gene, gồm 4 gene mang nhãn; 7 gene có nhãn đều được đo.

### 2. Tính theo nền đo được

Ghi N=20, K=7, n=6, k=4. Tính kỳ vọng 6×7/20 và fold; xác suất đuôi cộng j=4,5,6. Giải thích mẫu số là số cách chọn sáu trong hai mươi.

**Mốc đối chiếu.** Kỳ vọng 2,1 và fold xấp xỉ 1,905; p một phía xấp xỉ 0,07766.

### 3. Kiểm độ nhạy của nền

Tính lại với N=40. Giữ nguyên số gene mang nhãn và tập chọn. Ghi bảng trước/sau cùng hai đường kỳ vọng và quan sát.

**Mốc đối chiếu.** Kỳ vọng giảm còn 1,05, fold tăng lên 3,810; p xấp xỉ 0,00500.

### 4. Phản biện kết quả

Viết câu kết luận áp dụng cho tập gene có thể được chọn. Nêu lý do cả hai phép tính số học đều chạy đúng nhưng một thiết kế nền không phù hợp câu hỏi.

**Mốc đối chiếu.** Dữ liệu chỉ có một nhãn mô phỏng. Khi thử đồng thời nhiều nhóm thực, cần xử lý số phép thử và ghi phiên bản chú giải.

## Kết quả mẫu

Trên nền đo được, 4 gene có nhãn so với kỳ vọng 2,10 cho fold 1,9048 và p=0,077657. Trên toàn danh mục, số quan sát vẫn là 4, còn kỳ vọng giảm xuống 1,05, fold 3,8095 và p=0,004997.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Giả thuyết không coi mỗi tập n gene trong nền là đồng khả năng. Với dữ liệu thật, độ dài gene, độ biểu hiện hoặc thiên lệch phát hiện có thể ảnh hưởng đến chọn gene. Một nhãn mô phỏng chưa đại diện toàn ontology.

**Phản biện độc lập.** Giữ N=40 nhưng gắn nhãn cho 7 gene chưa đo. Tính lại K và kỳ vọng. Dự đoán vì sao fold trở về giá trị của nền 20 dù giá trị p có thể khác.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Xác minh nguồn đo và bốn số N,K,n,k | 20 |
| Tính kỳ vọng, fold và xác suất đúng chiều | 30 |
| Lập hai mô hình nền và thí nghiệm đổi 7 nhãn | 30 |
| Bàn sai lệch chọn mẫu và đa kiểm định | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

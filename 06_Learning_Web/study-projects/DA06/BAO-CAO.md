# DA06 · Đọc tín hiệu chất lượng trong FASTQ

## Tóm tắt

Sáu read ngắn được thiết kế để cùng bắt đầu với điểm cao nhưng có phần đuôi khác nhau. Báo cáo kết nối ký tự FASTQ, xác suất đọc sai và hai quyết định riêng biệt: xem theo chu kỳ hay lọc cả read. Người học nộp một bảng theo read, hai đồ thị và một đoạn biện luận ngưỡng.

## Câu hỏi và giả thuyết

**Câu hỏi.** Nếu hai base cuối suy giảm chất lượng, lọc theo số lỗi kỳ vọng sẽ giữ được bao nhiêu read?

**Giả thuyết kiểm tra.** Các chu kỳ muộn có trung vị Phred thấp hơn. Nới ngưỡng số lỗi kỳ vọng làm số read giữ lại tăng hoặc giữ nguyên, với mức tăng phụ thuộc phân bố chất lượng.

## Kiến thức nền và điểm đọc

**FASTQ và FASTA.** FASTA chứa tên và trình tự. Mỗi bản ghi FASTQ ở gói này có bốn dòng: tên bắt đầu bằng @, trình tự, dấu + và chuỗi chất lượng. Mỗi base khớp đúng một ký tự chất lượng; cắt trình tự đòi hỏi cắt chất lượng ở cùng vị trí. Học phần nền: HP01.

**Phred+33.** Lấy mã ASCII trừ 33 để đọc Q. '5' có mã 53 nên Q20 và xác suất sai 10⁻². 'I' cho Q40. Chênh 10 điểm tương ứng chênh mười lần xác suất sai theo mô hình. Học phần nền: HP10.

**Lỗi kỳ vọng và FastQC.** Kỳ vọng cho một read là tổng các xác suất sai ở từng base. FastQC là phần mềm tóm tắt các phân bố theo chu kỳ và nhiều chỉ báo khác. Hình trong bài tự tính trung vị và số read đạt để trả lời câu hỏi hẹp hơn. Học phần nền: HP11.

- **HP01 · Nhập môn Tin sinh học**. PFG ch. 1, tr. 14; CGR §1.1–1.5, tr. 1–19.
- **HP03 · Python cho Tin sinh học**. APPLIED §1.3–1.4, tr. 7–15; BA1 ch. 1, tr. 7–8. Mã Python và kiểm thử do Hub soạn. Buffalo, ch. 10, tr. 339–344.
- **HP04 · Linux, Git và quản lý dữ liệu**. APPLIED §1.4, tr. 15 (terminal); PFG ch. 1, tr. 14 (tái lập). Bài Git do Hub soạn. Buffalo, ch. 2, tr. 21; ch. 5, tr. 67; ch. 6, tr. 115.
- **HP10 · Xác suất và thống kê sinh học**. CGR ch. 3, tr. 67, 83, 89; APPLIED phụ lục A–B, tr. 151–153. Holmes & Huber, ch. 6, §6.3–6.9.
- **HP11 · Giải trình tự thế hệ mới và lắp ráp hệ gene**. BA1 ch. 3, tr. 115, 131–138; APPLIED §1.6, tr. 21; CGR §7.1–7.2, tr. 237–239. Buffalo, ch. 10, tr. 341–344.

## Dữ liệu và công cụ

Tệp reads.fastq dùng sáu read mô phỏng, mỗi read sáu base và mã Phred+33. Mở mục FASTQ của SRA để xem cấu trúc bản ghi và quy ước chất lượng có thể gặp. Tệp học do khóa học tạo.

- [NCBI SRA · định dạng tệp](https://www.ncbi.nlm.nih.gov/sra/docs/submitformats/)
- [FastQC · biểu đồ chất lượng theo vị trí](https://www.bioinformatics.babraham.ac.uk/projects/fastqc/Help/3%20Analysis%20Modules/2%20Per%20Base%20Sequence%20Quality.html)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA06.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Kiểm định tệp

Đánh số bốn dòng của read A, nối từng base với ký tự ngay dưới nó. Đổi một ký tự '5' thành mã số Q và xác suất. Đếm số read và độ dài trước khi tổng hợp.

**Mốc đối chiếu.** 6 bản ghi × 6 base; '5' → 20 → 0,01.

### 2. Giải một read bằng tay

Read A có bốn 'I' và hai '5'. Cộng 4 × 0,0001 + 2 × 0,01. Với ngưỡng 0,1, viết quyết định giữ/bỏ rồi đối chiếu danh sách các read còn lại.

**Mốc đối chiếu.** A có 0,0204 lỗi kỳ vọng và được giữ; kết quả là một kỳ vọng nên có thể là số thập phân.

### 3. Dựng hai góc nhìn

Lấy trung vị Q theo từng cột. Chuyển sang tính theo hàng để vẽ số read giữ ở bốn ngưỡng. Đặt tên đơn vị cho từng trục; ghi cả mẫu số sáu.

**Mốc đối chiếu.** Chu kỳ 5 và 6 có trung vị 15; ngưỡng 0,10 giữ A, E, F.

### 4. Thử nhiễu có kiểm soát

Trong bản sao dữ liệu, thay hai dấu ! cuối C bằng dấu +. Dự đoán trước khi chạy lại và ghi bảng thay đổi. Trình bày tại sao không thể tính số lỗi quan sát nếu thiếu trình tự chuẩn.

**Mốc đối chiếu.** C chuyển từ 2,0004 xuống 0,2004; ở ngưỡng 0,25 nhóm giữ tăng thêm đúng một read.

## Kết quả mẫu

Trung vị Q của sáu chu kỳ lần lượt là 40, 40, 40, 40, 15, 15. Các ngưỡng 0,01 / 0,10 / 0,25 / 1,00 giữ 1 / 3 / 5 / 5 trong sáu read.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Xác suất là ước lượng của hệ thống gọi base. Chưa có nhãn đúng/sai hoặc chi phí lỗi cho phân tích tiếp theo, vì vậy dữ liệu này chưa xác lập ngưỡng tối ưu ngoài thí nghiệm.

**Phản biện độc lập.** Hai read có cùng Q trung bình có nhất thiết cùng lỗi kỳ vọng? So Q=[10,30] với [20,20], báo cả hai phép cộng và lý do.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Giải mã đủ sáu read, kiểm chiều dài và Q | 20 |
| Tính đúng lỗi kỳ vọng và minh chứng bằng tay | 30 |
| Vẽ hai hình có trục và mẫu số; thử đổi read C | 30 |
| Viết kết luận phân biệt xác suất và lỗi thực | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

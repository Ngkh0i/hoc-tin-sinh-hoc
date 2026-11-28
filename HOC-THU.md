# Học thử HP01–HP18 và rà 12 đồ án đầu

Ngày 28/11/2026. Ba nhóm học thử theo thứ tự các tuần của lịch HP01–HP18. Mỗi nhóm tái lập bốn gói học viên. Ba lượt phản biện độc lập trên Antigravity đọc phần dẫn rút gọn, dữ kiện và các phương án của 18 câu mỗi nhóm, không nhận đáp án hay gợi ý. Từng lựa chọn được chấm theo khóa của phiên bản trước khi sửa.

| Phạm vi | Bài ba bước khớp đáp án | ZIP đã thử từ đầu vào | Điểm phải dạy rõ hơn |
|---|---:|---|---|
| HP01–HP06 | 18/18 | DA01, DA02, DA06, DA07 | Chuẩn hóa theo quần thể đích, chiều mạch âm, mã transcript, mẫu số khi thêm số đếm giả, cạnh lặp |
| HP07–HP12 | 18/18 | DA03, DA08, DA09, DA11 | Hợp HSP và quy ước tọa độ, mẫu có hoàn lại, đổi dấu theo cặp, no-call, tập CpG rỗng |
| HP13–HP18 | 18/18 | DA04, DA05, DA10, DA12 | Lọc độc lập và giá trị thiếu, thành phần tế bào, chi phí phân loại, cặp residue và cách đếm |

Đây là bài thử mô phỏng bằng agent. Đúng 54/54 cho biết các lựa chọn khớp khóa chấm. Người học vẫn cần tự giải với dữ kiện mới để đánh giá mức nắm bài. Mỗi chương và mỗi đồ án trong nhóm này có thêm phép tính dẫn nhập với lời giải mở theo yêu cầu. Notebook HP01–HP18 có phản hồi riêng khi mới chạy dữ kiện chuẩn mà bỏ trống phần dự đoán.

## Những kết quả nên tự tái lập

| Đồ án | Mốc kiểm và điều dễ nhầm |
|---|---|
| DA01 | Hai transcript có tổng 1300 và 1557 nt. CDS giảm 66 nt trong transcript dài hơn. Kiểm accession và từng loại vùng trước khi cộng. |
| DA02 | Ở 240 bp, có hai cặp đồng hạng 6 sai khác. Cần giữ cả hai trong đầu ra. |
| DA03 | Hai dương tính được phát hiện trong ba locus dương thật gọi được, hoặc trong bốn locus dương thật của cả bộ. Báo cùng no-call. |
| DA04 | Một cặp cho CPM 0,0789 rồi 0. Hiệu vẫn tính được, log-ratio không hữu hạn. |
| DA05 | Trên PF00127, bốn ô có 50,11,13,25 residue. Tỷ lệ đúng 75/99 chưa chứng minh khả năng chuyển sang các họ mới. |
| DA06 | Bốn ngưỡng giữ 1,3,5,5 read. Tách tổng lỗi kỳ vọng của read khỏi điều kiện trên từng base. |
| DA07 | Hai chuỗi ATCATGATT và ATGATCATT sinh cùng đa tập 3-mer. Đường hợp lệ có thể không duy nhất. |
| DA08 | Cộng từng giao cho 13 bp. Gộp vùng cho 10 bp. Hai khoảng chỉ chạm biên có giao dài 0. |
| DA09 | Cửa sổ 60 cột có 4 cột ủng hộ AB\|CD. Xác suất bỏ qua cả bốn trong một mẫu lặp xấp xỉ 1,59%. Quan sát 18 lần hòa trên 1000 mẫu. |
| DA10 | Hai nền cho xác suất đuôi 0,07765738 và 0,00499690. Tính tay một ví dụ 5 gene trước khi thay N ở bộ đầy đủ. |
| DA11 | Ngưỡng độ phủ 11 làm hết site chung. Báo 0 site, tỷ lệ thiếu. Ghi 0% sẽ đổi ý nghĩa của dữ liệu. |
| DA12 | 861 cặp ứng viên, 67 cặp tiếp xúc theo điều kiện của gói. Mỗi cặp có thể tạo hai ô trong hình đối xứng. |

[Mở lịch gốc hoặc toàn khóa](https://ngkh0i.github.io/hoc-tin-sinh-hoc/06_Learning_Web/index.html#calendar) · [Tra đề, hình và gói học viên](https://ngkh0i.github.io/hoc-tin-sinh-hoc/06_Learning_Web/index.html#projects)

# DA12 · Từ tọa độ tinh thể đến bản đồ tiếp xúc crambin

## Tóm tắt

Phân tích 46 tọa độ Cα từ cấu trúc thực nghiệm 1CRN. Dựng một ma trận tiếp xúc đối xứng nhưng đếm mỗi cặp duy nhất một lần, khảo sát ba ngưỡng khoảng cách rồi quay lại bản ghi PDB để đặt giới hạn cho suy luận.

## Câu hỏi và giả thuyết

**Câu hỏi.** Hai amino acid xa nhau trên chuỗi có thể gần nhau trong cấu trúc crambin đến mức nào?

**Giả thuyết kiểm tra.** Trong cấu trúc gấp cuộn sẽ có cặp cách nhau nhiều vị trí trên chuỗi nhưng có khoảng cách Cα không quá 8 Å. Tăng ngưỡng khoảng cách làm số tiếp xúc tăng.

## Kiến thức nền và điểm đọc

**Carbon alpha (Cα).** Mỗi amino acid chuẩn có carbon alpha trong khung chính. Đại diện mỗi residue bằng một điểm Cα giúp dựng bản đồ hình học thô. Điểm này bỏ qua hướng và tương tác riêng của chuỗi bên. Học phần nền: HP15.

**Khoảng cách Euclid.** Độ xa trong không gian là căn bậc hai của tổng bình phương chênh tọa độ x, y, z. Tọa độ PDB dùng Å; 1 Å bằng 0,1 nm. Độ xa trong trình tự lại tính bằng số vị trí |j−i|. Học phần nền: HP10.

**Ma trận tiếp xúc.** Ghi 1 nếu cặp thỏa khoảng cách đã chọn và đủ xa theo trình tự. Hình biểu diễn cả (i,j) và (j,i) vì khoảng cách đối xứng. Bảng đếm chỉ lấy i<j để mỗi cặp đóng góp một lần. Học phần nền: HP15.

- **HP05 · Cơ sở dữ liệu sinh học**. PFG ch. 2, tr. 19, 31, 34, 36; APPLIED §1.5, tr. 17.
- **HP10 · Xác suất và thống kê sinh học**. CGR ch. 3, tr. 67, 83, 89; APPLIED phụ lục A–B, tr. 151–153. Holmes & Huber, ch. 6, §6.3–6.9.
- **HP15 · Hệ protein và cấu trúc protein**. PFG ch. 12–14, tr. 539, 589, 635; APPLIED §8.2, tr. 130.
- **HP18 · Phương pháp nghiên cứu và dự án tổng hợp**. PFG ch. 1, tr. 14; CGR §2.1, ch. 5 hoặc 8 theo đề tài. Đọc mở rộng thực vật: GE ch. 1, tr. 1–4; PLANT ch. 10–11, tr. 204, 224. Buffalo, ch. 12, tr. 395. Holmes & Huber, ch. 13.

## Dữ liệu và công cụ

Trong mục Experimental Data, tra phương pháp tinh thể học tia X và độ phân giải 1,5 Å. Trong 3D View, chọn chuỗi A và xem hai residue 3 và 46. ca.tsv lưu tọa độ Cα chuỗi A trích ngày 28/11/2026 từ tệp PDB chính thức.

- [RCSB Protein Data Bank · 1CRN](https://www.rcsb.org/structure/1CRN)
- [Tệp tọa độ gốc 1CRN](https://files.rcsb.org/download/1CRN.pdb)

Phân tích chạy ngoại tuyến bằng Python 3 và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install matplotlib`. Notebook DA12.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Đối chiếu tọa độ

Kiểm 46 mã vị trí từ 1 đến 46 trong ca.tsv. So một hàng với dòng ATOM có tên nguyên tử CA của chuỗi A. Phân biệt CA trong trường tên nguyên tử với mã ký hiệu ion calcium.

**Mốc đối chiếu.** Mỗi residue chỉ có một hàng. Tệp có ba tọa độ tính bằng Å cho mỗi hàng.

### 2. Xác định tập cặp đủ điều kiện

Chỉ xét i<j và j−i≥5. Từ 46 vị trí, số cặp theo từng khoảng cách d là 46−d. Cộng từ d=5 đến 45 để kiểm số cặp trước lọc khoảng cách.

**Mốc đối chiếu.** Có 861 cặp đủ điều kiện. Ma trận đối xứng có thể hiện hai chấm cho mỗi cặp.

### 3. Dựng bản đồ tiếp xúc

Dùng khoảng cách Euclid cho các cặp, giữ d≤8 Å. Khoanh cặp có độ cách xa nhất trên chuỗi; tìm hai chấm đối xứng tương ứng trên hình.

**Mốc đối chiếu.** Cặp 3–46 cách 43 vị trí nhưng chỉ cách 6,148 Å theo Cα. Bản đồ có 67 cặp duy nhất đạt ngưỡng.

### 4. Phản biện lựa chọn ngưỡng

So ba ngưỡng 6, 8 và 10 Å trên cùng tập 861 cặp. Xem lại cấu trúc 3D một cặp mới xuất hiện. Viết chú thích nêu đơn vị, đại diện nguyên tử và bộ lọc dọc chuỗi.

**Mốc đối chiếu.** Số cặp phải tăng không giảm, lần lượt 23, 67, 180. Một tiếp xúc hình học không tự xác lập liên kết hóa học.

## Kết quả mẫu

Trong 861 cặp có |j−i|≥5, có 23 / 67 / 180 cặp nằm trong ngưỡng 6 / 8 / 10 Å. Ở 8 Å, cặp 3–46 có khoảng cách theo chuỗi lớn nhất (43 vị trí) và khoảng cách không gian 6,148 Å.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Một cấu trúc tinh thể là ảnh chụp trong điều kiện đo. Khoảng cách giữa hai Cα không xác định năng lượng liên kết, động học hoặc chức năng. Độ phân giải của dữ liệu không đồng nghĩa với sai số của từng khoảng cách.

**Phản biện độc lập.** Lặp với điều kiện j−i≥10. Dự báo số cặp đủ điều kiện từ tổng 46−d rồi kiểm bằng code. So cả số tuyệt đối và tỷ lệ nhằm tránh đổi mẫu số ngầm.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Truy đúng bản ghi, chuỗi, nguyên tử và đơn vị | 20 |
| Kiểm số cặp bằng công thức độc lập | 30 |
| Vẽ ma trận, tìm cặp cụ thể, so ba ngưỡng | 30 |
| Diễn giải hình học và giới hạn cấu trúc | 20 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

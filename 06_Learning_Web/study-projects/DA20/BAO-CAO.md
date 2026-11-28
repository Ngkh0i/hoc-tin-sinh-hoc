# DA20 · Chồng khít cấu trúc crambin và phát hiện độ lệch cục bộ

## Tóm tắt

Lấy 46 tọa độ Cα ở cấu trúc tinh thể 1CRN, tạo một bản quay-dịch và một bản thêm độ dời ở điểm cuối. Cả hai phép so dùng cùng thứ tự nguyên tử và cùng khung tọa độ sau khi khớp.

## Câu hỏi và giả thuyết

**Câu hỏi.** Sau khi loại phép quay và tịnh tiến, một điểm sai lệch 4 Å ảnh hưởng RMSD toàn chuỗi đến đâu?

**Giả thuyết kiểm tra.** Quay-dịch đơn thuần cho RMSD xấp xỉ 0 sau khớp. Độ lệch điểm cuối còn thấy rõ khi vẽ theo từng vị trí.

## Kiến thức nền và điểm đọc

**Cα.** Nguyên tử carbon alpha được lấy làm một đại diện cho mỗi acid amin. Tương ứng chỉ số dư lượng trước khi tính. Học phần nền: HP35.

**Chồng khít cứng.** Đặt hai trọng tâm về gốc rồi tìm một phép quay chung tối thiểu hóa tổng bình phương khoảng cách; không co giãn hoặc phản xạ. Học phần nền: HP35.

**RMSD.** Căn của trung bình các bình phương khoảng cách sau khớp, cùng đơn vị Å với tọa độ. Học phần nền: HP35.

- **HP35 · Chồng tọa độ và đọc RMSD**. 

## Dữ liệu và công cụ

Pevsner, Bioinformatics and Functional Genomics, chương 13, trang PDF 647, 651–652 về so cấu trúc. 46 hàng TSV là tọa độ Cα chuỗi A của bản ghi tinh thể 1CRN, đơn vị Å. Bản quay, tịnh tiến và độ lệch điểm 46 do khóa học tạo; không phải hai cấu trạng thực nghiệm.

- [RCSB PDB · 1CRN, crambin](https://www.rcsb.org/structure/1CRN)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA20.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Chọn nguyên tử

Kiểm cột residue và aa theo chuỗi A. Tạo bản quay vuông góc rồi tịnh tiến (+12,−7,+3) Å.

**Mốc đối chiếu.** 46 vị trí có 46 ID phân biệt. Dời toàn bộ một điểm (x,y,z) theo vectơ (0,0,4) có độ dài √16=4 Å.

### 2. So trước và sau khớp

Tính trọng tâm cho mỗi đám điểm. Dùng SVD của ma trận tích chéo để khôi phục phép quay, buộc định thức +1.

**Mốc đối chiếu.** Bản chỉ quay-dịch cho RMSD thô ≈31,2362 Å. Sau khi khớp, RMSD bằng 0 ở mức làm tròn 6 chữ số.

### 3. Thêm độ lệch cục bộ

Dời riêng vị trí 46 rồi fit lại toàn bộ. Nếu giữ nguyên phép quay đúng ban đầu, RMSD dự báo bằng 4/√46.

**Mốc đối chiếu.** Khoảng 0,590 Å trước tối ưu bổ sung. Sau fit lại được 0,578666 Å, hơi thấp hơn nhờ các vị trí cùng điều chỉnh.

### 4. Tách chỉ số toàn cục và cục bộ

Đọc đường dư lượng thay vì chỉ nhìn RMSD. Bỏ cả cặp điểm 46 trước khi khớp và tính lại.

**Mốc đối chiếu.** Đỉnh ở 46 cao 3,85161 Å, còn fit trên 45 vị trí cho RMSD 0 khi làm tròn.

## Kết quả mẫu

RMSD toàn cấu trúc 0,578666 Å cùng tồn tại với độ lệch cục bộ tới 3,85161 Å. Hai đường trong hình tách phép quay thuần và phép quay kèm biến dạng.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Mô hình duy nhất, phép tác động nhân tạo và một nguyên tử mỗi dư lượng không xác nhận chuyển động thực của crambin. Việc chọn tập nguyên tử làm thay đổi RMSD.

**Phản biện độc lập.** Đổi SHIFT từ 4 thành 2 Å, dự đoán chiều cao và RMSD. Vẽ lại và giải thích sao vị trí còn lại cũng có sai số nhỏ dù không bị dời riêng.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Truy mã PDB, chuỗi, đơn vị Å | 20 |
| Giải 4/√46 và thao tác khớp | 30 |
| Đọc đỉnh 46 cạnh RMSD | 25 |
| Thử độ dời mới và bàn luận | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **residue, aa, x, y, z**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

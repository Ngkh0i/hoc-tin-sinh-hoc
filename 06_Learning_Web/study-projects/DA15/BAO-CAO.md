# DA15 · Từ bốn đoạn rbcL đến cây UPGMA có thước đo

## Tóm tắt

Dùng cùng 300 vị trí đầu CDS rbcL lục lạp, dựng ma trận p-distance, cây UPGMA và phép kiểm ba lá. Tra cứu từng accession để hiểu lá trên cây biểu diễn bản ghi nào.

## Câu hỏi và giả thuyết

**Câu hỏi.** Cặp lá nào ghép trước và dữ liệu phù hợp giả định đồng hồ đến đâu?

**Giả thuyết kiểm tra.** Hai bản ghi gần nhất cho nút thấp nhất, song ba khoảng cách trong mỗi bộ ba có thể lệch mô hình đồng hồ.

## Kiến thức nền và điểm đọc

**p-distance.** Tỷ lệ vị trí khác giữa hai đoạn tương đồng trên các cột so được. Học phần nền: HP24.

**UPGMA.** Khoảng cách cụm bằng trung bình trên mọi cặp lá thuộc hai cụm. Chiều cao nút mới bằng một nửa khoảng cách ghép. Học phần nền: HP24.

**Siêu metric.** Ở mỗi bộ ba, hai khoảng cách lớn nhất bằng nhau nếu cây đồng hồ biểu diễn chính xác dữ liệu. Học phần nền: HP24.

- **HP24 · Từ ma trận khoảng cách đến cây UPGMA**. 

## Dữ liệu và công cụ

BA2 chương 7, trang PDF 46, 48–50 hướng dẫn UPGMA. Dữ liệu thực trích từ CDS rbcL của bốn bản ghi RefSeq. TSV ghi mã phiên bản, loài, miền tọa độ CDS trên bản ghi, chiều mạch, 300 base đầu theo chiều đọc. Mẫu dạy phân cụm do khóa học thiết kế.

- [NCBI RefSeq · lục lạp Arabidopsis](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1)
- [RefSeq NC_040849.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_040849.1)
- [RefSeq NC_001320.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1)
- [RefSeq NC_001666.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2)

Phân tích chạy ngoại tuyến bằng Python 3, NumPy và Matplotlib. Giải nén ZIP, mở terminal ở thư mục có `analyze.py`, chạy `python analyze.py` rồi mở `ket-qua/ket-qua.png` và `ket-qua/ket-qua.json`. Nếu môi trường Python cá nhân thiếu Matplotlib, cài bằng `python -m pip install numpy matplotlib`. Notebook DA15.ipynb có cùng phép tính và dữ liệu đi kèm ngay trong notebook để dùng độc lập trên Google Colab. Trên Colab chọn **Runtime → Run all**; để sửa, lưu một bản sao vào Drive của bạn.

## Phương pháp và ví dụ giải

![Các bước phân tích](quy-trinh.png)

### 1. Kiểm cột tương đồng

Tra accession có hậu tố phiên bản, đối chiếu trường organism. Xác nhận 4 đoạn rbcL dài 300 đều không có gap.

**Mốc đối chiếu.** Bốn loài cho 4 × 3 / 2 = 6 cặp khác nhau. Mỗi loài góp mặt trong ba cặp, nên các khoảng cách dùng chung trình tự. Đường chéo bằng 0 vì mỗi chuỗi được so với chính nó.

### 2. Tính khoảng cách

So NC_000932.1 và NC_040849.1 theo từng cột. Chia số ký tự khác cho 300, bỏ việc đếm hai lần khoảng cách đối xứng.

**Mốc đối chiếu.** 6/300=0,0200. Đây là cặp ghép đầu, chiều cao nút mới là 0,0100.

### 3. Ghép theo số lá

Sau khi ghép, tính khoảng cách giữa hai cụm bằng tổng mọi khoảng cách chéo chia số cặp. Hai cụm hai lá có bốn số hạng.

**Mốc đối chiếu.** Nút thứ hai ở 0,053333/2≈0,026667. Nút gốc ở 0,119167/2≈0,059583.

### 4. Thử giả định đồng hồ

Lập bốn bộ ba. Sắp ba khoảng cách mỗi bộ rồi lấy hiệu giữa hai số lớn nhất; so hiệu lớn nhất với 0.

**Mốc đối chiếu.** Mức chênh tối đa 0,01, tương đương ba vị trí trên 300. Trục đứng biểu diễn p/2.

## Kết quả mẫu

Hai cặp NC_000932.1–NC_040849.1 và NC_001320.1–NC_001666.2 tạo hai cụm đầu. Ở lượt chuẩn không có hòa khi chọn cặp gần nhất.

![Kết quả tính từ dữ liệu trong gói](ket-qua.png)

## Bàn luận

Một đoạn ngắn trên lục lạp có lịch sử riêng. Chênh siêu metric và chọn miền trình tự là các nguồn giới hạn khi diễn giải cây.

**Phản biện độc lập.** Đổi LENGTH thành 60. Kiểm số lượt hòa, chiều cao gốc và độ lệch siêu metric. So với kiểm bootstrap cột của DA09.

## Bài nộp dạng tiểu luận

1. Viết tóm tắt 120–180 từ gồm câu hỏi, nguồn dữ liệu, phép đối chứng và ít nhất một số đo có đơn vị.
2. Minh bạch đầu vào. Ghi tên tệp, nguồn, loại dữ liệu, một dòng đã tự đối chiếu và điều kiện loại bỏ. Đưa một phép tính tay vào phần phương pháp.
3. Trình bày hình kết quả chính cạnh bảng kết quả độ nhạy. Chú thích từng hình phải nêu đại lượng, đơn vị, mẫu số và điều kiện đang giữ cố định. Nộp cả notebook đã chạy có hình.
4. Viết bàn luận 180–300 từ. Trả lời phản biện của đồ án bằng một lần đổi đầu vào hoặc tiêu chí. Kèm chênh lệch so với mốc, một giới hạn và loại dữ liệu tiếp theo cần thu.
5. Tách kết quả do bạn trực tiếp chạy khỏi kết quả mẫu. Ghi phiên bản Python, gói vẽ, tham số thay đổi và một lệnh để người khác tái lập.

| Tiêu chí chấm | Điểm |
| --- | ---: |
| Truy xuất đúng accession và chiều đọc | 20 |
| Tính 6/300 và chiều cao nút | 30 |
| Kiểm công thức cập nhật cụm | 25 |
| Giải thích phép thử 60 cột và giới hạn cây | 25 |

Đủ nền sang dự án tiếp theo khi đạt ít nhất 80/100, tính lại được ví dụ bằng tay và giải thích được vì sao phép thử độ nhạy thay đổi hoặc giữ kết luận. Nếu chưa đạt, làm lại bước có mốc đối chiếu sai, rồi thử một biến đổi chưa dùng.

## Đọc lại dữ liệu và mã

Tệp `du-lieu.tsv` phân cột bằng tab. Hàng tiêu đề theo thứ tự **name, organism, start_1, end_1, strand, sequence**. Mở `analyze.py` để xem cùng bốn khối tính như trong notebook. `moc-ket-qua.json` chứa kết quả chuẩn lúc chưa đổi tham số.

# Học thử HP19–HP45 và tự làm DA13–DA24

Ba tác nhân đóng vai người mới đã giải 27 câu tính tay trên dữ kiện khác ví dụ mẫu và tự làm 12 đồ án. Tất cả 27 câu khớp đáp án độc lập. Điều phối kiểm thêm 62 mục của 12 bài nộp với mốc số trong ZIP gốc, gồm các tập gene, đoạn căn chỉnh, ma trận nhầm lẫn và khoảng ước lượng. Một mục có thể chứa cả bảng hoặc nhiều giá trị. Dung sai tuyệt đối 0,000055 cho phép đối chiếu số đã làm tròn trong ZIP.

## Cách tổ chức phép thử

Các nhóm học theo thứ tự của lịch tăng cường. HP01–HP18 đã có biên bản riêng. HP19 nằm giữa tuần 5 và HP45 kết thúc tuần 12. Mỗi nhóm nhận phần giới thiệu khái niệm, câu hỏi, quy ước tính và bảng TSV trích nguyên byte từ ZIP người học. Nhóm lưu dự đoán, viết mã riêng, xuất hình, đổi ít nhất một điều kiện trên mỗi đồ án và khóa bài nộp bằng SHA-256. Sau đó nhóm mới mở mã mẫu, hình chuẩn và mốc trong ZIP, đọc lại bài đầy đủ và chạy notebook trong kernel Jupyter. Ba nhóm cùng bao phủ 39 notebook gốc trong lượt học này.

Đề và bảng dữ liệu cũ có vài gợi ý ngoài ý muốn. Đặc biệt, tiêu đề DA22 cho biết trước hướng tương quan và bảng DA21 có nhãn thật của họ C. Mã chọn ngưỡng của nhóm B chỉ dùng họ A+B. Lượt thử chứng minh khả năng tự dựng lại phép phân tích theo quy ước đã cho. Thời lượng học, khả năng tự nhớ lại sau một tuần và mức tiến bộ của người thật vẫn cần quan sát trong một khóa thực tế.

## Lịch đã đi qua

| Tuần của toàn khóa | HP được thử | Đồ án đã khóa | Phép thử chuyển kiến thức |
|---|---|---|---|
| 5 | HP19–HP20 | Đồ án phần trước | Từ vị trí hạt suy ra vị trí ứng viên, rồi tính một điểm log tỷ số theo nền. |
| 6 | HP21–HP24 | DA13 | Giữ hai cạnh trùng trong đồ thị và tách điểm căn chỉnh khỏi độ phủ. |
| 7 | HP25–HP28 | DA14–DA15 | Đổi giá gap, cắt cửa sổ rbcL và tính phân vị có nội suy trên bảng ngắn. |
| 8 | HP29–HP32 | DA16–DA18 | Bootstrap theo người, thay họ kiểm định và theo một gene có số đếm bằng 0 qua hai phép chuẩn hóa. |
| 9 | HP33–HP35 | DA19–DA20 | Liệt kê đường đi theo nhãn và fit lại tọa độ sau khi bỏ một residue. |
| 10 | HP36–HP39 | DA21 | Chốt ngưỡng theo họ, so Brier với balanced accuracy và tìm biên làm đổi cặp ghép. |
| 11 | HP40–HP42 | DA22 | Ghép theo mã mẫu, đổi thứ tự hàng và bảo toàn các nút cô lập trong đồ thị. |
| 12 | HP43–HP45 | DA23–DA24 | Bỏ lần lượt từng cây hoặc từng đoàn hệ, giữ đúng đơn vị độc lập. |

## Số liệu sau khi mở mốc

Bảng có kết quả của các bài tập. Người đang học lần đầu có thể bắt đầu từ [xưởng tự làm trên web](https://ngkh0i.github.io/hoc-tin-sinh-hoc/06_Learning_Web/index.html#projects) và quay lại sau.

| Đồ án | Kết quả độc lập được kiểm lại | Thay đổi nhóm đã tự thử hoặc điểm cần giải thích |
|---|---|---|
| DA13 | Cửa sổ ACA đạt 2,9069 bit ở nền đều và 4,8727 bit ở nền giàu GC. | Cho hai nền bằng nhau làm mọi chênh lệch điểm về 0. |
| DA14 | Hit1 có điểm toàn cục 0, phủ 100%. Đoạn cục bộ có điểm 8, phủ 50%. | Đếm tọa độ query trong đoạn truy ngược, kể cả base đối diện một gap trên target. |
| DA15 | Cặp đầu cách nhau 6/300, độ cao gốc 0,059583, độ lệch siêu metric lớn nhất 0,01. | Dùng 150 cột đầu làm thay đổi cặp được ghép đầu tiên. |
| DA16 | 256 lượt rút có thứ tự cho trung bình −0,46284 và khoảng 95% [−0,54476; −0,38359]. | Bỏ một donor còn 27 lượt. Ghi quy tắc phân vị trước khi đối chiếu. |
| DA17 | Ba gene qua ngưỡng ở họ core, một gene qua ngưỡng ở họ đầy đủ. | Quyết định theo p điều chỉnh trước khi làm tròn. |
| DA18 | Tổng hai thư viện 200 và 1.010. Hệ số trung vị xấp xỉ 0,707107 và 1,414214. | Gene g6 có số đếm ở B, mẫu số A bằng 0. Bài tự làm ghi hai tỷ số thiếu, mốc cũ bỏ hai ô. Bản mới giữ rõ giá trị null. |
| DA19 | Tám đường có nhãn và bốn lớp khi coi I/L là tương đương. | Bỏ đỉnh 128 để theo dấu các đường còn lại. |
| DA20 | 46 cặp tọa độ. Dịch điểm cuối rồi fit lại cho RMSD 0,578666 Å, residue 46 lệch nhiều nhất. | Giảm độ dịch từ 4 Å xuống 2 Å cho RMSD 0,289322 Å. |
| DA21 | Ngưỡng 0,5 cho TP=3, FP=2, FN=0, TN=1 trên C, balanced accuracy 2/3 và Brier 0,210783. | Đổi xác suất ở cùng ngưỡng làm Brier và cấu trúc lỗi thay đổi trong khi balanced accuracy có thể giữ nguyên. |
| DA22 | Tám cặp. Pearson gộp 0,909524, sau tâm hóa trong nhóm −0,9. | Đổi thứ tự bảng protein bảo toàn phép ghép theo ID. Ghép theo thứ tự hàng cho kết quả khác. |
| DA23 | 12 cây, 24 lá, hiệu tương tác 4 cm. Miền bỏ từng cây là [3; 5] cm. | Tăng số lá của một cây làm thay đổi phép gộp theo lá dù hiệu theo cây vẫn giữ nguyên. |
| DA24 | Hiệu gộp 0,222222 cm, SE 0,333333 cm, khoảng 95% [−0,431111; 0,875556] cm và Q=11,555556. | Bỏ A cho hiệu −0,4 cm, bỏ B cho 0 cm, bỏ C cho 1,2 cm. Cần đọc các hướng riêng cùng với con số gộp. |

## Những thay đổi người học sẽ gặp

- Ở HP32, thử nhập A,A,G,G,−. Mã nhận dấu gap khi sao chép từ bài, cho độ phủ 4/5 và entropy 1 bit. HP34 giải thích trường hợp thiếu đỉnh đầu. HP37 xử lý họ chỉ có một lớp và vẫn giữ các số đếm của ma trận nhầm lẫn.
- Trước DA20, HP35 có ví dụ Kabsch với sáu cặp tọa độ, hình ba bước và ô Colab riêng. Khi bỏ một điểm, giữ phép khớp cũ cho RMSD 1/6 Å. Khớp lại năm cặp cho 0 Å.
- HP39 yêu cầu tìm **khoảng** hệ số cho cặp gần nhất duy nhất, với cận trên 1/8 và hai cặp hòa tại biên. HP41 trỏ đúng các trang PDF 416–419 của Akalin cho ví dụ ma trận nhiều lớp có mã mẫu.
- DA17 quyết định tại ngưỡng FDR trên độ chính xác đầy đủ. DA18 phân biệt số đếm đã chuẩn hóa của g6 với tỷ số B/A của g6. Hai ZIP học viên đã được dựng lại và chạy lại trên Google Colab. Hai ảnh đầu ra đều khớp từng pixel với ảnh chuẩn trong gói.
- Hai mươi bài tính bắc cầu có hình tự vẽ, câu hỏi, lời giải mở theo yêu cầu và mẹo tự kiểm. Các hình bắc cầu nằm cạnh đúng HP hoặc trong phần đối chiếu của DA. Mười hai sơ đồ đầu vào riêng trên kệ tự làm chỉ giới thiệu dữ liệu, phép tính và thử nghiệm cần thực hiện.
- Mười hai notebook tự làm đã chạy 74 ô mã trên Google Colab CPU từ đúng ZIP học viên. 48 trường hợp đã kiểm gồm lần chạy mặc định, bài thiếu trường, bài khớp toàn bộ và bài có lỗi phụ dù số đại diện đúng. Bản nộp JSON lưu đủ các kết quả yêu cầu trước khi đọc mốc. [Biên nhận 12 notebook tự làm](https://github.com/Ngkh0i/hoc-tin-sinh-hoc/blob/main/07_Research_Projects/Kiem-dinh-Colab/DA13-DA24-tu-lam-Colab.json)
- Mỗi đồ án có một notebook tự làm. Notebook đọc đúng bảng từ gói tải về. Với DA21, phải chốt ngưỡng trên A+B trước khi mở bảng C trong luồng hướng dẫn. Nếu mở TSV gốc bằng tay, người học vẫn có thể nhìn thấy nhãn của cả ba họ.

## Bốn nhánh nên học sâu hơn

Ưu tiên đọc CIGAR và chuyển SAM sang khoảng BED trước HP28, rồi nối chuẩn hóa RNA-seq với mô hình số đếm ghép cặp sau HP25 và HP29. Người học thiên về thuật toán có thể thêm mảng hậu tố và biến đổi Burrows–Wheeler sau HP19. Khi đọc các nghiên cứu thực vật, nên luyện chọn mẫu số và đơn vị độc lập theo đúng câu hỏi trước DA23. [Điểm đọc trong sách, bài tính tay và sản phẩm của bốn nhánh](https://github.com/Ngkh0i/hoc-tin-sinh-hoc/blob/main/MO-RONG-TU-SACH.md)

## Dấu vết kiểm tra

Bài nộp đầu tiên của nhóm A, B và C có tiền tố SHA-256 lần lượt là `36dda98c6719`, `54f7abd32b10` và `313f23e2e591`. Báo cáo đối chiếu giữ nguyên dấu vân tay đầy đủ và tên các đại lượng đã kiểm. [Đối chiếu trên bài nộp khóa](https://github.com/Ngkh0i/hoc-tin-sinh-hoc/blob/main/07_Research_Projects/Kiem-dinh-Colab/hoc-thu-HP19-45.json) · [Kiểm định các bộ notebook và ZIP](https://github.com/Ngkh0i/hoc-tin-sinh-hoc/blob/main/KIEM-DINH.md)

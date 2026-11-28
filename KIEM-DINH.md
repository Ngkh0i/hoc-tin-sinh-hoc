# Kiểm định trên Google Colab CPU

Lượt kiểm định ngày 28/11/2026 chạy 36 ô mã trong sáu notebook từ năm gói phát hành. 128 hàng dữ liệu, 24 hàng ghép cặp bổ sung và 16 hình giải mã đều khớp bản đối chiếu. ĐA04 gồm thêm notebook nghiên cứu bốn cặp thư viện RNA-seq.

| Mã | Số hàng độ nhạy | Kết quả đối chiếu | SHA256 của ZIP |
|---|---:|---|---|
| DA01 | 8 | CDS AP1 dài 771 và 705 nt. | d60c2d63fc8e3ee06820866387328df5e79146a470e48ceb0036a276c24d8afb |
| DA02 | 60 | Ở 300 nt, cặp gần nhất NC_000932.1 × NC_040849.1 lệch 6 cột. | 79b43f61f28dc600b49ddf5d9a82e18b869bd60c8a52f79b67fb76c7e22a43aa |
| DA03 | 12 | Phát hiện dương 2/3 trên vị trí gọi được và 2/4 trên mọi vị trí dương. | 753b99554120ad27897bb8a857f503889ea4948ceffd53d644c88ad61f9c5456 |
| DA04 | 30 | ENSG00000000003 giảm ở 4/4 cặp; chênh lệch trung bình -10.605331 CPM. | 64ddac6516832a8a327e255254eb412e815f9f1dfc233a53db64e2d116c3fd92 |
| DA05 | 18 | PF00127 ở 30 Å², quy tắc kỵ nước dự đoán đúng 75/99 residue. | e69eb5c2cab3cbb8cc1dd8b804f98e601fbe19f75d8f5a1958e5dacd3adcab92 |

ĐA04 còn chạy kiểm định R trên 63.677 gene × 8 thư viện, xác nhận 4.028 gene có p hiệu chỉnh dưới 0,05. Mã nguồn R, bảng sáu gene và hướng dẫn Bioconductor nằm trong thư mục đồ án. [Nguồn R của ĐA04](07_Research_Projects/airway/phan-tich-deseq2.R) · [Đối chiếu từng hình và từng gói](07_Research_Projects/Kiem-dinh-Colab/doi-chieu-phat-hanh.json)

## Chạy lại qua terminal

Trên Linux hoặc WSL, dùng Colab CLI đã đăng nhập. Trong thư mục `06_Learning_Web`, chọn tên ZIP đầu ra mới. Khi so hình trên máy, Python cần Pillow. Bước so sánh dùng cả SHA256 của gói và pixel RGBA của hình.

```bash
python3 chay_5_goi_colab.py --colab colab --auth adc --output ../ket-qua-cua-toi.zip
python3 doi_chieu_colab.py ../ket-qua-cua-toi.zip --require-colab
```

Lượt mặc định trên CPU chạy đủ các notebook và ghi trạng thái các thư viện R. Để cài môi trường R trên Colab, xem [hướng dẫn của ĐA04](07_Research_Projects/airway/RNAseq-DESeq2.md). [Colab CLI của Google](https://github.com/googlecolab/google-colab-cli)

## Chạy trực tiếp từ liên kết Colab công khai

Ở [phiên bản đã kiểm](https://github.com/Ngkh0i/hoc-tin-sinh-hoc/tree/a02d1900496dbb56cfefe1299a8b2c4d8c2eb15e), Google Colab đã chạy 35 ô từ 5 notebook đồ án. Mỗi notebook tải ZIP công khai, xác minh SHA256, chạy sáu ô thực hành và xuất hình. [Xem dấu vân tay từng notebook, ZIP và hình](colab/kiem-dinh.json)

## Notebook ngắn của 18 học phần

Đã chạy 72 ô mã trên Google Colab CPU, kiểm bảng đầu ra và hai tình huống mỗi học phần. [Biên bản HP01–HP18](colab/kiem-dinh-HP01-HP18.json)

## Năm notebook hướng dẫn từng bước

DA01–DA05 có thêm 30 ô mã đã chạy trên Colab, với đầu ra đối chiếu từ ZIP và hình SVG đối chiếu từ web. [Biên bản năm hướng dẫn](colab/kiem-dinh-5-huong-dan.json)

## Bảy đồ án mở rộng

Đã chạy 35 ô mã từ bảy ZIP DA06–DA12 trên Google Colab CPU. Bảng JSON, kích thước hình và dữ liệu RGB đã được đối chiếu với bản trong ZIP. [Kết quả từng đồ án](07_Research_Projects/Kiem-dinh-Colab/DA06-DA12-Colab.json)

[Học thử HP19–HP45 và tự làm DA13–DA24](HOC-THU-CHUYEN-SAU.md) · [Bốn nhánh học sâu từ sách](MO-RONG-TU-SACH.md)

## Học thử và tái lập

[Biên bản HP01–HP18 và mười hai đồ án đầu](HOC-THU.md)

Notebook học phần · 45 tệp, 208 ô mã đã chạy trên Colab. [Dấu vân tay và kết quả theo mã](07_Research_Projects/Kiem-dinh-Colab/HP01-HP45-Colab.json)

ZIP đồ án chuyên sâu · 12 tệp, 60 ô mã đã chạy trên Colab. [Dấu vân tay và kết quả theo mã](07_Research_Projects/Kiem-dinh-Colab/DA13-DA24-Colab.json)

## Thực hành trực tiếp bằng dữ liệu trong sổ

24 sổ tự làm và 24 sổ mẫu chạy trên máy chủ Colab. Đầu vào được nhúng trong mã. [Kiểm 24 sổ tự làm](colab/kiem-dinh-xuong-du-lieu-trong-ram.json) · [Kiểm 24 sổ mẫu](07_Research_Projects/Kiem-dinh-Colab/DA01-DA24-du-lieu-nhung-Colab.json). Các lần kiểm ZIP bên trên dành cho gói học ngoại tuyến.

Đã chạy đủ bốn ô R của sổ airway trên Colab và đối chiếu cả 509.416 số đếm nhúng với nguồn Bioconductor. [Biên nhận sổ R](colab/kiem-dinh-airway-trong-ram.json).

## Tự làm từ ZIP trên Colab

Đã chạy 12 sổ tự làm từ đúng ZIP người học, kiểm lần chạy chưa mở mốc, bài thiếu trường, bài khớp và bài sai một trường phụ. [Biên nhận theo đồ án](07_Research_Projects/Kiem-dinh-Colab/DA13-DA24-tu-lam-Colab.json)

## Đọc cùng Computational Genomics with R

Ba notebook đã chạy trong các kernel R độc lập trên Google Colab. [Kết quả và dấu vân tay hình theo bài](07_Research_Projects/Kiem-dinh-Colab/Colab-CGR01-CGR03.json)

## Lời giải tự luyện

Google Colab đã chạy 393 ô trong 24 notebook Python của đợt bổ sung lời giải. Các ô xuất 46 hình. [Biên nhận và SHA-256 cho từng notebook](colab/kiem-dinh-tu-luyen.json). Ba notebook R được kiểm riêng ở mục trên.

## Hiểu ý nghĩa trước khi làm đồ án

24 ví dụ chuyển giao của DA01–DA24 đã chạy trong phiên Google Colab sạch. [Kiểm định sổ mở đầu đồ án](colab/kiem-dinh-hieu-y-nghia.json)

## Chương trình 24 chương

240 ô thực hành trong 24 notebook đã chạy trên Google Colab, gồm 40 ô R và 200 ô Python. [Xem biên nhận và SHA-256](colab/kiem-dinh-chuong-trinh-240.json).

## Học thử trước khi mở lời giải

Ba agent tự làm 240 bài theo ba nhóm liên tiếp. Mỗi nhóm lưu lập luận cho 80 bài trước khi mở lời giải, rồi đối chiếu từng bài. Đợt rà soát đã thêm hình và các bước giải thích ở 82 học phần. [Thử đọc bảng trọng số ở TS028](https://ngkh0i.github.io/hoc-tin-sinh-hoc/06_Learning_Web/index.html#chuong-trinh/C03/08) · [Xem cách chấm căn chỉnh ở TS042](https://ngkh0i.github.io/hoc-tin-sinh-hoc/06_Learning_Web/index.html#chuong-trinh/C05/02). Đây là kiểm tra khả năng tự theo bài bằng agent; thời gian học và khả năng nhớ sau 12 tuần cần đánh giá riêng với học viên.

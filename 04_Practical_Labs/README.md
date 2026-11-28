# Từ một tệp FASTA đến bảng có thể kiểm tra

**Notebook theo học phần.** [Mở ba buổi FASTA trực tiếp trên Colab](https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/colab/Ba-buoi-thuc-hanh.ipynb). Mỗi ô đã có dữ liệu để đếm bản ghi, tính GC và thử đếm k-mer. Nếu học theo mã HP, [chọn sổ Colab của học phần](../06_Learning_Web/colab/README.md). HP10 có thêm [script base R](HP10-thong-ke.R) để vẽ sáu điểm dữ liệu và kiểm hiện tượng nhiễu do lô.

**Câu hỏi thực hành.** Một nhóm gửi cho bạn nhiều đoạn DNA trong cùng một tệp. Trước khi so sánh chúng, làm sao biết mỗi dòng kết quả thuộc đoạn nào, đoạn nào còn thiếu dữ liệu và bộ đếm có nối nhầm hai đoạn với nhau?

Ba buổi ngắn dưới đây tạo ra hai sản phẩm dùng lại được ở học phần căn chỉnh trình tự (alignment): bảng kiểm tra chất lượng theo bản ghi và bảng tần số k-mer. Các chuỗi BR/T là ví dụ tự soạn cho tình huống thực vật giả lập. Bản ghi thật ở cuối bài có tên loài, bộ phận tế bào và phiên bản riêng.

<details><summary>Chuẩn bị khi chạy ngoại tuyến bằng Python</summary>

Giải nén, mở thư mục chứa `starter.py`. Trên Windows, gõ `powershell` vào thanh địa chỉ của File Explorer rồi nhấn Enter. Các lệnh bên dưới chạy trong cửa sổ đó. Cần Python 3.8 trở lên, chỉ dùng thư viện chuẩn. Nếu máy nhận lệnh `py` thay cho `python`, dùng `py` ở đầu mỗi lệnh. Mỗi câu lệnh là một lần chạy.

| Đường dẫn | Dùng khi nào |
| --- | --- |
| `data/manifest.tsv` | Xác định nguồn, phiên bản, số bản ghi và SHA-256 của ba tệp dữ liệu |
| `data/practice.fasta` và `data/transfer.fasta` | Thực hành có hướng dẫn và tự kiểm tra trên dữ liệu mới |
| `data/arabidopsis_summary.tsv` | Đối chiếu một thuộc tính của hệ gen lục lạp đã công bố |
| `starter.py` | Điền hai hàm tính toán của mình |
| `common.py` | Bộ đọc FASTA và bộ ghi TSV dùng chung; đã viết sẵn |
| `expected/` | Đáp án bảng cho từng bộ dữ liệu; mở sau khi ghi dự đoán |
| `verify.py` và `solution.py` | Kiểm tra tự động và lời giải tham khảo |

</details>

## M00 · Nhận dữ liệu và lập phiếu nguồn · 20 phút

[Mở ô đếm bản ghi](https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/colab/Ba-buoi-thuc-hanh.ipynb#scrollTo=m00-records) · [Mở ô kiểm dấu vân tay](https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/colab/Ba-buoi-thuc-hanh.ipynb#scrollTo=m00-transfer).

1. Mở `practice.fasta` bằng trình soạn thảo. Đếm số dòng bắt đầu bằng `>`. So sánh với số dòng chứa base. Giải thích vì sao hai con số có thể khác nhau.
2. Mở `manifest.tsv`. TSV dùng dấu tab để ngăn các cột. Tìm dòng `practice.fasta` và tự viết một dòng mô tả gồm tệp, nguồn, phiên bản, số bản ghi. Tìm dòng chứa dữ liệu công khai và chép nguyên mã có phần số sau dấu chấm.
3. Chạy hai lệnh sau. SHA-256 là dấu vân tay của **byte** trong tệp. Nếu hai giá trị khác nhau, hãy kiểm tra xem mình có mở nhầm phiên bản hoặc trình soạn thảo đã đổi kiểu xuống dòng.

```powershell
Get-FileHash -Algorithm SHA256 data/practice.fasta
python verify.py --manifest-only
```

**Điều kiện sang M01.** Chỉ đúng 4 bản ghi trong tệp luyện tập, phân biệt được dữ liệu mô phỏng với dữ liệu công khai, và tìm đúng mã có phiên bản cho lục lạp. Nếu đếm thừa, so lại `>BR01` với hai dòng base ngay phía dưới rồi đếm trên tệp `transfer.fasta`.

## M01 · Từ ký hiệu đến số đo · 35–45 phút

[Mở ô tính GC của BR01](https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/colab/Ba-buoi-thuc-hanh.ipynb#scrollTo=m01-gc) · [Đổi dữ liệu](https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/colab/Ba-buoi-thuc-hanh.ipynb#scrollTo=m01-transfer).

Trong bài này, A, C, G, T là base xác định. N đại diện cho base chưa biết. Chiều dài tính cả N. Mẫu số của **GC% trên các base xác định** bằng tổng số A, C, G, T. Khi mẫu không có base xác định, giá trị báo cáo là `NA`. Hãy ghi quy ước này vào phương pháp vì một công cụ khác có thể chọn mẫu số khác.

| Bản ghi | Lập bảng bằng tay | Kết quả mẫu |
| --- | --- | --- |
| BR01 | Ghép `ACGT` và `NGC` trong **cùng** bản ghi | `ACGTNGC`, dài 7, trong đó có 6 base xác định |
| BR01 | G xuất hiện 2 lần, C xuất hiện 2 lần | GC% = 100 × (2 + 2) / 6 = **66,67%** |
| BR03 | Cả bốn ký hiệu đều là N | Mẫu số bằng 0, ghi `NA` |

**Bài làm.** Dự đoán BR02, BR04 và ghi kết quả ra giấy. Tại `starter.py`, điền hàm `summarize`. Biến `sequence` là chuỗi đã ghép và viết hoa. Có thể bắt đầu bằng `n_count = sequence.count("N")`. Trả về bốn cột như trong docstring; `common.py` thêm ID phía trước. Chạy theo thứ tự:

```powershell
python starter.py qc data/practice.fasta
python verify.py --script starter.py --dataset practice --mode qc
```

**Tự kiểm tra.** Ghi dự đoán cho T01 và T04 trước khi chạy trên bộ mới. Chứng minh với từng dòng rằng `canonical + n_count = length`. Giải thích vì sao BR02 có GC% bằng 0 còn BR03 cho `NA`. Nếu sai mẫu số, tính cả 4/7 và 4/6 cho BR01, diễn giải từng phân số rồi thử lại với `NCCN` (hai base xác định, cả hai là C).

```powershell
python verify.py --script starter.py --dataset transfer --mode qc
```

## M02 · Từ chuỗi đến cửa sổ chồng lấp · 35–45 phút

[Mở ô đếm các cửa sổ chồng lấp](https://colab.research.google.com/github/Ngkh0i/hoc-tin-sinh-hoc/blob/main/colab/Ba-buoi-thuc-hanh.ipynb#scrollTo=m02-overlap).

k-mer là một đoạn liên tiếp dài k. Với một chuỗi tuyến tính dài L, số vị trí bắt đầu là `max(0, L-k+1)`. Ở bài này, mỗi cửa sổ dịch một base, chỉ đọc chiều đã cho, và bỏ từng cửa sổ có N. Giữ nguyên N trong chuỗi khi trượt. Xóa N trước sẽ tạo ra những cặp base kề nhau giả tạo. Mỗi bản ghi có bộ đếm riêng.

| Vị trí đầu trên BR01, đếm từ 1 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Cửa sổ k = 3 | ACG | CGT | GTN | TNG | NGC |
| Được đếm? | Có | Có | Bỏ do N | Bỏ do N | Bỏ do N |

**Bài làm.** Với BR02 = AAAAA, đánh dấu từng vị trí đầu của AAA. Điền hàm `count_kmers` trong `starter.py`. Python đánh chỉ số từ 0. Cú pháp `sequence[i:i+k]` cho cửa sổ bắt đầu tại i. Bảng chỉ xuất các k-mer có số đếm dương, sắp xếp theo từ trong từng bản ghi.

```powershell
python starter.py kmers data/practice.fasta --k 3
python verify.py --script starter.py --dataset practice --mode kmers
python verify.py --script starter.py --dataset transfer
```

**Tự kiểm tra.** Dự đoán kết quả nếu `k=1` và nếu `k=8` trên BR01. Thử đầu vào gồm hai bản ghi ngắn `AC` và `GT`. Với `k=3`, bảng chỉ có dòng tiêu đề. Nếu thuật toán xuất ACG, tìm bước đã ghép hai bản ghi. Nếu BR02 chỉ cho một AAA, quay lại liệt kê vị trí bắt đầu 1, 2, 3 rồi kiểm tra lại trên T02.

**Tình huống lỗi thật.** Tạo **tệp mới** có hai tiêu đề cùng ID, ví dụ `>abc mẫu_1` và `>abc mẫu_2`. Bộ đọc coi trường đầu tiên sau `>` là ID; hai mô tả khác nhau vẫn trùng khóa. Chạy lệnh QC, xác định dòng báo lỗi. Thử thay một base bằng dấu `-`. Trong bộ bài này chỉ ACGTN được nhận. Một tệp sinh học có ký hiệu IUPAC khác cần chính sách xử lý riêng trước khi đưa vào bộ đọc.

## Ứng dụng · Kiểm tra số công bố của lục lạp Arabidopsis · 15 phút

**Đầu vào độc lập.** Mở `data/arabidopsis_summary.tsv` dù đang ngoại tuyến. Bảng ghi mã RefSeq **NC_000932.1**, *Arabidopsis thaliana*, bộ gen lục lạp. GBRAP ghi chiều dài 154.478 bp, số lượng hai loại base G/C cộng lại là 28.496 + 27.570 = 56.066 và số base không xác định bằng 0. Bảng đính kèm là bản tóm tắt số liệu. [Hồ sơ NCBI](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1) · [Bảng thống kê GBRAP, tìm dòng NC_000932.1](https://tacclab.org/gbrap/gbrap_table.php?category=PLANT&organism=Arabidopsis_thaliana)

1. Tự tính GC% đến hai chữ số sau dấu phẩy từ hai cột số. Ghi kết quả vào phiếu học và lý giải vì sao ở chính bản ghi này có thể dùng toàn bộ chiều dài làm mẫu số.
2. Đối chiếu với giá trị 36,2938% ghi trong bảng phụ lục của bài báo. Sai số do làm tròn ở mức hai chữ số là bao nhiêu điểm phần trăm? [Phụ lục S1, hàng *Arabidopsis thaliana* NC_000932.1](https://public-pages-files-2025.frontiersin.org/articles/1074697/file/data_sheet_1.pdf/2)
3. Khi có mạng, có thể mở hồ sơ NCBI, chọn **FASTA**, tải bản ghi đầy đủ về tệp mới `arabidopsis.fasta`, chạy `python starter.py qc arabidopsis.fasta`. Đối chiếu ID có phiên bản, chiều dài và GC% với bảng. Nếu kết quả khác, ghi phạm vi trình tự tải về, mẫu số, độ chính xác và hướng chênh lệch trước khi kết luận. Khi đếm k-mer trên tệp này, bộ đếm trong bài coi chuỗi xuất ra là tuyến tính; muốn xét vùng nối hai đầu của phân tử vòng phải đặt một bài toán khác.

**Giới hạn diễn giải.** GC% nhận diện được khác biệt về thành phần base trong hai tệp. Hai trình tự có thể có GC% bằng nhau mà thứ tự base hoàn toàn khác. Trước M03, tự viết hai chuỗi dài 6 có GC% bằng nhau, cho biết k-mer nào phân biệt được chúng.

## Chốt bài

| Bằng chứng | Điểm | Cách chấm |
| --- | --- | --- |
| Phiếu nguồn | 2 | 1 điểm cho ID/phiên bản, 1 điểm cho số bản ghi và kiểm tra SHA |
| Bảng QC | 3 | 1 điểm cho length và N, 1 điểm cho mẫu số và NA, 1 điểm cho bộ mới đúng |
| Bảng k-mer | 3 | 1 điểm cho chồng lấp, 1 điểm cho bỏ đúng cửa sổ chứa N, 1 điểm cho ranh giới và bộ mới |
| Giải thích | 2 | 1 điểm diễn giải GC% dữ liệu thật, 1 điểm nêu giới hạn và ví dụ hai chuỗi cùng GC% |

**Qua bài** khi đạt ít nhất 8/10, hai bảng của bộ mới đều qua lệnh chấm, tự giải thích được trường hợp toàn N và ranh giới bản ghi. Nếu chưa đạt, chọn đúng một lỗi trong các mục tự kiểm tra, sửa và chạy lại. `python verify.py` chỉ kiểm tra lời giải tham khảo; hãy dùng `--script starter.py` để kiểm tra phần mình viết.

**Ghi vào Obsidian.** Tạo ghi chú gồm ngày, câu hỏi, phiên bản dữ liệu, dự đoán đầu tiên, dòng kết quả sai, lý do sai và ví dụ nhỏ chứng minh đã sửa. Đính kèm lệnh chạy cùng hai bảng tự xuất. Ví dụ, `python starter.py qc data/transfer.fasta --out my-qc.tsv` và `python starter.py kmers data/transfer.fasta --k 3 --out my-k3.tsv` tạo hai tệp mới. Nếu tên đã tồn tại, chọn tên mới để giữ lần chạy trước.

**Đưa vào hồ sơ năng lực khi đã tự làm.** Dùng mã do mình viết, một đầu vào có nguồn được phép dùng, lệnh tái lập, kết quả và phần diễn giải giới hạn. Trong README hãy ghi rõ chỗ dùng bộ đọc được cung cấp và phần tự triển khai. Giữ đáp án luyện tập cùng ghi chú cá nhân ở kho học riêng.

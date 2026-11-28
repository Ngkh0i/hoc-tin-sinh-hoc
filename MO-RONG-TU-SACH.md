# Bốn bài đọc mở rộng từ sách

Chọn mục theo học phần đang học. Mỗi bài có một phép tính ngắn để làm trước khi mở lời giải, một đầu vào mới để tự kiểm và một sản phẩm gợi ý nếu triển khai thành bài thực hành. Các số liệu minh họa dưới đây do khóa học đặt. Số trang PDF đếm từ bìa của bản sách trong thư viện.

[Lời giải và ô Colab cho cả bốn bài đọc](https://ngkh0i.github.io/hoc-tin-sinh-hoc/06_Learning_Web/index.html#doc-sau)

## Sau HP19 · Tìm hai lần xuất hiện của ANA bằng chỉ mục hậu tố

HP19 dùng một đoạn khớp chính xác làm hạt giống rồi kiểm lại vùng ứng viên. Nếu phải tra nhiều hạt giống trên cùng một văn bản, ta có thể sắp xếp các hậu tố một lần. Mọi hậu tố có chung tiền tố sẽ nằm liền nhau trong thứ tự ấy.

**Thử bằng tay.** Cho `BANANA$`, đánh số vị trí từ 0. Dấu `$` chỉ xuất hiện ở cuối và đứng đầu bảng chữ cái khi sắp xếp. Viết bảy hậu tố theo thứ tự từ điển. Ở mỗi hàng, ghi vị trí bắt đầu và ký tự đứng ngay trước hậu tố trong văn bản, quy ước ký tự trước vị trí 0 là `$`. Cột vị trí là mảng hậu tố (SA), cột ký tự là biến đổi Burrows–Wheeler (BWT). `ANA` khớp những hàng nào? Chúng dẫn về đâu trong văn bản?

<details>
<summary>Xem bảng và kiểm bằng tìm ngược</summary>

| Hàng | Hậu tố | SA | BWT |
|---:|---|---:|---|
| 0 | `$` | 6 | A |
| 1 | `A$` | 5 | N |
| 2 | `ANA$` | 3 | N |
| 3 | `ANANA$` | 1 | B |
| 4 | `BANANA$` | 0 | $ |
| 5 | `NA$` | 4 | A |
| 6 | `NANA$` | 2 | A |

BWT là `ANNB$AA`. Hai hàng 2 và 3 bắt đầu bằng `ANA`. Tra SA được 3 và 1, tức hai vị trí **1, 3** theo thứ tự văn bản. Chúng chồng lấp ở vị trí 3.

Có thể kiểm bằng BWT mà không cần so từng hậu tố. Với khoảng hàng nửa mở `[l,r)`, thêm ký tự c vào bên trái sẽ cho hai đầu mới `C(c)+Occ(c,l)` và `C(c)+Occ(c,r)`. C(c) đếm ký tự nhỏ hơn c trong văn bản, Occ(c,k) đếm c trong k ký tự đầu của BWT. Ở đây C(A)=1, C(N)=5. Đọc mẫu từ phải sang trái, các khoảng là `[0,7) → [1,4) → [5,7) → [2,4)`. Bước cuối có Occ(A,5)=1 và Occ(A,7)=3.

</details>

**Tự kiểm.** Thử `NA` và `AA`, rồi quét trực tiếp văn bản để kiểm. Đạt khi trả về hai vị trí 2, 4 cho mẫu đầu và không có vị trí cho mẫu sau. **Sản phẩm thực hành** là bảng SA/BWT và hai cột kết quả đặt cạnh nhau cho cách tìm ngược và quét trực tiếp, kể cả mẫu chồng lấp.

**Đọc tiếp.** Compeau và Pevzner, *Bioinformatics Algorithms*, ấn bản 2, tập II, chương 9, PDF 161–170 về BWT và đối sánh mẫu. [Bài dựng mảng hậu tố](https://rosalind.info/problems/ba9g/) · [Bài tìm ngược bằng BWT](https://rosalind.info/problems/ba9m/)

## Trước HP28 · Một bản ghi SAM phủ những đoạn BED nào?

HP28 tính giao giữa hai lớp vùng BED. Với một read đã căn chỉnh, hai câu hỏi “đặc trưng nằm trong khoảng từ đầu đến cuối bản căn chỉnh?” và “có base của read căn chỉnh lên đặc trưng?” có thể cho đáp án khác nhau.

**Thử bằng tay.** Một bản ghi SAM đã ánh xạ lên `chrToy` có `POS=101` và `CIGAR=2S4M1I3M5N2M`. POS bắt đầu từ 1. Trong ví dụ, S là phần cắt mềm, I là chèn vào read, M dùng cả read và tham chiếu, N bỏ qua một đoạn tham chiếu. Hãy tìm độ dài read, khoảng BED bao toàn bộ bản căn chỉnh và các đoạn có base read căn chỉnh lên tham chiếu. Đặc trưng BED `chrToy 108 111` giao bao nhiêu base với mỗi cách biểu diễn?

<details>
<summary>Xem lời giải và cách dò sai một base</summary>

Read có 2+4+1+3+2=12 base. Trên tham chiếu, bản căn chỉnh đi qua 4+3+5+2=14 base. BED bắt đầu ở 101−1=100 và loại đầu phải, nên khoảng bao là `[100,114)`. Hai cụm M đầu liền nhau trên tham chiếu vì I chỉ dịch con trỏ của read. Hai đoạn có base căn chỉnh là `[100,107)` và `[112,114)`; năm base ở `[107,112)` thuộc N. Đặc trưng `[108,111)` giao khoảng bao 3 base và giao các đoạn M 0 base.

</details>

**Tự kiểm.** Thay `1I` bằng `1D`. D đi qua một base tham chiếu và không dùng base read. Đạt khi tính được độ dài read 11 và khoảng bao `[100,115)`. **Sản phẩm thực hành** là bảng có hai con trỏ sau từng phép CIGAR, một tệp BED cho khoảng bao và một tệp BED cho các đoạn có base căn chỉnh.

**Đọc tiếp.** Vince Buffalo, *Bioinformatics Data Skills*, chương 11, PDF 390 về POS, 393–394 về CIGAR, 401 về mối liên hệ giữa cờ và trường SAM. Xem bảng phép toán tại mục 1.4 của đặc tả SAM và quy ước khoảng nửa mở trong BED. [Đặc tả SAM](https://samtools.github.io/hts-specs/SAMv1.pdf) · [Đặc tả BED](https://samtools.github.io/hts-specs/BEDv1.pdf)

## Sau HP25 và HP29 · Ghép cặp mẫu và đọc độ phân tán RNA-seq

HP25 xác định mẫu nào thuộc cùng đối tượng. HP29 ước hệ số kích thước thư viện. Khi ước ảnh hưởng của điều kiện lên số đếm, ta còn cần biết sự biến thiên quanh giá trị kỳ vọng. Trong mô hình nhị thức âm dùng cho RNA-seq, với trung bình μ và độ phân tán α, phương sai bằng μ + αμ².

**Thử bằng tay.** Một gene giả lập có số đếm dưới đây. Để tính tay, giả sử mọi hệ số kích thước đều bằng 1. Mỗi dòng tế bào có một mẫu ở mỗi điều kiện. Tính ba tỷ số B/A trong từng cặp. Ở cùng μ=20, phương sai dự kiến thay đổi thế nào nếu α tăng từ 0,01 lên 0,10?

| Dòng tế bào | A | B |
|---|---:|---:|
| P1 | 10 | 20 |
| P2 | 40 | 80 |
| P3 | 160 | 320 |

<details>
<summary>Xem lời giải và cách nối sang dữ liệu airway</summary>

Các tỷ số là 20/10=80/40=320/160=2. Mức nền của ba dòng khác nhau, nhưng tỷ số trong từng cặp bằng nhau. Với μ=20, hai phương sai lần lượt là 20+0,01×400=24 và 20+0,10×400=60. Hai α là giả định cho phép tính này. Bảng một gene chưa cho một phép kiểm định đáng tin về ảnh hưởng của B.

Trong bộ `airway` công khai có tám mẫu thuộc bốn dòng tế bào, mỗi dòng có cả hai điều kiện. Để so sánh trong cùng dòng, dùng số đếm thô với thiết kế `~ cell + dex`. Hệ số `dex` biểu diễn thay đổi giữa hai điều kiện sau khi đã tính đến mức nền của từng dòng. DESeq2 ước độ phân tán theo gene và dùng thông tin từ nhiều gene để ổn định ước lượng.

</details>

**Tự kiểm.** Hoán đổi nhãn P1 và P2 chỉ trong cột B. Tổng B vẫn là 420, nhưng tỷ số theo các cặp ghi trên bảng trở thành 8, 0,5 và 2. Đạt khi chỉ được lỗi ghép mẫu dù tổng cột vẫn đúng. **Sản phẩm thực hành** là bảng đối chiếu ID giữa ma trận count và metadata của `airway`, bảng bốn cặp theo `cell × dex`, đồ thị độ phân tán theo trung bình và kết quả của một contrast có ghi chiều so sánh.

**Đọc tiếp.** Bora Uyar viết chương 8 trong *Computational Genomics with R* do Altuna Akalin chủ biên. PDF 287–288 trình bày phương sai, độ phân tán và thiết kế mô hình. PDF 295 dùng đồ thị RLE để xem phân bố mẫu sau chuẩn hóa. [Chương của Uyar](https://compgenomr.github.io/book/08-rna-seq-analysis.html) · [DESeq2, mục mẫu ghép cặp](https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html#can-i-use-deseq2-to-analyze-paired-samples) · [Dữ liệu airway](https://bioconductor.org/packages/release/data/experiment/html/airway.html)

## Trước HP43 và DA23 · Chọn mẫu số khi đọc số liệu cây

Một hàng có thể đại diện cho một quả, còn câu hỏi lại hỏi khối lượng thu được trên mỗi cây. Ghi cả đối tượng và đơn vị trước khi tính trung bình.

**Thử bằng tay.** Trong cùng một kỳ quan sát, cân toàn bộ quả thu được từ hai cây. Cây X có ba quả 20, 30, 40 g. Cây Y có một quả 50 g. Nếu chọn ngẫu nhiên một quả trong cả bốn quả, khối lượng trung bình là bao nhiêu? Nếu hỏi tổng khối lượng quả thu được bình quân trên mỗi cây, mẫu số là gì?

<details>
<summary>Xem lời giải và một cách lấy trung bình khác</summary>

Tổng cân được là 140 g. Chọn đều một quả cho 140/4=35 g/quả. Tổng riêng hai cây là 90 và 50 g, bình quân 140/2=70 g/cây. Nếu chọn đều một cây rồi chọn đều một quả của cây đó, khối lượng kỳ vọng lại là (30+50)/2=40 g/quả. Cách cuối cho hai cây trọng số ngang nhau, kể cả khi số quả khác nhau.

</details>

**Tự kiểm.** Thêm cây Z đã được theo dõi đầy đủ và thu được 0 quả. Bình quân theo cây trở thành 140/3≈46,67 g/cây, còn bình quân của các quả đã cân vẫn là 35 g/quả. Đạt khi phân biệt được cây ghi nhận 0 quả với cây chưa quan sát. **Sản phẩm thực hành** là bảng từng quả có khóa cây, bảng tổng theo cây và một câu xác định mẫu số cho mỗi chỉ tiêu.

**Đọc tiếp.** Alok, Kumar và Shekhawat (chủ biên), chương 10, mục 1.1, PDF 213 đặt năng suất trong bối cảnh nhiều tính trạng. Singh và Dhar (chủ biên), chương 12, bảng 12.1, PDF 136 trình bày khối lượng và các thành phần dinh dưỡng với đơn vị khác nhau. Số cân hai cây ở đây là ví dụ tự tạo. [Sách do Alok và cộng sự chủ biên](https://www.routledge.com/Basics-of-CRISPRCas-Mediated-Plant-Genome-Editing/Alok-Kumar-Shekhawat/p/book/9781003247685) · [Chương 12 trong sách do Singh và Dhar chủ biên](https://doi.org/10.1016/B978-0-12-818140-9.00012-X)

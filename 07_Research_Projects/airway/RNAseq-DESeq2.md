# Từ bốn cặp airway đến hiệu ứng dex bằng DESeq2

**Câu hỏi.** Khi đã xét khác biệt giữa bốn dòng tế bào, mức RNA ước lượng của ENSG00000000003 thay đổi như thế nào sau xử lý dexamethasone? Bài dùng cả ma trận số đếm nguyên trong đối tượng `airway` của Bioconductor, gồm tám thư viện của nghiên cứu GSE52778. Bản rút gọn sáu gene trong thư mục này dùng để kiểm tay giá trị đầu vào. [Dữ liệu airway](https://bioconductor.org/packages/release/data/experiment/html/airway.html) · [Nghiên cứu của Himes và cộng sự](https://doi.org/10.1371/journal.pone.0099665)

## Chạy trên máy có R

Mở R hoặc RStudio, chạy các lệnh sau một lần trong console R. BiocManager chọn kho tương thích với phiên bản R đang dùng. [Hướng dẫn cài Bioconductor](https://bioconductor.org/install/)

~~~r
if (!requireNamespace("BiocManager", quietly = TRUE)) {
    install.packages("BiocManager", repos = "https://cloud.r-project.org")
}
BiocManager::install(c("airway", "DESeq2"), ask = FALSE, update = FALSE)
~~~

Mở terminal tại thư mục chứa bài này. Dùng tên thư mục đầu ra mới cho mỗi lần chạy để so các phiên.

~~~sh
Rscript phan-tich-deseq2.R ket-qua-deseq2
~~~

## Chạy trên Google Colab

Mở một notebook Python dùng CPU. Trong bảng **Files**, tải riêng `phan-tich-deseq2.R` vào `/content`. Chạy ô Python dưới đây. Lệnh đầu in phiên bản R của runtime. Khi phiên báo thiếu `Rscript`, có thể chọn một runtime có R trong bảng phiên bản của Google. Hai lệnh cuối cài gói rồi chạy phân tích trên máy ảo Colab. Sau khi chạy, tải thư mục kết quả đã nén ở ô cuối về máy. [Các phiên bản runtime của Google Colab](https://research.google.com/colaboratory/runtime-version-faq.html)

~~~python
from pathlib import Path
import shutil
import subprocess

rscript = shutil.which("Rscript")
assert rscript, "Runtime này cần có Rscript. Kiểm tra phiên bản runtime."
subprocess.run([rscript, "--version"], check=True)
install = """
if (!requireNamespace('BiocManager', quietly=TRUE))
    install.packages('BiocManager', repos='https://cloud.r-project.org')
BiocManager::install(c('airway','DESeq2'), ask=FALSE, update=FALSE)
"""
subprocess.run([rscript, "-e", install], check=True)
root = Path("/content")
subprocess.run([rscript, str(root / "phan-tich-deseq2.R"), "ket-qua-deseq2"],
               cwd=root, check=True)
shutil.make_archive("/content/ket-qua-deseq2", "zip", "/content/ket-qua-deseq2")
~~~

## Đọc một hàng kết quả

1. Mở `thu-vien.tsv`. Ghép SRR1039508 và SRR1039509 theo mã dòng N61311 rồi xác định chiều trt / untrt. Mỗi dòng tế bào có một thư viện ở mỗi điều kiện. Mô hình `~ cell + dex` ước lượng hiệu ứng dex sau khi xét nền riêng của mỗi dòng.
2. Mở `gene-trt-so-voi-untrt.tsv`, tìm ENSG00000000003. `log2FoldChange` âm nghĩa là mức ước lượng thấp hơn sau xử lý. `2^log2FoldChange` đưa hiệu ứng về tỷ lệ. `lfcSE` là sai số chuẩn trên thang log₂. `pvalue` đến từ kiểm định Wald, `padj` là p đã hiệu chỉnh theo Benjamini–Hochberg. Nhìn gene trên hình `MA-plot.pdf` trong bối cảnh toàn ma trận. [Hướng dẫn DESeq2](https://bioconductor.org/packages/release/bioc/vignettes/DESeq2/inst/doc/DESeq2.html)
3. Đối chiếu với ví dụ đã công bố ở workshop năm 2017. ENSG00000000003 có log₂FC khoảng −0,381 và sai số chuẩn khoảng 0,101 trong lần chạy của workshop. Hai con số này minh họa cách đọc kết quả; phiên bản gói, tham số lọc và dữ liệu có thể ảnh hưởng giá trị tái chạy. Gene ENSG00000000005 có số đếm bằng 0 ở cả tám mẫu nên p và padj là NA. Với một gene khác, p hữu hạn nhưng padj có thể là NA sau bước lọc độc lập. [Bảng nguồn và phiên bản gói ở mục 2.6.2 và 2.11](https://bioconductor.org/help/course-materials/2017/OMRF/B3_RNASeq_Workflow.html)

**Điều kiện đạt.** Tái tạo hai số đếm thô 679 và 448, kiểm bốn cặp theo run ID, giải thích dấu log₂FC và vì sao có padj thiếu. Script tự kiểm gene toàn số 0, miền giá trị padj và khi đảo contrast thì log₂FC đổi dấu. Lưu `phien-chay.txt` cùng hai bảng và hình. Thông tin phiên ghi số gene đầu vào, số gene có padj, số gene qua ngưỡng 0,05 và phiên bản gói để người khác đối chiếu.

**Phạm vi suy luận.** Thí nghiệm dùng bốn dòng tế bào cơ trơn đường thở. Mô hình ước lượng thay đổi RNA giữa hai điều kiện trong thiết kế này. Để suy hoạt tính protein hoặc đáp ứng lâm sàng cần dữ liệu độc lập phù hợp.

## Kết quả tái chạy ngày 28/11/2026

Script đã chạy từ đầu đến cuối trên Ubuntu 26.04 (WSL), dùng R 4.5.2, DESeq2 1.46.0 và airway 1.30.0. Ma trận gồm **63.677 gene × 8 thư viện**, bốn dòng tế bào, mỗi dòng có một đối chứng và một mẫu xử lý. Phân tích Wald hai phía với chiều trt / untrt, hiệu chỉnh BH và mức 0,05 cho **16.782 gene có padj hữu hạn**. Trong số này **4.028 gene có padj < 0,05**. Lần chạy đã tạo được hai TSV, hình MA và thông tin phiên.

Với ENSG00000000003, log₂FC là −0,381254, sai số chuẩn 0,100654 và padj 0,001197. Với ENSG00000000938, p hữu hạn (0,693732) nhưng padj là NA. Trong bảng con có cả một gene toàn số 0 để phân biệt hai kiểu kết quả thiếu. Sáu hàng được trích theo đúng các ID trong `counts.tsv`, với số liệu nguyên văn từ bảng mô hình. [Bảng sáu gene để đối chiếu sau khi chạy](DESeq2-doi-chieu.tsv)

Các phép kiểm tự động đã đạt cho tám ID và nhãn mẫu, bốn cặp, hai số đếm thô 679 và 448, gene toàn số 0, số hàng đầu ra, khoảng giá trị padj và dấu log₂FC khi đảo contrast. Số gene trong gói airway 1.30.0 khác con số 64.102 ở workshop 2017. Hãy đối chiếu phiên bản, số gene, `alpha` và lọc độc lập khi so padj giữa hai kết quả. Ô Python dành cho Colab đã được kiểm tra biên dịch; phiên chạy mô hình nói trên dùng WSL.

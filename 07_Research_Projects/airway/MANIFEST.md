# Nguồn dữ liệu và phép biến đổi

**Nghiên cứu.** Himes và cộng sự (2014), RNA-seq trên tế bào cơ trơn đường thở, GEO GSE52778, DOI 10.1371/journal.pone.0099665. Ca học dùng tám thư viện thuộc bốn dòng tế bào trong bộ Bioconductor airway. [GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE52778) · [Bài báo](https://doi.org/10.1371/journal.pone.0099665) · [Trang dữ liệu airway](https://bioconductor.org/packages/release/data/experiment/html/airway.html)

**Snapshot ghim theo tài liệu.** Nguồn số liệu là workshop OMRF 2017, bài B.3, kết quả in sau `data("airway")`. Phiên bản dữ liệu dùng cho ca này là bảng đóng băng trong bài học năm 2017, gồm 64.102 hàng trong assay đầy đủ. Bản đóng gói hiện hành có thể thay đổi chú giải hoặc danh sách hàng; dùng đúng mẫu số cùng snapshot để so khớp ca này. Ngày đối chiếu 27/11/2026. [Workshop và các bảng nguồn](https://bioconductor.org/help/course-materials/2017/OMRF/B3_RNASeq_Workflow.html)

| Tệp | Con số và đơn vị | Cách tạo |
|---|---|---|
| counts.tsv | Số fragment được gán cho từng gene ở từng run | Sáu hàng đầu của đầu ra `head(assay(se))`, đúng thứ tự nguồn; ghép hai nhóm cột do tài liệu xuống dòng. |
| samples.tsv | Run SRA, mẫu GEO, dòng tế bào, trạng thái dex, tổng fragment được gán qua tất cả các hàng | Ghép `colData(se)` với `colSums(assay(se))` theo tên run. Giữ đúng ID dòng tế bào, kể cả số 0 giữa tên. |
| expected.tsv | CPM, chênh lệch CPM và log₂ tỷ lệ theo từng cặp | Hub tính từ hai TSV, làm tròn bốn chữ số thập phân ở bước xuất. |
| analyze.py | Chương trình tái tạo | Python 3, chỉ dùng thư viện chuẩn. Ghép theo run ID, nhóm theo cell, kiểm mỗi nhóm có một mẫu của mỗi điều kiện. |

Sáu gene được lấy theo thứ tự đầu bảng nguồn để người học đối chiếu từng ô. Chúng không phải danh sách gene được sàng lọc theo biểu hiện. Mẫu số là tổng fragment đã gán trong ma trận đầy đủ; tổng sáu gene sẽ cho một đại lượng khác.

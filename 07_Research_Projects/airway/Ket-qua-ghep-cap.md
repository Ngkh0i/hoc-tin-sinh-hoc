# Dexamethasone và tín hiệu RNA-seq trong bốn dòng tế bào đường thở

**Câu hỏi nghiên cứu.** Khi so mẫu xử lý dexamethasone với mẫu đối chứng của cùng dòng tế bào, những gene nào có tín hiệu tăng hoặc giảm nhất quán? Số đếm fragment thô có dẫn tới cùng nhận định sau khi hiệu chỉnh độ sâu thư viện?

## Dữ liệu và cách tính

Bộ *airway* chứa tám thư viện của bốn dòng tế bào cơ trơn đường thở người. Mỗi dòng có một thư viện đối chứng (`untrt`) và một thư viện xử lý (`trt`). Ca học dùng sáu gene đầu tiên trong bảng workshop Bioconductor 2017, tổng cộng 24 so sánh theo cặp. Khi lấy dữ liệu, mỗi cột đếm được nối với đúng hàng metadata bằng mã SRA `run_id`. [Nguồn, mã GEO và phiên bản bảng](MANIFEST.md)

Với từng gene, tính CPM = 1.000.000 × số fragment của gene / tổng fragment được gán trong **toàn bộ thư viện**. Trong từng dòng tế bào, lấy CPM xử lý trừ CPM đối chứng. Sau đó tính trung bình cộng của bốn chênh lệch, mỗi dòng tế bào có trọng số bằng nhau. Phân loại tăng, giảm hoặc bằng nhau từ giá trị trước làm tròn. Dòng tiêu đề “thô” trong bảng là hướng thay đổi khi so trực tiếp số fragment trong từng cặp.

## Kết quả

| Gene | Chênh lệch trung bình (CPM) | CPM tăng/giảm/bằng | Thô tăng/giảm/bằng | Diễn giải trong bốn dòng |
|---|---:|:---:|:---:|---|
| ENSG00000000003 | −10,6053 | 0/4/0 | 0/4/0 | CPM thấp hơn sau xử lý trong cả bốn dòng; mức chênh lệch dao động từ −13,2322 đến −7,5328. |
| ENSG00000000005 | 0,0000 | 0/0/4 | 0/0/4 | Không quan sát fragment ở cả tám thư viện. Tỷ số log₂ không xác định trong bốn cặp. |
| ENSG00000000419 | +2,1103 | 3/1/0 | 3/1/0 | CPM cao hơn ở ba dòng. Riêng N052611 giảm 0,4273 CPM. |
| ENSG00000000457 | −0,3957 | 2/2/0 | 1/3/0 | Hai cặp tăng và hai cặp giảm CPM. N052611 đổi dấu khi hiệu chỉnh độ sâu. |
| ENSG00000000460 | −0,3844 | 2/2/0 | 0/4/0 | Số đếm thô giảm ở cả bốn cặp, nhưng CPM tăng ở N052611 và N61311. |
| ENSG00000000938 | −0,0300 | 0/2/2 | 0/2/2 | Hai dòng có 1–2 fragment ở đối chứng rồi về 0. Hai dòng còn lại đều bằng 0; dữ liệu rất thưa. |

**Một phép tính bằng tay.** Với ENSG00000000457 ở N052611, số fragment giảm từ 263 xuống 164. Độ sâu thư viện cũng giảm từ 25.348.649 xuống 15.163.415 fragment. Sau chuẩn hóa, 263 / 25.348.649 × 10⁶ = 10,3753 CPM và 164 / 15.163.415 × 10⁶ = 10,8155 CPM. Chênh lệch tính trước khi làm tròn là **+0,4402 CPM**. Cặp này minh họa vì sao số đếm thấp hơn vẫn có thể chiếm tỷ trọng cao hơn trong thư viện.

**Mức độ chắc chắn.** Gene ENSG00000000003 giảm ở 4/4 dòng quan sát được. Để thấy bốn cặp cung cấp ít độ phân giải thống kê thế nào, mã thử cả 2⁴ = 16 cách giữ hoặc đảo dấu các chênh lệch trong từng cặp. Nếu dưới giả thuyết không, hai nhãn trong mỗi cặp hoán đổi được và bốn cặp độc lập, thì 2/16 cách đạt trị tuyệt đối của chênh lệch trung bình lớn ít nhất bằng quan sát, tức p hai phía = 0,125. Mã in kết quả minh họa cho cả sáu gene; với gene toàn số 0, mọi cách đều cho cùng thống kê. Bảng rút gọn chưa xác nhận giả định hoán đổi và chưa kiểm soát việc thử nhiều gene.

**Phạm vi kết luận.** Chênh lệch mô tả tín hiệu tương đối trong bốn dòng tế bào và snapshot này. Kết luận điều hòa gene hoặc tác động nhân quả cần thiết kế thí nghiệm phù hợp, metadata về nhiễu và mô hình trên ma trận count đầy đủ. Một phân tích biểu hiện khác biệt có thể xét dòng tế bào trong thiết kế `~ cell + dex`, ước lượng hệ số chuẩn hóa và độ phân tán, rồi hiệu chỉnh đa kiểm định. [Workshop phân tích airway](https://bioconductor.org/help/course-materials/2017/OMRF/B3_RNASeq_Workflow.html)

## Tái lập và tự kiểm

Từ bất kỳ thư mục nào trong PowerShell, chạy bằng Python 3. Lệnh đọc ba TSV nằm cạnh script và in cả sáu kết quả tóm tắt cùng 24 hàng chi tiết.

```powershell
python -B "E:\Hoc-Tin-Sinh-Hoc\07_Research_Projects\airway\paired_report.py" --pairs
```

Dòng đầu phải là `Verified 24/24 gene-cell comparisons against expected.tsv and analyze.py.` Chương trình tính lại hai CPM, chênh lệch và log₂ ratio từng cặp từ số đếm gốc, đối chiếu với 24 khóa gene–dòng trong bảng tham chiếu ở bốn chữ số thập phân, và kiểm kết quả do chương trình gốc tạo. Kết quả chênh lệch trung bình dùng số chưa làm tròn. Bỏ `--pairs` để chỉ in bảng tóm tắt. [Mã tái lập](paired_report.py) · [Bảng tham chiếu](expected.tsv)

**Bài tự làm cho HP13 và HP18.** Tìm hai dòng ở gene ENSG00000000460 mà số đếm thô và CPM trái dấu. Nộp bốn phân số (hai thư viện cho mỗi dòng), chiều chênh lệch và một câu mô tả giới hạn của kết quả. Để thử độ bền của pipeline, sao chép ba TSV sang một thư mục mới, giữ tiêu đề rồi đảo thứ tự tám hàng trong `samples.tsv`. Chạy lại với `--data-dir` trỏ tới thư mục mới; sáu kết quả tóm tắt phải giữ nguyên. Nếu đổi một `run_id` thành mã lạ thì mã phải kết thúc với thông báo lỗi.

# Đọc RNA-seq thật từ tám thư viện airway

**30–45 phút tự học.** Khi so mẫu đã xử lý và đối chứng của cùng dòng tế bào, số đếm thô và số đếm trên một triệu fragment có cho cùng hướng chênh lệch không? Bộ dữ liệu công khai GSE52778 cho phép kiểm tra bằng bốn cặp mẫu thật.

## Thử trước khi chạy

1. Trong `samples.tsv`, tìm hai run của dòng **N61311**. Dựa vào cột `dex`, xác định run đối chứng (untrt) và run xử lý (trt).
2. Trong `counts.tsv`, tìm gene **ENSG00000000003**. Viết lại số đếm của hai run trên và tổng fragment của mỗi thư viện trong `samples.tsv`.
3. Với mỗi mẫu, tính `CPM = 1.000.000 × số đếm gene / assigned_fragments`. Tính `delta_CPM = CPM(trt) − CPM(untrt)` và `log2_ratio = log₂(CPM(trt) / CPM(untrt))`. Nếu một trong hai CPM bằng 0, ca học ghi NA cho log-ratio hữu hạn.
4. Lặp lại bằng mã cho cả sáu gene ở cả bốn dòng tế bào. Trường `cell` cho biết hai mẫu nào tạo thành một cặp.

## Chạy bằng Python 3

Mở terminal tại thư mục chứa README này và chạy:

~~~sh
python analyze.py --verify --out ket_qua.tsv
~~~

Trên Windows có thể thay `python` bằng `py`. Lệnh vẫn chạy khi ngoại tuyến. Nó kiểm tra mọi kết quả với `expected.tsv`; mã thoát 0 và tệp `ket_qua.tsv` có 24 hàng dữ liệu nếu thành công. Chỉ định `--counts` hoặc `--samples` để thử bản sao dữ liệu của bạn. Muốn xem bảng ngay trong terminal, bỏ `--out ket_qua.tsv`.

## Đối chiếu sự hiểu

| Câu hỏi | Kết quả để tự kiểm |
|---|---|
| Hai mẫu N61311 nào được ghép? | SRR1039508 là untrt; SRR1039509 là trt. Chúng có 20.637.971 và 18.809.481 fragment được gán trong toàn bộ ma trận. |
| ENSG00000000003 trong cặp đó thay đổi ra sao? | 679 → 448 fragment; 32,9005 → 23,8178 CPM; delta = −9,0827 CPM; log₂ tỷ lệ = −0,4661. CPM thấp hơn sau xử lý ở cả bốn cặp quan sát được. |
| Tìm trường hợp số đếm giảm nhưng CPM tăng. | ENSG00000000457 ở N052611 có số đếm 263 → 164; CPM 10,3753 → 10,8155. Mẫu xử lý có tổng fragment 15.163.415, thấp hơn mẫu đối chứng 25.348.649. |
| Nếu số đếm của một gene bằng 0 ở mọi mẫu thì sao? | ENSG00000000005 cho delta = 0; log₂ tỷ lệ là NA ở cả bốn cặp. Tám số 0 mô tả các thư viện đang xét. |
| Việc gì xảy ra khi đảo thứ tự các hàng metadata? | Lưu một bản sao, giữ hàng tiêu đề, đảo thứ tự tám hàng rồi chạy với `--samples` và `--verify`. Dùng run_id để ghép nên kết quả vẫn khớp. Thay một run bằng ID sai sẽ tạo lỗi. |

Viết phần kết quả thành ba câu: gene nào, bao nhiêu trong bốn cặp có cùng hướng, và phép tính còn bỏ ngỏ điều gì. Ví dụ, chênh lệch CPM mô tả dữ liệu quan sát; để ước lượng độ bất định và thử nhiều gene cần mô hình thống kê với ma trận count đầy đủ, có xét yếu tố dòng tế bào (chẳng hạn `~ cell + dex`). Bản rút gọn này dành cho học cách ghép mẫu, kiểm toán mẫu số và diễn giải hướng chênh lệch.

Xem [nguồn dữ liệu, snapshot và cách tạo từng tệp](MANIFEST.md). Khi muốn thực hiện mô hình với toàn bộ ma trận, mở [bài thực hành của Bioconductor](https://bioconductor.org/help/course-materials/2017/OMRF/B3_RNASeq_Workflow.html).

# ĐA04 · Một thay đổi số đếm có phản ánh thay đổi biểu hiện?

**Chặng học** · HP10, HP11, HP13, HP14, HP17 và HP18. Bốn phiên khoảng 45–65 phút. Bàn giao một bảng mô tả theo cặp, một kết quả suy luận từ ma trận đầy đủ và một trang giải thích chúng trả lời những câu hỏi nào.

## Tóm tắt và giả thuyết cần kiểm

Trên tám thư viện từ bốn dòng tế bào cơ trơn đường thở, số đếm của ENSG00000000460 giảm trong cả bốn cặp nhưng CPM tăng ở hai cặp. Với ENSG00000000003, cả bốn chênh lệch CPM đều âm, trung bình −10,6053 CPM. Khi bỏ lần lượt một dòng, trung bình ba dòng còn lại nằm từ −11,6295 đến −9,7297 CPM. Hai quan sát cho phép học cách đặt câu hỏi về chiều hiệu ứng, mức độ và sự phụ thuộc kết quả vào từng dòng.

Đây là tái phân tích một phần dữ liệu thực nghiệm của Himes và cộng sự. Bốn dòng là bốn đơn vị ghép, tám run là tám thư viện; sáu gene được chọn vì người đọc nhìn thấy số gốc trong workshop. Giả thuyết mô tả đầu tiên là chiều thay đổi của số thô luôn trùng chiều thay đổi tỷ phần của gene trong thư viện. Giả thuyết thứ hai hỏi một dòng đặc biệt có kéo trung bình của ENSG00000000003 qua 0 hay không. Trả lời từng câu bằng một bảng riêng. [Công bố và bộ dữ liệu gốc GSE52778](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE52778)

![Ghép mã thư viện với dòng tế bào, chuẩn hóa bằng tổng fragment rồi so điều kiện trong cùng dòng.](quy-trinh.png)

## Phiên 1 · Ghép đúng trước khi tính

Bộ **airway** có tám thư viện RNA-seq từ bốn dòng tế bào cơ trơn đường thở, mỗi dòng có đối chứng và xử lý dexamethasone. Đọc `samples.tsv`, lập bảng 4 × 2 chứa run_id và kiểm rằng mỗi ô có một thư viện. Trong `counts.tsv`, sáu gene chỉ là đoạn trích để tính tay. Tổng fragment ở từng thư viện đến từ ma trận gốc. [Workshop Bioconductor và dữ liệu airway](https://bioconductor.org/help/course-materials/2017/OMRF/B3_RNASeq_Workflow.html)

**Cặp** là hai quan sát từ cùng dòng tế bào. **Contrast** xác định chiều hiệu ứng cần ước lượng. Ghi rõ trt so với untrt ngay trên biểu đồ. Xáo thứ tự metadata rồi chạy lại; kết quả phải giữ nguyên khi nối theo run_id. Nếu tráo nhãn điều kiện dưới hai ID đúng, cần một nguồn độc lập để phát hiện lỗi.

## Phiên 2 · Hai mẫu số dẫn tới hai câu trả lời

1. Dòng N61311, gene ENSG00000000003 có 679 fragment ở đối chứng và 448 ở mẫu xử lý. Hai thư viện có 20.637.971 và 18.809.481 fragment được gán.
2. Chia số đếm cho tổng thư viện tương ứng rồi nhân một triệu. Được 32,9005 và 23,8178 CPM. Hiệu xử lý trừ đối chứng là −9,0827 CPM.
3. Lặp lại cho sáu gene × bốn cặp. Với ENSG00000000460, số đếm thô giảm trong cả bốn cặp, còn CPM tăng ở hai cặp. Tô một màu cho mỗi dòng tế bào rồi nối hai điều kiện của cùng dòng.
4. Ghi riêng kết luận mô tả. Dữ liệu hiện tại cho phép nói về bốn cặp quan sát. Chỉ số CPM riêng lẻ chưa cho sai số chuẩn hay p hiệu chỉnh.

```sh
python -X utf8 analyze.py --verify --out ket-qua.tsv
python -X utf8 paired_report.py --pairs
```

Notebook `airway-4-cap-mau.ipynb` có dữ liệu nhúng, hình ghép cặp và bài đổi gene. Báo cáo mẫu ở `Ket-qua-ghep-cap.md` dùng để đối chiếu sau khi hoàn tất bảng.

![Bốn dòng tế bào ghép cặp với ENSG00000000460. Số đếm giảm trong cả bốn dòng, CPM tăng ở hai dòng.](minh-hoa.png)

## Phiên 3 · Đặt câu hỏi suy luận trên toàn ma trận

Dùng `phan-tich-deseq2.R` theo `RNAseq-DESeq2.md`, hoặc đọc bảng phiên chạy `DESeq2-doi-chieu.tsv` trước khi chuẩn bị R. Công thức thiết kế `~ cell + dex` đưa nền riêng của từng dòng tế bào vào mô hình. Từ ma trận đầu vào 63.677 hàng gene × 8 thư viện, gene ENSG00000000003 có log₂FC −0,381254, sai số chuẩn 0,100654 và padj ≈ 0,001197 ở phiên tham chiếu. Tính 2 mũ log₂FC để đổi sang tỷ số. Đảo contrast để kiểm dấu.

Viết chú thích cho hàng có toàn số 0. Phân biệt NA trong bảng p với một p-value bằng 0. Trở lại HP14 nếu bạn thấy hai nhãn “thiếu số đo” và “số đo bằng không” dễ nhầm. Khi so với kết quả của người khác, ghi phiên bản airway, DESeq2 và ngưỡng alpha.

## Phiên 4 · Đưa kết quả cho người khác kiểm

Nộp README có câu hỏi, đơn vị lặp, dữ liệu, phiên bản, contrast, lệnh chạy; một hình cặp mẫu; một bảng sáu gene; một kết luận mô tả và một kết luận có độ bất định. Nêu một yếu tố mà bốn dòng tế bào chưa bao phủ. Người soát phải tìm được một dòng từ run_id đến số thô, CPM và dấu hiệu ứng.

Chấm 2 điểm cho mỗi phần: ghép đúng bốn cặp; giữ đúng mẫu số; tái tạo 24 hàng; giải thích log₂FC, SE và padj; nêu giới hạn và thử lại trên một gene khác. Đạt từ 8/10 với ghép cặp và chiều contrast bắt buộc đúng. Một bất đồng giữa CPM của một dòng và log₂FC ước lượng trên cả bốn dòng là cơ hội xem lại câu hỏi trước khi nghi ngờ phần mềm.

## Xưởng mã · một trung bình có thể truy về từng run

Hãy giữ các số đếm nguyên tới lúc đổi CPM. Nếu làm tròn mỗi điều kiện trước khi trừ, kết quả hiển thị có thể lệch một chữ số cuối. Nếu lấy tổng của sáu gene trích làm mẫu số, ý nghĩa của phép tính thay đổi hoàn toàn vì mất các fragment của phần còn lại của thư viện. Hàm dưới có thể dùng để kiểm một hàng mà không đọc bảng đáp án.

```python
def paired_change(control, total_control, treated, total_treated):
    """Tính chênh trên thang fragment/triệu, theo chiều xử lý trừ đối chứng."""
    assert 0 <= control <= total_control and total_control > 0
    assert 0 <= treated <= total_treated and total_treated > 0
    # Hai mẫu có độ sâu khác nhau nên phải chuẩn hóa riêng trước khi trừ.
    return 1e6 * (treated / total_treated - control / total_control)

assert round(paired_change(679, 20637971, 448, 18809481), 4) == -9.0827
assert round(paired_change(263, 25348649, 164, 15163415), 4) == 0.4402
```

Dòng kiểm thứ hai dùng ENSG00000000457 ở N052611. Chỉ nhìn 263 và 164 dễ đoán chiều âm. Chia cho 25.348.649 và 15.163.415 làm đổi chiều. Mở `analyze.py`, tìm hai biến giữ run đối chứng và xử lý. Thay đổi thứ tự hai dòng metadata phải để nguyên kết quả, còn đảo nhãn dex thực sự phải đảo dấu chênh của riêng cặp ấy. Kiểm `--verify` trên bản sao để nhận ra sai nhãn.

## Phân tích độ nhạy · rút cả một cặp

Viết Δᵢ cho CPM xử lý trừ CPM đối chứng của dòng i. Trung bình ban đầu là tổng bốn Δᵢ chia 4. Khi bỏ dòng j, tính tổng ba Δᵢ còn lại chia 3. Phép bỏ từng dòng đo mức phụ thuộc mô tả vào bốn cặp hiện có. Đây là việc tái dùng các quan sát chồng lắp, không sinh thêm mẫu sinh học hay khoảng tin cậy 95%. Script tính từ hai bảng đầu vào và xuất ba mươi hàng, tương ứng sáu gene × năm lựa chọn.

| Dòng được bỏ | Số cặp | Trung bình Δ của ENSG00000000003 (CPM) | Trung bình Δ của ENSG00000000460 (CPM) |
|---|---:|---:|---:|
| Giữ đủ | 4 | −10,6053 | −0,3844 |
| N052611 | 3 | −11,6295 | −0,7560 |
| N061011 | 3 | −9,7297 | −0,1331 |
| N080611 | 3 | −9,9492 | −0,1305 |
| N61311 | 3 | −11,1129 | −0,5182 |

![Trung bình chênh CPM của ENSG00000000003 khi giữ đủ bốn dòng và khi bỏ lần lượt từng dòng.](do-nhay.png)

Chọn một hàng, lấy ba chênh lệch chưa làm tròn rồi tính lại bằng tay. Hàng bỏ N052611 cho gene 00003 âm hơn toàn bộ. Suy ra Δ của N052611 lớn hơn trung bình chung, tức ít âm hơn các dòng kéo trung bình xuống. Với gene 00460, hai cặp dương và hai âm vẫn cho trung bình âm. Đếm hướng cho câu trả lời về tính nhất quán; lấy trung bình giữ thông tin về độ lớn và đơn vị. Cả hai phép đều khác hệ số DESeq2 trên thang log₂.

## Thảo luận và gói nộp

Một báo cáo tốt viết cạnh nhau hai câu có phạm vi rõ ràng. Câu mô tả nêu gene, bốn cặp và đơn vị Δ. Câu suy luận nêu thiết kế mô hình, chiều contrast, sai số chuẩn và p hiệu chỉnh lấy từ `DESeq2-doi-chieu.tsv`. Với gene 00003, log₂FC −0,381254 tương ứng mức xử lý khoảng 0,768 lần đối chứng theo mô hình. Sự khác nhau giữa log₂ của một tỷ lệ ở một cặp, trung bình Δ CPM và hệ số mô hình là hệ quả có thể dự đoán từ ba phép tính. Bốn dòng trong điều kiện này còn để ngỏ biến thiên giữa mô, thời điểm và các đối tượng ngoài nghiên cứu.

Kiểm gói nộp có bảng 24 hàng theo cặp, hình nối đúng run, bảng 30 hàng độ nhạy, một hàng DESeq2 có phiên bản, và hai nhận định đúng phạm vi. Giao thư mục cho một người chưa xem bài, đưa mã gene và dòng tế bào để họ tự tìm hai số thô. Bước mô hình R cần ma trận và gói Bioconductor đã ghi ở hướng dẫn. Phần mô tả và đối chiếu những kết quả mô hình đã lưu chạy được từ dữ liệu trong ZIP. Dùng thang 10 điểm của phiên 4.

## Chạy lại từ gói đã giải nén

Giải nén cả ZIP, mở thư mục `airway` và chạy các lệnh dưới đây. `do_nhay.py` dùng thư viện chuẩn Python 3. Bảng chuẩn `doi-chieu-do-nhay.tsv` lưu số xuất từ phiên biên soạn. Chọn tên đầu ra riêng để giữ nguyên bảng chuẩn.

```sh
python -X utf8 do_nhay.py --verify --out phan-tich-cua-toi.tsv
python -X utf8 ve_hinh.py
```

Để dựng lại ba PNG, môi trường cần Matplotlib và NumPy. Trên Colab, mở `DA04-xuong-thuc-hanh.ipynb`, rồi tải chính ZIP của đồ án khi ô đầu yêu cầu. Khi dùng Jupyter tại máy, mở notebook ngay trong thư mục đã giải nén. Notebook cho phép tính lại một trường hợp, thay tham số, kiểm đáp án và xuất bảng kết quả.

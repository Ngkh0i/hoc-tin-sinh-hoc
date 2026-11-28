# ĐA05 · Mô hình nhận ra bề mặt protein trên một họ chưa gặp đến đâu?

**Chặng học** · HP08–HP10, HP15–HP18. Bốn phiên khoảng 40–60 phút. Bàn giao một bảng dự đoán trên họ giữ riêng, hai ma trận nhầm lẫn và hai ca sai có thể truy về cấu trúc thực nghiệm.

## Tóm tắt và giả thuyết cần kiểm

Ba bản ghi cấu trúc tia X của protein thực vật cung cấp tọa độ cho 242 gốc amino acid trong ba chain. Lấy một họ ra ngoài, quy tắc dựa vào độ kỵ nước đoán đúng 75/99 residue của plastocyanin so với 63/99 của mốc đa số. Ở crambin, hai quy tắc lần lượt đúng 32/46 và 36/46. Ý nghĩa của kết quả nằm ở chỗ cùng một phép dự đoán có thể đổi thứ hạng khi đối tượng kiểm tra thay đổi.

Giả thuyết thứ nhất là loại amino acid mang thông tin về khả năng tiếp cận dung môi. Giả thuyết thứ hai mạnh hơn: chỉ dùng dấu độ kỵ nước sẽ vượt mốc đa số trên từng họ mới. Viết trước bằng chứng nào có thể bác bỏ mỗi nhận định. Dữ liệu cấu trúc là thực nghiệm. Nhãn bề mặt là đại lượng chúng ta tính từ cấu trúc bằng một định nghĩa rõ ràng. Các thay đổi ngưỡng sau đây là phép thử trên cùng tọa độ; khóa học không đo thêm cấu trúc thực nghiệm.

![Ba chain cung cấp nhãn SASA; giữ trọn một họ ngoài tập huấn luyện trước khi chấm dự đoán theo amino acid.](quy-trinh.png)

## Phiên 1 · Từ nguyên tử đến nhãn

Bộ học gồm 242 residue có tọa độ từ crambin 1CRN:A, ferredoxin 1A70:A và plastocyanin 1PLC:A. Tra `README.md` để xem cấu trúc tinh thể, loài, họ Pfam và cách tạo `residues.tsv`. **SASA** là diện tích bề mặt mà đầu dò dung môi tiếp cận được trong cấu hình đang xét. Đề dùng diện tích tuyệt đối trên chain cô lập và ngưỡng 30 Å²; ghi lại quy ước biên từ mã. Nhãn phụ thuộc ngưỡng, cách chọn chain và tọa độ hiện có. [1CRN](https://www.rcsb.org/structure/1CRN) · [1A70](https://www.rcsb.org/structure/1A70) · [1PLC](https://www.rcsb.org/structure/1PLC)

Tạo khóa `pdb_id + chain + residue_id`. Che cột SASA và label khi dự đoán. Chúng là căn cứ tạo đáp án. Đưa hai cột ấy trở lại làm đặc trưng sẽ khiến bài đánh giá trở thành phép đọc lại nhãn.

## Phiên 2 · Thiết kế phép so sánh công bằng

Hãy để toàn bộ họ plastocyanin PF00127 ở test và hai họ còn lại ở train. Có 143 residue ở train và 99 ở test. **Baseline lớp đa số** xét nhãn ở train rồi phát cùng một nhãn cho mọi residue test. Quy tắc thứ hai chỉ dùng hydropathy của amino acid theo ngưỡng đã công bố trong mã. Hãy ghi hai quy tắc trước khi mở nhãn test. Tách residue ngẫu nhiên sẽ cho phép cùng một protein xuất hiện cả hai phía.

## Phiên 3 · Kiểm kết quả bằng tay và bằng mã

1. Quy ước dương là bề mặt. Với quy tắc hydropathy, TP = 50, FP = 11, FN = 13, TN = 25. Kiểm tổng bằng 99.
2. Precision = 50/61 ≈ 0,820 trả lời “trong các dự đoán bề mặt, bao nhiêu đúng?”. Recall = 50/63 ≈ 0,794 trả lời “trong các vị trí gán nhãn bề mặt theo ngưỡng SASA, tìm được bao nhiêu?”. Accuracy = 75/99 ≈ 0,758.
3. Baseline dự đoán toàn bề mặt ở lần chia này. Nó đạt recall 1 nhưng precision 63/99 và dự đoán nhầm cả 36 vị trí mang nhãn lõi thành bề mặt. Ghi ngay lớp dương khi báo từng chỉ số.
4. Chạy script từ một thư mục sạch. Trên hai ví dụ FP, FN do script in ra, mở lại dòng gốc. Báo mã PDB, chain, residue, amino acid, SASA, nhãn và dự đoán. Đề xuất một dữ kiện cấu trúc có thể giải thích tại sao hai residue cùng loại vẫn có nhãn khác nhau.

```sh
python -X utf8 analyze.py --verify --predictions du-doan-PF00127.tsv
python -X utf8 analyze.py --holdout PF00321 --predictions du-doan-PF00321.tsv
```

![Hai ma trận nhầm lẫn trên 99 residue plastocyanin. Quy tắc hydropathy có TP 50, FP 11, FN 13 và TN 25.](minh-hoa.png)

Để kiểm độc lập, mở tệp dự đoán xuất ra và đếm theo hai trường `label` và `hydropathy`. Chẳng hạn, lọc `label=core`, `hydropathy=surface` cho đúng 11 dương tính giả ở PF00127. Đổi cột dự đoán sang `majority` rồi lập lại ma trận cho baseline.

## Phiên 4 · Thử đổi họ và viết giới hạn

Giữ lại họ crambin cho một lần kiểm khác, vẫn chọn baseline bằng nhãn train của lần chia mới. So thứ hạng hai mô hình. Viết vì sao số residue lớn hơn số protein độc lập rất nhiều và một kết quả trên 99 residue của một chain còn để ngỏ khả năng khái quát sang các họ mới. Mở `prepare.py` để theo dấu cách tạo bảng từ tọa độ và checksum khi cần tái lập sâu.

Nộp bảng tách họ, tệp dự đoán hoặc bảng vị trí đủ để dựng lại ma trận, hai ma trận, hai ca sai và một đoạn thảo luận. Chấm mỗi phần 2 điểm. Đạt từ 8/10; bắt buộc các họ train/test tách biệt và tái tính được precision/recall. Nếu precision và recall bị đổi chỗ, tô riêng cột dự đoán dương và hàng thật dương của cùng ma trận trước khi làm lại.

## Xưởng mã · ngăn thông tin về nhãn lọt vào dự đoán

Tách phần chọn dự đoán khỏi phần chấm. Hàm dự đoán chỉ nhận một chữ cái của amino acid. Hàm đánh giá mở nhãn của họ giữ riêng sau khi cả hai quy tắc đã cố định. Trong bài, tính diện tích cần cấu trúc ba chiều. Nếu phần mềm đưa cả diện tích lẫn loại amino acid vào bộ dự đoán, nó có thể diễn lại bước ngưỡng hóa và hiệu năng sẽ phóng đại khả năng sử dụng khi chỉ có trình tự.

```python
import csv
from pathlib import Path
from analyze import metrics, predict

with Path("residues.tsv").open(encoding="utf8", newline="") as source:
    rows = list(csv.DictReader(source, delimiter="\t"))
test = [r for r in rows if r["pfam"] == "PF00127"]
# predict chỉ nhận aa; SASA và label được giữ cho bước đối chiếu.
guesses = [predict(r["aa"]) for r in test]
tp, fp, fn, tn = metrics(test, guesses)
assert (tp, fp, fn, tn) == (50, 11, 13, 25)
assert len(test) == tp + fp + fn + tn
print("precision", tp / (tp + fp), "recall", tp / (tp + fn))
```

Cầm hai hàng 1PLC:A:4 và 1PLC:A:5. Cả hai đều là Leu, do đó quy tắc luôn gọi core. Diện tích tiếp cận lần lượt là 46,041 và 0 Å². Ở ngưỡng 30, một dự đoán sai và một dự đoán đúng dù đầu vào giống nhau. Việc gấp cuộn và môi trường lân cận có thể giải thích sự bất đồng, nhưng dùng riêng hai residue này chưa xác định cơ chế nguyên tử. Phân tích ca sai cần giữ được sự phân biệt giữa quan sát và cách giải thích.

## Phân tích độ nhạy · đổi cả họ và định nghĩa bề mặt

Quét ngưỡng nhãn 20, 30, 40 Å² và mỗi lần giữ nguyên một họ làm test. Với từng tổ hợp, tính lại lớp đa số từ hai họ train. Luôn khóa quy tắc hydropathy. Như vậy có 3 ngưỡng × 3 họ × 2 mô hình = 18 hàng kết quả. Mỗi hàng ghi đủ TP, FP, FN, TN và số residue của test. Chọn ngưỡng nhãn khác đặt ra một định nghĩa bề mặt khác; đây là phép thử độ nhạy với định nghĩa đáp án. Lưới này không phải vòng tìm ngưỡng tối ưu của bộ dự đoán.

| Họ giữ riêng | Số residue | Đúng ở mốc đa số, ngưỡng 30 | Đúng ở hydropathy, ngưỡng 30 | Chênh accuracy (điểm phần trăm) |
|---|---:|---:|---:|---:|
| Ferredoxin PF00111 | 97 | 65 | 70 | +5,15 |
| Plastocyanin PF00127 | 99 | 63 | 75 | +12,12 |
| Crambin PF00321 | 46 | 36 | 32 | −8,70 |

![Chênh accuracy hydropathy trừ mốc đa số theo ba họ giữ riêng và ba ngưỡng diện tích bề mặt.](do-nhay.png)

Đọc hình theo chiều đứng tại ngưỡng 30 để so các họ. Đọc chiều ngang dọc theo một đường để xem cùng họ biến đổi khi gán nhãn khác. Ở plastocyanin với ngưỡng 20, hydropathy chỉ hơn 2/99 lần gọi đúng. Với ngưỡng 40, chênh số đúng lên 16/99. Ngưỡng cao hơn làm lớp surface hiếm hơn; để giải thích đường cong, phải nhìn đồng thời số nhãn dương thật và lỗi của từng mô hình, không thể chỉ nhìn accuracy cuối.

## Thảo luận và gói nộp

Ba họ có ba protein, mỗi họ cung cấp một chain. Vì vậy 242 residue không đại diện cho 242 protein độc lập. Cấu trúc được xử lý trên chain cô lập; tại bề mặt tiếp xúc với phân tử khác, việc bỏ đối tác có thể làm diện tích suy ra lớn hơn. Ngưỡng diện tích tuyệt đối cũng chịu ảnh hưởng của kích thước amino acid. Muốn kiểm khả năng áp dụng rộng hơn, một thiết kế tiếp theo cần nhiều họ, nhiều cấu trúc trong họ, quy tắc xử lý phức hợp và cách đánh giá được khóa trước. Các điều kiện này phát sinh từ chính những nguồn sai lệch đã thấy trong đồ án.

Kiểm gói nộp có danh mục ba cấu trúc, khóa residue truy được tới PDB, cách tạo nhãn và đơn vị Å², bảng 18 hàng, bảng dự đoán theo từng thành viên của họ giữ riêng, hình so sánh và hai ca sai có giải thích. Người nhận cần tính lại 50/61 và 50/63 từ cùng ma trận rồi chỉ ra đúng ca mà baseline thắng. Chấm theo năm tiêu chí ở phiên 4.

**Ca chấm chuyển giao.** Một người đề xuất lấy mẫu lại 99 residue của 1PLC một nghìn lần và dùng khoảng thu được để mô tả bất định giữa các họ. Với tiêu chí thảo luận 2 điểm, dành 1 điểm cho việc chỉ ra cả nghìn lượt đều tái dùng một chain, 1 điểm cho thiết kế bổ sung nhiều họ độc lập rồi đánh giá theo họ. Một khoảng bootstrap theo residue của chain này không ước lượng được biến thiên giữa họ.

## Chạy lại từ gói đã giải nén

Giải nén cả ZIP, mở thư mục `protein-thuc-vat` và chạy các lệnh dưới đây. `do_nhay.py` dùng thư viện chuẩn Python 3. Bảng chuẩn `doi-chieu-do-nhay.tsv` lưu số xuất từ phiên biên soạn. Chọn tên đầu ra riêng để giữ nguyên bảng chuẩn.

```sh
python -X utf8 do_nhay.py --verify --out phan-tich-cua-toi.tsv
python -X utf8 ve_hinh.py
```

Để dựng lại ba PNG, môi trường cần Matplotlib và NumPy. Trên Colab, mở `DA05-xuong-thuc-hanh.ipynb`, rồi tải chính ZIP của đồ án khi ô đầu yêu cầu. Khi dùng Jupyter tại máy, mở notebook ngay trong thư mục đã giải nén. Notebook cho phép tính lại một trường hợp, thay tham số, kiểm đáp án và xuất bảng kết quả.

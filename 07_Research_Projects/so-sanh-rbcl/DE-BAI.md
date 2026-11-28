# ĐA02 · Một đoạn rbcL phân biệt được những cặp cây nào?

**Chặng học** · HP06–HP09. Ba phiên khoảng 45–60 phút. Bàn giao một ma trận khoảng cách có nhãn, một hình do bạn tự lập và một đoạn giải thích trường hợp kết luận đổi khi rút ngắn đoạn so sánh.

## Tóm tắt và giả thuyết cần kiểm

Độ giống của hai loài thường được minh họa bằng một con số, nhưng số đó được tính trên các cột cụ thể. Bốn bản ghi lục lạp thật cho ta sáu cặp. Trên 90 nt đầu, lúa và ngô giống nhau ở mọi cột. Trên 300 nt, chúng khác 16 cột, trong khi Arabidopsis và Brassica chỉ khác sáu. Bài này truy nơi kết luận đổi bằng cách tăng dần cửa sổ từ 30 đến 300 nt và giữ lại cả những trường hợp hòa.

Trước khi xem đồ thị, viết hai dự đoán. Một dự đoán nói về số sai khác tích lũy khi nối thêm base vào hai chuỗi. Dự đoán kia nói về tỷ lệ sai khác khi cả tử số và mẫu số có thể tăng. Dùng hai đoạn đầu giả định `AAA/AAA` rồi nối `CCC/CTC` để tự phân biệt hai đại lượng. Khi quay về FASTA, mọi kết quả so sánh đều dựa trên trình tự công bố của cây; chuỗi sáu base vừa dùng chỉ minh họa phép tính.

![Bốn CDS đúng chiều, tiền tố cùng mốc và sáu phép đếm từng cặp tạo ma trận khoảng cách.](quy-trinh.png)

## Phiên 1 · Tìm nguồn và xác định vùng so

Bốn trình tự là 300 nt đầu của CDS **rbcL** trong lục lạp của *Arabidopsis thaliana*, *Brassica rapa*, lúa Japonica và ngô. Mỗi FASTA dùng accession.version của lục lạp làm khóa. `records.tsv` cho tên loài, protein ID, chiều và hai đầu CDS của từng bản ghi. Vị trí 1 trong tệp rút gọn là base đầu tiên của CDS đã đọc đúng chiều. [Arabidopsis](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1) · [Brassica](https://www.ncbi.nlm.nih.gov/nuccore/NC_040849.1) · [Lúa](https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1) · [Ngô](https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2)

**Cột tương ứng** là hai ký tự được đem so như cùng một vị trí tương đồng. Trong bài ta dùng mốc đầu CDS và trật tự codon đồng nhất trên đoạn đã chọn, so thẳng các cột. Đó là giả định của phép đếm. Trước khi áp dụng cho một chuỗi mới, kiểm gene, chiều, khung, gap và dấu hiệu indel bằng alignment. **p-distance** bằng số cột khác chia số cột so được. Đơn vị là khác biệt trên mỗi vị trí; thước đo này không hiệu chỉnh các lần thay thế chồng lên nhau.

## Phiên 2 · Dựng ma trận từ sáu cặp

1. Viết bốn tên loài theo hai trục. Ma trận đối xứng nên chỉ cần tính 4 × 3 ÷ 2 = 6 cặp. Điền 0 trên đường chéo.
2. Với Arabidopsis–Brassica, đếm riêng các cột ở vị trí 1, 2, 3 của codon. Trên 300 nt lần lượt được 0, 1 và 5 sai khác. Gộp lại cho p = 6/300 = 0,020. Vị trí thứ ba khác nhau thường xuyên trong cặp này; tác động lên amino acid của từng thay thế cần xét cả codon.
3. Tính năm cặp còn lại bằng một vòng lặp. Vẽ ma trận màu có thanh chú giải hoặc bảng tô cường độ với cùng thang cho mọi cặp. Trên đoạn 300 nt, Arabidopsis và Brassica là cặp có khoảng cách p nhỏ nhất. Đây là khoảng cách tính từ hai trình tự; chưa có cây được dựng ở bước này. Lúa và ngô có 16/300 sai khác.
4. Dự đoán điều xảy ra nếu chỉ dùng 90 nt đầu, sau đó kiểm bằng mã. Ở đoạn ngắn, lúa và ngô có 0/90 sai khác trong khi Arabidopsis và Brassica có 4/90. Hãy ghi điều có thể kết luận về **đoạn quan sát** và lý do cần thêm dữ liệu trước khi suy cây loài.

```sh
python -X utf8 analyze.py --verify
python -X utf8 analyze.py --length 90
```

![Hai ma trận khoảng cách p dùng 90 và 300 nt. Lúa–ngô có 0/90 và 16/300 vị trí khác nhau.](minh-hoa.png)

## Phiên 3 · Thử độ nhạy và bàn giao

Vẽ lại bảng cho 150 nt và cho 300 nt chỉ giữ hai vị trí đầu mỗi codon. Khi bỏ một tập cột, đổi cả tử và mẫu số. Ví dụ ở Arabidopsis–Brassica, chỉ còn một khác biệt trên 200 cột, p = 0,005. Nộp bảng nêu rõ đoạn, số cột, số khác biệt, p và thứ hạng. Ghi phiên bản nguồn, tham số, lệnh, một trường hợp hòa và giới hạn của suy luận từ một locus. Làm thử một input ngắn hơn độ dài yêu cầu và giải thích lỗi chương trình trả.

`expected.tsv` chứa sáu cặp chuẩn cho đoạn 300 nt. Có thể chạy `prepare.py --out THU_MUC_MOI` để trích lại từ bản ghi GenBank qua EFetch và so với FASTA đóng gói. Tổng chiều dài của bộ gen lục lạp nằm trong cột record_nt; mẫu số của phép tính ở đây là số cột của đoạn đã chọn.

## Dấu hiệu đã làm chủ

Chấm 2 điểm mỗi phần: nhận diện đúng bốn bản ghi và chiều; ma trận đối xứng có sáu phép so riêng; tái tạo được một ô bằng tay; báo đúng thay đổi khi cắt đoạn; phân biệt quan sát và suy luận tiến hóa. Đạt từ 8/10 và phải chỉ ra được cặp thay đổi thứ hạng. Nếu dùng sai mẫu số, quay về dữ liệu một codon rồi lập lại bảng. ĐA03 sẽ dùng mốc rbcL đầu tiên của Arabidopsis để tập kiểm chất lượng ở cấp từng vị trí.

## Xưởng mã · giải một ô ma trận bằng hai đường

Bắt đầu với một cặp để dễ kiểm từng ký tự. Phần đầu hai FASTA đều dài 300 nt nhưng mỗi bản ghi đầy đủ dài trên 100.000 nt. Nếu lỡ chia cho chiều dài toàn lục lạp, giá trị có thể nhỏ đến mức trông như hai loài giống hệt. Hãy dùng kích thước thực của lát cắt trong hàm và từ chối trường hợp chuỗi ngắn hơn yêu cầu.

```python
from pathlib import Path
from analyze import read_fasta

def compare_prefix(a, b, n):
    """Trả số cột khác theo vị trí codon và tỷ lệ trên n cột."""
    assert n > 0 and n % 3 == 0 and min(len(a), len(b)) >= n
    # i=0, 1, 2 trong Python tương ứng vị trí 1, 2, 3 trong codon.
    positions = [sum(a[j] != b[j] for j in range(i, n, 3)) for i in range(3)]
    return positions, sum(positions) / n

seq = read_fasta(Path("rbcl_300.fasta"))
a, b = seq["NC_000932.1"], seq["NC_040849.1"]
assert compare_prefix(a, b, 300) == ([0, 1, 5], 0.02)
print(compare_prefix(a, b, 90))
```

Tự chọn một trong năm cặp còn lại, xuất danh sách vị trí 1-based bằng `[i+1 for i in range(300) if a[i] != b[i]]`. Đếm độ dài danh sách đó và so với tổng ba ô trong `expected.tsv`. Đây là hai cách tính cùng một đại lượng. Nếu tổng sai khác bằng nhau nhưng phân bố theo codon lệch một cột, hãy kiểm việc đổi vị trí một-based sang chỉ số Python.

## Phân tích độ nhạy · độ dài và tập cột

Bảng đầy đủ có 10 độ dài × 6 cặp = 60 hàng. Hình bên dưới chọn hai cặp để đọc được vị trí giao nhau. Mỗi cửa sổ đều bắt đầu ở base 1 của CDS. Các điểm lồng nhau nên không thể xem là mười phép lặp độc lập.

| Số cột | Arabidopsis–Brassica, số khác | Lúa–ngô, số khác | Cặp gần hơn trong hai cặp |
|---:|---:|---:|---|
| 90 | 4 | 0 | Lúa–ngô |
| 150 | 5 | 4 | Lúa–ngô |
| 180 | 5 | 6 | Arabidopsis–Brassica |
| 240 | 6 | 6 | Hòa ở 0,025 |
| 300 | 6 | 16 | Arabidopsis–Brassica |

![Tỷ lệ cột khác nhau đổi theo độ dài tiền tố rbcL từ 30 đến 300 nt ở hai cặp loài.](do-nhay.png)

Khoanh đoạn 150→180 nt. Có hai cột khác mới ở lúa–ngô và không có cột khác mới ở Arabidopsis–Brassica nên thứ hạng đổi tại hai điểm lưới này. Khi đến 240 nt hai tử số bằng nhau. Kéo dài thêm không bắt buộc làm thứ hạng thay đổi theo một hướng duy nhất. Muốn tìm chính xác base nơi xuất hiện sai khác mới, xem trực tiếp danh sách chỉ số thay vì nội suy một đoạn thẳng từ đường vẽ.

Một phép thử khác giữ nguyên 300 nt nhưng chỉ dùng hai vị trí đầu của 100 codon. Arabidopsis–Brassica còn 1/200, lúa–ngô còn 8/200. Ghi 1/300 trong phép thử này sẽ làm mẫu số chứa 100 ký tự đã bị loại. Phép bỏ vị trí thứ ba cũng không tự phân loại các thay thế đồng nghĩa: phải dịch từng codon nguồn và đích nếu muốn trả lời câu hỏi ấy.

## Thảo luận và gói nộp

Trong một ứng dụng đối chiếu trình tự mẫu thực vật, kết quả 0/90 chỉ cho phép nói hai mẫu chia sẻ đoạn đã đọc. Cần thêm vùng phân biệt, thêm mẫu trong mỗi loài và kiểm chứng bằng nguồn định danh độc lập trước khi biến điều đó thành kết luận nhận dạng loài. Một gene lục lạp mang lịch sử của locus; nếu câu hỏi thay đổi thành quan hệ của cả loài, cần thiết kế lấy mẫu và suy cây thích hợp.

Kiểm gói nộp gồm FASTA và phiên bản bốn nguồn, ma trận 4 × 4 có đơn vị, bảng 60 hàng, hình thay đổi độ dài, một trường hợp hòa và đoạn thảo luận về giới hạn. Đổi hai chuỗi đầu vào trong một phép so và xác nhận khoảng cách giữ nguyên; người nhận cần tái tạo được hai tử số 5 và 6 ở 180 nt. Áp dụng thang 10 điểm ở phần “Dấu hiệu đã làm chủ”.

## Chạy lại từ gói đã giải nén

Giải nén cả ZIP, mở thư mục `so-sanh-rbcl` và chạy các lệnh dưới đây. `do_nhay.py` dùng thư viện chuẩn Python 3. Bảng chuẩn `doi-chieu-do-nhay.tsv` lưu số xuất từ phiên biên soạn. Chọn tên đầu ra riêng để giữ nguyên bảng chuẩn.

```sh
python -X utf8 do_nhay.py --verify --out phan-tich-cua-toi.tsv
python -X utf8 ve_hinh.py
```

Để dựng lại ba PNG, môi trường cần Matplotlib và NumPy. Trên Colab, mở `DA02-xuong-thuc-hanh.ipynb`, rồi tải chính ZIP của đồ án khi ô đầu yêu cầu. Khi dùng Jupyter tại máy, mở notebook ngay trong thư mục đã giải nén. Notebook cho phép tính lại một trường hợp, thay tham số, kiểm đáp án và xuất bảng kết quả.

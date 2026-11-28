# ĐA03 · Khi lọc chất lượng, những vị trí nào bị mất?

**Chặng học** · HP10–HP12, ôn lại cách xử lý thiếu ở HP14. Ba phiên khoảng 40–60 phút. Bạn phải quyết định có nên dùng một ngưỡng lọc cho bộ quan sát này và nêu rõ cái giá của quyết định đối với vị trí có độ phủ thấp.

## Tóm tắt và giả thuyết cần kiểm

Ở tám vị trí, lọc để chỉ giữ base Q30 làm số dương giả giảm từ ba xuống một, nhưng làm hai vị trí thiếu độ phủ. Vì một trong hai vị trí ấy có ALT thật theo bảng mô phỏng, tỷ lệ phát hiện trên mọi vị trí dương giảm từ 3/4 còn 2/4. Bài này dạy cách đánh giá một quy tắc khi nó có quyền trả về “không đủ thông tin”, một tình huống mà chỉ báo độ chính xác dễ che khuất.

Hai giả thuyết cần kiểm riêng: nếu nhóm read chất lượng thấp chứa tín hiệu ALT nhiễu, lọc chúng có thể giảm gọi nhầm; nếu nhóm đó đồng thời đóng góp nhiều độ phủ ở vị trí dương, lọc chúng có thể làm mất một lệnh gọi đúng. Trước khi chạy, viết một ví dụ số cho mỗi cơ chế và phân biệt bốn vị trí dương thật với số lượt đọc hỗ trợ ALT tại một vị trí. Vật liệu trong gói được thiết kế để tách hai cơ chế trên máy tính.

![Quy trình giữ read đạt Q, quyết định theo DP và tỷ lệ ALT, sau đó chấm với nhãn chuẩn của tám vị trí.](quy-trinh.png)

## Phiên 1 · Lập phiếu dữ liệu trước khi xem nhãn

Tám vị trí tham chiếu lấy từ CDS rbcL của Arabidopsis, trích ở ĐA02. **REF** và tọa độ genome là thật. **ALT**, số lượt đọc ở Q10/Q30 và nhãn chuẩn trong `truth.tsv` được tạo cho thí nghiệm trên máy. Mỗi hàng chỉ là một bài thử quy tắc gọi có hay không có ALT; đây là mô hình đơn giản để tách tác động của ngưỡng. [Bản ghi lục lạp NC_000932.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1)

Dùng `pileup.tsv` trước, che `truth.tsv`. **Độ phủ** DP là tổng số lượt đọc hợp lệ ở vị trí sau khi lọc. **Tỷ lệ read hỗ trợ ALT** là số read ALT / DP; đại lượng này được tính trong một quan sát. Để gọi ALT, yêu cầu DP ≥ 6 và tỷ lệ ≥ 0,25. Khi độ phủ dưới 6, ghi NC. Ví dụ V3 còn 3 ALT và 9 REF ở Q30; 3/12 đúng bằng ngưỡng nên được gọi dương.

## Phiên 2 · Tính hai kịch bản

1. Giữ mọi read. Ở V2, 6 ALT chất lượng thấp và 10 REF chất lượng cao cho 6/16. Gọi dương. Sau lọc Q30 còn 0/10, gọi âm. Khi mở nhãn, V2 âm thật. Như vậy lọc đã sửa một dương tính giả.
2. Ở V4, ban đầu có 3 REF, 6 ALT, DP = 9. Sau lọc chỉ còn 3 REF, 2 ALT. Tỷ lệ 2/5 vẫn cao nhưng DP không đủ. V4 chuyển từ dương sang **không gọi được** và nhãn thật vẫn dương.
3. Lập bảng mỗi vị trí ở hai ngưỡng. Sau đó mở `truth.tsv`, ghép theo ID và đếm TP, FP, TN, FN bên cạnh NC có nhãn dương/âm. Đảo thứ tự nhãn để kiểm mã không ghép theo số dòng.

```sh
python -X utf8 analyze.py --q 0 --verify
python -X utf8 analyze.py --q 30 --verify
python -X utf8 analyze.py --q 30 --min-af 0.20
```

| Hạng mục | Giữ Q10 + Q30 | Chỉ giữ Q30 |
|---|---:|---:|
| TP / FP / TN / FN | 3 / 3 / 1 / 1 | 2 / 1 / 2 / 1 |
| Không gọi, nhãn dương / âm | 0 / 0 | 1 / 1 |
| Precision trên các lệnh gọi dương | 3/6 | 2/3 |
| Độ nhạy trên mọi vị trí dương chuẩn | 3/4 | 2/4 |
| Tỷ lệ vị trí có kết luận | 8/8 | 6/8 |

![So các lệnh gọi ở Q0 và Q30 theo sáu nhóm TP, FP, TN, FN, NC dương và NC âm. Q30 có hai vị trí không gọi được.](minh-hoa.png)

## Phiên 3 · Đưa ra quyết định có điều kiện

Nếu chỉ báo recall trên những vị trí gọi được, kịch bản Q30 cho 2/(2+1). Nếu mục tiêu là tìm đủ bốn vị trí dương của bộ thử, chỉ có 2/4 được tìm lại. Viết hai câu với hai mẫu số, xác định người đọc nào cần mỗi chỉ số. Khi giảm ngưỡng tỷ lệ xuống 0,20 ở Q30, kiểm V6 có 2/9 và nhãn âm. Đề xuất một tiêu chí áp dụng trước khi nhìn đáp án khi mở rộng sang bộ độc lập.

Nộp bảng các quyết định trước/sau, một hình cột ghi cả nhóm NC, lệnh chạy và một khuyến nghị có điều kiện về lựa chọn ngưỡng. Điểm tự chấm gồm đúng quy tắc biên (2), ghép ID (2), bảng nhầm lẫn (2), hai mẫu số của độ nhạy (2), ảnh hưởng của thay đổi ngưỡng (2). Đạt từ 8/10 và phải giữ riêng vị trí NC. Khi gặp tỷ lệ methyl hóa ở HP14, áp dụng cùng thói quen kiểm phủ bằng 0 trước khi so mẫu.

## Xưởng mã · khóa quy tắc rồi mới chấm

Một bảng nhầm lẫn chỉ có nghĩa khi biết chính xác quy tắc ở ranh giới. Bắt đầu từ số nguyên REF và ALT sau lọc, dùng phân số để tránh sai lệch do dấu phẩy động khi so ngưỡng. Thứ tự hai điều kiện rất quan trọng: nếu kiểm tỷ lệ trước độ phủ, 1 ALT trên một lượt có thể được gọi dương dù quy tắc yêu cầu ít nhất sáu lượt.

```python
from fractions import Fraction

def classify(ref, alt, min_depth=6, min_af=Fraction(1, 4)):
    """Phân loại một vị trí từ số read còn lại, chưa cần nhãn chuẩn."""
    assert ref >= 0 and alt >= 0 and min_depth >= 1
    dp = ref + alt
    if dp < min_depth:
        return "NC"  # Giữ được phân biệt 0 lượt với 0 ALT trong nhiều lượt.
    return "ALT" if Fraction(alt, dp) >= min_af else "REF"

assert classify(9, 3) == "ALT"  # V3 ngay trên ranh 0,25.
assert classify(3, 2) == "NC"   # V4 có tỷ phần cao nhưng chỉ 5 read.
assert classify(10, 0) == "REF"
```

Sau khi hàm trên đã được khóa, một hàm chấm có thể ghép hai đầu vào theo ID. Ở vị trí thật dương, gọi ALT, REF, NC lần lượt đóng góp vào TP, FN, NC dương. Ba ô này phải cộng thành bốn. Làm tương tự cho bốn vị trí thật âm. Nếu chỉ còn sáu vị trí vì một phép nối đã vứt toàn bộ NC, hai đẳng thức này báo cho người đọc rằng bảng đã bị thu hẹp mẫu số.

## Phân tích độ nhạy · thay độ phủ và tỷ lệ ALT

Lưới mở rộng giữ Q ≥ 30, thay độ phủ tối thiểu qua 4, 6, 8 và 10 read, kết hợp với ngưỡng ALT 20%, 25% và 35%. Các bảng có cùng tám vị trí. Một phép so công bằng cần đánh giá cả độ bao phủ của quyết định và độ chính xác trong phần có quyết định. Ở ngưỡng ALT 25%, các số đếm sau có thể truy ngược đến từng dòng trong `pileup.tsv`.

| DP tối thiểu | TP / FP | NC dương / âm | Precision | Phát hiện trên 4 dương | Có kết luận trên 8 |
|---:|---:|---:|---:|---:|---:|
| 4 | 3 / 1 | 0 / 0 | 3/4 | 3/4 | 8/8 |
| 6 | 2 / 1 | 1 / 1 | 2/3 | 2/4 | 6/8 |
| 8 | 2 / 0 | 1 / 2 | 2/2 | 2/4 | 5/8 |
| 10 | 2 / 0 | 1 / 3 | 2/2 | 2/4 | 4/8 |

![Ở Q30, tăng độ phủ tối thiểu làm precision, tỷ lệ phát hiện trên mọi vị trí dương và tỷ lệ có kết luận thay đổi khác nhau.](do-nhay.png)

Tìm lý do precision tăng từ 2/3 lên 2/2 giữa DP 6 và 8. V8 có bốn REF và hai ALT, đủ độ phủ 6, nhãn âm trong mô phỏng. Khi đòi 8 lượt, vị trí ấy chuyển từ FP sang NC âm. Không có thêm dương thật nào được tìm thấy. Tăng ngưỡng tỷ lệ ALT ở DP 6 từ 25% lên 35% làm V3 có tỷ lệ 25% đổi từ TP thành FN. Khi precision đạt 100% ở một cấu hình, ghi ngay chỉ có bao nhiêu lệnh gọi dương đứng sau 100% ấy.

## Thảo luận và gói nộp

Nếu người đọc chỉ có nguồn lực đối chiếu danh sách ngắn, họ có thể chấp nhận bỏ sót để hạn chế số FP. Nếu muốn bao quát mọi vị trí chuẩn, họ cần xem NC cùng FN. Nêu mục tiêu và tiêu chí quyết định trước khi dùng nhãn để xếp hạng cấu hình. Lựa chọn cấu hình trên tám hàng rồi dùng lại tám hàng này để tuyên bố hiệu năng trên mẫu mới sẽ đánh giá quá lạc quan. Tọa độ REF thật giúp tập kiểm hệ quy chiếu; nhãn và read mô phỏng chưa cung cấp bằng chứng tần số ALT trong cây hay hiệu năng một thiết bị giải trình tự.

Gói nộp gồm bảng tám vị trí ở hai mức Q, bảng 12 cấu hình đầy đủ nhóm NC, một hình ghi rõ mẫu số ba đường, mã với một ca biên và một quyết định có điều kiện. Yêu cầu người nhận tìm lại V3 và V8 và giải thích hai cách giảm FP hoàn toàn khác nhau. Dùng thang 10 điểm của phiên 3 để tự chấm.

**Ca chấm chuyển giao.** Cho TP = 2, FN = 1, NC dương = 1 trên tám vị trí, trong đó tổng NC = 2. Học viên phải đưa ra cả recall trong phần gọi được 2/(2+1) = 2/3, tỷ lệ phát hiện trên mọi vị trí dương 2/(2+1+1) = 2/4 và tỷ lệ có lệnh gọi (8−2)/8 = 6/8. Khi chấm hai điểm cho mẫu số, dành một điểm cho hai tập dương và một điểm cho giải thích cái giá của NC trên toàn bộ vị trí.

## Chạy lại từ gói đã giải nén

Giải nén cả ZIP, mở thư mục `kiem-dinh-bien-the` và chạy các lệnh dưới đây. `do_nhay.py` dùng thư viện chuẩn Python 3. Bảng chuẩn `doi-chieu-do-nhay.tsv` lưu số xuất từ phiên biên soạn. Chọn tên đầu ra riêng để giữ nguyên bảng chuẩn.

```sh
python -X utf8 do_nhay.py --verify --out phan-tich-cua-toi.tsv
python -X utf8 ve_hinh.py
```

Để dựng lại ba PNG, môi trường cần Matplotlib và NumPy. Trên Colab, mở `DA03-xuong-thuc-hanh.ipynb`, rồi tải chính ZIP của đồ án khi ô đầu yêu cầu. Khi dùng Jupyter tại máy, mở notebook ngay trong thư mục đã giải nén. Notebook cho phép tính lại một trường hợp, thay tham số, kiểm đáp án và xuất bảng kết quả.

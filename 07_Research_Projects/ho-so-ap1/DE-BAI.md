# ĐA01 · Vì sao transcript AP1 dài hơn lại cho protein ngắn hơn?

**Chặng học** · HP01–HP05. Dành ba phiên, mỗi phiên khoảng 40–55 phút. Bàn giao một **hồ sơ định danh** để người khác có thể đi từ tên gene tới đúng trình tự, đánh số đúng CDS và kiểm lại hai độ dài protein.

## Tóm tắt và giả thuyết cần kiểm

Hai bản ghi RefSeq của gene AP1 ở cây *Arabidopsis thaliana* cho phép thử một dự đoán nghe hợp lý: mRNA càng dài, protein càng dài. Trong bản trích này, transcript tăng 257 nt trong khi CDS giảm 66 nt và sản phẩm giảm 22 aa. Bài hướng dẫn biến sự bất đồng đó thành một phép kiểm có thể lặp lại, rồi hỏi thêm một câu độc lập: nếu dùng tỷ lệ GC để mô tả transcript, kết quả nhạy đến mức nào với phần chuỗi đã chọn?

Trước khi mở bảng kết quả, hãy vẽ một transcript giả định chứa 5′ UTR, CDS và 3′ UTR. Hãy kéo riêng mép phải của 3′ UTR mà giữ nguyên CDS. Ghi lại hai độ dài mà bạn dự đoán sẽ thay đổi và giữ nguyên. Hình tự vẽ là mô hình tư duy; hai FASTA và các tọa độ dưới đây đến từ bản ghi thực của loài cây.

![Luồng ghép bản ghi, tách ba miền trên transcript rồi đếm GC với mẫu số riêng cho mỗi vùng.](quy-trinh.png)

## Phiên 1 · Cố định đối tượng và dự đoán

AP1 ở *Arabidopsis thaliana* có GeneID 843244. Trong bản trích RefSeq ngày 28/11/2026, `records.tsv` có hai transcript và hai protein. Một bạn cho rằng transcript dài thêm 257 nt sẽ cho nhiều amino acid hơn. Viết dự đoán của riêng bạn trước khi tính. Tìm cột nào xác định gene, cột nào xác định transcript và cột nào chỉ sản phẩm protein. [NCBI Gene AP1](https://www.ncbi.nlm.nih.gov/gene/843244)

**Phiên bản trình tự (accession.version)** gắn định danh bản ghi với một phiên bản chuỗi cụ thể. **CDS** là vùng mã hóa trên phân tử đang xét. Trong hai bản ghi này tọa độ đóng, bắt đầu từ 1 và CDS bao gồm stop. **UTR** là phần của mRNA trưởng thành ở ngoài CDS. Bảng dưới đây cho thấy vì sao phần mềm phải giữ cả tên hệ tọa độ lẫn phiên bản.

| Trường đọc | NM_105581.3 | NM_001334400.1 |
|---|---:|---:|
| Độ dài transcript | 1.300 nt | 1.557 nt |
| Đầu và cuối CDS trên transcript | 248…1018 | 248…952 |
| Sản phẩm nối qua protein_id | NP_177074.1 | NP_001320362.1 |

Kiểm lại từng hàng trên hai bản ghi công khai. Thông tin độ dài và tọa độ là dữ liệu nguồn; đề và phép kiểm do khóa học biên soạn. [Transcript 1](https://www.ncbi.nlm.nih.gov/nuccore/NM_105581.3) · [Transcript 2](https://www.ncbi.nlm.nih.gov/nuccore/NM_001334400.1)

## Phiên 2 · Tính trên giấy rồi viết bảng

1. Vẽ hai thanh biểu diễn transcript. Đặt vị trí 1 ở bên trái. Đánh dấu vị trí 248 rồi chỉ rõ base này thuộc CDS. Đếm được 247 nt ở 5′ UTR của cả hai transcript.
2. Với NM_105581.3, tính độ dài CDS bằng 1018 − 248 + 1 = 771 nt. Có 257 bộ ba gồm một stop, nên dự đoán 256 aa. Tính phần còn lại ở 3′ bằng 1300 − 1018 = 282 nt.
3. Làm lại cho NM_001334400.1. Kiểm tổng ba đoạn bằng đúng độ dài toàn transcript. Đặt hai biến đổi cạnh nhau. CDS ngắn đi 66 nt còn 3′ UTR dài thêm 323 nt; kết quả là toàn transcript dài thêm 257 nt và protein ngắn đi 22 aa.
4. Tạo `ho-so.tsv` gồm ID transcript, ID protein, tọa độ CDS, ba độ dài vùng, độ dài peptide, số base GC. Viết một đoạn 80–120 từ giải thích con số nào hỗ trợ kết luận và cần thêm dữ liệu gì nếu câu hỏi chuyển sang lượng RNA của cây.

![Hai transcript AP1 dài 1.300 và 1.557 nt. Cùng 247 nt UTR 5′, CDS lần lượt 771 và 705 nt.](minh-hoa.png)

## Phiên 3 · Chạy lại và thử làm sai có chủ đích

```sh
python -X utf8 analyze.py --verify
```

Chương trình đọc FASTA và metadata trong thư mục của nó; từng dòng đầu ra là một transcript. Đếm lại số G/C bằng tay trên 12 nt đầu, rồi viết lệnh đếm toàn bản ghi. Hai số đếm GC để đối chiếu là 515 và 596 theo thứ tự hai transcript trong bảng trên. Chép hai tệp đầu vào sang một thư mục mới, tráo thứ tự hai dòng trong TSV và chạy với `--data THU_MUC_MOI`. Kết quả sau sắp theo ID phải như cũ. Sau đó sửa riêng tọa độ cuối từ 1018 xuống 1017, quan sát phép kiểm phát hiện sai khung.

`prepare.py --out THU_MUC_MOI` dùng mạng để trích lại FASTA và tọa độ từ EFetch. Ghi ngày trích và so byte với bản đóng gói nếu bạn thực hiện bước này.

## Dấu hiệu đã làm chủ

Chấm 2 điểm cho mỗi phần: bản đồ gene–transcript–protein truy được nguồn; ba độ dài và quy ước stop đúng; bảng chạy lại được sau khi đảo hàng; phép thử sai bắt được lỗi; kết luận phân biệt độ dài với biểu hiện. Đạt từ 8/10 và bắt buộc đúng quy ước tọa độ cùng stop. Nếu lệch một amino acid, quay về hàng CDS và vẽ riêng codon cuối. Giữ manifest của đồ án để dùng làm mẫu khi trích bốn chuỗi ở ĐA02.

## Xưởng mã · biến tọa độ trên giấy thành một lát cắt

Khi đọc `seq[a:b]`, Python đưa ký tự a vào và dừng ngay trước b. CDS trên bản ghi lại đánh số từ 1 và lấy cả hai đầu. Do đó chỉ đầu trái cần trừ một. Hãy chạy đoạn sau trong thư mục đồ án và đối chiếu chính codon cuối, thay vì tin phép chia hết cho ba. Một đoạn sai vị trí đôi khi vẫn có độ dài chia hết cho ba.

```python
from pathlib import Path
from analyze import read_fasta

def split_transcript(seq, first, last):
    """Đổi từ tọa độ RefSeq 1-based đóng sang ba lát Python liền nhau."""
    assert 1 <= first <= last <= len(seq)
    # Chỉ số bắt đầu CDS của Python nhỏ hơn số trên bản ghi một đơn vị.
    return seq[:first - 1], seq[first - 1:last], seq[last:]

seq = read_fasta(Path("transcripts.fasta"))["NM_105581.3"]
left, cds, right = split_transcript(seq, 248, 1018)
assert (len(left), len(cds), len(right)) == (247, 771, 282)
assert cds[-3:] in {"TAA", "TAG", "TGA"} and left + cds + right == seq
print(len(cds) // 3 - 1, "aa")
```

Thử thay `first - 1` bằng `first` ở đầu CDS mà không đổi miền trái. Kiểm ghép lại sẽ mất một base, kiểm chiều dài CDS cũng hỏng. Một lỗi khác là để nguyên lát nhưng quên trừ một bộ ba kết thúc. Khi ấy kiểm ghép lại vẫn đạt, còn phép so với `protein_aa` mới bắt được lệch một aa. Hai phép kiểm bắt hai nguyên nhân khác nhau. Trong `analyze.py`, theo dõi từ khóa accession qua từng dòng và xác định chương trình có từ chối bản ghi lặp hay không.

## Phân tích độ nhạy · GC của phần nào?

Cùng một chuỗi có nhiều câu trả lời đúng cho câu hỏi “bao nhiêu phần trăm GC?”. Viết mẫu số vào tên cột. Với một miền R, tính GC% = 100 × (số G + số C trong R) / số base của R. Bảng dưới lấy số đếm nguyên bằng `do_nhay.py`. Hai giá trị sau dấu phẩy chỉ dùng để đọc. Tệp đối chiếu giữ riêng số GC và độ dài để người nhận có thể đổi cách làm tròn.

| Cửa sổ | NM_105581.3, GC / độ dài | GC% | NM_001334400.1, GC / độ dài | GC% |
|---|---:|---:|---:|---:|
| Toàn transcript | 515/1300 | 39,62 | 596/1557 | 38,28 |
| 5′ UTR | 82/247 | 33,20 | 82/247 | 33,20 |
| CDS kể cả stop | 352/771 | 45,65 | 317/705 | 44,96 |
| 3′ UTR | 81/282 | 28,72 | 197/605 | 32,56 |

![GC theo bốn miền trên mỗi transcript AP1. Tỷ lệ GC toàn bản ghi và riêng CDS có mẫu số khác nhau.](do-nhay.png)

Kiểm bằng phép cộng: transcript đầu có 82 + 352 + 81 = 515 base GC. Tỷ lệ toàn transcript là trung bình của các tỷ lệ miền có trọng số theo số nt. Nếu lấy trung bình cộng không trọng số của ba phần trăm, 5′ UTR 247 nt sẽ có cùng tiếng nói với CDS 771 nt. Thử tính cả hai kết quả và viết một câu giải thích vì sao chúng lệch nhau. Số GC tuyệt đối tăng ở transcript dài hơn dù phần trăm GC toàn transcript giảm. Điều đó xảy ra khi tử số tăng chậm hơn mẫu số.

## Thảo luận và gói nộp

Một người làm chú giải có thể dùng hồ sơ để rà tọa độ, stop, phiên bản, hoặc truy ra protein tương ứng. Muốn bàn về điều hòa biểu hiện, bạn còn cần loại mô, điều kiện và phép đo lượng RNA. Muốn kết luận hai trình tự là sản phẩm của một cơ chế nối exon cụ thể, phải đưa thêm bản ánh xạ exon lên hệ gene. Quan sát hai bản ghi trên mRNA trưởng thành chỉ thiết lập khác biệt vùng được chú giải trong chính hai phiên bản đó.

Trước khi giao bài, kiểm bốn vật chứng trong thư mục làm việc: bảng hai dòng ghi accession.version, protein_id và đơn vị; bảng tám tổ hợp transcript × vùng; hình chia miền có trục nt; một đoạn thảo luận nêu ít nhất một kết luận có thể kiểm và một dữ liệu cần bổ sung. Nhờ người khác tái tạo hàng 352/771 và chỉ ra phép kiểm sẽ hỏng khi bỏ base cuối. Sử dụng thang 10 điểm ở phần “Dấu hiệu đã làm chủ” để chấm hồ sơ.

## Chạy lại từ gói đã giải nén

Giải nén cả ZIP, mở thư mục `ho-so-ap1` và chạy các lệnh dưới đây. `do_nhay.py` dùng thư viện chuẩn Python 3. Bảng chuẩn `doi-chieu-do-nhay.tsv` lưu số xuất từ phiên biên soạn. Chọn tên đầu ra riêng để giữ nguyên bảng chuẩn.

```sh
python -X utf8 do_nhay.py --verify --out phan-tich-cua-toi.tsv
python -X utf8 ve_hinh.py
```

Để dựng lại ba PNG, môi trường cần Matplotlib và NumPy. Trên Colab, mở `DA01-xuong-thuc-hanh.ipynb`, rồi tải chính ZIP của đồ án khi ô đầu yêu cầu. Khi dùng Jupyter tại máy, mở notebook ngay trong thư mục đã giải nén. Notebook cho phép tính lại một trường hợp, thay tham số, kiểm đáp án và xuất bảng kết quả.

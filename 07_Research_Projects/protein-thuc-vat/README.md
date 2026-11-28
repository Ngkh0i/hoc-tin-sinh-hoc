# HP18 · Một amino acid có cho biết nó nằm ở bề mặt protein?

**Đồ án cấu trúc và học máy · 60–90 phút.** Một quy tắc chỉ nhìn loại amino acid có nhận được các vị trí lộ dung môi khi gặp một họ protein thực vật mới? Bạn sẽ phân loại **từng gốc amino acid** (residue), đối chiếu với diện tích tiếp cận dung môi suy ra từ cấu trúc tinh thể và giải thích một ca sai theo mỗi chiều. Nên hoàn thành HP15 (cấu trúc) và HP16 (đánh giá mô hình) trước khi làm.

## Bắt đầu ngoại tuyến

Mở terminal trong thư mục chứa trang này rồi chạy bằng Python 3. Chương trình đọc tệp cạnh nó, vì vậy cũng có thể gọi bằng đường dẫn đầy đủ từ thư mục khác.

```text
python -X utf8 analyze.py
python -X utf8 analyze.py --verify
```

Tệp `residues.tsv` chứa toàn bộ 242 residue có tọa độ chuẩn trong ba chain đã chọn. Có thể mở bằng trình soạn thảo hoặc bảng tính. Trước khi xem điểm, che hai cột cuối. Dự đoán cho I ở 1PLC:A:1, D ở 1PLC:A:2, L ở 1PLC:A:4 và L ở 1PLC:A:5. Hai vị trí L sẽ luôn nhận cùng dự đoán khi mô hình chỉ dùng loại amino acid. Sau khi mở cột diện tích, hãy tìm một giả định của quy tắc đã bị dữ liệu bác bỏ.

## Dữ liệu và nguồn gốc

Mỗi hàng ứng với bộ định danh `pdb_id + chain + residue_id`. `chain` và `residue_id` theo cách đánh số của tác giả trong tệp PDB, có giữ mã chèn nếu xuất hiện. `aa` dùng ký hiệu amino acid một chữ. `pfam` định danh họ/domain đã đối chiếu trong mục Pfam của polymer entity 1. `split` ghi cách chia chính thức. `sasa_A2` là diện tích tuyệt đối tính được, đơn vị Å². `label` là nhãn do dự án suy từ diện tích đó.

| PDB và chain | Protein và nguồn sinh học | Họ Pfam | Độ phân giải tia X | Residue quan sát | Vai trò |
|---|---|---|---:|---:|---|
| 1CRN:A | Crambin, *Crambe hispanica* subsp. *abyssinica* | PF00321, plant thionin | 1,50 Å | 46 | Train |
| 1A70:A | Ferredoxin, *Spinacia oleracea*. Bản ghi có biến thể E92K | PF00111, 2Fe–2S iron-sulfur cluster binding domain | 1,70 Å | 97 | Train |
| 1PLC:A | Plastocyanin, *Populus nigra* | PF00127, plastocyanin/azurin | 1,33 Å | 99 | Test |

Thông tin protein, loài, phương pháp và họ được kiểm tra ngày 28/11/2026. Các cấu trúc là kết quả thực nghiệm. Diện tích và nhãn là đại lượng tính từ tọa độ. Cấu trúc 1A70 có nguồn protein là rau bina và được sản xuất dị loài theo bản ghi. [1CRN](https://www.rcsb.org/structure/1CRN) · [1A70](https://www.rcsb.org/structure/1A70) · [1PLC](https://www.rcsb.org/structure/1PLC)

**Nguồn nhãn.** Mở model đầu tiên, chain A của đơn vị bất đối xứng. Chỉ giữ residue chuẩn có tọa độ và nguyên tử nặng của protein. Khi có vị trí thay thế, dùng lựa chọn occupancy mặc định của PDBParser. Tính SASA cho *cả chain đồng thời* bằng Shrake–Rupley, 960 điểm trên mỗi nguyên tử, bán kính đầu dò 1,4 Å và bán kính nguyên tử mặc định của Biopython 1.86. Cộng diện tích các nguyên tử cùng residue. Diện tích từ **30 Å² trở lên** mang nhãn `surface`, nhỏ hơn ngưỡng mang nhãn `core`. Áp ngưỡng trước khi làm tròn ba chữ số. Các nhãn này mô tả mức lộ theo quy ước tuyệt đối của bài. [Biopython · Shrake–Rupley](https://biopython.org/docs/1.86/api/Bio.PDB.SASA.html)

**Phạm vi sinh học.** Chỉ mô hình chuỗi đã tách riêng, với vị trí nguyên tử có trong tinh thể. Việc bỏ nước, kim loại, cofactor, phân tử lân cận và các chain khác có thể làm tăng SASA ở vị trí tiếp xúc. Phe và Gly có diện tích tối đa khác nhau, do đó một ngưỡng tuyệt đối có thể đối xử khác nhau với hai loại residue. Một cấu trúc chỉ lấy mẫu một trạng thái cấu dạng. Ba protein đại diện cho ba họ, chưa đủ để ước lượng độ chính xác trên mọi protein thực vật.

## Hai quy tắc và một họ giữ riêng

- **Mốc so sánh** chọn nhãn phổ biến nhất trên hai họ train. Có 101 vị trí `surface` và 42 `core`, nên mốc luôn dự đoán `surface`.
- **Quy tắc hydropathy** cố định trước khi so nhãn test. Nếu điểm Kyte–Doolittle > 0 thì dự đoán `core` (A, C, F, I, L, M, V), còn lại dự đoán `surface`. Đây là phép dùng thang điểm trên một residue của đồ án. [Bảng điểm Kyte–Doolittle](https://web.expasy.org/protscale/pscale/Hphob.Doolittle.html)
- **Họ đánh giá** mặc định là PF00127. Tất cả 99 residue của 1PLC ở cùng phía test. Nếu trộn từng residue cùng chain vào cả hai tập thì hai tập vẫn chia sẻ bối cảnh cấu trúc và họ. Cột SASA chỉ tạo đáp án. Dùng nó làm đầu vào dự báo sẽ để mô hình đọc được nhãn qua ngưỡng.

## Đọc kết quả và giải thích sai số

Chọn `surface` là lớp dương. TP là dự đoán surface đúng. FP là dự đoán surface cho residue core. FN là bỏ sót residue surface, TN là dự đoán core đúng.

| Quy tắc, test 1PLC | TP | FP | FN | TN | Precision | Recall | Accuracy |
|---|---:|---:|---:|---:|---:|---:|---:|
| Nhãn đa số train | 63 | 36 | 0 | 0 | 0,636 | 1,000 | 0,636 |
| Dấu của hydropathy | 50 | 11 | 13 | 25 | 0,820 | 0,794 | 0,758 |

Đặt tay vào hai mẫu số khác nhau. Precision của quy tắc thứ hai là 50/(50+11), tỷ lệ đúng trong những residue được báo surface. Recall là 50/(50+13), tỷ lệ tìm được trong các residue thực sự mang nhãn surface. Bốn ô cộng lại bằng 99. Quy tắc thứ hai tăng độ chính xác chung trên họ này, đồng thời bỏ sót 13 trong 63 residue lộ theo chuẩn tham chiếu.

| Vị trí test | Điểm Kyte–Doolittle | SASA | Từ dự đoán đến diễn giải |
|---|---:|---:|---|
| 1PLC:A:6, Gly | −0,4 | 0,000 Å² | Dự đoán surface, nhãn core. Một điểm hydropathy nhỏ hơn 0 vẫn đi cùng một vị trí bị che trong cấu dạng này. |
| 1PLC:A:1, Ile | +4,5 | 62,979 Å² | Dự đoán core, nhãn surface. Chỉ nhìn loại Ile bỏ qua vị trí đầu chuỗi và sự sắp xếp ba chiều. Chưa có thử nghiệm trong bài để quy sai số cho một nguyên nhân cụ thể. |

Trong bài dự đoán bốn residue mở đầu, hai vị trí L có SASA lần lượt 46,041 và 0,000 Å². Cùng loại amino acid vẫn có thể mang hai nhãn khác nhau. Để giải thích, có thể mở 1PLC trong trình xem RCSB, chọn chain A và quan sát các residue đó trên cùng một cấu trúc.

## Bài chuyển giao và sản phẩm nộp

1. **Dự đoán trước khi chạy.** Nếu giữ riêng PF00321 (crambin), bạn có kỳ vọng quy tắc hydropathy vẫn thắng mốc về accuracy? Viết lý do, sau đó chạy `python -X utf8 analyze.py --holdout PF00321`.
2. Tính lại precision, recall từ ma trận mới. Nhóm residue được giữ lại đã đổi ra sao? Vì sao xếp hạng hai phương pháp theo accuracy có thể đảo?
3. Lập một bảng kết quả có PDB/chain, mã họ, số residue, ma trận và hai phân số cho mỗi phương pháp. Viết năm câu gồm câu hỏi, quy ước nhãn, cách giữ họ, phát hiện và giới hạn. Chọn hai ca sai và phân biệt điều quan sát trực tiếp với giải thích giả thuyết.

<details><summary>Đáp án để tự kiểm sau khi hoàn thành lần hai</summary>

Với PF00321, test có 46 residue, 36 mang nhãn surface. Mốc đa số đúng 36/46 (0,783). Quy tắc hydropathy có TP=24, FP=2, FN=12, TN=8, precision 24/26 (0,923), recall 24/36 (0,667) và accuracy 32/46 (0,696). Trong họ này mốc đa số đạt accuracy cao hơn. Chênh lệch thành phần lớp và sai số theo họ ảnh hưởng phép so. Không có cơ sở để chọn một quy tắc tốt nhất cho mọi họ từ hai lần đánh giá này.

</details>

**Thang tự chấm, 5 điểm.** Mỗi mục đúng được một điểm. Xác định đúng đối tượng và khóa residue. Giải thích được nguồn nhãn và ngưỡng. Kiểm đủ bốn ô cùng hai mẫu số. Phân tích hai ca sai cụ thể. Nêu kết luận có giới hạn sau khi đổi họ. Đạt khi có ít nhất 4/5, gồm điểm về nguồn nhãn và ma trận.

## Tái tạo bảng từ tọa độ

Chỉ bước này cần mạng hoặc ba tệp tọa độ đã có sẵn, cùng Biopython và NumPy. Hai bước chạy `analyze.py` ở đầu trang dùng thư viện chuẩn. Giữ bản `residues.tsv` đã cung cấp để đối chiếu.

```text
python -m pip install biopython==1.86 numpy==2.3.5
python -X utf8 prepare.py --out rebuilt.tsv
python -X utf8 analyze.py --data rebuilt.tsv --verify
```

Môi trường biên soạn dùng Python 3.12. Nếu đã có tệp `1CRN.pdb`, `1A70.pdb` và `1PLC.pdb`, thêm `--pdb-dir DUONG_DAN_TOI_THU_MUC` vào lệnh chuẩn bị. Bản tải đến từ `https://files.rcsb.org/download/<PDB>.pdb`. Ba SHA-256 của nguồn nằm trong `STRUCTURES` của `prepare.py`. Nếu PDB thay phiên bản, chương trình dừng để người dựng đối chiếu. Chạy từ tệp gốc cùng phiên bản thư viện sẽ sinh lại bảng theo thứ tự xác định.

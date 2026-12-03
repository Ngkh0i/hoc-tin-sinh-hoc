/* Original comprehension exercises. Page spans refer to the private 2024 Handbook. */
(() => {
  'use strict';
  const exercises = [
    [243,257,'245–249','Tách độ lớn hiệu ứng khỏi p-value',
      'Hai nhóm cây có chiều cao trung bình 10 cm và 11 cm. Trong lần đo thứ hai trên nhiều cây độc lập hơn, hai trung bình vẫn là 10 và 11 nhưng p-value nhỏ hơn. Điều gì đã đổi? Có thể nói hiệu ứng sinh học đã lớn hơn không?',
      'Hiệu số trung bình vẫn là 1 cm, tương ứng 10% so với nhóm 10 cm. Số cây hoặc độ phân tán có thể làm độ chính xác của ước lượng thay đổi. Khi diễn giải nên xem hiệu số, khoảng bất định và thiết kế lấy mẫu bên cạnh p-value.'],
    [258,267,'260–265','Chín lần đo gồm mấy đơn vị độc lập?',
      'Ba cây được lấy mẫu độc lập. Mỗi mẫu được đọc nồng độ ba lần. Khi câu hỏi nói về sự khác nhau giữa các cây, n là 3 hay 9? Nếu ba lần đọc trên một cây gần giống hệt nhau, ta đã biết được điều gì?',
      'Có ba đơn vị sinh học độc lập, mỗi đơn vị có ba lần đo kỹ thuật. Những lần đo lặp giúp xem độ ổn định của phép đo; chúng không cung cấp thêm sáu cây. Nếu coi n = 9 cây, ta có thể đánh giá quá thấp bất định giữa các cây.'],
    [356,361,'356–360','Cùng chuỗi, hai kiểu thông tin',
      'Bạn nhận hai bản ghi với cùng dãy ký tự. Bản A có cả phiên bản trình tự, vị trí đặc trưng và nguồn chú giải. Bản B chỉ còn tên và dãy ký tự. Muốn kiểm tra đặc trưng nằm ở đâu theo bản chú giải, cần giữ gì?',
      'Giữ bản A và thông tin phiên bản. Chuỗi giống nhau chỉ cho biết các ký tự trùng nhau; bản B không cho biết chú giải, tọa độ đặc trưng hay nguồn nào đã tạo ra diễn giải đó. Hãy phân biệt dữ liệu trình tự với chú giải gắn trên nó.'],
    [362,366,'362–365','Hai bản ghi hay ba dòng trình tự?',
      'Bản ghi >leaf_A có hai dòng chuỗi AC và GT. Bản ghi >leaf_B có một dòng chuỗi AAA. Tổng cộng có bao nhiêu bản ghi, bao nhiêu ký tự trình tự? Nếu nối ba dòng chuỗi trước khi đọc tiêu đề sẽ mất gì?',
      'Có hai bản ghi. leaf_A dài 4, leaf_B dài 3, tổng 7 ký tự. Ngắt dòng bên trong một bản ghi là trình bày; tiêu đề phân định hai đối tượng. Ghép cả ba dòng làm mất ranh giới giữa leaf_A và leaf_B.'],
    [367,373,'369–372','Đọc điểm Phred bằng xác suất',
      'Hai vị trí có điểm Phred 20 và 30. Vị trí nào có xác suất gọi sai thấp hơn? Có thể từ hai số này suy ra đoạn đọc đã được căn vào đúng locus của bộ gene không?',
      'Với Q = −10 log10(P sai), Q20 tương ứng 0,01 và Q30 tương ứng 0,001. Xác suất sai dự kiến ở Q30 thấp hơn mười lần. Đây là độ tin cậy của phép gọi base; muốn đánh giá vị trí căn chỉnh còn cần thông tin khác.'],
    [374,385,'375–378','Tính GC của cả tập hay trung bình theo read?',
      'Hai read minh họa: GGGG dài 4 và AA dài 2. GC bằng bao nhiêu nếu gộp mọi base? Nếu tính phần trăm GC từng read rồi lấy trung bình, bạn thu được số nào?',
      'Gộp theo base cho 4/6 ≈ 66,7% GC. Tính theo từng read cho trung bình (100% + 0%)/2 = 50%. Khác biệt đến từ trọng số: cách đầu cho mỗi base một phiếu, cách sau cho mỗi read một phiếu. Ghi rõ mẫu số khi so kết quả.'],
    [386,390,'386–389','Có đảo ngược được phép chuyển định dạng?',
      'Trong một bản sao, bạn giữ cho mỗi read đúng hai trường là tên và trình tự, rồi bỏ điểm chất lượng. Ngày hôm sau có thể khôi phục điểm chất lượng ban đầu chỉ từ hai trường ấy không?',
      'Không. Nhiều bộ điểm chất lượng khác nhau có thể đi cùng một trình tự giống hệt nhau. Tệp chuyển đổi vẫn có thể dùng cho bài toán chỉ cần chuỗi, nhưng bản gốc cần được giữ nếu câu hỏi kế tiếp có liên quan chất lượng.'],
    [393,397,'394–397','Bắt đầu đọc hình từ chú giải',
      'Một trình duyệt bộ gene vẽ một hàng khối đậm nối bằng nét mảnh và một hàng cột cao thấp. Trước khi gọi khối đậm là exon hay cột cao là biểu hiện cao, bạn cần kiểm tra gì?',
      'Đọc tên từng track, nguồn dữ liệu, ý nghĩa ký hiệu và thang của trục dọc. Khối và nét có thể mã hóa cấu trúc bản ghi theo quy ước riêng. Cột cao có thể là độ phủ; cách gán nghĩa cho cột phụ thuộc vào track được nạp.'],
    [398,406,'401–405','Hai ảnh cùng vùng có so được trực tiếp?',
      'Hai ảnh IGV có cùng tên nhiễm sắc thể và cùng đoạn tọa độ. Một ảnh đặt trục tối đa 20, ảnh kia 100. Hai đỉnh chiếm nửa chiều cao khung. Hai đỉnh có cùng giá trị không?',
      'Nếu trục tuyến tính bắt đầu từ 0, nửa chiều cao tương ứng khoảng 10 và 50. Muốn đối chiếu, lưu định danh genome, đoạn tọa độ, track và phạm vi trục. Chỉ nhìn hình dạng tương đối sẽ bỏ sót khác biệt về thang.'],
    [407,416,'408–414','Cùng một khoảng qua hai hệ tọa độ',
      'Một đoạn nằm ở các base thứ 11 đến 15, đếm từ 1 và lấy cả hai đầu. Hãy viết cặp start/end trong GFF và BED. Kiểm tra độ dài theo từng quy ước.',
      'GFF là 11–15, dài 15 − 11 + 1 = 5. BED là [10, 15), dài 15 − 10 = 5. Chỉ đầu trái đổi số trong ví dụ này. So độ dài là cách nhanh để phát hiện lỗi lệch một base.'],
    [419,422,'420–422','Tên gọi và định danh ổn định',
      'Hai bảng chú giải dùng những tên khác nhau cho cùng một khái niệm. Bạn định ghép bảng dựa trên chuỗi tên hiển thị. Một bảng từ đồng nghĩa có thể giúp gì, và cần giữ gì để truy vết?',
      'Đối chiếu tên, từ đồng nghĩa và định nghĩa với định danh chuẩn. Giữ tên gốc, định danh ánh xạ, nguồn, phiên bản và trường hợp còn mơ hồ. Hai nhãn giống nhau chưa bảo đảm hai nguồn dùng cùng một nghĩa.'],
    [423,431,'423–428','Đọc đúng quan hệ trong ontology',
      'Một sơ đồ ghi “A là một loại B”; sơ đồ khác ghi “C là thành phần của D”. Có nên gộp hai nhãn quan hệ ấy thành một mũi tên “giống nhau” khi làm bản đồ kiến thức?',
      'Không. Quan hệ thứ nhất xếp A vào một lớp rộng hơn; quan hệ thứ hai mô tả thành phần trong một cấu trúc. Xóa tên quan hệ khiến người đọc có thể suy nhầm rằng mọi thành phần của D đều là một loại D.'],
    [434,441,'434–439','Ba câu hỏi của Gene Ontology',
      'Một bảng ghi “nucleus”, “DNA binding” và “cell division” bên cạnh các sản phẩm gene. Ba cột nên mang nghĩa vị trí, hoạt động hay quá trình như thế nào?',
      'Nucleus thuộc ngữ cảnh thành phần tế bào; DNA binding là một hoạt động phân tử; cell division là một quá trình sinh học. Cùng một sản phẩm có thể có chú giải ở cả ba khía cạnh. Các khía cạnh trả lời những câu hỏi khác nhau.'],
    [442,452,'442–446','Tệp thuật ngữ và tệp liên kết',
      'Tệp thứ nhất liệt kê các mã GO, tên và quan hệ. Tệp thứ hai nối sản phẩm gene với mã GO và bằng chứng. Muốn biết vì sao sản phẩm X được gán chức năng Y, chỉ đọc tệp thứ nhất có đủ không?',
      'Tệp thuật ngữ giúp hiểu Y có nghĩa gì và nằm ở đâu trong cấu trúc GO. Mối liên kết của riêng X và thông tin bằng chứng phải tìm trong bản ghi chú giải. Nếu không thấy liên kết, chỉ có thể nói chưa thấy chú giải trong bộ dữ liệu đang đọc.'],
    [457,464,'459–463','Chọn nền cho phép đếm làm giàu',
      'Trong 100 gene đủ điều kiện được đo, 20 gene thuộc nhóm A. Trong danh sách 10 gene bạn quan tâm, có 4 thuộc A. Tỷ lệ nhóm A tăng bao nhiêu lần so với nền? Chỉ từ con số này đã kết luận có ý nghĩa thống kê chưa?',
      'Tần suất ở danh sách là 4/10 = 0,4; ở nền là 20/100 = 0,2. Tỷ số là 2 lần. Đây là độ làm giàu mô tả. Để đánh giá bất định còn cần phép kiểm, giả định và hiệu chỉnh cho số bộ gene đã thử.'],
    [465,469,'465–468','Hai công cụ cho hai danh sách khác nhau',
      'Bạn đưa cùng một danh sách gene vào hai dịch vụ; số định danh được nhận diện lần lượt là 80 và 62. Trước khi diễn giải sự khác nhau giữa các chức năng đứng đầu, bạn kiểm tra gì?',
      'So danh sách định danh được ánh xạ, mức trùng lặp, tập nền, phiên bản chú giải, kiểm định và cách hiệu chỉnh. Nếu chỉ 62 gene đi vào một phân tích, hai đầu vào thực tế đã khác nhau trước bước tính điểm.']
  ];
  window.flowWorked = (book,page) => {
    if(book!=='hb')return null;
    const row=exercises.find(([from,to])=>page>=from && page<=to);
    if(!row)return null;
    const [,,source,title,question,answer]=row;
    return {title,question,answer,source:'Ví dụ tự soạn của BioAtlas · đối chiếu Handbook 2024, tr. '+source};
  };
})();

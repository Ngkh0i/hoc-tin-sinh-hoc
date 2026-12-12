// Vi sinh vật học • Bài tập đọc bằng chứng và diễn giải số liệu.
// Tất cả số liệu là giả định dành cho bài tập. Các chỉ mục part bắt đầu từ 0.
// Đối chiếu OpenStax Microbiology, chương 1, 3–6, 8–9, 13–14 và Biology 2e, chương 20, 23.
// Protein đơn bào: doi.org/10.3389/fmicb.2022.1093464
// Azolla: marquee.botany.wisc.edu/botany_130/Manual/Cyanobacteria.pdf
(() => {
  window.makeCases.V = (seed) => {
    const cases = [];
    let i = 0;
    // Mỗi giải thích được xoay cùng lựa chọn tương ứng.
    function q(prompt, hint, a, wa, b, wb, c, wc) {
      const correct = [1,2,0,2,1,1,0,2,0,1,0,2,2,0,1,0,1,2,1,2,0][i++ % 21];
      const order = xs => xs.slice(3-correct).concat(xs.slice(0,3-correct));
      return {prompt, hint, correct, options:order([a,b,c]), why:order([wa,wb,wc])};
    }
    function n(prompt, hint, answer, unit, solution) {
      return {prompt, hint, answer, unit, tolerance:0.001, solution};
    }
    function add(id, part, title, context, ...steps) {
      cases.push({id, chapter:id.split('-')[0], part, title, context, steps});
    }

    add('V1-a',0,'Hai trang sổ của người quan sát',
      'Trong một triển lãm, trang A vẽ các ngăn hình hộp của lát bần năm 1665. Trang B mô tả những sinh vật nhỏ chuyển động trong nước vào thập niên 1670. Người biên soạn đã bỏ tên tác giả.',
      q('Ai gắn với trang A và thuật ngữ “cell”?','Nhớ đến cuốn Micrographia.',
        'Robert Hooke','Hooke dùng từ cell để gọi những khoang nhỏ ông thấy ở lát bần.',
        'Antonie van Leeuwenhoek','Các mô tả sinh vật nhỏ sống trong nước gắn với trang B.',
        'Louis Pasteur','Pasteur nghiên cứu hiện tượng lên men và tự sinh ở thế kỷ XIX.'),
      q('Chi tiết nào trên trang A có thể khiến người xem hiểu sai về một tế bào sống?','Vật liệu bần trưởng thành còn giữ phần nào của tế bào?',
        'Các ngăn trông rỗng','Bần trưởng thành gồm các tế bào đã chết. Vách còn lại tạo đường viền quanh những khoang trống.',
        'Các ngăn nằm cạnh nhau','Nhiều tế bào sống cũng nằm sát nhau trong mô. Cách xếp này chưa cho biết bên trong còn gì.',
        'Các ngăn có kích thước khác nhau','Tế bào sống cũng có thể khác kích thước. Hãy chú ý phần nằm trong đường viền.'),
      q('Một nhãn ghi “Trang B chứng minh vi sinh vật gây bệnh”. Điểm yếu của nhãn là gì?','Tách điều nhìn thấy khỏi quan hệ nhân quả.',
        'Thiếu dữ kiện gắn sinh vật với một bệnh','Mô tả chuyển động cho thấy có những vật thể nhỏ trong nước. Quan hệ với bệnh cần một chuỗi bằng chứng khác.',
        'Thiếu tên Latin nên chưa thấy được chuyển động','Tên khoa học giúp trao đổi thông tin. Việc ghi nhận chuyển động vẫn có giá trị trước khi đặt tên.',
        'Mốc năm quá sớm để quan sát sinh vật sống','Leeuwenhoek đã mô tả những sinh vật nhỏ sống trong nước vào chính giai đoạn này.'));

    add('V1-b',2,'Điều gì đã qua được cổ bình?',
      'Trong tranh minh họa thí nghiệm lịch sử của Pasteur, không khí vẫn thông qua cổ cong, bụi nằm lại ở khúc uốn và phần dịch phía dưới vẫn trong. Một bạn cho rằng bình trong vì đã bịt kín.',
      q('Chi tiết nào trực tiếp bác bỏ cách giải thích của bạn?','Tập trung vào từ “kín”.',
        'Đường thông khí còn liên tục','Nếu khí vẫn đi qua, giả thuyết cổ bình bịt kín không khớp với hình.',
        'Phần dịch có màu nhạt','Màu dịch không xác định được bình có thông với bên ngoài hay không.',
        'Bình làm bằng thủy tinh','Vật liệu không cho biết miệng bình đang đóng hay mở.'),
      q('Hai yếu tố nào đã được tách biệt trong lập luận lịch sử này?','Một thứ đi qua, thứ kia mắc lại.',
        'Sự hiện diện của không khí và sự tiếp xúc với bụi','Cổ cong cho phép trao đổi khí trong khi hạn chế hạt bụi từ ngoài đi xuống dịch.',
        'Sự hiện diện của oxy và của nitơ','Ống cong không phải màng chọn lọc hai khí này.',
        'Ảnh hưởng của ánh sáng và của nhiệt độ','Đề không mô tả sự khác biệt về ánh sáng hoặc nhiệt độ.'),
      q('Kết luận nào giữ đúng phạm vi của bằng chứng?','Phân biệt hiện tượng tự sinh đang được kiểm tra với nguồn gốc sự sống đầu tiên.',
        'Dữ kiện ủng hộ vai trò của nguồn vi sinh vật có sẵn từ ngoài','Trong bối cảnh này, tiếp xúc với không khí đơn thuần chưa đủ giải thích sự xuất hiện của vi sinh vật.',
        'Đã giải thích sự xuất hiện của tế bào đầu tiên trên Trái Đất','Thí nghiệm lịch sử không tái hiện môi trường Trái Đất sơ khai.',
        'Mọi hạt bụi đều là một tế bào sống','Bụi có thể mang vi sinh vật. Bằng chứng không đếm hay xác định từng hạt.'));

    add('V2-a',4,'Cùng thiếu màng nhân, khác nhánh tiến hóa',
      'Một sơ đồ đặt Bacteria và Archaea ở hai miền khác nhau. Trong cả hai ô, vùng chứa DNA của nhiễm sắc thể đều không có màng nhân bao quanh. Bảng kèm theo so sánh lipid màng điển hình của hai miền.',
      q('Đặc điểm chung trên sơ đồ cho phép dùng thuật ngữ nào?','Thuật ngữ ở đây mô tả kiểu tổ chức tế bào.',
        'Sinh vật nhân sơ','Cả hai đều thiếu nhân được bao bọc bởi màng. Tên này mô tả tổ chức tế bào.',
        'Sinh vật nhân thực','Nhân có màng bao là đặc điểm điển hình của tế bào nhân thực.',
        'Hai loài thuộc cùng một chi','Kiểu tổ chức tế bào là một đặc điểm rất rộng, chưa đủ để suy ra cấp chi.'),
      q('Dòng nào điền đúng vào cột Archaea trong bảng lipid điển hình?','Chú ý đồng thời liên kết với glycerol và dạng mạch hydrocarbon.',
        'Liên kết ether, mạch isoprenoid phân nhánh','Đây là sự kết hợp đặc trưng của lipid màng Archaea.',
        'Liên kết ester, acid béo thường không phân nhánh','Đây là mô hình thường dùng cho lipid màng Bacteria.',
        'Liên kết peptide, chuỗi amino acid','Liên kết này tạo khung polypeptide của protein. Bảng đang hỏi về lipid.'),
      q('Một bạn xóa hai nhánh và nhập thành một vì cùng thiếu màng nhân. Bạn ấy bỏ qua điều gì?','Một đặc điểm chung có thể được duy trì từ rất xa trong quá khứ.',
        'Quan hệ tiến hóa cần nhiều bằng chứng độc lập','Dữ liệu phân tử và hóa sinh có thể phân biệt các dòng tiến hóa dù chúng giống nhau ở tổ chức nhân.',
        'Mọi loài Archaea đều sống trong môi trường cực đoan','Nhiều Archaea sống ở môi trường thông thường nên nơi sống không phải tiêu chí tuyệt đối.',
        'Bacteria không có vật chất di truyền','Bacteria vẫn có DNA dù thiếu một nhân có màng bao.'));

    add('V2-b',1,'Ba lớp trong một hình cắt ngang',
      'Hình giản lược vỏ tế bào Gram âm điển hình có ba nhãn từ trong ra ngoài. A là màng sát bào tương, B là lưới peptidoglycan mỏng trong khoang chu chất, C là màng ngoài.',
      q('Nhãn nào là ranh giới trực tiếp của bào tương?','Đi từ trung tâm ra và dừng tại màng đầu tiên.',
        'A','Màng sinh chất ngăn bào tương với khoang chu chất.',
        'B','Lưới peptidoglycan nằm ngoài màng sinh chất.',
        'C','Màng ngoài ngăn khoang chu chất với môi trường.'),
      q('Vì sao B thường được vẽ thành lưới thay vì hai dải lipid?','Tìm thành phần giúp vách chịu lực.',
        'Các chuỗi đường được nối chéo bằng cầu nối peptide hoặc liên kết peptide trực tiếp','Kiến trúc mạng của peptidoglycan góp phần giữ hình dạng và chịu lực.',
        'Phospholipid xếp đuôi kỵ nước vào nhau','Đó là mô tả của lớp kép lipid ở màng.',
        'Ribosome xâu thành chuỗi trên mRNA','Nhiều ribosome trên một mRNA tạo polysome, thuộc bộ máy dịch mã.'),
      q('Đổi sang hình Gram dương điển hình, cặp thay đổi nào hợp lý?','Theo dõi riêng độ dày lưới và số màng.',
        'B dày hơn và không còn C','Mô hình Gram dương điển hình có peptidoglycan dày bên ngoài màng sinh chất, thiếu màng ngoài kiểu Gram âm.',
        'Mất A và giữ nguyên C','Cả hai mô hình đều cần màng sinh chất bao quanh bào tương.',
        'Giữ cả hai màng và bỏ hẳn B','Gram dương điển hình vẫn có lớp peptidoglycan phát triển.'));

    add('V3-a',0,'Hai tuyên bố trên cùng một biểu đồ',
      'Biểu đồ trong bài giảng thể hiện tốc độ tăng ròng của quần thể luôn bằng 0 suốt khoảng quan sát. Chú thích thứ nhất ghi “quy mô ổn định”, chú thích thứ hai ghi “mọi tế bào đều đã chết”.',
      q('Chú thích nào có căn cứ trực tiếp từ trục tung?','Đọc “mức tăng” khác với “số lượng”.',
        'Chú thích thứ nhất','Mức tăng ròng bằng 0 nghĩa là quy mô không đổi trong khoảng xét.',
        'Chú thích thứ hai','Để kết luận về sự sống của từng tế bào cần dữ kiện khác.',
        'Cả hai tương đương','Một quần thể khác 0 vẫn có thể giữ quy mô ổn định.'),
      q('Mô hình nào giải thích được kết quả mà vẫn có tế bào mới sinh ra?','Xét hiệu của hai đại lượng thay vì từng đại lượng.',
        'Số sinh ra cân bằng số mất đi','Hai dòng ngược chiều bằng nhau cho biến thiên ròng bằng 0.',
        'Chỉ có sinh ra, không có mất đi','Khi đó quy mô quần thể phải tăng.',
        'Số mất đi lớn hơn số sinh ra','Khi đó biến thiên ròng mang dấu âm.'),
      q('Từ “kìm khuẩn” mô tả trực tiếp điều gì trong lý thuyết kiểm soát vi sinh vật?','Nhìn vào quá trình mà từ “kìm” đề cập.',
        'Sự ức chế tăng trưởng của vi khuẩn','Đây là khái niệm về tăng trưởng. Đường biểu diễn ròng riêng lẻ vẫn chưa đủ kết luận cơ chế.',
        'Sự loại bỏ cả nội bào tử và mọi dạng vi sinh vật','Phạm vi này rộng hơn nhiều so với khái niệm kìm khuẩn.',
        'Sự biến mất của mọi vật liệu di truyền','DNA có thể còn hiện diện dù tế bào không tăng trưởng.'));

    add('V3-b',3,'Vật chất đi đâu khi bị loại khỏi một vùng?',
      'Mô hình minh họa tách vật lý vẽ 80 hạt trơ trước một ranh giới và 20 hạt trơ ở phía bên kia sau khi quá trình kết thúc. Có 60 hạt nằm lại trên ranh giới. Mỗi hạt được đếm một lần ở trạng thái cuối.',
      n('Bao nhiêu phần trăm số hạt ban đầu bị giữ lại?','Chia số hạt nằm trên ranh giới cho tổng số hạt lúc đầu.',75,'%',
        'Tỷ lệ giữ lại bằng 60/80 × 100 = 75%. Phần đi qua là 20/80 × 100 = 25%.'),
      q('Phép kiểm tra nào cho biết mô hình không làm mất hạt?','Cộng tất cả vị trí ở cùng một thời điểm.',
        '60 + 20 = 80','Tổng sau phân bố bằng lượng ban đầu. Các hạt chỉ đổi vị trí.',
        '80 + 20 = 100','Phép cộng này đếm 20 hạt đi qua hai lần vì chúng đã nằm trong 80 hạt ban đầu.',
        '60 − 20 = 40','Hiệu hai phần mô tả chênh lệch phân bố, không phải tổng số hạt.'),
      q('Vì sao hình này chưa thể dùng để tuyên bố một tác động diệt vi sinh vật?','Phân biệt vị trí của vật thể với trạng thái sống.',
        'Hình chỉ minh họa sự phân bố hạt trơ','Không có thông tin sinh học nào về khả năng sống hay chết.',
        'Vì tỷ lệ giữ lại cần được đổi thành số thập phân','0,75 và 75% biểu diễn cùng một đại lượng. Đổi cách viết không tạo bằng chứng sinh học.',
        'Vì tổng số hạt ở hai thời điểm bằng nhau nên mọi tế bào còn sống','Đếm hạt trơ không cho biết tình trạng của tế bào.'));

    add('V4-a',1,'Ánh sáng có cung cấp nguyên tử carbon?',
      'Sơ đồ dinh dưỡng ghi X lấy năng lượng từ ánh sáng và phần lớn carbon từ CO₂. Y cũng dùng ánh sáng nhưng lấy phần lớn carbon từ chất hữu cơ. Cả hai đều tạo được sinh khối.',
      q('Tên gọi nào phù hợp với Y theo hai trục đã cho?','Đọc nguồn năng lượng trước, nguồn carbon sau.',
        'Quang dị dưỡng','Ánh sáng cho tiền tố quang, carbon hữu cơ cho phần dị dưỡng.',
        'Quang tự dưỡng','Tên này phù hợp với X vì nguồn carbon chính là CO₂.',
        'Hóa dị dưỡng','Phần dị dưỡng đúng với Y, nhưng năng lượng Y sử dụng đến từ ánh sáng.'),
      q('Vì sao có thể dùng chung một nguồn năng lượng mà vẫn khác kiểu dinh dưỡng?','Một phân tử hữu cơ chứa vật chất. Một photon truyền năng lượng.',
        'Cung cấp năng lượng và cung cấp khung carbon là hai vai trò khác nhau','Năng lượng hỗ trợ quá trình tổng hợp. Các nguyên tử carbon phải đến từ nguồn vật chất.',
        'Ánh sáng biến trực tiếp thành nguyên tử carbon','Trong mô hình trao đổi chất, photon không cung cấp nguyên tử carbon.',
        'Cả hai đều phải dùng CO₂ vì cùng nhận ánh sáng','Y là phản ví dụ ngay trong sơ đồ.'),
      q('Nếu chỉ biết Z lấy năng lượng từ phản ứng hóa học, tên nào đã đủ căn cứ?','Đề có cho biết nguồn carbon chính của Z chưa?',
        'Hóa dưỡng','Đã xác định nguồn năng lượng. Cần thêm thông tin về carbon để phân biệt tự dưỡng hay dị dưỡng.',
        'Hóa tự dưỡng','Tên này thêm giả định rằng Z lấy carbon từ nguồn vô cơ.',
        'Hóa dị dưỡng','Tên này thêm giả định rằng Z lấy carbon từ nguồn hữu cơ.'));

    add('V4-b',0,'Hai vật liệu ẩm như nhau',
      'M và N có cùng tỷ lệ nước theo khối lượng. Trên giản đồ ở cùng nhiệt độ, hoạt độ nước a_w của M bằng 0,92 và của N bằng 0,80.',
      q('Vật liệu nào có hoạt độ nước lớn hơn?','Tách số đo về lượng nước khỏi chỉ số về trạng thái nước.',
        'M','0,92 lớn hơn 0,80. Hai mẫu bằng nhau về phần khối lượng nước, nhưng khác hoạt độ.',
        'N','Giá trị 0,80 thấp hơn 0,92.',
        'Bằng nhau vì cùng độ ẩm','Độ ẩm và hoạt độ nước là hai đại lượng khác nhau.'),
      q('Nguyên nhân nào về mặt hóa lý có thể giải thích sự khác biệt này?','Cùng một lượng nước có thể tương tác khác nhau với nền vật chất.',
        'Mức tương tác của nước với các thành phần khác nhau','Hoạt độ phản ánh trạng thái nhiệt động của nước. Thành phần chất tan và nền vật liệu có thể làm hoạt độ khác nhau.',
        'Đổi đơn vị khối lượng từ gam sang kilôgam','Tỷ lệ khối lượng không đổi nếu cả tử và mẫu cùng đổi đơn vị.',
        'Mỗi phân tử nước ở N có ít nguyên tử hydro hơn','Phân tử H₂O vẫn có hai nguyên tử hydro ở cả hai vật liệu.'),
      n('Nếu a_w = p/p₀, với p₀ là áp suất hơi của nước tinh khiết ở cùng nhiệt độ, thì p của N bằng bao nhiêu phần trăm p₀?','Đổi tỷ số của N sang phần trăm.',80,'%',
        'Ở N, p/p₀ = 0,80 nên p = 80% p₀. Đây là tỷ số áp suất hơi cân bằng, không phải phần khối lượng nước.'));

    add('V5-a',4,'Hai đường cong không cùng chiều',
      'Một đồ thị sinh thái ghi tổng số tế bào trong một vùng hồ giảm từ 100 xuống 80 đơn vị. Trong cùng khoảng đó, tổng khối lượng khô của chúng tăng từ 200 lên 240 đơn vị.',
      n('Khối lượng khô trung bình mỗi tế bào ở cuối khoảng là bao nhiêu theo quy ước của đồ thị?','Chia tổng khối lượng cho số tế bào ở cùng mốc.',3,'đơn vị',
        'Mốc cuối cho 240/80 = 3 đơn vị mỗi tế bào. Mốc đầu là 200/100 = 2.'),
      q('Vì sao hai đường có thể đi ngược chiều?','Viết tổng khối lượng dưới dạng một tích.',
        'Khối lượng trung bình tăng đủ để bù số lượng giảm','Số lượng còn 80% nhưng khối lượng trung bình bằng 150% ban đầu. Tích bằng 120%.',
        'Mỗi tế bào bắt buộc có khối lượng cố định','Nếu khối lượng từng tế bào luôn như nhau, hai đường sẽ cùng chiều.',
        'Khối lượng khô chỉ phản ánh nước','Khối lượng khô loại phần nước khỏi đại lượng đang xét.'),
      n('Khối lượng khô trung bình mỗi tế bào tăng bao nhiêu phần trăm so với ban đầu?','So phần tăng với giá trị ban đầu của chính đại lượng trung bình.',50,'%',
        'Từ 2 lên 3, mức tăng tương đối là (3 − 2)/2 × 100 = 50%. Còn 20% là mức tăng tổng khối lượng.'));

    add('V5-b',1,'Đường thẳng trên giấy bán log',
      'Một mô hình toán học biểu diễn log₁₀ của quy mô quần thể trên trục tung. Ba mốc cách đều có tung độ 2, 3 và 4. Sau đó đường cong nằm ngang ở 4.',
      n('Quy mô tại mốc thứ ba gấp mấy lần mốc thứ nhất?','Lấy 10 lũy thừa hiệu hai tung độ.',100,'lần',
        'Tỷ số là 10⁴/10² = 10² = 100. Hiệu 2 thuộc thang log.'),
      q('Ba điểm đầu phù hợp nhất với quy luật nào?','Một bước bằng nhau trên trục log tương ứng một tỷ số bằng nhau.',
        'Tăng theo cùng hệ số ở mỗi khoảng','Các giá trị gốc là 100, 1 000 và 10 000. Mỗi lần đều nhân 10.',
        'Cộng cùng một số tế bào ở mỗi khoảng','Mức tăng tuyệt đối lần lượt là 900 và 9 000.',
        'Mỗi khoảng quy mô tăng gấp đôi','Tăng gấp đôi ứng với bước log₁₀2 xấp xỉ 0,301.'),
      q('Đoạn ngang ở 4 cho biết điều gì về pha cân bằng của mô hình?','Phân biệt độ cao và độ dốc.',
        'Quy mô duy trì quanh 10 000','Độ dốc bằng 0, còn tung độ 4 tương ứng 10⁴.',
        'Quy mô trở về 0','Logarit của 0 không xác định.',
        'Mọi hoạt động trao đổi chất đã dừng','Đồ thị quy mô không đo trực tiếp trao đổi chất.'));

    add('V6-a',5,'Chồi nhỏ và số bộ nhiễm sắc thể',
      'Một tế bào nấm men lưỡng bội tạo chồi qua nguyên phân bình thường. Hình cuối cho thấy hai nhân con, một ở tế bào mẹ và một ở chồi. Chồi có kích thước nhỏ hơn mẹ.',
      q('Sau phân chia nhân, chồi mang mấy bộ nhiễm sắc thể?','Kích thước và mức bội thể là hai đại lượng riêng.',
        '2n','Nguyên phân bình thường bảo toàn số bộ nhiễm sắc thể.',
        'n','Giảm phân mới có bước giảm số bộ đi một nửa.',
        '4n','Nhân đôi DNA làm tăng lượng DNA nhưng không tự tăng số bộ sau nguyên phân.'),
      q('Vì sao chồi vẫn có thể nhỏ hơn mẹ?','Sự phân phối bào tương có bắt buộc đối xứng không?',
        'Bào tương phân bố bất đối xứng','Hai nhân có cùng mức bội thể dù lượng bào tương nhận được khác nhau.',
        'Chồi chỉ nhận một nửa số loại nhiễm sắc thể','Nguyên phân bình thường phân phối đầy đủ các loại nhiễm sắc thể.',
        'Chồi chưa có nhân','Hình đã chỉ rõ một nhân ở chồi.'),
      q('Nếu đề đổi tế bào mẹ thành đơn bội và giữ nguyên cách phân chia, kết quả nào đúng?','Áp dụng lại nguyên tắc bảo toàn mức bội thể.',
        'Cả hai nhân con đều n','Nguyên phân từ n cho hai nhân n.',
        'Cả hai nhân con đều 2n','Không có sự hợp nhất hai nhân đơn bội trong tình huống này.',
        'Chỉ nhân mẹ giữ n','Nhân của chồi cũng nhận bộ nhiễm sắc thể đầy đủ.'));

    add('V6-b',3,'Đường đi của một protein tiết',
      'Tranh tế bào nấm men đánh dấu lưới nội chất hạt, bộ máy Golgi, túi tiết, màng sinh chất và vách. Một protein đi theo con đường bài tiết cổ điển.',
      q('Ribosome nào tổng hợp phần lớn chuỗi protein này sau khi tín hiệu định hướng được nhận biết?','Chú ý bào quan mang các hạt ở mặt phía bào tương.',
        'Ribosome gắn lưới nội chất hạt','Chuỗi đang được tổng hợp đi vào lòng lưới nội chất theo con đường tiết cổ điển.',
        'Ribosome bên trong ty thể','Các ribosome này chủ yếu dịch mã mRNA của ty thể.',
        'Ribosome nằm trong lòng Golgi','Golgi tham gia biến đổi và phân loại, không chứa bộ ribosome dịch mã riêng.'),
      q('Sau lưới nội chất, bào quan nào tiếp tục biến đổi và phân loại protein?','Tìm trạm tiếp nhận các túi vận chuyển từ lưới nội chất.',
        'Bộ máy Golgi','Protein qua hệ túi dẹt của Golgi trước khi được phân phối tiếp.',
        'Nhân','Nhân lưu trữ phần lớn thông tin di truyền của tế bào.',
        'Ty thể','Ty thể tham gia chuyển hóa năng lượng, không phải trạm phân loại của tuyến tiết này.'),
      q('Ngay khi túi tiết hòa màng sinh chất, protein hòa tan trong lòng túi ở phía nào?','Theo dõi lòng túi khi màng túi mở ra.',
        'Phía ngoài màng sinh chất, có thể còn trong vùng vách','Lòng túi thông ra bên ngoài màng. Vách vẫn nằm xa hơn về phía ngoài.',
        'Trong bào tương','Màng túi giữ protein tách khỏi bào tương cho đến khi xuất bào.',
        'Trong chất nền ty thể','Con đường đang xét không đi qua ty thể.'));

    add('V7-a',0,'Một sợi hay cả cơ thể?',
      'Hình A phóng to một nhánh hình ống có vách ngăn ngang. Hình B thu nhỏ cùng vùng, cho thấy nhiều nhánh đan thành mạng trên lớp lá rụng.',
      q('Cặp thuật ngữ nào khớp với A rồi B?','Hypha là đơn vị hình sợi.',
        'Khuẩn ty rồi hệ sợi','Một hypha là một sợi. Mạng các sợi tạo thành mycelium.',
        'Hệ sợi rồi khuẩn ty','Thứ tự này đảo cấp tổ chức giữa hai hình.',
        'Bào tử rồi túi bào tử','Đề mô tả mạng sợi sinh dưỡng, chưa có dấu hiệu về túi chứa bào tử.'),
      q('Vách ngăn ngang cho biết đặc điểm nào?','Quan sát cách chia khoang dọc theo một sợi.',
        'Sợi có vách ngăn','Vách ngăn chia sợi thành khoang. Một số vách có lỗ thông giữa các khoang.',
        'Mỗi khoang chắc chắn chỉ có một nhân','Cần dữ kiện về nhân. Số vách không xác định được số nhân mỗi khoang.',
        'Mỗi khoang là một cá thể độc lập','Nhiều khoang có thể thuộc cùng một hệ sợi.'),
      q('Mạng phân nhánh có lợi thế gì khi nấm lấy chất dinh dưỡng từ lá rụng?','Chú ý diện tích tiếp xúc với vật liệu.',
        'Tiếp xúc với nhiều vùng của lớp lá','Các sợi mảnh phân nhánh tạo diện tích tiếp xúc lớn cho hấp thu.',
        'Tự chuyển sang quang hợp nhờ hình ống','Hình dạng sợi không tạo ra bộ máy quang hợp.',
        'Nuốt nguyên cả lá bằng thực bào','Nấm phân giải vật chất bên ngoài rồi hấp thu các phân tử nhỏ.'));

    add('V7-b',1,'Bào tử ở trong hay ở ngoài?',
      'Bản vẽ hai kiểu sinh sản vô tính cho thấy A có nhiều bào tử trong một túi chung, còn B có chuỗi bào tử hình thành lộ ra ở đầu cuống.',
      q('Tiêu chí nào giúp phân biệt trực tiếp hai hình?','Đường viền bao quanh cả cụm có ý nghĩa gì?',
        'Vị trí hình thành bào tử so với túi bao','A có túi chứa, còn B hình thành bào tử bên ngoài.',
        'Màu sắc của khuẩn ty','Đề không cho màu và màu không mô tả vị trí hình thành.',
        'Số bộ nhiễm sắc thể','Không có thông tin về mức bội thể trên hình.'),
      q('Tên gọi nào phù hợp với bào tử vô tính hình thành lộ ra ở B?','Phân biệt conidium với sporangiospore.',
        'Bào tử đính','Conidium hình thành ngoài túi bào tử.',
        'Bào tử trong túi bào tử vô tính','Sporangiospore phù hợp với hình A.',
        'Bào tử đảm hữu tính','Đề xác định đây là sinh sản vô tính.'),
      q('Nếu chỉ còn ảnh các bào tử đã rời cuống, kết luận nào cần dè dặt?','Dữ kiện không gian nào đã mất?',
        'Bào tử trước đây được tạo trong hay ngoài túi','Ảnh rời không giữ quan hệ không gian giữa bào tử và cấu trúc sinh ra nó.',
        'Có bao nhiêu vật thể nhìn thấy trên ảnh','Vẫn có thể đếm các vật thể tách biệt hiện rõ.',
        'Đường viền của từng vật thể tròn hay dài','Hình dạng chiếu trên ảnh vẫn quan sát được.'));

    add('V8-a',3,'Bốn nhãn trong một trùng lông',
      'Sơ đồ trùng giày có nhân lớn, nhân nhỏ, không bào co bóp và không bào thức ăn. Một mũi tên chỉ nước dư đi ra, mũi tên khác theo hạt thức ăn vào bên trong.',
      q('Mũi tên nước dư đi ra gắn với cấu trúc nào?','Tìm bộ phận điều hòa lượng nước.',
        'Không bào co bóp','Không bào này thu và đẩy nước dư ra ngoài.',
        'Không bào thức ăn','Không bào thức ăn liên quan tiêu hóa hạt đã thu nhận.',
        'Nhân nhỏ','Nhân nhỏ giữ thông tin di truyền dòng mầm.'),
      q('Vì sao trùng giày nước ngọt phải đối mặt với dòng nước đi vào?','So sánh độ đậm đặc chất tan hữu hiệu hai phía màng.',
        'Dịch tế bào thường ưu trương so với nước ngoài','Nước đi vào theo thẩm thấu khi bên trong có nồng độ chất tan hữu hiệu cao hơn.',
        'Nước ngoài đậm đặc chất tan hơn bên trong','Quan hệ này sẽ thúc đẩy nước đi ra.',
        'Nước chỉ vào được khi đi cùng thức ăn','Nước còn có thể qua màng theo thẩm thấu.'),
      q('Nếu chuyển sang câu hỏi về biểu hiện gene phục vụ hoạt động thường ngày, nhãn nào quan trọng nhất?','Tách chức năng sinh dưỡng với thông tin di truyền dòng mầm.',
        'Nhân lớn','Nhân lớn đảm nhiệm phần lớn biểu hiện gene sinh dưỡng ở trùng giày.',
        'Nhân nhỏ','Nhân nhỏ đặc biệt quan trọng với quá trình hữu tính.',
        'Không bào co bóp','Cấu trúc này điều hòa nước chứ không phải nơi lưu bộ gene sinh dưỡng.'));

    add('V8-b',4,'Hai thế hệ trên cùng vòng đời',
      'Ở một loài tảo nâu xen kẽ thế hệ, thể bào tử có 24 nhiễm sắc thể trong mỗi nhân lưỡng bội. Bào tử đơn bội phát triển thành thể giao tử đa bào. Các lần phân bào đều bình thường.',
      n('Một nhân của thể giao tử có bao nhiêu nhiễm sắc thể?','Từ 2n suy ra n.',12,'NST',
        '2n = 24 nên n = 12. Bào tử nguyên phân thành thể giao tử vẫn giữ n = 12.'),
      q('Thể giao tử tạo giao tử bằng quá trình nào trong mô hình này?','Tế bào xuất phát đã là đơn bội.',
        'Nguyên phân','Mức bội thể n được giữ từ tế bào của thể giao tử đến giao tử.',
        'Giảm phân','Bước giảm từ 2n xuống n diễn ra ở thể bào tử.',
        'Thụ tinh','Thụ tinh kết hợp hai giao tử để tạo hợp tử.'),
      q('Một hình khác vẽ hai thế hệ có hình dạng gần giống nhau. Điều gì vẫn phân biệt được chúng?','Theo dõi bộ nhiễm sắc thể và loại tế bào sinh sản tạo ra.',
        'Thể 2n tạo bào tử giảm phân, thể n tạo giao tử','Sự xen kẽ thế hệ dựa vào vòng đời và bội thể, kể cả khi hình dáng giống nhau.',
        'Thế hệ lớn hơn luôn là 2n','Kích thước không quyết định số bộ nhiễm sắc thể.',
        'Cả hai đều 2n nếu hình dáng giống nhau','Hình thái giống nhau không loại trừ khác biệt về mức bội thể.'));

    add('V9-a',0,'Hai vòng bao quanh vật chất di truyền',
      'Hình một virion có lõi vật chất di truyền, lớp protein bao quanh lõi và một lớp lipid ở phía ngoài cùng. Hình thứ hai chỉ có hai thành phần đầu.',
      q('Thành phần nào ở cả hai hình được gọi là capsid?','Tìm lớp vỏ bằng protein.',
        'Lớp protein bao quanh lõi','Capsid là vỏ protein bao quanh bộ gene virus.',
        'Lớp lipid ngoài cùng','Đây là màng bao, vắng ở hình thứ hai.',
        'Phần vật chất di truyền','Bộ gene nằm trong capsid.'),
      q('Khác biệt giữa hai hình thuộc trục phân loại nào?','Tìm cấu trúc chỉ có ở hình thứ nhất.',
        'Có hay không có màng bao','Lớp lipid bên ngoài là dấu hiệu phân biệt ở đây.',
        'Bộ gene DNA hay RNA','Đề không ghi thành phần hóa học của bộ gene.',
        'Capsid xoắn hay đa diện','Hai kiểu đối xứng này chưa được mô tả.'),
      q('Một bạn suy ra hình thứ hai biểu diễn một tế bào nhân sơ vì không thấy màng nhân. Thiếu căn cứ nào?','Thiếu màng nhân chỉ là một đặc điểm âm tính.',
        'Chưa có cấu trúc tế bào như bào tương và ribosome','Virion có tổ chức phi tế bào. Tế bào nhân sơ vẫn có bào tương và ribosome.',
        'Chưa biết vật thể có màu gì','Màu minh họa không quyết định vật thể có tổ chức tế bào hay không.',
        'Chưa biết vật thể có hình cầu không','Nhiều vật thể khác nhau có cùng dạng cầu.'));

    add('V9-b',4,'Khi tác nhân không có capsid',
      'Hai thẻ khái niệm ghi A là viroid điển hình gồm RNA vòng ngắn không mã hóa protein, còn B là prion liên quan đến cấu dạng bất thường của protein.',
      q('Phân tử nào mang thông tin trình tự nucleotide trên thẻ A?','Đọc tên loại đại phân tử.',
        'RNA','Viroid có trình tự ribonucleotide.',
        'Protein','Protein có trình tự amino acid.',
        'DNA','Thẻ A mô tả RNA vòng.'),
      q('Đâu là điểm khác biệt căn bản của B so với A?','Chú ý cách mang thông tin cấu trúc.',
        'B gắn với trạng thái gấp cuộn của protein','Khái niệm prion dựa trên cấu dạng protein và không đòi hỏi bộ gene acid nucleic riêng.',
        'B có RNA dài hơn A','Prion không được định nghĩa bằng chiều dài RNA.',
        'B có thêm một vỏ capsid','Capsid không phải dấu hiệu xác định prion.'),
      q('Vì sao một phân tử RNA vòng bất kỳ chưa đủ để gọi là viroid?','Xét khả năng có nhiều loại RNA cùng hình học.',
        'RNA vòng cũng có thể là sản phẩm bình thường của tế bào','Hình vòng không xác định vai trò sinh học của phân tử RNA.',
        'Viroid bắt buộc phải mã hóa capsid','Viroid điển hình không mã hóa protein.',
        'Mọi viroid đều chứa DNA','Vật chất của viroid là RNA.'));

    add('V10-a',3,'Xoay một nhánh trên cây họ hàng',
      'Cây có gốc cho ba nhóm giả định A, B, C. A và B gặp nhau tại nút X. X và C gặp nhau tại nút Y gần gốc hơn. Hình không có thang thời gian.',
      q('Cặp nào là hai nhóm chị em trên cây?','Tìm nút chung gần ngọn nhất.',
        'A và B','Nút X nối trực tiếp A và B.',
        'A và C','Tổ tiên chung gần nhất của A và C là Y, cũng là tổ tiên của B.',
        'B và C','B gặp A tại X trước khi đi ngược về Y.'),
      q('Khi xoay hai nhánh con quanh X, điều gì giữ nguyên?','Theo dõi các đường nối thay vì vị trí trên trang.',
        'Tập hợp hậu duệ của X','X vẫn có hai hậu duệ A và B dù thứ tự hiển thị thay đổi.',
        'A luôn nằm bên trái B','Xoay hai nhánh có thể đảo thứ tự trái phải.',
        'Khoảng cách trên giấy từ A đến C','Khoảng cách hình học có thể thay đổi khi xoay nhánh.'),
      q('Cây này có cho biết A và B tách nhau cách đây bao nhiêu năm không?','Nút thể hiện thứ tự phân nhánh. Đề có quy đổi chiều dài thành năm không?',
        'Chưa thể suy ra số năm','Muốn định tuổi cần thông tin thời gian hoặc hiệu chuẩn phù hợp.',
        'Có, bằng số nút từ X đến gốc','Số nút đếm sự kiện phân nhánh chứ không đo thời gian.',
        'Có, bằng chiều dài nhánh tính theo milimét','Thiếu thang chuyển chiều dài thành năm.'));

    add('V10-b',0,'Khi tên thay đổi mà đối tượng vẫn còn',
      'Một danh mục giả định chuyển loài từ chi A sang chi B sau khi xem lại quan hệ họ hàng. Mã hồ sơ của loài được giữ nguyên và tên cũ được lưu làm tên đồng nghĩa.',
      q('Việc chuyển vị trí của loài vào chi khác thuộc hoạt động nào?','Phân biệt xếp nhóm với nhận diện một đối tượng mới.',
        'Phân loại','Xếp lại loài trong hệ thống nhóm là quyết định phân loại.',
        'Định danh một mẫu chưa biết','Hồ sơ đã xác định đối tượng từ trước.',
        'Đo mật độ quần thể','Đề không đưa ra số lượng hay thể tích.'),
      q('Tên đồng nghĩa giúp ích gì khi đọc các công bố cũ?','Tên nào từng xuất hiện trước lúc đổi chi?',
        'Nối tài liệu dùng tên cũ với tên hiện hành','Hai tên có thể cùng trỏ tới một đối tượng theo danh mục.',
        'Chứng minh hai loài mới vừa xuất hiện','Thay tên không tự phát sinh loài.',
        'Cho biết thời điểm loài bắt đầu tiến hóa','Năm công bố tên và thời điểm tiến hóa là hai mốc khác nhau.'),
      n('Một thư mục có 12 bài dùng tên cũ và 9 bài dùng tên mới. Bốn bài dùng cả hai. Có bao nhiêu bài riêng biệt?','Trừ phần giao đã đếm hai lần.',17,'bài',
        'Số bài riêng biệt bằng 12 + 9 − 4 = 17. Cộng thẳng sẽ đếm lặp bốn bài.'));

    add('V11-a',2,'Tỷ lệ cao hơn có cho nhiều protein hơn?',
      'Bảng minh họa protein đơn bào ghi A có 80 g chất khô chứa 60% protein. B có 120 g chất khô chứa 45% protein. Hai tỷ lệ đều tính trên chất khô.',
      n('A có bao nhiêu gam protein?','Nhân lượng chất khô với phần khối lượng protein.',48,'g',
        'A có 80 × 0,60 = 48 g protein.'),
      n('B có bao nhiêu gam protein?','Dùng đúng khối lượng ứng với tỷ lệ 45%.',54,'g',
        'B có 120 × 0,45 = 54 g protein.'),
      q('Nếu so hai phần cùng nặng 10 g chất khô, kết quả đổi ra sao?','Khi mẫu số bằng nhau có thể so trực tiếp tỷ lệ.',
        'A có nhiều protein hơn','A có 6 g và B có 4,5 g trên cùng 10 g chất khô.',
        'B vẫn có nhiều protein hơn','B chỉ dẫn trước khi tính toàn bộ 120 g so với 80 g của A.',
        'Bằng nhau vì cùng khối lượng khô','Cùng khối lượng chất khô nhưng khác tỷ lệ protein.'));

    add('V11-b',0,'Tên sản phẩm và thành phần thật',
      'Một bảng thành phần sinh khối nấm men khô ghi protein 52%, lipid 8%, carbohydrate 25% và phần còn lại gồm các chất khác. Tiêu đề dùng thuật ngữ protein đơn bào (SCP).',
      q('Nên đọc tên SCP thế nào trong trường hợp này?','Đối chiếu tên với tổng thành phần.',
        'Nguồn protein từ sinh khối vi sinh vật','SCP có thể chỉ sinh khối giàu protein còn chứa nhiều thành phần khác.',
        'Một phân tử protein duy nhất','Tên gọi không xác định một loại phân tử riêng lẻ.',
        'Chế phẩm protein tinh khiết 100%','Bảng chỉ ghi 52% protein.'),
      n('Phần các chất khác chiếm bao nhiêu phần trăm?','Tổng các nhóm là 100%.',15,'%',
        '100 − 52 − 8 − 25 = 15%. Đây là phần ngoài ba nhóm đã nêu.'),
      q('Để so thành phần amino acid của hai nguồn cùng có 52% protein, bảng này còn thiếu gì?','Tổng protein có cho biết tỷ lệ từng đơn phân không?',
        'Hàm lượng từng amino acid trên cùng cơ sở so sánh','Hai hỗn hợp protein có thể cùng tổng khối lượng nhưng khác thành phần amino acid.',
        'Màu sắc của sinh khối','Màu không cho biết tỷ lệ amino acid.',
        'Khối lượng bao bì','Bao bì không thuộc thành phần protein.'));

    add('V12-a',1,'Lần theo carbon của đường',
      'Trong bài đọc về sinh khối bèo hoa dâu Azolla, một sơ đồ lý tưởng hóa chỉ xét một phân tử glucose có sáu carbon chuyển thành hai phân tử ethanol, mỗi phân tử hai carbon, và CO₂. Bỏ qua sản phẩm khác.',
      n('Có bao nhiêu nguyên tử carbon nằm trong hai phân tử ethanol?','Nhân số phân tử với số carbon mỗi phân tử.',4,'nguyên tử',
        'Hai phân tử ethanol chứa 2 × 2 = 4 nguyên tử carbon.'),
      n('Cần bao nhiêu phân tử CO₂ để khép kín cân bằng carbon này?','Mỗi CO₂ có một nguyên tử carbon.',2,'phân tử',
        'Sáu carbon ban đầu trừ bốn carbon trong ethanol còn hai carbon, ứng với hai CO₂.'),
      q('Vai trò của NADH trong bước acetaldehyde chuyển thành ethanol là gì?','Acetaldehyde nhận electron trong bước khử.',
        'Cho electron và trở lại dạng NAD⁺','NADH bị oxy hóa khi acetaldehyde được khử. NAD⁺ có thể tiếp tục tham gia đường phân.',
        'Cung cấp hai carbon cho ethanol','Khung hai carbon đã có trong acetaldehyde.',
        'Trở thành CO₂ trong bước này','CO₂ được giải phóng khi pyruvate mất một carbon để tạo acetaldehyde.'));

    add('V12-b',3,'Một con số trên hai trục',
      'Một biểu đồ giả định về bioethanol từ Azolla có cột A ghi 30 g/L và cột B ghi 0,25 g ethanol trên mỗi gam nguyên liệu khô. Chú thích kết luận A lớn gấp 120 lần B.',
      q('Vì sao kết luận trên không hợp lệ?','Viết đầy đủ mẫu số của mỗi cột.',
        'Hai cột dùng mẫu số khác loại','A là nồng độ theo thể tích, B là tỷ số khối lượng. Phép chia không cho hệ số so sánh thuần túy.',
        'Vì 30 chia 0,25 không bằng 120','Phép tính số học đúng. Vấn đề nằm ở đơn vị.',
        'Vì tỷ số khối lượng không thể nhỏ hơn 1','0,25 g/g là một tỷ số hợp lệ.'),
      n('Nếu 30 g/L là nồng độ đồng nhất trong 2 L, tổng khối lượng ethanol là bao nhiêu?','Nhân nồng độ khối lượng với thể tích.',60,'g',
        '30 g/L × 2 L = 60 g. Đơn vị lít triệt tiêu.'),
      n('Nếu 60 g ethanol trên ứng với 240 g nguyên liệu khô, tỷ số khối lượng bằng bao nhiêu?','Dùng nguyên liệu khô làm mẫu số.',0.25,'g/g',
        '60/240 = 0,25 g/g. Hai cột có thể mô tả cùng một kết quả dưới hai góc nhìn.'));

    add('V13-a',1,'Từ cấu trúc phân tử đến lưới vách',
      'Tranh lý thuyết đặt cạnh nhau vòng β-lactam của penicillin, enzyme transpeptidase và mạng peptidoglycan. Ba nhãn lần lượt thuộc phân tử, đích tác động và cấu trúc tế bào.',
      q('Đặc điểm nào giải thích tên nhóm β-lactam?','Lactam là một amide vòng.',
        'Vòng amide bốn nguyên tử','Vòng β-lactam có bốn nguyên tử trong vòng, gồm một nitrogen.',
        'Một chuỗi đường phân nhánh','Chuỗi đường là thành phần của nhiều polymer sinh học, không định nghĩa β-lactam.',
        'Một lớp kép phospholipid','Lớp kép là kiến trúc màng tế bào.'),
      q('Transpeptidase tham gia công việc gì trong mô hình vách?','Nhìn vào các đoạn peptide của peptidoglycan.',
        'Tạo liên kết chéo giữa các đoạn peptide','Các liên kết này giúp nối các chuỗi thành mạng vách bền cơ học.',
        'Dịch mã mRNA thành chuỗi peptide','Ribosome đảm nhiệm dịch mã.',
        'Nhân đôi DNA trước phân chia','DNA polymerase tham gia tổng hợp DNA.'),
      q('Tại sao không thể chuyển nguyên sơ đồ đích này sang tế bào động vật?','Tìm cấu trúc đặc thù đang được xây dựng.',
        'Tế bào động vật thiếu vách peptidoglycan','Không có quá trình tạo liên kết chéo peptidoglycan tương ứng ở tế bào động vật.',
        'Tế bào động vật không có protein','Tế bào động vật có nhiều loại protein và enzyme.',
        'Tế bào động vật không có màng sinh chất','Màng sinh chất vẫn hiện diện. Đích đang xét thuộc quá trình tạo vách.'));

    add('V13-b',3,'Độ tinh khiết và khối lượng tịnh',
      'Bảng số liệu giả định trong bài đọc penicillin ghi phần A có 50 mg chất rắn với 80% khối lượng là chất đang xét. Phần B có 40 mg chất rắn với 95% là chất đó. Hai dòng đều dùng cùng cách tính.',
      n('Phần A có bao nhiêu miligam chất đang xét?','Lấy tổng chất rắn nhân phần khối lượng.',40,'mg',
        '50 × 0,80 = 40 mg. Phần còn lại nặng 10 mg.'),
      n('Phần B có bao nhiêu miligam chất đang xét?','Đổi 95% thành 0,95 trước khi nhân.',38,'mg',
        '40 × 0,95 = 38 mg. Phần còn lại nặng 2 mg.'),
      q('Câu nào tóm tắt đúng cả hai chỉ số?','So riêng phần trăm và số miligam.',
        'B tinh khiết hơn, A có nhiều chất đang xét hơn','95% lớn hơn 80%, trong khi 38 mg nhỏ hơn 40 mg.',
        'B cao hơn ở cả hai chỉ số','B có tỷ lệ cao hơn nhưng ít chất rắn tổng cộng hơn.',
        'A cao hơn ở cả hai chỉ số','A có lượng chất lớn hơn nhưng tỷ lệ chỉ là 80%.'));

    return cases;
  };
})();

// Các câu độc lập dùng cùng mã chương và dạng bài với sổ tay.
(() => {
  const items = [];
  function base(id, form, topic, prompt, hint) {
    const chapter = id.split('-')[0];
    return { id, subject: chapter[0], chapter, topic, prompt, hint,
      href: 'index.html#' + chapter + '/doc-dang/' + form };
  }
  function num(id, form, topic, prompt, hint, answer, tolerance, unit, solution) {
    items.push({ ...base(id, form, topic, prompt, hint), answer, tolerance, unit, solution });
  }
  function pick(id, form, topic, prompt, hint, correct, ...pairs) {
    items.push({ ...base(id, form, topic, prompt, hint), correct,
      options: pairs.map(p => p[0]), why: pairs.map(p => p[1]) });
  }

  num('N1-01', 3, 'Đổi lưu lượng', 'Dòng nước 1,8 m³/h đi qua bộ gia nhiệt ổn định. Khối lượng riêng là 1 000 kg/m³ và cₚ = 4,2 kJ/(kg·K). Cần bao nhiêu kW để nước nóng thêm 12 °C nếu bỏ qua tổn thất?',
    'Đổi m³/h thành kg/s trước khi nhân với nhiệt dung riêng.', 25.2, 0.05, 'kW',
    'Lưu lượng khối lượng bằng 1,8 × 1 000 / 3 600 = 0,5 kg/s. Công suất bằng 0,5 × 4,2 × 12 = 25,2 kJ/s = 25,2 kW. Nếu ra 90 720, đơn vị vẫn là kJ/h.');
  pick('N1-02', 1, 'Nhiệt và công khuấy', 'Bể kín, cứng chứa dịch một pha đồng nhất. Trục khuấy truyền 2 kW vào dịch. Nhiệt độ ổn định, không có nguồn nhiệt khác và bỏ qua biến thiên cơ năng. Nhiệt truyền qua thành thế nào?',
    'Dịch có tích lũy năng lượng khi nhiệt độ ổn định không?', 2,
    ['Bằng 0', 'Tích lũy bằng 0 chỉ khi có một dòng ra cân bằng công khuấy đi vào.'],
    ['2 kW đi vào', 'Như vậy dịch nhận tổng cộng 4 kW và sẽ nóng lên.'],
    ['2 kW đi ra', 'Công khuấy cuối cùng tiêu tán trong dịch. Nhiệt thoát qua thành phải bù đúng 2 kW đó.'],
    ['4 kW đi ra', 'Mỗi giây dịch sẽ mất ròng 2 kJ và nguội đi.']);
  num('N1-03', 2, 'Thời gian gia nhiệt', 'Áo nhiệt cấp đều 15 kW cho 90 kg dịch có cₚ = 4 kJ/(kg·K). Hệ mất 3 kW ra ngoài. Bỏ qua nhiệt dung thành bồn. Để tăng từ 25 lên 45 °C cần bao nhiêu phút?',
    'Dùng công suất ròng. Khi chia kJ cho kW, thời gian ban đầu là giây.', 10, 0.02, 'phút',
    'Dịch nhận 90 × 4 × (45 − 25) = 7 200 kJ. Công suất ròng bằng 15 − 3 = 12 kW. Thời gian bằng 7 200 / 12 = 600 giây, tức 10 phút.');

  num('N2-01', 1, 'Thông lượng và công suất', 'Vách phẳng dày 20 mm có diện tích 3 m² và hệ số dẫn nhiệt 0,4 W/(m·K). Hai mặt chênh 15 K. Khi dẫn nhiệt một chiều ổn định, công suất qua cả vách bằng bao nhiêu?',
    'Đổi 20 mm sang mét. Nhân thông lượng với diện tích.', 900, 0.5, 'W',
    'Thông lượng bằng 0,4 × 15 / 0,020 = 300 W/m². Qua 3 m², công suất là 300 × 3 = 900 W.');
  pick('N2-02', 5, 'Bức xạ ròng', 'Một vật xám ở 80 °C nằm trong khoang rất lớn có vách ở 20 °C. Biểu thức nào đúng cho phần phụ thuộc nhiệt độ của thông lượng bức xạ ròng từ vật?',
    'Đổi từng nhiệt độ sang kelvin trước khi tính lũy thừa.', 1,
    ['80⁴ − 20⁴', 'Nhiệt độ trong định luật Stefan–Boltzmann phải tính từ độ không tuyệt đối.'],
    ['353,15⁴ − 293,15⁴', 'Vật phát bức xạ và nhận bức xạ từ vách. Lấy hiệu hai lũy thừa bậc bốn theo kelvin.'],
    ['(353,15 − 293,15)⁴', 'Lấy lũy thừa của hiệu đã làm mất sự phụ thuộc vào mức nhiệt độ tuyệt đối.'],
    ['353,15⁴', 'Đây chỉ là phần vật phát ra. Vách 20 °C cũng bức xạ về phía vật.']);
  pick('N2-03', 6, 'Đối lưu và bức xạ', 'Một tấm nóng mất nhiệt đồng thời cho không khí và vách phòng bằng đối lưu và bức xạ. Biết hai công suất thoát lần lượt là 180 W và 70 W. Cần cấp bao nhiêu để giữ nhiệt độ tấm ổn định nếu chỉ có hai đường mất nhiệt này?',
    'Vẽ hai mũi tên cùng rời khỏi tấm.', 3,
    ['110 W', 'Cả hai dòng nhiệt đều ra ngoài, nên không lấy hiệu.'],
    ['180 W', 'Cấp đúng lượng mất do đối lưu sẽ còn thiếu 70 W do bức xạ.'],
    ['125 W', 'Trung bình hai công suất không cho tổng lượng nhiệt mất trong mỗi giây.'],
    ['250 W', 'Hai cơ chế cùng lấy nhiệt khỏi tấm. Cân bằng ở trạng thái ổn định đòi hỏi cấp 180 + 70 = 250 W.']);

  pick('N3-01', 1, 'Nhiệt trở nối tiếp', 'Hai lớp vách cùng diện tích có nhiệt trở 0,10 và 0,30 K/W. Dẫn nhiệt ổn định một chiều, tiếp xúc hoàn hảo, không sinh nhiệt. Nhiệt độ hai mặt ngoài chênh 40 K. Nhiệt độ giảm bao nhiêu qua lớp thứ hai?',
    'Hai lớp cùng một công suất nhiệt. Độ giảm nhiệt độ tỉ lệ với nhiệt trở.', 0,
    ['30 K', 'Lớp thứ hai chiếm 0,30 / 0,40 = 3/4 tổng trở nên chịu 3/4 × 40 = 30 K.'],
    ['10 K', 'Đây là mức giảm qua lớp thứ nhất có nhiệt trở nhỏ hơn.'],
    ['20 K', 'Chia đều chỉ đúng nếu hai nhiệt trở bằng nhau.'],
    ['40 K', 'Độ giảm này thuộc cả vách. Lớp đầu vẫn có nhiệt trở dương.']);
  num('N3-02', 2, 'Cáu bẩn và hệ số U', 'Hệ số truyền nhiệt ban đầu là 500 W/(m²·K). Tổng trở cáu bẩn tăng thêm 0,0005 m²·K/W trên cùng cơ sở diện tích. Các trở lực khác giữ nguyên. Tính U mới.',
    'Cộng trở cáu bẩn vào 1/U rồi lấy nghịch đảo.', 400, 0.5, 'W/(m²·K)',
    'Trở ban đầu trên một đơn vị diện tích là 1 / 500 = 0,002 m²·K/W. Trở mới là 0,0025 m²·K/W, nên U mới bằng 1 / 0,0025 = 400 W/(m²·K).');
  pick('N3-03', 4, 'Dẫn nhiệt qua ống', 'Với một đoạn ống trụ dài, dòng nhiệt đi từ mặt trong ra mặt ngoài. Vì sao trong nhiệt trở thành ống xuất hiện ln(r₂/r₁)?',
    'Xét một lớp mỏng tại bán kính r. Diện tích vuông góc đường truyền nhiệt là bao nhiêu?', 2,
    ['Nhiệt độ luôn tỉ lệ thuận với bán kính', 'Nếu tuyến tính theo r thì gradient sẽ không đổi, dù diện tích thay đổi theo r.'],
    ['Nhiệt trở hai mặt đối lưu bằng nhau', 'Logarit có ngay trong trở dẫn của thành trụ, độc lập với hai hệ số đối lưu.'],
    ['Diện tích truyền nhiệt thay đổi theo bán kính', 'Tại bán kính r, diện tích là 2πrL. Cộng các trở vi phân dr/(2πkrL) với k không đổi cho ln(r₂/r₁)/(2πkL).'],
    ['Nhiệt chỉ đi qua tiết diện tròn của ống', 'Mặt tròn vuông góc trục dùng cho dẫn dọc trục. Ở đây nhiệt đi xuyên thành.']);

  num('N4-01', 1, 'Tách tổn thất', 'Điện trở cấp 1 200 W cho tấm nóng ở trạng thái ổn định. Tấm mất 200 W do bức xạ, phần còn lại do đối lưu trên 0,5 m². Tấm nóng hơn không khí 40 K. Tìm h trung bình.',
    'Trong hAΔT chỉ dùng công suất đi theo đường đối lưu.', 50, 0.05, 'W/(m²·K)',
    'Công suất đối lưu là 1 200 − 200 = 1 000 W. Chia cho 0,5 × 40 được h = 50 W/(m²·K). Nếu ra 60, bạn đã tính cả bức xạ.');
  pick('N4-02', 6, 'Hơi ngưng thành màng', 'Hơi tinh khiết bão hòa ngưng trên mặt lạnh. Khi màng nước ngưng dày hơn, giả sử nhiệt truyền chủ yếu do dẫn qua màng, các nhiệt độ biên và hệ số dẫn nhiệt giữ nguyên. Điều gì xảy ra tại điểm đó?',
    'Hình dung lớp nước như một vách phẳng mỏng.', 1,
    ['Thông lượng tăng vì có nhiều nước hơn', 'Nhiều nước đọng làm đường dẫn nhiệt qua màng dài hơn.'],
    ['Thông lượng giảm vì trở dẫn qua màng tăng', 'Với dẫn nhiệt qua màng, q″ ≈ kΔT/δ. Màng dày hơn làm q″ nhỏ đi.'],
    ['Thông lượng giữ nguyên vì hơi bão hòa', 'Nhiệt độ bão hòa giữ nguyên vẫn cho phép thông lượng thay đổi khi chiều dày màng đổi.'],
    ['Dòng nhiệt đảo chiều', 'Chiều truyền do hai nhiệt độ biên quyết định. Màng dày lên chỉ làm thay đổi độ lớn.']);
  num('N4-03', 6, 'Ẩn nhiệt ngưng tụ', 'Hơi bão hòa ngưng hoàn toàn thành lỏng bão hòa ở cùng áp suất với lưu lượng 72 kg/h. Nhiệt ẩn là 2 250 kJ/kg. Độ lớn công suất tỏa ra bằng bao nhiêu?',
    'Dòng vào và ra khác pha dù cùng nhiệt độ. Đổi kg/h thành kg/s.', 45, 0.05, 'kW',
    'Lưu lượng bằng 72 / 3 600 = 0,020 kg/s. Mỗi kg nhả 2 250 kJ, nên công suất bằng 0,020 × 2 250 = 45 kW.');

  pick('N5-01', 4, 'Vì sao dùng C nhỏ hơn?', 'Hai dòng có suất nhiệt dung 2 và 5 kW/K, nhiệt độ vào lần lượt 90 và 30 °C. Không có chuyển pha. Vì sao tải cực đại tham chiếu lại là 120 kW?',
    'Thử lấy 300 kW chia cho suất nhiệt dung của từng dòng. Dòng nào vượt giới hạn nhiệt độ?', 3,
    ['Vì dòng có lưu lượng nhỏ hơn luôn có C nhỏ hơn', 'C bằng lưu lượng khối lượng nhân cₚ. Nếu cₚ khác nhau thì chỉ so lưu lượng là chưa đủ.'],
    ['Vì cả hai dòng đều đổi nhiệt độ 60 K', 'Cùng tải 120 kW, dòng có C = 5 kW/K chỉ tăng 24 K.'],
    ['Vì diện tích trao đổi nhiệt bằng 2 m²', 'Đề chưa cho diện tích. Tải cực đại tham chiếu xác định bằng hai dòng vào.'],
    ['Vì dòng có C = 2 kW/K đạt giới hạn nhiệt độ trước', 'Với cùng tải, dòng có C nhỏ hơn đổi nhiệt độ nhiều hơn. Khi dòng nóng giảm 60 K, tải là 2 × 60 = 120 kW.']);
  num('N5-02', 4, 'Số đơn vị truyền nhiệt', 'Hai dòng có suất nhiệt dung 2,5 và 4 kW/K. Biết U = 500 W/(m²·K) và diện tích truyền nhiệt 10 m². Tính NTU.',
    'Đưa UA và C nhỏ hơn về cùng đơn vị trước khi chia.', 2, 0.005, 'không thứ nguyên',
    'UA = 500 × 10 = 5 000 W/K = 5 kW/K. NTU = UA/Cmin = 5 / 2,5 = 2. Nếu ra 2 000, bạn đã chia W/K cho kW/K.');
  num('N5-03', 4, 'Hiệu quả ε', 'Dòng nóng vào 100 °C có C = 3 kW/K. Dòng lạnh vào 20 °C có C = 2 kW/K và ra ở 68 °C. Hai dòng không đổi pha. Tính hiệu quả ε theo phần trăm.',
    'Lấy tải thực của dòng lạnh chia cho tải cực đại tham chiếu.', 60, 0.05, '%',
    'Tải thực bằng 2 × (68 − 20) = 96 kW. Tải cực đại tham chiếu bằng 2 × (100 − 20) = 160 kW. Hiệu quả ε = 96 / 160 = 0,60 = 60%.');
  pick('N5-04', 1, 'Ghép hai đầu ngược chiều', 'Dòng nóng đi từ 100 xuống 50 °C. Dòng lạnh đi ngược chiều từ 20 lên 70 °C. Hai chênh nhiệt độ tại hai đầu thiết bị là bao nhiêu?',
    'Vẽ hai mũi tên ngược chiều rồi ghép các cửa ở cùng một đầu vật lý.', 1,
    ['80 K và −20 K', 'Bạn đã đặt hai cửa vào cùng một đầu, tương ứng cách ghép cùng chiều.'],
    ['30 K và 30 K', 'Đầu nóng vào có 100 − 70 = 30 K. Đầu nóng ra có 50 − 20 = 30 K. Khi hai chênh bằng nhau, LMTD cũng bằng 30 K.'],
    ['50 K và 50 K', 'Đó là mức thay đổi nhiệt độ dọc theo từng dòng, không phải chênh lệch giữa hai dòng tại một đầu.'],
    ['Không thể vì lạnh ra nóng hơn nóng ra', 'Hai cửa ra ở hai đầu khác nhau. Tại mỗi đầu, nóng vẫn cao hơn lạnh 30 K.']);
  pick('N5-05', 5, 'Khe vành khăn', 'Trong thiết bị ống lồng ống đồng tâm, đường kính trong của ống lớn là 50 mm và đường kính ngoài của ống nhỏ là 30 mm. Đường kính thủy lực dùng để tính Reynolds cho dòng lấp đầy khe vành khăn bằng bao nhiêu?',
    'Dùng 4 lần diện tích dòng chảy chia cho toàn bộ chu vi thấm ướt.', 2,
    ['10 mm', 'Đây là bề rộng theo bán kính của khe, bằng một nửa hiệu đường kính.'],
    ['40 mm', 'Trung bình hai đường kính không cho 4A/P của dòng trong khe.'],
    ['20 mm', 'Khe vành khăn là đường đi giữa hai ống. Với cả hai chu vi đều thấm ướt, 4A/P = (50² − 30²)/(50 + 30) = 20 mm.'],
    ['50 mm', 'Dùng đường kính này đã bỏ qua phần tiết diện và chu vi của ống nhỏ.']);

  num('N6-01', 1, 'Cân bằng chất khô', 'Cô đặc liên tục 1 200 kg/h dịch từ 12% lên 36% chất khô theo khối lượng. Hơi ra chỉ chứa nước. Bao nhiêu kg nước bốc hơi mỗi giờ?',
    'Tìm lượng sản phẩm bằng cân bằng chất khô, rồi lấy dòng cấp trừ sản phẩm.', 800, 0.1, 'kg/h',
    'Dòng cấp chứa 1 200 × 0,12 = 144 kg chất khô mỗi giờ. Sản phẩm bằng 144 / 0,36 = 400 kg/h. Hơi nước bằng 1 200 − 400 = 800 kg/h.');
  pick('N6-02', 3, 'Độ tăng nhiệt độ sôi', 'Hơi đốt ngưng ở 120 °C. Tại áp suất trong nồi, nước tinh khiết sôi ở 85 °C và dung dịch tăng điểm sôi 7 K. Bỏ qua ảnh hưởng cột chất lỏng. Chênh nhiệt hữu ích là bao nhiêu?',
    'Tìm nhiệt độ sôi thật của dung dịch trước khi trừ.', 0,
    ['28 K', 'Dung dịch sôi ở 85 + 7 = 92 °C. Hơi đốt nóng hơn dung dịch 120 − 92 = 28 K.'],
    ['35 K', 'Đây là chênh nhiệt khi nồi chứa nước tinh khiết.'],
    ['42 K', 'Điểm sôi tăng làm hai mức nhiệt độ tiến gần nhau, nên động lực giảm.'],
    ['7 K', 'Đây là mức tăng điểm sôi so với nước tinh khiết, chưa phải chênh nhiệt qua mặt đốt.']);
  num('N6-03', 2, 'Hơi đốt', 'Dịch vào đúng nhiệt độ sôi. Mỗi giờ cần bốc hơi 600 kg nước với ẩn nhiệt 2 300 kJ/kg. Hơi đốt nhả 2 000 kJ/kg và 92% nhiệt đó tới dịch. Tính lưu lượng hơi đốt.',
    'Mỗi kg hơi đốt chỉ truyền cho dịch 0,92 lần nhiệt ngưng.', 750, 0.2, 'kg/h',
    'Dịch cần 600 × 2 300 = 1 380 000 kJ/h. Mỗi kg hơi đốt cấp hữu ích 0,92 × 2 000 = 1 840 kJ. Cần 1 380 000 / 1 840 = 750 kg/h.');

  num('N7-01', 1, 'Đọc đơn vị độ tan', 'Mẻ đầu có 60 kg chất tan hòa trong 100 kg nước. Sau khi làm nguội, độ tan là 25 kg chất tan trên 100 kg nước. Không bay hơi, tinh thể khan và dịch mẹ bão hòa. Thu bao nhiêu kg tinh thể?',
    'Cơ sở của độ tan là khối lượng nước. Tinh thể khan không mang nước ra.', 35, 0.02, 'kg',
    'Vẫn còn 100 kg nước nên dịch mẹ giữ 25 kg chất tan. Khối lượng kết tinh là 60 − 25 = 35 kg. Dịch mẹ nặng 125 kg, chứa 20% chất tan theo khối lượng.');
  pick('N7-02', 3, 'Tinh thể ngậm nước', 'Tinh thể tách ra chứa 64% muối khan và 36% nước kết tinh theo khối lượng. Cân được 50 kg tinh thể, không dính dịch mẹ. Phải trừ gì khỏi lượng ban đầu để tính phần còn trong dịch mẹ?',
    'Cả muối lẫn nước đều đi vào pha tinh thể.', 2,
    ['50 kg muối khan', 'Khối lượng cân được bao gồm cả nước kết tinh.'],
    ['32 kg muối và 0 kg nước', 'Phần muối đúng nhưng 18 kg nước trong tinh thể cũng đã rời dịch mẹ.'],
    ['32 kg muối và 18 kg nước', 'Muối chiếm 50 × 0,64 = 32 kg. Còn lại 50 − 32 = 18 kg nước. Hai phần cộng đúng 50 kg.'],
    ['18 kg muối và 32 kg nước', 'Bạn đã hoán đổi tỷ lệ muối và nước. Muối chiếm hơn nửa khối lượng tinh thể.']);
  pick('N7-03', 5, 'Sấy thăng hoa', 'Ở giai đoạn sấy sơ cấp của quá trình sấy thăng hoa, nước rời lớp băng trong sản phẩm chủ yếu theo đường nào?',
    'Nghĩ đến hai pha tiếp xúc trực tiếp ở mặt thăng hoa.', 1,
    ['Băng → nước lỏng → hơi', 'Đường này có nóng chảy trước khi hóa hơi. Thăng hoa diễn ra trực tiếp từ pha rắn.'],
    ['Băng → hơi nước', 'Nước đá chuyển trực tiếp thành hơi. Phần nước liên kết còn lại chủ yếu được tách ở giai đoạn sấy thứ cấp.'],
    ['Hơi nước → băng', 'Đó là chiều có thể gặp ở bẫy lạnh, nơi thu hơi rời sản phẩm.'],
    ['Nước lỏng → băng', 'Đông đặc diễn ra ở khâu làm đông trước sấy và chưa lấy nước khỏi sản phẩm.']);

  pick('N8-01', 2, 'Van tiết lưu', 'Môi chất đi qua van tiết lưu ở trạng thái ổn định. Bỏ qua truyền nhiệt, công trục, thay đổi động năng và thế năng. Đại lượng nào giữ nguyên qua van?',
    'Viết cân bằng năng lượng cho thể tích kiểm soát có một cửa vào và một cửa ra.', 3,
    ['Áp suất', 'Van tạo sụt áp giữa hai phía của chu trình.'],
    ['Nhiệt độ', 'Môi chất có thể giảm nhiệt độ và hóa hơi một phần khi áp suất giảm.'],
    ['Entropy riêng', 'Tiết lưu là quá trình không thuận nghịch. Entropy riêng tăng khi có sụt áp thực qua van đoạn nhiệt.'],
    ['Enthalpy riêng', 'Không có nhiệt hay công trục trao đổi và đã bỏ qua các biến thiên cơ năng, nên h vào bằng h ra.']);
  num('N8-02', 4, 'COP lạnh', 'Máy lạnh lấy 18 kW từ kho và thải 24 kW ra ngoài. Chỉ xét chu trình lạnh ổn định, bỏ qua tổn thất khác. Hệ số làm lạnh COP bằng bao nhiêu?',
    'Công suất nén bằng nhiệt thải trừ nhiệt lấy từ kho.', 3, 0.005, 'không thứ nguyên',
    'Máy nén nhận 24 − 18 = 6 kW. COP lạnh = 18 / 6 = 3. Nếu dùng 24 / 6 = 4 thì bạn đang tính COP sưởi.');
  num('N8-03', 5, 'Dàn ngưng', 'Môi chất qua dàn ngưng với lưu lượng 0,12 kg/s. Enthalpy riêng giảm từ 430 xuống 250 kJ/kg. Bỏ qua thay đổi cơ năng. Dàn thải bao nhiêu kW?',
    'Để lấy độ lớn nhiệt thải, lấy enthalpy vào trừ enthalpy ra.', 21.6, 0.05, 'kW',
    'Mỗi kg nhả 430 − 250 = 180 kJ. Với 0,12 kg mỗi giây, dàn thải 0,12 × 180 = 21,6 kJ/s = 21,6 kW.');
  num('K1-01', 1, 'Mật độ dòng và lưu lượng', 'Hai khí khuếch tán đối mol, ổn định trong ống dài 2 cm, tiết diện 0,03 m². Nồng độ A giảm tuyến tính từ 6 xuống 2 mol/m³. Với D = 2 × 10⁻⁵ m²/s, có bao nhiêu mmol A đi qua tiết diện mỗi giây?',
    'Dùng Fick để tìm mol/(m²·s), nhân diện tích rồi đổi mol sang mmol.', 0.12, 0.001, 'mmol/s',
    'Gradient có độ lớn (6 − 2) / 0,02 = 200 mol/m⁴. Mật độ dòng là 2 × 10⁻⁵ × 200 = 0,004 mol/(m²·s). Qua cả ống, 0,004 × 0,03 = 0,00012 mol/s = 0,12 mmol/s.');
  pick('K1-02', 2, 'Khuếch tán đối mol', 'Trong hệ hai khí, A đi sang phải 2 mol/s và B đi sang trái 2 mol/s qua cùng mặt cắt. Khối lượng mol của A và B lần lượt là 44 và 28 g/mol. Dòng khối lượng ròng thế nào?',
    'Quy ước phải là dương rồi đổi riêng từng dòng mol sang g/s.', 1,
    ['Bằng 0', 'Tổng dòng mol triệt tiêu, nhưng mỗi mol A nặng hơn mỗi mol B.'],
    ['32 g/s sang phải', 'A mang 88 g/s sang phải, B mang 56 g/s sang trái. Dòng ròng là 88 − 56 = 32 g/s sang phải.'],
    ['32 g/s sang trái', 'Dòng A sang phải mang khối lượng lớn hơn dòng B sang trái.'],
    ['144 g/s sang phải', 'Đây là tổng hai độ lớn. Hai dòng thực tế có dấu ngược nhau.']);
  pick('K1-03', 3, 'Khí mang đứng yên', 'A bay hơi qua lớp khí B. Dòng mol ròng của B so với ống bằng 0. Nếu B có dòng khuếch tán khác 0 so với vận tốc trung bình mol, vì sao B vẫn đứng yên xét theo ống?',
    'Tách dòng của B thành phần khuếch tán và phần do chuyển động chung.', 3,
    ['Nồng độ B phải đồng đều', 'Dòng ròng bằng 0 vẫn cho phép tồn tại gradient nồng độ B.'],
    ['Dòng mol của A cũng bằng 0', 'A có thể bay hơi qua B dù B không đi qua biên pha lỏng.'],
    ['Hệ số khuếch tán bằng 0', 'Một hệ số khuếch tán bằng 0 không giải thích được dòng khuếch tán khác 0 đã nêu.'],
    ['Hai thành phần dòng của B bù nhau', 'Dòng khuếch tán của B và phần B do chuyển động chung có cùng độ lớn, ngược chiều. Tổng hai phần bằng 0.']);

  pick('K2-01', 2, 'Chiều truyền khối', 'Quy ước chiều dương từ khí sang lỏng. Phần mol A trong khí là y = 0,06. Khí cân bằng với pha lỏng hiện tại có y* = 0,09. Chiều truyền ròng của A là gì?',
    'Xét dấu của y − y* với hệ số truyền khối dương.', 2,
    ['Từ khí sang lỏng', 'Hấp thu theo chiều này cần y lớn hơn y*. Ở đây y thấp hơn y*.'],
    ['Không truyền vì y* là giá trị cân bằng', 'y* là giá trị giả định ở cân bằng với pha lỏng. Giá trị khí thực y vẫn khác y*.'],
    ['Từ lỏng sang khí', 'Động lực y − y* = −0,03 trái chiều dương đã chọn. A rời pha lỏng và đi vào khí.'],
    ['Phải biết diện tích mới tìm được chiều', 'Diện tích ảnh hưởng lượng truyền. Dấu động lực đã đủ xác định chiều.']);
  num('K2-02', 3, 'Mặt phân pha', 'Hai màng có cùng hệ số truyền khối trên cơ sở phần mol. Trong hai pha chính, y = 0,10 và x = 0,01. Tại mặt phân pha, yᵢ = 2xᵢ. Ở trạng thái ổn định, tìm xᵢ dưới dạng phân số.',
    'Cùng một dòng đi qua hai màng nên y − yᵢ = xᵢ − x khi hai hệ số bằng nhau.', 0.11/3, 0.0001, 'phần mol',
    'Từ 0,10 − 2xᵢ = xᵢ − 0,01 suy ra 3xᵢ = 0,11. Vậy xᵢ ≈ 0,03667 và yᵢ ≈ 0,07333. Độ giảm qua mỗi màng đều xấp xỉ 0,02667.');
  num('K2-03', 4, 'Trở lực hai màng', 'Đường cân bằng là y* = 2x. Hệ số riêng kᵧ = 0,04 và kₓ = 0,02 mol/(m²·s) trên cơ sở phần mol. Trở lực màng lỏng chiếm bao nhiêu phần trăm tổng trở quy về pha khí?',
    'Trên cơ sở y, hai trở lực lần lượt là 1/kᵧ và m/kₓ với m là độ dốc đường cân bằng.', 80, 0.05, '%',
    'Trở lực khí bằng 1 / 0,04 = 25. Trở lực lỏng sau quy đổi bằng 2 / 0,02 = 100. Màng lỏng chiếm 100 / (25 + 100) × 100% = 80%.');

  num('K3-01', 1, 'Lưu lượng khí tại tháp', 'Lưu lượng khí thực tại tháp là 5 400 m³/h. Chọn vận tốc bề mặt bằng 75% vận tốc ngập 2 m/s. Cần tiết diện ngang của tháp bao nhiêu m²?',
    'Đổi lưu lượng về m³/s. Vận tốc bề mặt tính trên toàn tiết diện tháp.', 1, 0.005, 'm²',
    'Khí đi qua tháp với lưu lượng 5 400 / 3 600 = 1,5 m³/s. Vận tốc thiết kế bằng 0,75 × 2 = 1,5 m/s. Diện tích là 1,5 / 1,5 = 1 m².');
  pick('K3-02', 3, 'HTU và NTU', 'Với tháp đệm, đã biết số đơn vị truyền khối tổng theo khí NOG = 5. Đại lượng nào có thể nhân trực tiếp với 5 để tìm chiều cao đệm trong mô hình có HTU không đổi?',
    'Chọn chiều cao một đơn vị truyền có cùng pha và cùng cách gộp trở lực.', 0,
    ['HTU tổng theo khí', 'Chiều cao bằng HTU × NTU khi cả hai cùng được tính cho truyền khối tổng theo khí.'],
    ['HTU tổng theo lỏng', 'Con số 5 tính theo khí. Muốn đổi sang lỏng phải xác định lại cả số đơn vị truyền theo lỏng.'],
    ['HETP', 'HETP ghép với số bậc cân bằng lý thuyết. Số bậc có thể khác số đơn vị truyền.'],
    ['Khoảng cách giữa hai mâm', 'Đại lượng này thuộc tháp mâm. Tháp đang xét dùng lớp đệm liên tục.']);
  num('K3-03', 5, 'Đếm khoảng giữa các mâm', 'Cần 9 bậc lý thuyết, tất cả bố trí bằng mâm. Hiệu suất toàn tháp là 70%, khoảng cách mâm 0,45 m. Tính khoảng cách từ mặt mâm thấp nhất đến mặt mâm cao nhất, chưa kể khoảng trống ở hai đầu.',
    'Làm tròn lên số mâm cần lắp. Giữa n mâm có bao nhiêu khoảng?', 5.4, 0.01, 'm',
    'Số mâm thực cần lắp bằng 9 / 0,70 ≈ 12,86, làm tròn lên 13. Có 12 khoảng nên chiều cao từ mâm đầu đến mâm cuối bằng 12 × 0,45 = 5,40 m.');

  num('K4-01', 1, 'Cơ sở khí trơ', 'Tháp hấp thu có 90 kmol khí trơ mỗi giờ. Phần mol chất tan trong khí vào là 0,10. Khí ra có tỷ số mol chất tan trên khí trơ Y = 0,02. Khí trơ được bảo toàn. Tính lượng chất tan đã hấp thu mỗi giờ.',
    'Đầu vào cho y, đầu ra cho Y. Đổi y thành Y = y/(1 − y).', 8.2, 0.01, 'kmol/h',
    'Ở đầu vào, Y = 0,10 / 0,90 = 1/9. Chất tan vào là 90 / 9 = 10 kmol/h, ra là 90 × 0,02 = 1,8 kmol/h. Hiệu bằng 8,2 kmol/h.');
  pick('K4-02', 2, 'Điểm nghẽn hấp thu', 'Khi giảm lưu lượng dung môi đến giới hạn tối thiểu, đường vận hành chạm đường cân bằng. Vì sao việc đạt đúng mức tách yêu cầu ở giới hạn này rất khó?',
    'Quan sát khoảng cách giữa hai đường tại điểm chạm.', 3,
    ['Vì hệ số truyền khối chắc chắn bằng 0', 'Động lực có thể bằng 0 dù hệ số truyền khối vẫn hữu hạn.'],
    ['Vì dung môi phải ngừng chảy', 'Lưu lượng tối thiểu có thể dương. Điểm nghẽn liên quan tới thành phần cân bằng.'],
    ['Vì tháp chắc chắn bị ngập', 'Ngập là giới hạn thủy lực. Hai đường chạm nhau mô tả giới hạn truyền khối.'],
    ['Vì động lực tiến tới 0 ở điểm chạm', 'Khi y gần y*, lượng truyền trên một đơn vị chiều cao rất nhỏ. Mô hình lý tưởng đòi hỏi chiều cao tiến tới vô hạn ở giới hạn này.']);
  num('K4-03', 3, 'Hệ số hấp thu', 'Trong mô hình hấp thu loãng, L = 180 kmol/h và G = 120 kmol/h được coi là không đổi. Đường cân bằng y* = 1,2x. Tính hệ số hấp thu A.',
    'Lấy độ dốc đường vận hành chia độ dốc đường cân bằng.', 1.25, 0.005, 'không thứ nguyên',
    'A = L/(mG) = 180 / (1,2 × 120) = 1,25. Nếu ra 0,8, bạn đã lấy nghịch đảo của hệ số hấp thu.');

  pick('K5-01', 1, 'Điểm sương', 'Một hỗn hợp hơi lý tưởng có thành phần yᵢ đã biết được làm lạnh đẳng áp tới lúc xuất hiện giọt lỏng đầu tiên. Với Kᵢ = yᵢ/xᵢ tại cân bằng, điều kiện nào dùng để tìm nhiệt độ này?',
    'Tổng các phần mol trong giọt lỏng đầu tiên phải bằng 1.', 1,
    ['Σ(yᵢKᵢ) = 1', 'Từ Kᵢ = yᵢ/xᵢ phải chia yᵢ cho Kᵢ để tìm xᵢ.'],
    ['Σ(yᵢ/Kᵢ) = 1', 'Giọt đầu tiên có xᵢ = yᵢ/Kᵢ. Tổng xᵢ bằng 1 cho phương trình điểm sương.'],
    ['Σ(xᵢKᵢ) = 1 với xᵢ đã biết', 'Khi biết thành phần pha lỏng và tìm bọt hơi đầu tiên, đây là phương trình điểm sôi. Ở đây chỉ cho thành phần hơi.'],
    ['Σyᵢ = 1', 'Đẳng thức này đúng cho mọi thành phần hơi chuẩn hóa nên không đủ để tìm nhiệt độ.']);
  num('K5-02', 4, 'Tỷ phần hóa hơi', 'Dòng cấp vào bình flash có phần mol A là 0,38. Hai pha ra cân bằng có x = 0,20 trong lỏng và y = 0,65 trong hơi. Bao nhiêu phần trăm số mol dòng cấp chuyển thành hơi?',
    'Đặt β = V/F. Thành phần dòng cấp là trung bình theo lượng mol của hai pha.', 40, 0.05, '%',
    'Từ 0,38 = (1 − β) × 0,20 + β × 0,65, suy ra β = (0,38 − 0,20) / (0,65 − 0,20) = 0,40. Hơi chiếm 40%, lỏng chiếm 60% số mol.');
  num('K5-03', 3, 'Độ bay hơi tương đối', 'Hệ hai cấu tử A và B có độ bay hơi tương đối α của A so với B bằng 3. Khi phần mol A trong lỏng là 0,25, phần mol A trong hơi cân bằng bằng bao nhiêu? Nhập phân số thập phân.',
    'Tỷ số A/B trong hơi bằng α nhân với tỷ số A/B trong lỏng.', 0.5, 0.001, 'phần mol',
    'Trong lỏng, tỷ số A/B là 0,25 / 0,75 = 1/3. Trong hơi, tỷ số này bằng 3 × 1/3 = 1. Hai cấu tử có số mol bằng nhau nên y = 0,50.');

  num('K6-01', 1, 'Cân bằng tháp chưng', 'Tháp nhận 100 kmol/h hỗn hợp chứa 40% mol A. Đỉnh chứa 90% mol A và đáy chứa 10% mol A. Không có dòng sản phẩm phụ. Tính lưu lượng sản phẩm đỉnh D.',
    'Thay lưu lượng đáy W = 100 − D vào cân bằng riêng cho A.', 37.5, 0.01, 'kmol/h',
    'Cân bằng A cho 40 = 0,90D + 0,10(100 − D). Suy ra 30 = 0,80D nên D = 37,5 kmol/h. Đáy còn 62,5 kmol/h.');
  num('K6-02', 1, 'Độ thu hồi khác độ tinh khiết', 'Mỗi giờ tháp nhận 50 kmol A trong dòng cấp. Sản phẩm đỉnh có tổng lưu lượng 45 kmol/h và độ tinh khiết 90% mol A. Tính phần trăm A trong dòng cấp được thu ở đỉnh.',
    'Tử số là lượng A ở đỉnh. Mẫu số là lượng A cấp vào, đã cho trực tiếp.', 81, 0.05, '%',
    'Đỉnh mang 45 × 0,90 = 40,5 kmol A mỗi giờ. Độ thu hồi bằng 40,5 / 50 × 100% = 81%. Con số 90% chỉ mô tả thành phần sản phẩm đỉnh.');
  pick('K6-03', 2, 'Đường q', 'Trên giản đồ McCabe–Thiele với x nằm ngang, dòng cấp là lỏng bão hòa có phần mol A bằng 0,42. Đường q có dạng nào?',
    'Lỏng bão hòa ứng với q = 1. Dùng dạng không chia cho q − 1 là qx − (q − 1)y = z.', 0,
    ['Đường thẳng đứng x = 0,42', 'Thay q = 1 vào qx − (q − 1)y = z thì hệ số của y bằng 0 và x = z = 0,42.'],
    ['Đường nằm ngang y = 0,42', 'Đây là trường hợp hơi bão hòa với q = 0.'],
    ['Đường chéo y = x', 'Đường q chỉ đi qua điểm (0,42, 0,42) trên đường chéo. Hướng của nó phụ thuộc trạng thái dòng cấp.'],
    ['Không có đường q vì mẫu bằng 0', 'Hệ số góc hữu hạn không tồn tại khi q = 1. Dùng phương trình ẩn để nhận ra đường thẳng đứng.']);
  pick('K6-04', 4, 'Đọc bậc McCabe–Thiele', 'Khi dựng bậc từ đỉnh xuống đáy, bạn đi ngang từ đường vận hành sang đường cân bằng trên giản đồ y theo x. Đoạn ngang này tìm đại lượng nào?',
    'Trên đoạn ngang, tọa độ y giữ nguyên.', 2,
    ['Lưu lượng hồi lưu', 'Hồi lưu xác định đường vận hành đoạn luyện. Một đoạn ngang không cho lưu lượng hồi lưu.'],
    ['Thành phần hơi từ mâm kế tiếp nhờ cân bằng vật chất', 'Đó là mục đích của bước thẳng đứng tới đường vận hành sau khi đã biết x.'],
    ['Thành phần lỏng cân bằng với hơi có y đã biết', 'Đi ngang giữ nguyên y. Giao với đường cân bằng cho x của lỏng ra cùng bậc lý thuyết.'],
    ['Nhiệt độ sôi trực tiếp trên trục x', 'Hai trục của giản đồ đang dùng đều là thành phần, không có trục nhiệt độ.']);

  num('K7-01', 1, 'Trích ly một bậc', 'Pha mang có 100 kg chất mang và 12 kg A. Cho tiếp xúc với 50 kg dung môi sạch. Hai chất mang không hòa tan lẫn nhau. Cân bằng Y = 2X, với X và Y lần lượt là kg A trên kg chất mang ban đầu và trên kg dung môi. Bao nhiêu kg A đi vào pha trích?',
    'Viết 12 = 100X + 50Y. Lượng A trong pha trích là 50Y.', 6, 0.01, 'kg',
    'Thay Y = 2X được 12 = 200X nên X = 0,06 và Y = 0,12. Pha trích chứa 50 × 0,12 = 6 kg A, bằng lượng còn trong pha ban đầu.');
  pick('K7-02', 2, 'Quy tắc đòn bẩy', 'Trên một đường liên hợp thẳng, điểm trộn M nằm giữa pha trích E và pha raffinat R. Đo được ME = 2 cm và MR = 6 cm. Nếu giản đồ dùng phần khối lượng, pha E chiếm bao nhiêu khối lượng hỗn hợp?',
    'Pha có lượng lớn hơn nằm gần điểm trộn hơn. Dùng đoạn đối diện ở tử số.', 3,
    ['25%', 'ME/ER = 2/8 là phần của pha R, ở đầu đối diện E.'],
    ['33,3%', 'ME/MR cho tỷ số lượng R trên E. Mẫu số cần dùng cho phần của hỗn hợp là toàn đoạn ER.'],
    ['50%', 'Chỉ khi M nằm chính giữa E và R thì khối lượng hai pha mới bằng nhau.'],
    ['75%', 'Phần khối lượng E bằng MR/ER = 6 / (2 + 6) = 0,75. M nằm gần E nên E chiếm phần lớn.']);
  num('K7-03', 3, 'Trích ly nhiều lần', 'Mỗi lần trích bằng một phần dung môi mới, 60% lượng A có mặt lúc bắt đầu lần đó chuyển vào pha trích. Nếu ban đầu có 20 kg A, sau hai lần còn bao nhiêu kg A trong pha ban đầu?',
    'Mỗi lần chỉ còn 40% lượng A của chính lần đó.', 3.2, 0.01, 'kg',
    'Lần đầu còn 20 × 0,40 = 8 kg. Lần sau còn 8 × 0,40 = 3,2 kg. Tổng độ thu hồi là (20 − 3,2) / 20 = 84%.');

  pick('K8-01', 3, 'Ẩm cơ sở ướt và khô', 'Một mẫu 100 kg có 60% nước theo khối lượng toàn mẫu. Độ ẩm theo cơ sở khô bằng bao nhiêu kg nước trên mỗi kg chất khô?',
    'Tìm riêng khối lượng nước và chất khô trước khi chia.', 1,
    ['0,60', 'Lấy 60 / 100 là độ ẩm cơ sở ướt, vì mẫu số còn chứa nước.'],
    ['1,50', 'Mẫu có 60 kg nước và 40 kg chất khô. Cơ sở khô cho 60 / 40 = 1,50 kg nước/kg chất khô.'],
    ['0,40', 'Đây là phần khối lượng chất khô trong mẫu ban đầu.'],
    ['0,67', 'Tỷ số 40 / 60 đã đảo ngược tử và mẫu của độ ẩm cơ sở khô.']);
  num('K8-02', 3, 'Nước tách khi sấy', 'Sấy 200 kg vật liệu từ 70% ẩm xuống 20% ẩm, đều theo cơ sở ướt. Không mất chất khô. Tính khối lượng nước đã tách.',
    'Khối lượng mẫu thay đổi. Khối lượng chất khô trước và sau sấy thì bằng nhau.', 125, 0.05, 'kg',
    'Chất khô bằng 200 × 0,30 = 60 kg. Sau sấy, 60 kg này chiếm 80% nên mẫu còn 60 / 0,80 = 75 kg. Nước đã tách là 200 − 75 = 125 kg.');
  num('K8-03', 4, 'Sấy đẳng tốc', 'Một mẻ có 40 kg chất khô. Trong đoạn đẳng tốc, độ ẩm giảm từ 1,2 xuống 0,6 kg nước/kg chất khô. Diện tích sấy 8 m², tốc độ sấy 1,5 kg nước/(m²·h). Tính thời gian của đoạn này.',
    'Chia lượng nước phải tách cho lượng nước tách qua toàn bộ bề mặt trong một giờ.', 2, 0.005, 'h',
    'Lượng nước tách là 40 × (1,2 − 0,6) = 24 kg. Bề mặt tách 8 × 1,5 = 12 kg/h. Thời gian bằng 24 / 12 = 2 h.');

  num('K9-01', 1, 'Đẳng nhiệt Langmuir', 'Cho q = qmax bC/(1 + bC). Biết qmax = 80 mg/g, b = 0,2 L/mg và C = 5 mg/L. Tính tải hấp phụ cân bằng.',
    'Tính tích bC trước. Khi bC = 1, bao nhiêu phần vị trí hấp phụ được chiếm theo mô hình?', 40, 0.05, 'mg/g',
    'Tích bC = 0,2 × 5 = 1, không có đơn vị. Khi đó q = 80 × 1 / (1 + 1) = 40 mg/g, bằng một nửa tải cực đại.');
  pick('K9-02', 3, 'Điểm xuyên thủng', 'Khi C ra/C vào vừa đạt ngưỡng quy định 0,05, có thể kết luận gì về cột hấp phụ?',
    'Một tỷ số nồng độ tại một thời điểm có cho biết tổng khối lượng đã giữ từ đầu không?', 0,
    ['Nồng độ ra vừa đạt 5% nồng độ vào', 'Đây là ngưỡng xuyên thủng đã chọn. Muốn biết lượng giữ tích lũy cần xét lưu lượng và chênh nồng độ theo thời gian.'],
    ['Toàn bộ vật liệu đã bão hòa', 'Vùng truyền khối có thể mới chạm cuối cột. Một phần vật liệu vẫn còn khả năng hấp phụ.'],
    ['Cột đã dùng đúng 5% dung lượng', 'Tỷ số nồng độ tức thời không phải tỷ phần dung lượng đã sử dụng.'],
    ['Cột đã giữ 95% tổng lượng chất tan cấp từ đầu', 'Mức 95% mô tả phần giảm nồng độ ngay lúc xét. Hiệu suất tích lũy cần dữ liệu từ đầu tới thời điểm này.']);
  num('K9-03', 5, 'Đương lượng trao đổi ion', 'Nhựa trao đổi ion ở dạng Na⁺ giữ hoàn toàn 0,35 mol Ca²⁺ và 0,15 mol Mg²⁺. Chỉ có hai ion này trao đổi với Na⁺. Bao nhiêu mol Na⁺ được giải phóng?',
    'Mỗi mol ion hóa trị hai thay thế hai mol Na⁺.', 1, 0.005, 'mol',
    'Tổng điện tích dương được giữ là 2 × (0,35 + 0,15) = 1 đương lượng. Na⁺ có hóa trị một nên nhựa giải phóng 1 mol Na⁺.');

  window.StudioQuestions = [...(window.StudioQuestions || []), ...items];
})();


;
// Each row pairs every answer with a specific explanation, even after shuffling.
(function () {
  'use strict';
  const v = ['ch-01','ch-02-03','ch-04','ch-05','ch-06','ch-07','ch-08','ch-09-10','ch-11','ch-12','tuan-13','tuan-14','tuan-16'];
  const dir = {V:'vi-sinh-vat', T:'sinh-hoc-te-bao', D:'sinh-hoc-phan-tu-di-truyen'};
  const pad = n => String(n).padStart(2,'0');
  const count = {};
  const items = [];
  const add = text => {
    for (const line of text.trim().split(/\r?\n/).filter(s => s.trim())) {
      const [chapter,section,topic,prompt,hint,...pairs] = line.split('|').map(s => s.trim());
      const subject = chapter[0], n = Number(chapter.slice(1));
      const slug = subject==='V' ? 'vsv-'+v[n-1] : (subject==='D'?'shpt-ch-':'vn')+pad(n);
      const href = dir[subject]+'/chuong/'+slug+'.html#'+slug+'-muc-'+section;
      count[chapter] = (count[chapter]||0)+1;
      const id = chapter+'-'+pad(count[chapter]);
      // Stable across reloads so a learner can resume a saved session.
      let seed = [...id].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619),2166136261);
      const order = [0,1,2,3];
      for(let i=3;i>0;i--) {
        seed = (Math.imul(seed,1664525)+1013904223)>>>0;
        const j = Math.floor(seed/4294967296*(i+1));
        [order[i],order[j]] = [order[j],order[i]];
      }
      const options = order.map(i=>pairs[2*i]);
      const why = order.map(i=>pairs[2*i+1]);
      const correct = order.indexOf(0);
      items.push({id,subject,chapter,topic,prompt,options,correct,hint,why,href});
    }
  };
  add(`
V1|1|Độ phân giải|Hai điểm rất gần nhau hiện thành một vệt trên ảnh gốc. Phóng ảnh số lên bốn lần mà không thu thêm dữ liệu thì điều gì xảy ra?|Phân biệt kích thước hiển thị với lượng thông tin ban đầu.|Vệt lớn hơn, hai điểm vẫn chưa tách được.|Phóng ảnh chỉ trải dữ liệu cũ trên nhiều điểm ảnh. Chi tiết chưa được ghi nhận vẫn thiếu.|Hai điểm sẽ tách vì khoảng cách trên màn hình tăng.|Bề rộng vệt cũng tăng cùng tỉ lệ với khoảng cách.|Độ phân giải quang học tăng bốn lần.|Phần mềm phóng ảnh không làm hệ quang học thu được thêm chi tiết.|Có thể kết luận ban đầu chỉ có một vật.|Nhiều vật gần nhau có thể cho cùng một vệt mờ.
V1|3|Bằng chứng của Pasteur|Trong thí nghiệm lịch sử của Pasteur, không khí vẫn đi qua cổ bình cong còn bụi bị giữ lại. Chi tiết này giúp bác bỏ cách giải thích nào?|Yếu tố nào vẫn có mặt dù dịch trong bình chưa đổi?|Dịch không đổi vì hoàn toàn cách biệt với không khí.|Không khí vẫn vào được. Bằng chứng phân biệt vai trò của khí với vai trò của bụi.|Bụi có thể mang vi sinh vật.|Kết quả phù hợp với khả năng bụi mang theo vi sinh vật.|Sinh vật có thể bắt nguồn từ sinh vật có sẵn.|Đây chính là giả thuyết tạo sinh được kết quả ủng hộ.|Sự sống đầu tiên có thể hình thành trong điều kiện Trái Đất cổ.|Kết quả ở bình cổ cong không giải quyết nguồn gốc xa xưa của sự sống.
V2|2|Các lớp vỏ tế bào|Một sơ đồ từ trong ra ngoài gồm màng sinh chất, lớp peptidoglycan mỏng rồi màng ngoài. Cấu trúc nào khớp nhất?|Xác định lớp nào nằm ngoài peptidoglycan.|Vi khuẩn Gram âm điển hình.|Peptidoglycan mỏng nằm trong khoang chu chất giữa hai màng.|Vi khuẩn Gram dương điển hình.|Cấu trúc điển hình có lớp peptidoglycan dày và thiếu màng ngoài.|Nấm men có vách.|Vách nấm men có glucan và chitin, khác peptidoglycan của vi khuẩn.|Tế bào thực vật có vách cellulose.|Cellulose và peptidoglycan là hai vật liệu khác nhau.
V2|5|Hình dạng và họ hàng|Hai tế bào đều hình que. Cây phát sinh dựa trên rRNA xếp một tế bào vào Bacteria và một vào Archaea. Nhận định nào hợp lý nhất?|Một đặc điểm hình thái có thể xuất hiện ở nhiều nhánh.|Hình que không đủ để xếp hai tế bào vào cùng một miền.|Cùng hình dạng có thể gặp ở những dòng tiến hóa xa nhau. Cây mang thêm thông tin về quan hệ họ hàng.|Hai tế bào chắc chắn cùng loài.|Hình thái chung không đủ phân biệt loài.|Archaea chỉ là tên mới của Bacteria.|Archaea và Bacteria là hai miền khác nhau.|Một trong hai kết quả chắc chắn sai.|Hai kết quả mô tả hình dạng và họ hàng, nên có thể đồng thời đúng.
V3|1|Giới hạn của phép đo|Báo cáo ghi một chỉ số ở dưới giới hạn phát hiện. Phát biểu nào bám sát dữ kiện nhất?|Một phép đo luôn có ngưỡng phân biệt tín hiệu với nền.|Chưa thể phân biệt tín hiệu với nền bằng phép đo này.|Cả giá trị bằng không và giá trị dương rất nhỏ đều có thể phù hợp với báo cáo.|Giá trị thực chắc chắn bằng không.|Dưới ngưỡng phát hiện vẫn có thể có một lượng nhỏ.|Giá trị thực đúng bằng giới hạn phát hiện.|Ngưỡng là đặc tính phép đo, không phải kết quả đo của đối tượng.|Đã xác định được nguyên nhân mất tín hiệu.|Trạng thái dưới ngưỡng không cho biết cơ chế dẫn đến trạng thái ấy.
V3|4|Biến tính protein|Một protein mất hoạt tính, chuỗi amino acid vẫn nguyên vẹn nhưng hình dạng vùng gắn cơ chất đã đổi. Cơ chế nào giải thích trực tiếp nhất?|Phân biệt cấu trúc bậc một và cấu trúc không gian.|Biến tính làm thay đổi cấu trúc không gian.|Cấu trúc vùng gắn phụ thuộc cách gấp chuỗi. Chuỗi còn nguyên vẫn có thể mất hoạt tính.|Thủy phân toàn bộ liên kết peptide.|Nếu toàn bộ liên kết peptide bị cắt, chuỗi không thể còn nguyên.|Thay đổi thứ tự amino acid.|Thứ tự amino acid thuộc cấu trúc bậc một, vốn đang được giữ nguyên.|Màng tế bào mất tính thấm chọn lọc.|Đây là một biến cố ở màng. Dữ kiện trực tiếp nằm ở vùng gắn cơ chất của protein.
V4|2|Yếu tố sinh trưởng|Tế bào A và B đều cần hợp chất hữu cơ X. Chỉ A tự tạo đủ X từ tiền chất. Với tế bào nào X là yếu tố sinh trưởng cần lấy từ bên ngoài?|Nhu cầu sử dụng một chất khác với khả năng tự tổng hợp chất ấy.|Chỉ B.|B cần X nhưng không tự tạo đủ. Sự phụ thuộc vào nguồn ngoài là điểm quyết định.|Chỉ A.|A đã có khả năng tự tạo đủ X.|Cả A lẫn B.|Cả hai cùng sử dụng X nhưng chỉ B phụ thuộc nguồn X có sẵn.|Không tế bào nào.|B vẫn cần một nguồn X bên ngoài để bù phần thiếu.
V4|3|Vai trò của oxy|Một kiểu chuyển hóa có thể diễn ra khi có oxy, nhưng tế bào không dùng oxy làm chất nhận electron cuối. Suy luận nào vượt quá dữ kiện?|Khả năng chịu đựng và vai trò hóa học của oxy là hai thông tin riêng.|Có oxy xung quanh đồng nghĩa với hô hấp hiếu khí.|Hô hấp hiếu khí đòi hỏi oxy nhận electron ở cuối chuỗi. Chỉ biết oxy có mặt chưa đủ.|Khả năng chịu oxy có thể khác khả năng dùng oxy.|Hai đặc điểm này mô tả hai cơ chế khác nhau.|Cần xem electron cuối cùng đi tới đâu.|Chất nhận electron cuối giúp phân biệt các con đường chuyển hóa.|Chưa thể gọi đây là hô hấp hiếu khí.|Điều kiện quan trọng để gọi là hô hấp hiếu khí đang thiếu.
V5|2|Đọc đoạn nằm ngang|Đồ thị số tế bào sống có một đoạn gần ngang sau giai đoạn tăng nhanh. Có thể kết luận chắc nhất điều gì trong đoạn này?|Độ dốc biểu thị mức thay đổi ròng.|Số tế bào sống thay đổi ròng rất ít.|Hai quá trình tăng và giảm có thể bù nhau, hoặc cả hai đều chậm. Đường tổng chưa tách được hai phần.|Mọi tế bào đều ngừng phân chia.|Số tế bào mới có thể được bù bởi số mất đi.|Không tế bào nào chết.|Số sống ổn định vẫn có thể đi kèm sự thay thế tế bào.|Mỗi tế bào đều giữ nguyên khối lượng.|Trục đứng đếm số lượng, không đo khối lượng từng tế bào.
V5|5|Hai chỉ số khác nhau|Trên một đồ thị, độ đục gần như ổn định còn số đơn vị tạo khuẩn lạc giảm. Hai đường có mâu thuẫn không?|Một đường phản ánh tán xạ ánh sáng, đường kia phản ánh một khả năng sinh học.|Không, vật thể vẫn có thể tán xạ ánh sáng dù mất khả năng tạo khuẩn lạc.|Độ đục và số đơn vị tạo khuẩn lạc phản ánh hai thuộc tính khác nhau.|Có, cả hai đều đếm trực tiếp từng tế bào sống.|Độ đục là tín hiệu quang học, không đếm trực tiếp tế bào sống.|Có, độ đục phải giảm đúng cùng tỉ lệ.|Không có tỉ lệ cố định giữa tán xạ ánh sáng và khả năng tạo khuẩn lạc trong mọi trạng thái.|Không, vì độ đục chỉ đo tế bào chết.|Cả tế bào sống lẫn vật thể khác đều có thể góp vào độ đục.
V6|2|Tế bào nấm men|Bạn thấy một tế bào đơn lẻ, kích thước nhỏ. Đặc điểm nào có sức thuyết phục nhất khi xếp nó vào nhóm nhân thực?|Tìm cấu trúc phân khoang vật liệu di truyền.|Nhân được bao bởi màng nhân.|Màng nhân ngăn cách nhân với bào tương, đặc trưng của tổ chức nhân thực.|Tồn tại dưới dạng đơn bào.|Cả vi khuẩn và nhiều sinh vật nhân thực đều có thể là đơn bào.|Có ribosome.|Cả tế bào nhân sơ và nhân thực đều dùng ribosome để dịch mã.|Có màng sinh chất.|Màng sinh chất cũng hiện diện ở tế bào nhân sơ.
V6|3|Vách và màng nấm men|Trên hình tế bào nấm men, lớp ngoài giúp chịu lực, còn ranh giới phía trong chứa nhiều protein vận chuyển. Ranh giới phía trong là gì?|Tìm cấu trúc kiểm soát dòng chất ra vào bào tương.|Màng sinh chất.|Lớp kép lipid cùng protein màng tạo ranh giới thấm chọn lọc quanh bào tương.|Vách tế bào.|Vách là lớp ngoài chịu lực trong hình.|Khoang chu chất.|Đó là khoảng nằm giữa màng và vách, không phải lớp kép lipid.|Màng nhân.|Màng nhân bao quanh nhân và nằm sâu bên trong tế bào.
V7|1|Khuẩn ty và hệ sợi|Hai hình nấm sợi có cùng đường kính vùng phủ, nhưng hình B có nhiều nhánh bên hơn trong vùng ấy. Điều gì được hình ảnh hỗ trợ trực tiếp?|Phân biệt phạm vi bao phủ với mức độ phân nhánh bên trong.|Mạng sợi B phân nhánh nhiều hơn trong cùng phạm vi.|Các nhánh có thể lấp thêm khoảng trống bên trong mà không làm tăng đường kính vùng phủ.|B chắc chắn lan xa hơn.|Đường kính vùng phủ của hai hình vẫn bằng nhau.|Mỗi khuẩn ty của B đều dài hơn.|Đếm nhánh không xác định được chiều dài từng sợi.|B có khối lượng khô gấp đôi.|Muốn suy ra khối lượng cần thêm thông tin về kích thước và vật chất của sợi.
V7|2|Vị trí bào tử|Hai hình đều có các hạt tròn ở đầu cuống nấm sợi. Dấu hiệu nào phân biệt trực tiếp bào tử nằm trong túi với bào tử đính ở ngoài?|Xem ranh giới bao quanh cả cụm trước khi bào tử rời cuống.|Có thành túi bao chung quanh cụm bào tử hay không.|Thành túi xác định vị trí bên trong. Bào tử đính hình thành bên ngoài tế bào sinh bào tử.|Mỗi hạt tròn đến mức nào.|Cả hai nhóm đều có thể có hạt gần tròn.|Cuống nằm bên trái hay bên phải ảnh.|Hướng đặt hình không thay đổi cấu trúc sinh sản.|Hình có phóng đại lớn hay không.|Độ phóng đại giúp nhìn rõ hơn nhưng không xác định vị trí bào tử.
V8|4|Không bào co bóp|Nước liên tục có xu hướng đi vào trùng giày sống ở nước ngọt. Cấu trúc nào trực tiếp hạn chế sự tăng thể tích do nước dư?|Tìm bào quan có chu kỳ tích nước và tống nước.|Không bào co bóp.|Không bào co bóp thu nước dư rồi thải ra ngoài, giúp duy trì cân bằng nước.|Không bào tiêu hóa.|Không bào tiêu hóa đảm nhiệm việc xử lý thức ăn.|Nhân lớn.|Nhân lớn chủ yếu điều khiển hoạt động sinh dưỡng của tế bào.|Lông bơi.|Lông bơi tạo chuyển động và dòng nước bên ngoài, không trực tiếp tống nước dư từ trong tế bào.
V8|5|Bội thể ở tảo nâu|Trong vòng đời luân phiên thế hệ, một bào tử n nguyên phân nhiều lần thành cơ thể đa bào. Mỗi tế bào con bình thường có bội thể nào?|Đếm số bộ nhiễm sắc thể trong một tế bào, tách khỏi số tế bào.|n.|Nguyên phân bảo toàn số bộ nhiễm sắc thể. Số tế bào tăng nhưng mỗi tế bào vẫn đơn bội.|2n.|Nhân đôi DNA trước nguyên phân không biến một bộ nhiễm sắc thể thành hai bộ tương đồng.|4n.|Không có sự nhân đôi số bộ nhiễm sắc thể qua từng lần nguyên phân bình thường.|Tùy vào số lần nguyên phân.|Số lần phân bào quyết định số tế bào tạo ra, không quyết định bội thể ở đây.
V9|1|Capsid và màng bao|Sơ đồ một virion cho thấy bộ gene được bao bởi vỏ protein và ngoài cùng là lớp lipid. Mũi tên vào lớp protein đang chỉ cấu trúc nào?|Xét vật liệu của từng lớp, từ trong ra ngoài.|Capsid.|Capsid là lớp protein bao gói bộ gene. Màng bao nếu có nằm phía ngoài.|Màng bao.|Màng bao là lớp giàu lipid ở ngoài capsid trong sơ đồ này.|Bộ gene.|Bộ gene là acid nucleic nằm trong vỏ protein.|Thành tế bào.|Virion không có cấu trúc tế bào với thành và bào tương.
V9|5|Viroid và prion|Khi so sánh viroid với prion, mô tả nào phân biệt đúng hai khái niệm?|Đối chiếu loại đại phân tử mang thông tin ở mỗi đối tượng.|Viroid là RNA nhỏ dạng vòng, còn prion là protein có cấu dạng đặc biệt.|Thông tin ở viroid gắn với trình tự RNA. Với prion, yếu tố quan trọng là cách protein gấp trong không gian.|Cả hai đều là phân tử DNA vòng.|Viroid có bản chất RNA. Prion có bản chất protein.|Viroid là protein còn prion là RNA.|Hai loại đại phân tử đã bị gán ngược.|Cả hai đều có bộ gene bọc trong capsid.|Viroid không có capsid và prion không có bộ gene acid nucleic riêng.
V10|1|Định danh và danh pháp|Một sinh viên đã biết tên loài và chỉ đang sửa cách viết hoa, in nghiêng tên chi và tên loài trong báo cáo. Công việc này thuộc phạm vi nào?|Phân biệt việc tìm ra tên và việc viết tên theo quy ước.|Danh pháp.|Danh pháp đặt ra quy ước đặt và trình bày tên khoa học.|Định danh.|Định danh đi từ đối tượng chưa biết đến tên phù hợp. Tên đã có sẵn ở đây.|Phân loại.|Phân loại sắp xếp các nhóm sinh vật theo hệ thống.|Suy luận phát sinh chủng loại.|Việc viết tên không đòi hỏi dựng lại quan hệ tiến hóa.
V10|4|Đọc cây phát sinh|Trên cây có gốc, A và B có tổ tiên chung gần nhất mà C không thuộc nhánh đó. Sau khi xoay một chạc, A nằm cạnh C trên giấy. Cặp nào vẫn là nhóm chị em trong ba mẫu?|Lần từ đầu nhánh về nút chung, bỏ qua thứ tự trái phải.|A và B.|Xoay một chạc giữ nguyên kết nối giữa các nút. A và B vẫn chia sẻ nút chung gần nhất.|A và C.|Ở cạnh nhau trên trang giấy không đồng nghĩa cùng tách ra từ nút gần nhất.|B và C.|C tách khỏi nhánh chung của A và B sớm hơn.|Không thể biết nếu thiếu độ dài nhánh.|Thứ tự phân nhánh đã đủ để tìm cặp chị em ở đây.
V11|1|Protein đơn bào|Một nhãn ghi 30 g sinh khối nấm men khô dùng làm nguồn protein đơn bào. Vì sao chưa thể ghi ngay 30 g protein?|Xét các thành phần khác có trong một tế bào đã loại nước.|Sinh khối khô còn chứa nhiều chất ngoài protein.|Carbohydrate, lipid và acid nucleic cũng đóng góp vào khối lượng khô. Cần biết phần khối lượng protein.|Vì toàn bộ khối lượng khô là nước.|Khối lượng khô đã loại trừ phần nước theo cách xác định của phép đo.|Vì mỗi tế bào chỉ có một phân tử protein.|Chữ đơn bào mô tả nguồn sinh khối, không đếm số phân tử protein.|Vì mọi loại sinh khối khô đều có cùng tỉ lệ protein.|Tỉ lệ protein phụ thuộc thành phần từng loại sinh khối.
V11|3|Đổi cơ sở tính|Một phần thực phẩm nặng 80 g, trong đó có 20 g chất khô. Protein chiếm 40% khối lượng khô. Protein chiếm bao nhiêu phần trăm khối lượng tươi?|Tìm khối lượng protein trước, sau đó chia cho khối lượng tươi.|10%|Có 20 × 0,40 = 8 g protein. So với 80 g tươi, tỉ lệ bằng 8/80 = 10%.|40%|Đây là phần trăm trên khối lượng khô.|25%|Đây là tỉ lệ chất khô trong toàn phần thực phẩm, bằng 20/80.|8%|8 là số gam protein. Đổi sang phần trăm cần chia cho 80 g rồi nhân 100.
V12|2|Bảo toàn carbon|Trong phương trình tổng quát của lên men rượu, một glucose 6 carbon cho hai ethanol, mỗi phân tử có 2 carbon. Nếu sản phẩm chứa carbon còn lại chỉ là CO₂, có bao nhiêu CO₂?|Lập cân bằng cho số nguyên tử carbon ở hai vế.|2|Hai ethanol mang tổng cộng 4 carbon. Hai carbon còn lại thuộc về hai phân tử CO₂.|1|Một CO₂ chỉ đóng góp một carbon, khi đó tổng mới là 5.|3|Ba CO₂ cùng hai ethanol sẽ cho 7 carbon, vượt số ban đầu.|4|Bốn là số carbon nằm trong hai ethanol, không phải số còn thiếu.
V12|4|Nồng độ và lượng chất|Biểu đồ báo cáo nồng độ ethanol bằng g/L. Hai cột có cùng chiều cao nhưng mẫu B có thể tích gấp đôi mẫu A. Khối lượng ethanol ở B so với A thế nào?|Viết đơn vị của tích nồng độ và thể tích.|Gấp đôi.|Khối lượng bằng nồng độ nhân thể tích. Khi nồng độ bằng nhau, thể tích gấp đôi cho khối lượng gấp đôi.|Bằng nhau.|Các cột bằng nhau chỉ xác nhận cùng nồng độ.|Bằng một nửa.|Phép chia cho thể tích dùng để tìm nồng độ khi đã biết khối lượng.|Phải biết khối lượng riêng mới so sánh được.|Nồng độ đã ở dạng g/L, nên chỉ cần tỉ số thể tích.
V13|1|Khung β-lactam|Hai công thức cấu tạo penicillin có các nhóm R khác nhau. Chi tiết nào xác định phần β-lactam chung?|Tìm nhóm amide nằm ngay trong một vòng nhỏ.|Vòng amide bốn cạnh.|β-lactam là amide vòng có bốn nguyên tử trong vòng, trong đó có một nguyên tử nitơ.|Toàn bộ nhóm R.|Nhóm R thay đổi giữa hai cấu trúc và không đại diện cho vòng chung.|Vòng năm cạnh chứa lưu huỳnh.|Đây là vòng kề bên trong khung penicillin, khác vòng β-lactam bốn cạnh.|Nhóm carboxyl ở ngoài vòng.|Carboxyl nằm ngoài vòng và không phải một amide vòng.
V13|2|Đích tác động của penicillin|Một sơ đồ vách vi khuẩn gồm các chuỗi đường song song và các nhánh peptide nối ngang. Bước nào liên quan trực tiếp nhất đến đích tác động kinh điển của penicillin?|Phân biệt việc kéo dài chuỗi đường với việc nối các chuỗi cạnh nhau.|Tạo liên kết chéo giữa các nhánh peptide của peptidoglycan.|Penicillin ức chế hoạt tính transpeptidase của các protein gắn penicillin, làm giảm hình thành liên kết chéo của vách.|Nối các nucleotide thành DNA.|Đây là quá trình của DNA polymerase, không tạo mạng peptidoglycan.|Tạo liên kết peptide trên ribosome.|Ribosome tổng hợp protein. Liên kết chéo trong mạng vách do enzyme khác xúc tác.|Nối các đơn vị đường để kéo dài mạch glycan.|Kéo dài mạch glycan và nối chéo bằng peptide là hai phản ứng khác nhau.
`);

  add(`
D1|1|Thành phần DNA|Trong toàn bộ một phân tử DNA kép bắt cặp chuẩn, A chiếm 18% số nucleotide. G chiếm bao nhiêu?|Tính phần của cả cặp A và T trước.|32%|A và T chiếm 36%. G và C chia đều 64% còn lại.|18%|A bắt cặp với T nên A và T bằng nhau. G có thể có tỷ lệ khác.|64%|Đây là tổng tỷ lệ của G và C.|41%|Phép tính này mới trừ A, còn thiếu phần của T.
D1|2|Cấu trúc protein|Một protein đơn chuỗi giữ nguyên trình tự amino acid nhưng hai vùng xa nhau trên chuỗi không còn tạo được hốc gắn ligand. Mức cấu trúc nào mô tả trực tiếp nhất thay đổi này?|Hãy hình dung hai vùng xa nhau gặp nhau khi cả chuỗi gấp lại.|Bậc ba|Bậc ba mô tả cách các vùng của một chuỗi sắp xếp trong không gian.|Bậc một|Trình tự amino acid vẫn giữ nguyên.|Bậc hai|Xoắn α và phiến β mô tả các kiểu gấp cục bộ, chưa cho biết hình dạng toàn hốc.|Bậc bốn|Mức này mô tả sự phối hợp giữa nhiều chuỗi polypeptide.
D2|2|Sao chép bán bảo tồn|Một phân tử DNA kép có cả hai mạch ban đầu được đánh dấu. Sau hai vòng sao chép bán bảo tồn, chỉ các mạch ban đầu còn dấu. Bao nhiêu phân tử con mang dấu?|Đếm riêng số mạch cũ và số phân tử kép.|2 trong 4|Hai mạch ban đầu đi vào hai phân tử riêng. Hai phân tử còn lại chỉ có mạch mới.|1 trong 4|Hai mạch ban đầu đã tách nhau từ vòng đầu.|4 trong 4|Ở vòng hai, các mạch mới của vòng đầu cũng làm khuôn và đều không mang dấu.|0 trong 4|Sao chép giữ lại từng mạch làm khuôn nên hai mạch cũ vẫn còn.
D2|4|Sửa chữa DNA|Cytosine mất nhóm amin tạo uracil trong DNA. Cơ chế nào điển hình nhất để loại riêng base bất thường này trước khi sao chép?|Tổn thương nằm ở một base, khung đường–phosphate vẫn liền.|Cắt bỏ base (BER)|DNA glycosylase nhận ra uracil và loại base này, mở đầu BER.|Cắt bỏ nucleotide (NER)|NER thường loại một đoạn chứa tổn thương cồng kềnh làm biến dạng xoắn kép.|Sửa sai sau sao chép (MMR)|Dữ kiện chỉ ra biến đổi hóa học của cytosine trước sao chép, không phải lỗi lắp base khi sao chép.|Nối đầu không tương đồng (NHEJ)|NHEJ xử lý đứt gãy cả hai mạch DNA.
D3|1|Chiều phiên mã|Một đoạn mạch khuôn được viết 3′–TAC GGA–5′. Đoạn RNA tương ứng viết theo chiều 5′ đến 3′ là gì?|RNA bổ sung với mạch khuôn và hai mạch ngược chiều nhau.|5′–AUG CCU–3′|Đọc khuôn từ đầu 3′, lần lượt ghép T với A, A với U, C với G và G với C.|5′–UAC GGA–3′|Thay T bằng U chỉ dùng trực tiếp cho mạch mã hóa viết theo chiều 5′ đến 3′.|5′–UCC GUA–3′|Mạch khuôn đã được viết theo chiều đọc. Đảo thêm lần nữa làm ngược trình tự sản phẩm.|5′–ATG CCT–3′|Đây là đoạn DNA bổ sung. RNA dùng U thay T.
D3|5|Cắt nối RNA|Một gene tạo hai mRNA trưởng thành gồm các exon 1–2–3 và 1–3. Cả hai có cùng điểm khởi đầu và kết thúc phiên mã. Cơ chế nào giải thích trực tiếp nhất?|So sánh đoạn ở giữa hai sản phẩm.|Cắt nối thay thế|Exon 2 được giữ ở một dạng mRNA và bị bỏ qua ở dạng kia.|Đổi promoter|Hai sản phẩm có cùng điểm bắt đầu và khác nhau ở exon giữa.|Dừng phiên mã sớm|Nếu dừng trước exon 2 thì bản phiên mã cũng thiếu exon 3.|Đổi khung đọc khi dịch mã|Ribosome đọc mRNA đã có. Đổi khung đọc không loại exon khỏi mRNA.
D4|2|Duy trì methyl hóa|Một vị trí CpG được methyl hóa trên cả hai mạch. Sau một vòng sao chép, chưa có dấu methyl nào được thêm hay mất. Trạng thái hai phân tử con ra sao?|Mỗi phân tử con nhận đúng một mạch cũ.|Cả hai đều mang dấu ở một mạch|Mỗi phân tử có một mạch cũ mang dấu và một mạch mới chưa mang dấu.|Một phân tử mang đủ dấu, một phân tử mất hết|Hai mạch cũ tách nhau khi sao chép nên hai dấu không đi cùng một phân tử.|Cả hai đều mang dấu ở hai mạch|Dấu trên mạch mới cần được thiết lập riêng sau khi tổng hợp DNA.|Cả hai đều mất hết dấu|Đề cho biết các dấu trên mạch cũ vẫn được giữ.
D4|5|Thứ tự và nguyên nhân|Một bảng ghi nhận methyl hóa promoter tăng ở giờ thứ 2 và lượng mRNA giảm ở giờ thứ 4. Chỉ từ bảng này, kết luận nào vững nhất?|Phân biệt thứ tự quan sát với nguyên nhân.|Mức methyl hóa tăng được ghi nhận trước khi mRNA giảm|Bảng xác định thứ tự hai biến đổi, còn khả năng có yếu tố khác chi phối cả hai.|Methyl hóa chắc chắn làm giảm phiên mã|Hai biến đổi nối tiếp chưa chứng minh quan hệ nhân quả. Lượng mRNA còn phụ thuộc tốc độ phân hủy.|mRNA giảm trước khi methyl hóa tăng|Thứ tự này ngược với hai mốc quan sát.|Trình tự promoter chắc chắn đã đổi|Dấu methyl có thể thay đổi trong khi trình tự nucleotide vẫn giữ nguyên.
D5|3|Vị trí A–P–E|Ngay sau khi hình thành liên kết peptide và trước lúc ribosome chuyển vị, chuỗi peptide đang gắn với tRNA ở đâu?|Tách thời điểm chuyển chuỗi khỏi thời điểm chuyển vị.|Vị trí A|Chuỗi được chuyển từ tRNA ở P sang amino acid trên tRNA ở A. Sau chuyển vị, tRNA này mới tới P.|Vị trí P|P giữ chuỗi trước phản ứng và lại giữ chuỗi sau chuyển vị. Đề hỏi khoảng giữa hai mốc đó.|Vị trí E|E là nơi tRNA đã mất amino acid chuẩn bị rời ribosome.|Chuỗi đã rời ribosome|Trong lúc kéo dài, chuỗi vẫn gắn với một tRNA.
D5|5|Độ dài peptide|Ribosome khởi đầu tại AUG đầu tiên trên đoạn 5′–AUG GCU UGG UAA GAA–3′. Theo mã chuẩn, chuỗi vừa được giải phóng có mấy amino acid trước khi xử lý?|Tìm bộ ba kết thúc đầu tiên trong cùng khung đọc.|3|AUG, GCU và UGG mã hóa ba amino acid. UAA báo dừng.|2|AUG vừa xác lập điểm bắt đầu vừa mã hóa methionine ban đầu.|4|UAA là tín hiệu kết thúc nên không thêm amino acid thứ tư.|5|Ribosome dừng tại UAA trước khi đọc tới GAA trong lượt dịch mã này.
D6|4|Đổi mới protein|Một tế bào có 100 phân tử protein cùng loại. Sau một khoảng thời gian, tổng vẫn là 100 nhưng chỉ còn 30 phân tử ban đầu. Bao nhiêu phân tử hiện có được tạo mới trong khoảng đó?|Tách nhóm cũ còn lại khỏi tổng cuối kỳ.|70|Trong 100 phân tử cuối kỳ có 30 phân tử cũ và 70 phân tử mới. Tổng số từng được tạo ra có thể lớn hơn.|0|Tổng lượng ổn định vẫn có thể đi kèm tổng hợp và phân hủy liên tục.|30|Đây là số phân tử cũ còn lại.|100|Có 30 phân tử đã tồn tại từ đầu nên chỉ một phần của tổng cuối kỳ là mới.
D6|5|Định vị protein|Hai tế bào đều có 100 phân tử enzyme. Tế bào thứ nhất có 80 phân tử ở đúng bào quan, tế bào thứ hai có 20. Nếu hoạt tính mỗi phân tử như nhau và cơ chất chỉ ở bào quan đó, công suất tối đa của tế bào thứ hai bằng bao nhiêu so với tế bào thứ nhất?|Chỉ đếm enzyme có thể gặp cơ chất.|25%|Tỷ số công suất là 20/80 = 1/4 vì mỗi phân tử tại đích đóng góp như nhau.|20%|Đây là tỷ lệ enzyme đến đích trong riêng tế bào thứ hai. Mẫu số so sánh phải là 80.|75%|Đây là phần công suất bị giảm so với tế bào thứ nhất.|100%|Tổng lượng bằng nhau nhưng số phân tử tiếp cận được cơ chất khác nhau.
D7|1|Xác suất có điều kiện|Ở phép lai Aa × Aa, A trội hoàn toàn. Chọn ngẫu nhiên một cây con có kiểu hình trội. Xác suất cây đó mang kiểu gen Aa là bao nhiêu?|Loại những kiểu gen không phù hợp với điều kiện đã biết.|2/3|Trong nhóm trội có 1 phần AA và 2 phần Aa. Do đó Aa chiếm 2 trong 3 phần.|1/2|Đây là tỷ lệ Aa trong toàn bộ đời con trước khi chọn theo kiểu hình.|1/3|Đây là tỷ lệ AA trong nhóm có kiểu hình trội.|3/4|Đây là xác suất một cây bất kỳ có kiểu hình trội.
D7|4|Hai biến cố độc lập|Ở phép lai Aa × Aa, xét hai cá thể con sinh ra độc lập. Xác suất đúng một trong hai cá thể có kiểu gen aa là bao nhiêu?|Có hai thứ tự thỏa điều kiện.|3/8|Cộng hai trường hợp loại trừ nhau cho 2 × 1/4 × 3/4 = 3/8.|3/16|Đây là xác suất của một thứ tự cụ thể, chẳng hạn cá thể đầu aa và cá thể sau khác aa.|1/16|Đây là xác suất cả hai đều aa.|7/16|Đây là xác suất có ít nhất một cá thể aa, bao gồm trường hợp cả hai đều aa.
D8|1|Độ thấm|Trong 80 cây cùng mang kiểu gen quy định đốm lá, 60 cây có đốm với mức độ đậm nhạt khác nhau. Độ thấm quan sát được là bao nhiêu?|Đếm cây có biểu hiện dù đốm đậm hay nhạt.|75%|Độ thấm là tỷ lệ cá thể biểu hiện tính trạng trong nhóm có kiểu gen đang xét, bằng 60/80.|25%|Đây là tỷ lệ cây không biểu hiện tính trạng.|60%|60 là số cây có đốm. Tổng số cây mang kiểu gen là 80.|Chưa tính được vì màu đốm khác nhau|Độ đậm nhạt phản ánh mức độ biểu hiện. Chỉ cần biết cây có đốm hay không để tính độ thấm.
D8|2|Kiểu gen và sức sống|Trong phép lai Aa × Aa, hợp tử AA không sống đến lúc thống kê. Aa và aa có sức sống như nhau. Tỷ lệ Aa trong số con sống là bao nhiêu?|Lập tỷ lệ hợp tử rồi bỏ lớp không còn ở thời điểm quan sát.|2/3|Từ 1 AA, 2 Aa, 1 aa, nhóm sống còn 2 Aa và 1 aa.|1/2|Tỷ lệ 1/2 áp dụng lúc hình thành hợp tử, trước khi mất nhóm AA.|1/3|Đây là tỷ lệ aa trong nhóm sống.|3/4|Đây là tỷ lệ hợp tử dự kiến sống đến lúc thống kê nếu chỉ AA bị loại.
D9|2|Đường truyền X|Ở loài XX/XY điển hình, bố mang alen a ở vùng chỉ có trên X. Nhóm con nào nhận chiếc X đó từ bố?|Xác định giao tử của bố tạo con XX và con XY.|Tất cả con XX và không con XY nào|Con XX nhận X từ bố. Con XY nhận Y từ bố và X từ mẹ.|Tất cả con XY và không con XX nào|Con XY nhận Y từ bố nên không nhận chiếc X của bố.|Một nửa số con trong mỗi giới|Trong từng nhóm XX hoặc XY, loại nhiễm sắc thể giới tính nhận từ bố đã xác định.|Chỉ những con biểu hiện tính trạng lặn|Việc nhận alen và việc biểu hiện tính trạng là hai câu hỏi khác nhau.
D9|3|Di truyền liên kết Z|Ở chim, bố có kiểu gen ZᴬZᵃ và mẹ ZᴬW. Trong riêng nhóm chim con ZW, tỷ lệ dự kiến mang Zᵃ là bao nhiêu nếu các alen phân ly đều?|Khi đã biết con là ZW, hãy xác định nguồn của Z.|1/2|Chim con ZW nhận W từ mẹ và một trong hai chiếc Z của bố với xác suất bằng nhau.|1/4|Đây là xác suất đồng thời là ZW và mang Zᵃ trong toàn bộ đời con nếu tỷ lệ hai giới bằng nhau.|0|Mẹ không có Zᵃ nhưng con ZW nhận Z từ bố.|1|Bố còn có Zᴬ nên không phải mọi con ZW đều nhận Zᵃ.
D10|1|Pha liên kết|Một cá thể có hai nhiễm sắc thể tương đồng mang Ab và aB. Với tần số tái tổ hợp 20% và các lớp đối ứng bằng nhau, giao tử AB chiếm bao nhiêu?|Xác định AB là tổ hợp ban đầu hay tổ hợp mới.|10%|AB và ab là hai lớp tái tổ hợp, chia đều tổng 20%.|20%|Đây là tổng của cả hai lớp tái tổ hợp.|40%|Mỗi lớp ban đầu Ab hoặc aB chiếm 40%.|25%|Bốn lớp bằng nhau ứng với tần số tái tổ hợp 50% trong mô hình này.
D10|2|Giới hạn 50%|Tần số tái tổ hợp quan sát giữa hai locus xấp xỉ 50%. Kết luận nào phù hợp nhất với dữ liệu hai điểm này?|Nhiều trao đổi chéo có thể khôi phục tổ hợp ban đầu ở hai đầu đoạn.|Chưa phân biệt được hai locus ở xa trên cùng nhiễm sắc thể hay trên hai nhiễm sắc thể khác nhau|Cả hai tình huống đều có thể cho tỷ lệ tổ hợp mới gần 50%.|Hai locus chắc chắn nằm trên hai nhiễm sắc thể khác nhau|Hai locus rất xa trên cùng nhiễm sắc thể cũng có thể cho kết quả này.|Khoảng cách bản đồ chính xác bằng 50 cM|Ở khoảng cách lớn, trao đổi chéo nhiều lần khiến tần số tái tổ hợp không còn phản ánh trực tiếp khoảng cách.|Không có trao đổi chéo giữa hai locus cùng nhiễm sắc thể|Nếu hai locus cùng nhiễm sắc thể và hoàn toàn không trao đổi chéo, các tổ hợp ban đầu sẽ được giữ lại.
D11|2|Đọc trật tự đoạn|Một nhiễm sắc thể có thứ tự A–B–C–D–E–F. Sau biến đổi, thứ tự là A–B–E–D–C–F. Mô hình đơn giản nhất là gì?|Đếm số lần xuất hiện của mỗi nhãn rồi xét chiều của đoạn giữa.|Đảo đoạn C–D–E|Ba đoạn vẫn có mặt đúng một lần nhưng thứ tự của cả khối bị đảo ngược.|Mất đoạn C–D–E|C, D và E đều còn hiện diện.|Lặp đoạn C–D–E|Không nhãn nào xuất hiện thêm lần thứ hai.|Đảo toàn bộ nhiễm sắc thể|Hai đầu A–B và F vẫn ở vị trí cũ. Chỉ khối giữa đổi chiều.
D11|3|Không phân ly|Một cặp nhiễm sắc thể tương đồng không phân ly ở giảm phân I. Giảm phân II diễn ra bình thường. Bốn sản phẩm cuối có số nhiễm sắc thể như thế nào?|Sau lần phân chia thứ nhất, một tế bào nhận cả cặp và tế bào kia thiếu cả cặp.|Hai sản phẩm n + 1 và hai sản phẩm n − 1|Giảm phân II tách các chromatid chị em nhưng không sửa được sự phân bố lệch từ lần I.|Hai sản phẩm n, một n + 1 và một n − 1|Kiểu này phù hợp với không phân ly ở một trong hai tế bào tại giảm phân II.|Bốn sản phẩm đều n|Tách chromatid bình thường ở lần II vẫn giữ tình trạng thừa hoặc thiếu của mỗi nhánh.|Bốn sản phẩm đều n + 1|Nhánh nhận cả cặp tạo hai sản phẩm thừa, còn nhánh kia tạo hai sản phẩm thiếu.
D12|1|Đường truyền thông tin|Một sơ đồ cho thấy plasmid có mặt ở tế bào mẹ và được truyền cho hai tế bào con khi tế bào mẹ phân chia. Mũi tên đó mô tả hiện tượng nào?|Phân loại theo quan hệ giữa tế bào cho và tế bào nhận.|Di truyền theo chiều dọc|Thông tin đi từ tế bào mẹ sang thế hệ con, dù nằm trên plasmid.|Truyền ngang vì DNA nằm ngoài nhiễm sắc thể|Vị trí của DNA không quyết định hướng truyền. Sơ đồ chỉ thể hiện quan hệ mẹ và con.|Phiên mã vì thông tin được sao lại|Phiên mã tạo RNA từ khuôn DNA. Sơ đồ đang mô tả sự kế thừa DNA.|Tái tổ hợp vì có hai tế bào con|Số tế bào con không cho biết các đoạn DNA có trao đổi với nhau hay không.
D12|3|Giới hạn suy luận|Trong một bảng phả hệ giả định, hai dấu di truyền M và N thường xuất hiện cùng nhau. Bảng không ghi vị trí trên DNA. Có thể kết luận gì trực tiếp?|Phân biệt điều quan sát được với cách giải thích sự đồng xuất hiện.|M và N thường đi cùng trong nhóm được khảo sát|Bảng cho biết mẫu hình đồng xuất hiện. Nguồn gốc chung của các dòng cũng có thể góp phần tạo mẫu hình đó.|M và N chắc chắn nằm sát nhau trên DNA|Bảng thiếu thông tin về vị trí vật lý nên chưa xác định được khoảng cách.|M và N chắc chắn là cùng một gene|Hai dấu có thể thường đi cùng dù thuộc các gene khác nhau.|M trực tiếp làm N xuất hiện|Sự đồng xuất hiện không cho biết chiều tác động hay quan hệ nhân quả.
`);
  add(`
T1|4|Nội cộng sinh|Quan sát nào ủng hộ trực tiếp nhất giả thuyết ty thể bắt nguồn từ một vi khuẩn cổ đại?|Tìm bằng chứng cho quan hệ họ hàng giữa hai nhóm.|Các gene ty thể có quan hệ tiến hóa gần với gene của vi khuẩn.|Sự tương đồng về trình tự và vị trí trên cây phát sinh cho thấy quan hệ họ hàng.|Ty thể có hình dạng thay đổi theo thời gian.|Hình dạng biến đổi cũng gặp ở nhiều bào quan có nguồn gốc khác.|Ty thể tạo ATP cho tế bào.|Chức năng tạo ATP chưa xác định được nguồn gốc tiến hóa.|Số lượng ty thể thay đổi theo loại tế bào.|Số lượng chủ yếu phản ánh nhu cầu chuyển hóa của từng loại tế bào.
T1|5|Nguồn năng lượng và carbon|Một sinh vật lấy năng lượng từ ánh sáng và lấy carbon chủ yếu từ các hợp chất hữu cơ có sẵn. Sinh vật này thuộc nhóm nào?|Xác định nguồn năng lượng trước, rồi xét nguồn carbon.|Quang dị dưỡng|Ánh sáng ứng với quang dưỡng. Carbon hữu cơ ứng với dị dưỡng.|Quang tự dưỡng|Nhóm này dùng ánh sáng và lấy carbon chủ yếu từ CO₂.|Hóa dị dưỡng|Nguồn carbon phù hợp nhưng nguồn năng lượng là các phản ứng hóa học.|Hóa tự dưỡng|Nhóm này lấy năng lượng từ phản ứng hóa học và carbon chủ yếu từ CO₂.
T2|1|Diện tích và thể tích|Một tế bào hình cầu tăng gấp đôi bán kính và vẫn giữ nguyên hình dạng. Diện tích màng trên mỗi đơn vị thể tích thay đổi thế nào?|Diện tích tỉ lệ với r², thể tích tỉ lệ với r³.|Giảm còn một nửa|Diện tích tăng 4 lần, thể tích tăng 8 lần nên tỉ số mới bằng 4/8 tỉ số cũ.|Tăng gấp đôi|Thể tích tăng nhanh hơn diện tích nên tỉ số phải giảm.|Tăng gấp bốn|Đây là mức tăng diện tích màng khi chưa chia cho thể tích.|Giữ nguyên|Hình dạng giữ nguyên nhưng tỉ số diện tích trên thể tích vẫn phụ thuộc bán kính.
T2|5|Định tuyến enzyme|Tế bào tạo đủ một enzyme của lysosome. Enzyme vẫn có hoạt tính nhưng phần lớn xuất hiện ngoài tế bào, còn lysosome chứa rất ít enzyme. Khâu nào đáng nghi nhất?|Theo dõi nơi enzyme đến sau khi đi qua bộ máy Golgi.|Phân loại enzyme ở Golgi để đưa tới lysosome|Khi tín hiệu định tuyến như mannose-6-phosphate không được nhận diện, enzyme có thể đi theo đường tiết ra ngoài.|Phiên mã gene mã hóa enzyme|Lượng enzyme tạo ra vẫn đủ, còn thay đổi nổi bật nằm ở vị trí phân bố.|Hình thành trung tâm hoạt động của enzyme|Enzyme vẫn xúc tác được nên dữ kiện ít ủng hộ lỗi ở trung tâm hoạt động.|Acid hóa lòng lysosome|pH có thể ảnh hưởng hoạt tính trong lysosome nhưng chưa giải thích lượng lớn enzyme ở ngoài tế bào.
T3|4|Đẳng thẩm và đẳng trương|Một tế bào động vật chứa 300 mOsm/L chất tan không qua màng. Dịch ngoài chỉ chứa 300 mOsm/L urê. Màng cho nước và urê đi qua. Sau khi urê bắt đầu đi vào, thể tích tế bào có xu hướng gì?|Xét chất tan nào duy trì được chênh lệch thẩm thấu qua màng.|Tăng vì nước đi vào tế bào|Urê đi vào làm tăng tổng nồng độ chất tan bên trong. Các chất tan bị giữ lại tiếp tục hút nước vào.|Giữ nguyên vì hai dịch ban đầu đẳng thẩm|Tổng nồng độ ban đầu bằng nhau vẫn có thể dẫn đến thay đổi thể tích khi urê qua màng.|Giảm vì urê kéo nước ra ngoài|Urê có nồng độ cao hơn ở ngoài nên ban đầu khuếch tán vào trong.|Giảm vì chất tan trong tế bào thoát ra|Các chất tan ban đầu bên trong không qua được màng theo giả thiết.
T3|6|Đồng vận chuyển Na⁺ và glucose|Ở tế bào biểu mô ruột, chênh lệch điện hóa Na⁺ qua màng phía lòng ruột giảm mạnh. Khả năng đưa glucose vào ngược gradient qua chất đồng vận chuyển Na⁺–glucose sẽ thay đổi thế nào?|Xác định dòng ion cung cấp năng lượng cho quá trình này.|Giảm vì Na⁺ đi vào cung cấp ít năng lượng hơn|Chất tải ghép dòng Na⁺ thuận gradient điện hóa với dòng glucose ngược gradient.|Tăng vì Na⁺ gặp ít lực cản hơn|Chênh lệch điện hóa giảm làm yếu lực thúc đẩy Na⁺ đi vào.|Giữ nguyên vì chất tải trực tiếp thủy phân ATP|Bơm Na⁺/K⁺ dùng ATP để duy trì gradient. Chất đồng vận chuyển khai thác gradient đó.|Giữ nguyên vì glucose khuếch tán đơn giản|Khuếch tán đơn giản không đưa glucose đi ngược gradient nồng độ.
T4|2|Ghép phản ứng|Hai phản ứng được ghép theo tỉ lệ 1 ∶ 1. Ở điều kiện đang xét, ΔG lần lượt là +12 và −20 kJ/mol. Nhận định nào đúng cho phản ứng tổng?|Cộng các giá trị ΔG theo hệ số của từng phản ứng.|ΔG = −8 kJ/mol, chiều thuận có lợi về nhiệt động học.|Tổng ΔG bằng 12 − 20 = −8 kJ/mol. Dấu âm cho biết chiều thuận có lợi ở điều kiện này.|ΔG = +8 kJ/mol, chiều nghịch có lợi.|Phép cộng cần giữ dấu âm của số hạng có độ lớn 20 kJ/mol.|ΔG = −32 kJ/mol, chiều thuận có lợi.|Phản ứng đầu cần 12 kJ/mol nên phần năng lượng này phải được bù trước.|ΔG = −8 kJ/mol, phản ứng chắc chắn diễn ra nhanh.|ΔG cho biết xu hướng nhiệt động học. Tốc độ còn tùy hàng rào hoạt hóa.
T4|6|Ức chế enzyme|Khi có chất ức chế, enzyme cần nồng độ cơ chất cao hơn để đạt một nửa tốc độ cực đại, nhưng tốc độ cực đại vẫn như cũ. Mô hình đơn giản nào phù hợp nhất?|So sánh cả Km biểu kiến và Vmax.|Ức chế cạnh tranh|Km biểu kiến tăng, còn Vmax giữ nguyên vì cơ chất ở nồng độ cao có thể thắng cạnh tranh.|Ức chế không cạnh tranh thuần túy|Mô hình này làm giảm Vmax và giữ nguyên Km.|Ức chế bất cạnh tranh|Khi chất ức chế chỉ gắn phức enzyme–cơ chất, cả Km biểu kiến và Vmax đều giảm.|Giảm một nửa lượng enzyme hoạt động|Giảm lượng enzyme hoạt động làm giảm Vmax, còn Km của enzyme còn lại giữ nguyên.
T5|5|Chất nhận electron cuối|Trong hô hấp hiếu khí ở ty thể, O₂ trực tiếp tham gia bước nào?|Theo dõi electron đến cuối chuỗi hô hấp.|Nhận electron và kết hợp với H⁺ để tạo nước|Ở phức hợp IV, O₂ nhận electron và bị khử thành H₂O.|Nhận carbon từ pyruvate để tạo CO₂|CO₂ được giải phóng qua các phản ứng khử carboxyl trong chuyển hóa pyruvate và chu trình acid citric.|Trao nhóm phosphate cho ADP|Phosphate vô cơ cung cấp nhóm phosphate để tạo ATP.|Nhận electron trực tiếp từ glucose trong đường phân|NAD⁺ nhận electron trong đường phân và tạo NADH.
T5|6|Gradient proton|Nếu nhiều H⁺ trở về chất nền ty thể qua đường rò thay vì qua ATP synthase, số ATP tạo ra trên cùng một lượng O₂ tiêu thụ thay đổi thế nào?|Phân biệt tổng dòng proton với phần dòng đi qua ATP synthase.|Giảm|Một phần năng lượng của gradient bị tiêu tán qua đường rò, khiến lượng ATP thu được trên mỗi O₂ giảm.|Tăng vì nhiều H⁺ về chất nền hơn|Chỉ dòng H⁺ qua ATP synthase mới trực tiếp thúc đẩy enzyme tổng hợp ATP.|Giữ nguyên vì lượng O₂ tiêu thụ như nhau|Cùng lượng electron truyền đến O₂ vẫn có thể cho lượng ATP khác nhau tùy mức ghép cặp.|Luôn bằng 0|Một phần proton vẫn có thể đi qua ATP synthase nếu gradient còn đủ lớn.
T6|1|Nguồn gốc O₂|Trong quang hợp giải phóng oxygen ở thực vật, các nguyên tử oxygen của khí O₂ được giải phóng trực tiếp từ phân tử nào?|Nhớ phân tử cấp electron cho quang hệ II.|H₂O|Phức hệ giải phóng oxygen của quang hệ II oxy hóa nước, tạo O₂, H⁺ và electron.|CO₂|CO₂ cung cấp carbon cho chu trình Calvin. O₂ thoát ra bắt nguồn từ phản ứng ở quang hệ II.|Glucose|Glucose là sản phẩm hữu cơ có thể được hình thành từ đường ba carbon sau cố định CO₂.|NADPH|NADPH mang electron khử tới chu trình Calvin.
T6|5|Cân bằng carbon|Chu trình Calvin cố định 3 CO₂ và tái sinh đủ lượng RuBP ban đầu. Bỏ qua quang hô hấp, tế bào thu ròng bao nhiêu phân tử G3P?|Mỗi G3P chứa 3 carbon. Chỉ tính phần carbon mới đi vào chu trình.|1 G3P|Ba CO₂ bổ sung 3 carbon, vừa đủ cho một G3P rời chu trình sau khi tái sinh RuBP.|3 G3P|Ba phân tử G3P chứa 9 carbon, vượt lượng carbon mới được cố định.|5 G3P|Năm G3P được dùng để tái sinh ba RuBP trong cách hạch toán này.|6 G3P|Sáu G3P là tổng số tạo ra trước khi trừ phần dùng để tái sinh RuBP.
T7|3|Hướng vận chuyển trên vi ống|Một vi ống có đầu âm gần trung thể và đầu dương hướng ra ngoại vi. Túi màng di chuyển dọc vi ống từ ngoại vi về trung thể. Motor nào phù hợp nhất?|Xác định đầu vi ống mà túi đang tiến tới.|Dynein bào tương|Dynein bào tương thường đưa hàng về đầu âm của vi ống, ở đây là phía trung thể.|Kinesin-1|Kinesin-1 thường tiến về đầu dương, hướng ra ngoại vi trong tình huống này.|Myosin V|Myosin V vận chuyển hàng trên sợi actin.|Tubulin|Tubulin là tiểu đơn vị cấu tạo vi ống, còn việc kéo túi cần protein vận động.
T7|6|Sự trượt của sợi cơ|Khi một sarcomere co ngắn theo mô hình trượt sợi, đại lượng nào gần như giữ nguyên?|Xét vùng có chiều dài được xác định bởi toàn bộ sợi dày.|Chiều rộng dải A|Dải A trải hết chiều dài sợi dày. Các sợi trượt qua nhau trong khi chiều dài sợi dày gần như giữ nguyên.|Khoảng cách giữa hai vạch Z|Hai vạch Z tiến lại gần nhau khi sarcomere co ngắn.|Chiều rộng dải I|Vùng chỉ có sợi mảnh thu hẹp khi sợi mảnh trượt sâu hơn vào dải A.|Chiều rộng vùng H|Vùng chỉ có sợi dày thu hẹp khi mức chồng lấp với sợi mảnh tăng.
T8|2|Phân biệt n và C|Một tế bào lưỡng bội có lượng DNA là 2C ở G₁. Ngay sau khi hoàn tất pha S và trước nguyên phân, trạng thái của tế bào là gì?|Đếm số bộ nhiễm sắc thể riêng với lượng DNA.|2n, 4C|DNA đã nhân đôi nên lượng DNA đạt 4C. Hai chromatid chị em còn gắn nhau nên tế bào vẫn có hai bộ nhiễm sắc thể.|4n, 4C|Nhân đôi DNA tạo chromatid chị em, chưa làm tế bào có thêm hai bộ nhiễm sắc thể tương đồng.|2n, 2C|Đây là trạng thái trước khi DNA nhân đôi ở pha S.|n, 2C|Trạng thái này thường gặp sau giảm phân I, khi các nhiễm sắc thể tương đồng đã phân ly.
T8|6|Nguồn biến dị trong giảm phân|Bỏ qua đột biến, cơ chế nào có thể tạo tổ hợp allele mới ngay trên cùng một chromatid giữa hai locus liên kết?|Phân biệt việc đổi đoạn DNA với việc phân phối cả nhiễm sắc thể.|Trao đổi chéo giữa hai chromatid không chị em ở khoảng giữa hai locus|Hai chromatid của cặp tương đồng trao đổi đoạn có thể tạo tổ hợp allele khác hai tổ hợp ban đầu.|Sắp xếp độc lập các cặp tương đồng ở kỳ giữa I|Cơ chế này thay đổi tổ hợp giữa các nhiễm sắc thể, còn các allele trên một chromatid vẫn đi cùng nhau.|Tách hai chromatid chị em ở kỳ sau II|Bước này phân phối các chromatid đã hình thành vào tế bào con.|Nhân đôi DNA trước giảm phân|Khi sao chép chính xác, mỗi bản sao giữ nguyên tổ hợp allele ban đầu.
T9|5|Caspase thực thi|Một tế bào đã giải phóng cytochrome c và hoạt hóa caspase khởi đầu, nhưng các caspase thực thi mất hoạt tính. Hệ quả trực tiếp nào dễ dự đoán nhất?|Xếp các sự kiện theo thứ tự từ tín hiệu ty thể đến biến đổi cấu trúc tế bào.|Giảm sự cắt các protein cấu trúc đích của caspase thực thi|Caspase thực thi trực tiếp cắt nhiều protein đích, góp phần tạo các biến đổi hình thái đặc trưng của apoptosis.|Ty thể chắc chắn chưa giải phóng cytochrome c|Đề đã xác nhận sự kiện này ở bước trước khi caspase thực thi hoạt động.|Caspase khởi đầu mất khả năng được hoạt hóa|Caspase khởi đầu đã được hoạt hóa theo dữ kiện đề bài.|Tế bào chắc chắn phục hồi hoàn toàn|Tổn thương ty thể có thể còn tiếp diễn dù một phần quá trình thực thi bị chặn.
T9|7|Truyền tín hiệu cAMP|Một tín hiệu qua thụ thể kết hợp Gs đã kết thúc. Nếu phosphodiesterase phân giải cAMP chậm hơn bình thường và các yếu tố khác giữ nguyên, điều gì xảy ra?|Sau khi nguồn tạo tín hiệu giảm, tốc độ loại bỏ chất truyền tin quyết định thời gian đáp ứng.|Nồng độ cAMP trở về mức nền chậm hơn|Phosphodiesterase thủy phân cAMP thành AMP. Hoạt tính giảm khiến cAMP tồn tại lâu hơn.|Nồng độ cAMP trở về mức nền nhanh hơn|Phân giải chậm làm kéo dài thời gian loại bỏ lượng cAMP còn lại.|Thụ thể tiếp tục gắn phối tử lâu hơn|Phosphodiesterase tác động trực tiếp lên chất truyền tin trong tế bào, còn thời gian gắn phối tử phụ thuộc thụ thể và phối tử.|Adenylyl cyclase lập tức tạo nhiều cAMP hơn|Dữ kiện cho biết tốc độ phân giải thay đổi, chưa cho thấy hoạt tính enzyme tổng hợp tăng.
`);
  window.StudioQuestions = [...(window.StudioQuestions||[]), ...items];
})();

window.syllabus={
 "N1": {
  "name": "Cân bằng năng lượng",
  "lead": "Khoanh phần dịch trong bể, ghi dấu nhiệt qua áo và công khuấy rồi tìm mức tăng nhiệt độ.",
  "href": "index.html#N1/doc-dang",
  "parts": [
   {
    "name": "Bể không có dòng vật chất ra vào",
    "href": "index.html#N1/doc-dang/1",
    "ex": "Đặt đúng dấu cho nhiệt qua áo trong cân bằng của dịch.",
    "page": 23,
    "given": [
     [
      "dịch sinh nhiệt 6 kW",
      "liquid",
      "Công suất sinh trong dịch; mang dấu cộng trong cân bằng vùng dịch."
     ],
     [
      "truyền vào dịch 1 kW",
      "shaft",
      "Công suất khuấy đi từ trục vào vùng dịch."
     ],
     [
      "áo lấy đi 5 kW",
      "jacket",
      "Áo mang nhiệt ra khỏi dịch."
     ]
    ],
    "diagram": "h-tank"
   },
   {
    "name": "Gia nhiệt một mẻ",
    "href": "index.html#N1/doc-dang/2",
    "ex": "Phân biệt năng lượng của mẻ với công suất phải cấp.",
    "page": 48,
    "given": [
     [
      "50 kg dịch lỏng",
      "liquid",
      "Khối lượng m dùng để tính nhiệt của cả mẻ."
     ],
     [
      "từ 30 °C lên 90 °C",
      "liquid",
      "Hai nhiệt độ của cùng một mẻ cho độ tăng 60 K."
     ]
    ],
    "diagram": "h-tank"
   },
   {
    "name": "Hệ hở ở chế độ ổn định",
    "href": "index.html#N1/doc-dang/3",
    "ex": "Lập cân bằng entanpi bằng đúng cặp cửa.",
    "page": 70,
    "given": [
     [
      "lưu lượng 100 kg/h",
      "in",
      "Khối lượng đi qua cửa vào mỗi giờ; ở ổn định bằng lưu lượng ra."
     ],
     [
      "enthalpy riêng tăng 60 kJ/kg",
      "body",
      "Hiệu entanpi riêng của dòng qua hai cửa cho nhiệt nhận trên mỗi kg theo giả thiết bài."
     ]
    ],
    "diagram": "h-stream"
   },
   {
    "name": "Nhiệt hiện, nhiệt ẩn và hơi ẩm",
    "href": "index.html#N1/doc-dang/4",
    "ex": "Dùng phần khối lượng đổi pha để tính nhiệt ẩn.",
    "page": 91,
    "given": [
     [
      "nhiệt hóa hơi 2 257,06 kJ/kg",
      "phase",
      "Nhiệt riêng dùng ở chặng nước bão hòa chuyển thành hơi bão hòa tại 100 °C."
     ]
    ],
    "diagram": "h-phase"
   },
   {
    "name": "Cân bằng nhiệt giữa hơi và dòng lỏng",
    "href": "index.html#N1/doc-dang/5",
    "ex": "Chọn phía đã biết để tìm tải trước rồi mới tính hơi ngưng.",
    "page": 110,
    "given": [
     [
      "độ khô 0,83",
      "hot",
      "Phần khối lượng hơi ở cửa nóng vào bình ngưng."
     ],
     [
      "vào 12 °C và ra 23 °C",
      "cold",
      "Hai nhiệt độ nước giải nhiệt qua khoang lạnh."
     ]
    ],
    "diagram": "h-exchange"
   },
   {
    "name": "Bể khuấy có dòng vào và ra",
    "href": "index.html#N1/doc-dang/6",
    "ex": "Nhìn cửa vào để tính tác động của dòng cấp lên tải áo.",
    "page": 130,
    "given": [
     [
      "Dịch vào ở 25 °C",
      "ports",
      "Nhiệt độ dịch ở cửa cấp."
     ],
     [
      "giữ bể ở 37 °C",
      "liquid",
      "Nhiệt độ mục tiêu của dịch trong bể trộn đều."
     ]
    ],
    "diagram": "h-tank"
   }
  ],
  "cards": [
   [
    "Nhiệt và công qua biên bể kín",
    "Khối lượng giữ nguyên trong bể. Mỗi giây dịch tích lũy phần chênh giữa công suất cấp, công khuấy, nguồn nhiệt trong dịch và nhiệt thoát. Công trục qua biên là một cách truyền năng lượng.",
    "Với bể cứng, một pha, thành phần cố định, trộn đều và bỏ qua động năng, thế năng, có thể nối biến thiên nhiệt độ với nội năng. Nếu nhiệt dung của vỏ đáng kể và vỏ nằm trong biên, cộng cả vỏ.",
    "Khi công suất ròng cố định, nhân nó với thời gian để được năng lượng. Chia tiếp cho nhiệt dung toàn hệ để được độ tăng nhiệt. Khi công suất thay đổi, lấy diện tích có dấu dưới đường công suất ròng.",
    "1 kW là 1 kJ trong mỗi giây. Đổi phút thành giây trước khi nhân."
   ],
   [
    "Chọn nhiệt dung theo vật chất và đường đi",
    "Nhiệt hiện làm đổi nhiệt độ trong cùng pha. Với lỏng gần như không nén được có thể dùng m cₚ ΔT, còn bình cứng kín chứa khí lý tưởng có biến thiên nội năng theo cᵥ.",
    "Nếu c thay đổi đáng kể, tích phân c(T) theo T. Với đường thẳng, nhiệt dung trung bình bằng trung bình hai giá trị đầu cuối. Chỉ dùng Q = ΔU khi công ngoài và chuyển động vĩ mô đều đã được loại.",
    "Khí lý tưởng tăng cùng ΔT có cùng ΔU với cùng khối lượng. Ở áp suất không đổi, một phần nhiệt còn cấp cho công giãn nở. Hiệu suất gia nhiệt nối nhiệt hữu ích với năng lượng lấy từ nguồn.",
    "Ghi rõ đang cần ΔU, ΔH hay chỉ số công tơ. Khi dùng pV = mRT, áp suất và nhiệt độ phải tuyệt đối."
   ],
   [
    "Dòng vật chất mang năng lượng qua biên",
    "Mỗi dòng mang enthalpy riêng h = u + pv. Ở chế độ ổn định, dòng vào và ra vẫn vận chuyển năng lượng dù phần tích lũy bằng 0.",
    "Nếu chênh độ cao và vận tốc nhỏ, chỉ cần các dòng ṁh, nhiệt và công trục. Vòi phun tăng tốc mạnh cần giữ biến thiên động năng v²/2.",
    "Trộn đoạn nhiệt cùng pha cho nhiệt độ ra là trung bình có trọng số theo ṁcₚ. Dòng tuần hoàn nằm trọn trong biên toàn hệ tự triệt tiêu. Đổi mốc h không đổi chênh enthalpy khi cân bằng khối lượng khép kín.",
    "Vẽ mỗi cửa một lần. Bộ gia nhiệt ổn định dùng ṁΔh, còn bình kín thường bắt đầu từ ΔU."
   ],
   [
    "Đọc trạng thái bão hòa và chia chặng nhiệt",
    "Độ khô x là phần khối lượng hơi trong hỗn hợp lỏng–hơi. Ở cùng áp suất bão hòa, h = h_f + x(h_g − h_f). Nhiệt ẩn ứng với lượng thật sự chuyển pha.",
    "Dùng nội suy theo x trong miền hai pha của chất tinh khiết, cùng áp suất. Trước và sau chuyển pha, dùng nhiệt dung hoặc enthalpy của đúng pha.",
    "Với khối lượng hỗn hợp cố định, khối lượng mới hóa hơi bằng m(x₂ − x₁). Khi đi từ băng lạnh đến hơi, cộng từng chặng tăng nhiệt, nóng chảy, gia nhiệt lỏng, hóa hơi và quá nhiệt nếu có.",
    "T không đổi trong đoạn bão hòa vẫn có thể nhận nhiệt. x là tỷ phần khối lượng, không phải tỷ phần thể tích."
   ],
   [
    "Hơi cấp nhiệt trực tiếp hay gián tiếp",
    "Hơi trao đổi gián tiếp qua vách nên phía nhận chỉ lấy nhiệt. Trộn trực tiếp làm tăng cả khối lượng lẫn enthalpy của dòng nhận.",
    "Khi hơi ẩm ngưng hết thành lỏng bão hòa cùng áp suất, mỗi kg hỗn hợp nhả xλ. Nếu nước ngưng ra lạnh hơn điểm bão hòa hoặc hơi vào quá nhiệt, lấy chênh h thực giữa hai cửa.",
    "Chia tải hữu ích cho nhiệt mỗi kg hơi thực sự nhả. Nếu chỉ một phần nhiệt tới được dịch thì tính cả hiệu suất truyền từ nguồn; dùng mốc h thống nhất cho các nhánh trộn.",
    "Kiểm đơn vị giữa kg/h và kg/s. Đừng áp mức nhiệt ẩn của một kg hơi khô cho một kg hơi ẩm."
   ],
   [
    "Bể khuấy có dòng vào ra và tích lũy",
    "Bể trộn lý tưởng cho T ra bằng T trong bể. Cân bằng chứa nhiệt do dòng vào mang tới, dòng ra mang đi và trao đổi nhiệt hay công.",
    "Nếu m và c không đổi, m c dT/dt bằng ṁc(T vào − T) cộng các nguồn khác. Thêm áo giữ nhiệt độ không đổi cho một hạng UA(T áo − T).",
    "Ở trạng thái xác lập, đặt đạo hàm bằng 0. Trong bài quá độ tuyến tính, khoảng cách tới nhiệt độ tiệm cận giảm theo hàm mũ. Riêng bồn kín trao đổi với áo có hằng số thời gian bằng nhiệt dung toàn bồn chia UA.",
    "Thời gian lưu m/ṁ có đơn vị thời gian. Số đo hai vị trí khác nhiệt độ là dấu hiệu nên xem lại giả thiết trộn đều."
   ],
   [
    "Tỷ số áp suất và trao đổi nhiệt khi nén khí lý tưởng",
    "Nén đẳng nhiệt khí lý tưởng giữ ΔU = 0 nên nhiệt thoát bù công vào. Nén đẳng entropy cho T₂s/T₁ = (p₂/p₁)^((κ−1)/κ). Với dòng khí, công riêng đẳng entropy bằng cₚ(T₂s−T₁).",
    "Hai cấp có cùng tỷ số áp suất dùng p trung gian = √(p đầu × p cuối) trên cơ sở tuyệt đối. So công hai cấp khi làm mát trở lại nhiệt độ hút.",
    "Tải bộ làm mát giữa hai cấp bằng ṁ khí cₚ(T trước mát − T sau mát). Phía nước nhận cùng tải cho phép suy lưu lượng tối thiểu nếu đã giới hạn độ tăng nhiệt.",
    "Khí lý tưởng trong bình kín giãn nở đoạn nhiệt phải sinh công bằng nội năng, ΔU = −p ngoài ΔV khi áp suất ngoài cố định."
   ],
   [
    "Tính biến thiên entropy khi vật đổi nhiệt độ",
    "Entropy là hàm trạng thái. Với vật gần như không nén được và nhiệt dung riêng không đổi, ΔS = mc ln(T₂/T₁).",
    "Dùng nhiệt độ tuyệt đối trong tỷ số và lấy nhiệt dung theo đơn vị năng lượng trên kg và K. Công thức cho biến thiên entropy của vật.",
    "Khi T₂ > T₁, ΔS dương. Đơn vị của kết quả là kJ/K nếu dùng c theo kJ/(kg·K).",
    "Q/T tại một nhiệt độ duy nhất chỉ mô tả truyền nhiệt thuận nghịch đẳng nhiệt."
   ],
   [
    "Mẻ và thành bồn cùng nóng theo thời gian",
    "Nếu dịch và thành cùng nóng thêm ΔT, nhiệt dung toàn hệ C là tổng mᵢcᵢ. Với một áo nhiệt giữ T áo không đổi, C dT/dt = UA(T áo−T) nếu bỏ qua các nguồn khác.",
    "Giả sử nhiệt độ dịch và thành đồng đều, UA và C không đổi. Khi chuyển chế độ cấp hay rút nhiệt, lập cân bằng mới từ trạng thái đang có.",
    "Hằng số thời gian τ = C/(UA). Khoảng cách nhiệt độ đến T áo giảm theo exp(−t/τ). Khi nguồn làm lạnh và khuấy có công suất đã biết thì dT/dt = tổng công suất ròng/C.",
    "Chỉ dùng thời gian lưu m/ṁ khi có dòng vật chất; bồn kín vẫn có hằng số thời gian truyền nhiệt."
   ]
  ]
 },
 "N2": {
  "name": "Các phương thức truyền nhiệt",
  "lead": "Theo nhiệt qua một vách phẳng, từ chênh nhiệt ở hai mặt đến công suất của cả vách.",
  "href": "index.html#N2/doc-dang",
  "parts": [
   {
    "name": "Dẫn nhiệt qua một vách phẳng",
    "href": "index.html#N2/doc-dang/1",
    "ex": "Chọn đúng chiều dài nhiệt xuyên qua.",
    "page": 251,
    "given": [
     [
      "dày 5 mm",
      "solid",
      "Đường dẫn nhiệt qua tấm dài 0,005 m."
     ]
    ],
    "diagram": "h-plate"
   },
   {
    "name": "Dẫn nhiệt qua hai lớp vật liệu",
    "href": "index.html#N2/doc-dang/2",
    "ex": "Tách độ giảm nhiệt của một lớp khỏi độ giảm của cả vách.",
    "page": 273,
    "given": [
     [
      "k₂ = 0,0465 W/(m·K)",
      "layer2",
      "Độ dẫn của lớp bọc số 2."
     ],
     [
      "k₁ = 0,70 W/(m·K)",
      "layer1",
      "Độ dẫn của lớp nền số 1."
     ]
    ],
    "diagram": "h-wall"
   },
   {
    "name": "Nhiệt lan trong vật liệu theo thời gian",
    "href": "index.html#N2/doc-dang/3",
    "ex": "Gắn độ sâu và thời gian với sự lan truyền nhiệt trong vật.",
    "page": 293,
    "given": [
     [
      "5 mm tính",
      "point",
      "Khoảng cách từ bề mặt chịu tác động tới điểm quan sát ở trong vật."
     ]
    ],
    "diagram": "h-field"
   },
   {
    "name": "Đối lưu giữa bề mặt và lưu chất",
    "href": "index.html#N2/doc-dang/4",
    "ex": "Tách được nhánh nhiệt trao đổi với không khí.",
    "page": 313,
    "given": [
     [
      "h = 4,09 W/(m²·K)",
      "air",
      "Hệ số trao đổi nhiệt với luồng khí."
     ],
     [
      "60 °C",
      "solid",
      "Nhiệt độ mặt ngoài bao hơi."
     ]
    ],
    "diagram": "h-air"
   },
   {
    "name": "Bức xạ phát ra và bức xạ ròng",
    "href": "index.html#N2/doc-dang/5",
    "ex": "Ghép nhiệt độ tuyệt đối của mặt với nhiệt độ bức xạ xung quanh.",
    "page": 332,
    "given": [
     [
      "ε = 0,60",
      "solid",
      "Hệ số phát xạ của mặt quả cầu trong bài nền chỉ hỏi bức xạ phát ra. Khi câu hỏi chuyển sang bức xạ ròng, phải xét thêm các vách xung quanh."
     ],
     [
      "800 K",
      "solid",
      "Nhiệt độ tuyệt đối của mặt phát."
     ]
    ],
    "diagram": "h-air"
   },
   {
    "name": "Khi nhiều cách truyền nhiệt cùng xuất hiện",
    "href": "index.html#N2/doc-dang/6",
    "ex": "Phân biệt hai đường nhiệt song song với hai đoạn nối tiếp.",
    "page": 353,
    "given": [
     [
      "27 °C",
      "air",
      "Nhiệt độ không khí để tính đối lưu."
     ],
     [
      "45 °C",
      "room",
      "Nhiệt độ các tường dùng tính bức xạ ròng."
     ],
     [
      "250 °C",
      "solid",
      "Nhiệt độ mặt ngoài ống, dùng chung cho hai nhánh."
     ]
    ],
    "diagram": "h-air"
   }
  ],
  "cards": [
   [
    "Dòng nhiệt qua một vách phẳng",
    "Định luật Fourier cho q″ = −k dT/dx. Với vách dày δ, q″ = k(T nóng − T lạnh)/δ khi chọn chiều từ nóng đến lạnh.",
    "Ổn định một chiều, k không đổi, hai nhiệt độ mặt đã biết, không có nguồn trong vật. Vật liệu có hướng có thể cần giá trị k theo đúng hướng truyền.",
    "Dòng tăng theo chênh nhiệt và k, giảm khi bề dày tăng. Nhân diện tích để được công suất; nhân tiếp thời gian nếu cần năng lượng.",
    "Đổi mm ra m khi k dùng W/(m·K). Đảo hai nhiệt độ mặt làm đổi dấu dòng."
   ],
   [
    "Vách ghép và nhiệt độ giao diện",
    "Ở trạng thái ổn định, các lớp nối tiếp cùng tải nhiệt. Mỗi lớp phẳng có trở δ/(kA), độ sụt nhiệt bằng tải nhân trở lớp.",
    "Nếu tiếp xúc hoàn hảo thì nhiệt độ hai bên mặt ghép bằng nhau. Mặt có trở tiếp xúc hữu hạn tạo bước nhảy nhiệt độ. Diện tích bằng nhau mới cho cùng mật độ dòng.",
    "Trên đồ thị T theo x, độ dốc của lớp k thấp lớn hơn. Thu phần sụt nhiệt trên đoạn có trở lớn để tính nhiệt độ giao diện.",
    "Một đường nhiệt độ liên tục vẫn có thể gãy góc tại chỗ k thay đổi."
   ],
   [
    "Khi nhiệt độ bên trong chưa kịp đồng đều",
    "Hệ số khuếch tán nhiệt α = k/(ρcₚ) so khả năng dẫn nhiệt với khả năng chứa nhiệt trên mỗi đơn vị thể tích. Số Fourier Fo = αt/L² so thời gian đang xét với thang khuếch tán.",
    "Chọn cùng hình học, điều kiện biên, điều kiện đầu và quy ước L khi so hai vật. Bi = hLᶜ/k đánh giá trở dẫn trong vật so với trở đối lưu ngoài, Lᶜ = V/A cho mô hình nhiệt độ đồng đều.",
    "Ở cùng Fo và α, chiều dài dẫn tăng gấp đôi cần khoảng bốn lần thời gian. Bi nhỏ, thường dưới 0,1, hỗ trợ giả thiết vật gần đồng nhiệt.",
    "Fo có thời gian, Bi có hệ số đối lưu. Độ khuếch tán tính bằng m²/s."
   ],
   [
    "Mặt rắn trao đổi nhiệt với lưu chất",
    "Đối lưu nối nhiệt độ mặt Tₛ với nhiệt độ dòng ở ngoài lớp biên T∞. Tải cục bộ theo h(Tₛ − T∞), rồi cộng trên toàn diện tích.",
    "h phụ thuộc dòng chảy, hình học và tính chất lưu chất. Có thể dùng h trung bình nhân toàn diện tích khi hệ số ấy phù hợp với phân bố chênh nhiệt.",
    "Quạt hay bơm sinh đối lưu cưỡng bức. Khác biệt mật độ kết hợp trọng lực sinh đối lưu tự nhiên. Trong cùng một ống có thể gặp hai chế độ ở hai phía.",
    "Tại ngay mặt rắn, nhiệt độ lưu chất thường xấp xỉ nhiệt độ mặt; dùng nhiệt độ đó cho cả hai vế sẽ đánh mất động lực."
   ],
   [
    "Nhiệt phát ra khác nhiệt bức xạ ròng",
    "Suất phát xạ của mặt xám là εσTₛ⁴. Mặt cũng nhận bức xạ tới. Với môi trường đẳng nhiệt lớn bao quanh, trao đổi ròng ra ngoài bằng εσ(Tₛ⁴ − Tsur⁴).",
    "Dùng nhiệt độ tuyệt đối kelvin. Công thức rút gọn giả thiết mặt thấy bao quanh lớn. Với hai bề mặt hữu hạn, xét hệ số góc nhìn và độ phát xạ.",
    "Mặt và môi trường cùng nhiệt độ vẫn phát và nhận, còn trao đổi ròng bằng 0. Qua chân không, bức xạ vẫn truyền khi dẫn và đối lưu qua khí mất đi.",
    "Tách phần bức xạ tới thành hấp thụ, phản xạ, truyền qua; tổng các phần này bằng một."
   ],
   [
    "Cộng các cơ chế trên cùng bề mặt",
    "Một mặt có thể vừa đối lưu với khí vừa bức xạ với các vách. Dòng qua mặt cân bằng với tổng các đường thoát khi không tích lũy.",
    "Xác lập trên biên đã chọn. Viết từng cơ chế với nhiệt độ tham chiếu riêng và một chiều dương chung. Nếu vật đang nóng lên, giữ phần tích lũy trong phương trình.",
    "Không khí lạnh hơn mặt nhưng trần nóng hơn mặt có thể làm đối lưu đi ra, bức xạ đi vào. Giữ nhiệt độ mặt ổn định cần cấp đúng phần mất ròng.",
    "Nối tiếp dùng chung tải; hai đường cùng đi từ mặt ra môi trường phải cộng công suất có dấu."
   ],
   [
    "Góc nhìn, phần phản xạ và phổ bức xạ",
    "Bức xạ tới G có ba phần hấp thụ, phản xạ và truyền qua. Suất bức xạ rời mặt cộng cả phần phát xạ và phần phản xạ. Hai mặt đục có quan hệ tương hỗ A₁F₁₂ = A₂F₂₁.",
    "Ở cân bằng nhiệt, định luật Kirchhoff nối độ hấp thụ và độ phát xạ ở cùng bước sóng, hướng và trạng thái. Định luật dịch chuyển Wien cho λ đỉnh × T tuyệt đối ≈ 2 898 µm·K với vật đen.",
    "Một lá chắn rời giữa hai vách tạo hai khoảng trao đổi và thêm trở bức xạ. Chuyển hệ số góc nhìn sang chiều ngược bằng tỷ số diện tích, sau đó kiểm 0 ≤ F ≤ 1.",
    "σT⁴ của vật đen là tổng năng suất phát trên đơn vị diện tích, không phải vị trí cực đại của phổ."
   ],
   [
    "Tấm dày sinh nhiệt ở bên trong",
    "Trong tấm đối xứng dày 2L, sinh nhiệt đều q‴, mỗi mặt thải q″ = q‴L ở trạng thái ổn định. Với k không đổi, T(x) = Tₛ + q‴(L²−x²)/(2k), x đo từ tâm.",
    "Hai mặt có điều kiện biên giống nhau, bỏ dòng qua mép. Đối lưu ở mặt cho Tₛ−T∞ = q″/h.",
    "Tâm nóng nhất và gradient tại tâm bằng 0. Để tìm vị trí đạt nhiệt độ cho trước, giải phương trình bậc hai theo x rồi kiểm 0 ≤ x ≤ L.",
    "Dùng nửa bề dày trong phương trình cho một mặt."
   ],
   [
    "Khi vật liệu dẫn nhiệt khác nhau theo hướng",
    "Vật liệu đẳng hướng có cùng k theo mọi hướng, nên vectơ thông lượng ngược hướng gradient nhiệt độ. Trong tấm ghép sợi hoặc vật liệu phân lớp, độ dẫn dọc sợi có thể khác độ dẫn ngang sợi.",
    "Ở các trục chính, mỗi thành phần thông lượng bằng âm hệ số dẫn theo trục đó nhân thành phần gradient tương ứng. Khi gradient xiên và các hệ số khác nhau, hai thành phần bị nhân với các hệ số khác nhau.",
    "Vì vậy dòng nhiệt tổng có thể lệch khỏi hướng đối của gradient. Ở nhiệt độ đồng đều, mọi thành phần gradient đều bằng không và dòng dẫn vẫn bằng không.",
    "Chọn trục, ghi chiều sợi và chiều gradient rồi mới quyết định có dùng một k vô hướng hay cần các thành phần k."
   ]
  ]
 },
 "N3": {
  "name": "Nhiệt trở và truyền nhiệt tổng quát",
  "lead": "Nối nhiệt trở của hai màng và vách trên cùng cơ sở diện tích để tìm hệ số truyền nhiệt tổng quát.",
  "href": "index.html#N3/doc-dang",
  "parts": [
   {
    "name": "Vách phẳng một lớp và nhiều lớp",
    "href": "index.html#N3/doc-dang/1",
    "ex": "Đặt hai đầu của độ giảm nhiệt ngay trên một đoạn nhiệt trở.",
    "page": 467,
    "given": [
     [
      "8 mm",
      "glass",
      "Bề dày lớp kính."
     ],
     [
      "rộng 1,50 m",
      "glass",
      "Chiều rộng để tính diện tích mặt kính cùng với chiều cao."
     ]
    ],
    "diagram": "h-window"
   },
   {
    "name": "Nhiệt trở tiếp xúc và cáu bẩn",
    "href": "index.html#N3/doc-dang/2",
    "ex": "Nhận ra bước nhảy ở tiếp xúc và quy đổi đúng diện tích.",
    "page": 485,
    "given": [
     [
      "h꜀ = 11 000 W/(m²·K)",
      "contact",
      "Độ dẫn tiếp xúc của hai bề mặt; lấy nghịch đảo để có trở tiếp xúc theo diện tích."
     ]
    ],
    "diagram": "h-wall"
   },
   {
    "name": "Mạng nhiệt trở song song và hỗn hợp",
    "href": "index.html#N3/doc-dang/3",
    "ex": "Tính phần công suất theo trở của nhánh riêng.",
    "page": 505,
    "given": [
     [
      "6 mm",
      "rib",
      "Bề dày phần kính, nhánh dẫn riêng trên mảng vách của bài nền."
     ],
     [
      "220 mm",
      "panel",
      "Bề dày nhánh gạch trên phần diện tích ngoài ô kính."
     ]
    ],
    "diagram": "h-branch"
   },
   {
    "name": "Vách trụ nhiều lớp và bài tính ngược chiều dày",
    "href": "index.html#N3/doc-dang/4",
    "ex": "Dùng đúng hình học trụ và tách công suất khỏi mật độ nhiệt.",
    "page": 529,
    "given": [
     [
      "đường kính trong 50 mm",
      "inner",
      "Kích thước mặt trong; chia hai để tính bán kính trong."
     ],
     [
      "k = 0,050 W/(m·K)",
      "shell",
      "Độ dẫn của lớp bông thủy tinh."
     ]
    ],
    "diagram": "h-radial"
   },
   {
    "name": "Vách cầu một lớp và nhiều lớp",
    "href": "index.html#N3/doc-dang/5",
    "ex": "Chọn diện tích mặt cầu đúng vị trí cần mật độ nhiệt.",
    "page": 549,
    "given": [
     [
      "bán kính trong 8 cm",
      "inner",
      "Bán kính mặt cầu phía trong."
     ],
     [
      "10 cm",
      "outer",
      "Bán kính mặt cầu phía ngoài."
     ]
    ],
    "diagram": "h-radial"
   },
   {
    "name": "Bán kính tới hạn và mức tổn thất của ống trần",
    "href": "index.html#N3/doc-dang/6",
    "ex": "Nêu đúng điều kiện biên trước khi suy tác dụng của lớp bọc.",
    "page": 568,
    "given": [
     [
      "hₒ = 12 W/(m²·K)",
      "outer",
      "Hệ số đối lưu tại mặt ngoài lớp bọc."
     ],
     [
      "k = 0,15 W/(m·K)",
      "shell",
      "Độ dẫn của nhựa bọc dây điện."
     ]
    ],
    "diagram": "h-radial"
   }
  ],
  "cards": [
   [
    "Sụt nhiệt trên các lớp nối tiếp",
    "Tải không đổi dọc đường nối tiếp. Tổng trở bằng tổng các trở màng và trở vách. Với lớp phẳng R = δ/(kA), còn trở đối lưu R = 1/(hA).",
    "Trạng thái ổn định và không nguồn nhiệt trong lớp. Xác định rõ hai nút nhiệt độ làm biên; nếu hai nút là hai dòng khối, tính cả hai màng.",
    "Chênh nhiệt trên mỗi phần tử bằng Q̇R. Khi độ dẫn của một lớp tiến tới vô hạn, riêng trở lớp ấy tiến về 0. Các trở còn lại tiếp tục giới hạn tải.",
    "R có đơn vị K/W. R″ theo một mét vuông có đơn vị m²·K/W."
   ],
   [
    "Trở tiếp xúc, cáu bẩn và bước nhảy nhiệt",
    "Hai bề mặt ghép có thể tạo trở nhiệt do tiếp xúc không hoàn hảo. Cặn làm tăng tổng trở. Trên cùng mặt chuẩn, 1/U bẩn bằng 1/U sạch cộng R″ cặn.",
    "Đưa các đại lượng về cùng cơ sở diện tích trước khi cộng. R của lớp bằng R″ chia diện tích tương ứng.",
    "Qua một mặt tiếp xúc ổn định không nguồn, tải vẫn liên tục, nhiệt độ hai phía có thể khác nhau một lượng Q̇R tiếp xúc. Có thể suy trở chưa biết từ ΔT/Q̇ trừ các trở đã biết.",
    "So U trước và sau phải so nghịch đảo U khi cần suy mức tăng trở."
   ],
   [
    "Nhiều đường cho nhiệt đi qua",
    "Các nhánh nối cùng hai nút có chung chênh nhiệt. Mỗi nhánh có Q̇ᵢ = ΔT/Rᵢ. Tổng tải là tổng các tải nhánh, nên tổng độ dẫn 1/R bằng tổng các độ dẫn nhánh.",
    "Hai nhánh độc lập, bỏ qua dẫn ngang và dùng đúng diện tích từng nhánh. Trong mạng hỗn hợp, tách phần trở chung khỏi các nhánh song song.",
    "R tương đương nhỏ hơn từng trở nhánh hữu hạn dương. Với hai nút cố định, thay đổi một nhánh có thể thay tổng tải trong khi nhánh kia giữ nguyên.",
    "Nếu các vùng được mô tả bằng Uᵢ, cộng UᵢAᵢ rồi chia tổng A để được U tương đương."
   ],
   [
    "Trở nhiệt qua thành ống hình trụ",
    "Diện tích truyền theo bán kính bằng 2πrL, vì vậy trở dẫn qua một lớp ống bằng ln(r ngoài/r trong)/(2πkL). Các lớp trụ đồng tâm được ghép nối tiếp.",
    "Dẫn xuyên tâm ổn định, bỏ qua truyền ở đầu ống; r ngoài lớn hơn r trong. Mỗi màng đối lưu dùng diện tích thật của chính nó.",
    "Một thiết bị có nhiều quy ước U, nhưng UᵢAᵢ = UₒAₒ cho cùng tổng trở. Dùng tải qua màng ngoài để suy nhiệt độ mặt ngoài so với dòng ngoài.",
    "Hai đường kính có cùng tỉ số với hai bán kính trong logarit. Khi tính diện tích phải dùng bán kính hoặc đường kính theo đúng công thức."
   ],
   [
    "Dẫn nhiệt xuyên tâm qua vỏ cầu",
    "Diện tích pháp tuyến dòng nhiệt bằng 4πr². Trở một lớp cầu bằng (1/r trong − 1/r ngoài)/(4πk).",
    "Truyền ổn định, đối xứng cầu, nguồn bên trong lớp không đáng kể. Màng trong hoặc ngoài cộng nối tiếp theo diện tích 4πr² thực tế.",
    "Cùng một tải truyền qua các mặt cầu nhưng mật độ dòng giảm khi ra xa tâm. Thế đường kính vào vị trí bán kính làm sai hệ số của hai nghịch đảo.",
    "Trở trụ có logarit và chiều dài ống. Trở cầu có hiệu hai nghịch đảo bán kính."
   ],
   [
    "Vì sao bọc thêm cách nhiệt có thể tăng tổn thất?",
    "Bọc thêm ống làm tăng trở dẫn nhưng cũng tăng diện tích trao đổi với không khí và giảm trở đối lưu ngoài. Tổng hai trở có thể đi qua một cực tiểu.",
    "Ống trụ dài, vật liệu bọc đồng nhất, h ngoài cố định, bỏ qua bức xạ và giữ nhiệt độ biên so sánh. Bán kính tới hạn rᶜ = k/h cho ống, 2k/h cho cầu.",
    "Nếu bán kính ngoài nhỏ hơn rᶜ thì tăng bề dày ban đầu có thể làm tải tăng. Vượt rᶜ thì tăng thêm cách nhiệt làm tải giảm. So với ống trần phải so cả hai tổng trở.",
    "rᶜ là bán kính ngoài ở cực trị, không phải độ dày của lớp cần bọc."
   ],
   [
    "Dẫn dọc cánh và đối lưu ngang ra môi trường",
    "Cánh nhận nhiệt qua gốc và mất nhiệt dọc thân. Với tiết diện đều, m = √(hP/(kAᶜ)), P là chu vi đối lưu, Aᶜ là tiết diện dẫn.",
    "Với đầu cách nhiệt, h và k không đổi, hiệu suất cánh η = tanh(mL)/(mL). Mặt cánh dùng để đối lưu khác tiết diện Aᶜ dùng cho dẫn.",
    "Q̇ một cánh = η h A cánh (T gốc − T∞). Nhân với số cánh và cộng đối lưu phần đế hở. Trừ diện tích bị gốc cánh che khỏi diện tích đế có thể đối lưu.",
    "m mang đơn vị m⁻¹, còn mL không có đơn vị."
   ]
  ]
 },
 "N4": {
  "name": "Đối lưu và chuyển pha",
  "lead": "Tách phần nhiệt do đối lưu trước khi suy hệ số đối lưu từ số đo trên thành thiết bị.",
  "href": "index.html#N4/doc-dang",
  "parts": [
   {
    "name": "Tìm h từ nhiệt truyền qua mặt",
    "href": "index.html#N4/doc-dang/1",
    "ex": "Tách được tải đối lưu thực tế khỏi công suất cấp.",
    "page": 689,
    "given": [
     [
      "khí ở 20 °C",
      "air",
      "Nhiệt độ dòng khí làm mốc cho đối lưu."
     ],
     [
      "120 °C",
      "solid",
      "Nhiệt độ tấm trong bài."
     ]
    ],
    "diagram": "h-air"
   },
   {
    "name": "Dòng rối trong ống tròn",
    "href": "index.html#N4/doc-dang/2",
    "ex": "Chọn tiết diện dòng chảy để suy vận tốc và Reynolds.",
    "page": 710,
    "given": [
     [
      "v = 1,0 m/s",
      "core",
      "Vận tốc trung bình trong lòng ống để tính Reynolds."
     ],
     [
      "độ chênh thành–dòng trung bình bằng 10 K",
      "film",
      "Động lực truyền nhiệt giữa thành và dòng."
     ]
    ],
    "diagram": "h-pipe"
   },
   {
    "name": "Dòng lớp phát triển trong ống tròn",
    "href": "index.html#N4/doc-dang/3",
    "ex": "Đọc đúng điều kiện nhiệt ở vách khi chọn Nu.",
    "page": 729,
    "given": [
     [
      "Nu = 3,66",
      "wall",
      "Giá trị Nusselt trong ống tròn với điều kiện nhiệt độ vách không đổi và dòng tầng phát triển đầy đủ."
     ]
    ],
    "diagram": "h-pipe"
   },
   {
    "name": "Đối lưu tự nhiên và kích thước đặc trưng",
    "href": "index.html#N4/doc-dang/4",
    "ex": "Gắn đúng kích thước chuẩn với hình học và hướng trọng lực.",
    "page": 747,
    "given": [
     [
      "D = 0,60 m",
      "cylinder",
      "Đường kính ngoài làm chiều dài chuẩn cho ống nằm ngang của bài nền."
     ],
     [
      "40 °C",
      "far",
      "Nhiệt độ khí xa mặt ống trong bài nền."
     ]
    ],
    "diagram": "h-natural"
   },
   {
    "name": "Sôi, nhiệt trở qua áo và giới hạn thông lượng",
    "href": "index.html#N4/doc-dang/5",
    "ex": "Chọn đúng mặt và tính mật độ nhiệt trên diện tích thật làm việc.",
    "page": 764,
    "given": [
     [
      "3,2 mm",
      "wall",
      "Bề dày phần kim loại nhiệt phải đi qua."
     ],
     [
      "100 °C",
      "boil",
      "Nhiệt độ nước sôi phía trong nồi."
     ],
     [
      "ngưng ở 115,6 °C",
      "cond",
      "Nhiệt độ hơi đốt ngưng tụ ở phía bên kia thành."
     ]
    ],
    "diagram": "h-change"
   },
   {
    "name": "Ngưng tụ thành màng",
    "href": "index.html#N4/doc-dang/6",
    "ex": "Phân biệt màng nước ngưng với thành kim loại bên dưới.",
    "page": 782,
    "given": [
     [
      "δ = 50 μm",
      "cond",
      "Bề dày màng nước ngưng, tương đương 0,00005 m."
     ]
    ],
    "diagram": "h-change"
   }
  ],
  "cards": [
   [
    "Suy hệ số h từ nhiệt mà dòng nhận",
    "Công suất đi qua đường đối lưu bằng hA(Tₛ − T khối) khi dùng giá trị trung bình thích hợp. Hệ số h đo cường độ trao đổi giữa mặt và dòng.",
    "Lọc bức xạ, dẫn qua giá đỡ và các nhánh tổn thất ra khỏi công suất cấp trước khi suy h. Dùng diện tích truyền thực và chênh nhiệt phù hợp.",
    "Từ cùng công suất, diện tích lớn hơn hoặc chênh nhiệt lớn hơn cho h suy ra nhỏ hơn. Để so với tương quan, chuyển giữa Nu và h bằng k của lưu chất.",
    "Dùng k của lưu chất trong Nu = hL/k. h có đơn vị W/(m²·K)."
   ],
   [
    "Từ chế độ dòng trong ống đến hệ số trao đổi",
    "Re = ρuD/μ, Pr = μcₚ/k = ν/α, Nu = hD/k. Re xét quán tính so với nhớt, Pr so khuếch tán động lượng với khuếch tán nhiệt.",
    "Tra tính chất và chiều dài đặc trưng theo tương quan đã chọn; ống tròn dùng đường kính trong. Chỉ áp tương quan dòng rối trong miền Re, Pr và điều kiện phát triển của nó.",
    "Tại tính chất và đường kính cố định, nếu Nu tỷ lệ Re⁰·⁸ thì h tỷ lệ u⁰·⁸. Nhiều ống song song yêu cầu chia lưu lượng cho số đường khí hoặc lỏng thực sự đi qua.",
    "Dùng cₚ theo J/(kg·K) với k theo W/(m·K). Từ độ nhớt động lực suy ν = μ/ρ."
   ],
   [
    "Điều kiện để dùng Nusselt không đổi",
    "Ống tròn, dòng lớp, tính chất không đổi, chế độ thủy động và nhiệt đã phát triển có Nu = 3,66 cho nhiệt độ thành không đổi và 4,36 cho thông lượng thành không đổi.",
    "Gần cửa vào, dòng chuyển tiếp hay tiết diện khác cần lựa chọn nghiệm khác. Kiểm cả cách cấp nhiệt vào thành.",
    "Nếu D và k giữ nguyên thì trong miền Nu không đổi, h cũng không đổi theo mô hình này. Một dây đốt cấp đều trên chiều dài gần điều kiện thông lượng thành đều khi tổn thất nhỏ.",
    "Nhiệt độ thành không đổi và thông lượng thành không đổi là hai điều kiện khác nhau."
   ],
   [
    "Đối lưu tự nhiên và hướng đặt mặt",
    "Chênh mật độ cùng trọng lực tạo lực nổi. Số Rayleigh Ra = Gr × Pr và hình học, hướng đặt mặt quyết định tương quan Nu phù hợp.",
    "Tính chất và kích thước đặc trưng lấy theo yêu cầu tương quan. Đánh giá đối lưu tự nhiên khi chuyển động do quạt hay bơm không chi phối.",
    "Mặt nóng quay lên dễ tạo luồng khí nhẹ đi lên, được thay bằng khí lạnh. Thay đổi hướng đặt mặt hoặc giảm trọng lực làm biến đổi dòng đối lưu.",
    "Ra và Pr không có đơn vị. Với tấm phẳng nằm ngang, kiểm đúng quy ước chiều dài của tương quan."
   ],
   [
    "Chuyển từ sôi bọt sang sôi màng",
    "Độ quá nhiệt của thành so với T bão hòa chi phối chế độ sôi. Ở vùng sôi bọt, tiếp xúc lỏng với thành giúp trao đổi mạnh. Lớp hơi phủ liên tục tạo trở nhiệt.",
    "Cần phân biệt nhiệt độ thành và nhiệt độ khối lỏng. Dùng áp suất tại vị trí đang xét để xác định T bão hòa, phân biệt thông lượng q″ với công suất Q̇.",
    "So q″ vận hành với thông lượng tới hạn. Với chế độ cấp thông lượng, khi mặt bị hơi che phủ và h giảm, nhiệt độ thành có thể tăng mạnh. Với nước khối chưa sôi, bọt sinh ở thành vẫn có thể ngưng lại trong dòng.",
    "Tính thông lượng bằng công suất chia diện tích ướt. Khi lỏng đã bão hòa, tải hóa hơi bằng ṁλ."
   ],
   [
    "Trở nhiệt của màng ngưng tụ",
    "Hơi ngưng giải phóng nhiệt cho thành lạnh. Nhiệt phải xuyên qua lớp nước ngưng; màng càng dày, trở dẫn càng lớn khi các điều kiện khác giữ nguyên.",
    "Hơi tinh khiết bão hòa cần thành lạnh hơn T bão hòa. Nếu có khí không ngưng, dùng áp suất riêng phần hơi và xét thêm cản khuếch tán ở phía khí.",
    "Giọt rời đi để lộ lại mặt nên có thể truyền nhiệt tốt hơn màng liên tục. Trong mô hình Nusselt ngưng màng tầng trên vách đứng, h trung bình tỷ lệ L⁻¹/⁴ khi giữ các yếu tố khác.",
    "Tải phần ngưng của hơi bão hòa tạo lỏng bão hòa bằng ṁλ. Thêm vùng khử quá nhiệt hoặc quá lạnh riêng nếu cần."
   ],
   [
    "Vì sao lớp biên nhiệt và lớp biên vận tốc khác độ dày?",
    "Trong dòng sát một tấm, ma sát tại mặt lan vào dòng nhờ khuếch tán động lượng ν. Chênh nhiệt tại mặt lan vào dòng nhờ khuếch tán nhiệt α. Pr = ν/α so sánh hai tốc độ này.",
    "Xét dòng cưỡng bức tầng với cùng chiều dài kể từ mép tấm, tính chất gần như không đổi và cùng vị trí bắt đầu phát triển hai lớp biên.",
    "Khi Pr lớn hơn nhiều so với 1, nhiệt khuếch tán chậm hơn động lượng. Lớp biên nhiệt nằm bên trong lớp biên vận tốc. Trong ống, khi tăng Pr ở cùng Re, đường kính và điều kiện vào, chiều dài vùng vào nhiệt tăng.",
    "Tốc độ truyền nhiệt vào sâu theo phương vuông góc thành và chiều dài cần để phát triển dọc ống là hai đại lượng khác nhau."
   ],
   [
    "Ngưng hơi nước trong hỗn hợp có không khí",
    "Ở bề mặt đủ lạnh, hơi nước trong hỗn hợp có thể ngưng. Dùng áp suất riêng phần của hơi nước để tìm nhiệt độ điểm sương. Áp suất tổng bằng tổng các áp suất riêng phần.",
    "Xét hỗn hợp hơi nước và khí không ngưng có thể dùng định luật Dalton. Nếu chỉ có hơi nước tinh khiết, áp suất riêng phần của nó mới bằng áp suất tổng.",
    "Khí không ngưng tích ở vùng sát mặt có thể cản khuếch tán hơi đến mặt lạnh. Ở áp suất tổng cố định, giảm tỉ phần khí trơ giúp tăng áp suất riêng phần của hơi và phục hồi truyền nhiệt ngưng tụ.",
    "Phân biệt trở do khí trong pha hơi với trở dẫn qua lớp nước ngưng trong pha lỏng."
   ],
   [
    "Lần theo tải nhiệt của cả bó ống ngưng",
    "Diện tích mặt ngoài hoạt động là số ống dùng được nhân πD ngoài L. Khi các trở đã quy về mặt ngoài, cộng trở của màng ngưng, vách và phía làm mát để tìm U theo mặt đó.",
    "Q̇ = U A ΔT hiệu dụng khi U gần hằng. Chỉ khi hơi bão hòa đi vào và lỏng bão hòa đi ra ở cùng áp suất mới lấy toàn bộ tải bằng ṁ ngưng nhân ẩn nhiệt.",
    "Tìm diện tích và U trước, rồi tính công suất W. Đổi sang kJ/h trước khi chia nhiệt ẩn kJ/kg nếu muốn kết quả kg/h. Nước ngưng quá lạnh còn nhả thêm nhiệt hiện.",
    "Nếu một số ống bị bịt, kiểm tra số ống còn hoạt động và xem đề có giữ U cùng điều kiện hai dòng hay không."
   ]
  ]
 },
 "N5": {
  "name": "Thiết bị trao đổi nhiệt",
  "lead": "Ghép nhiệt độ của hai dòng ở cùng đầu thiết bị trước khi tính diện tích trao đổi nhiệt.",
  "href": "index.html#N5/doc-dang",
  "parts": [
   {
    "name": "Ghép nhiệt độ ở hai đầu và xử lý điểm nghẽn nhiệt",
    "href": "index.html#N5/doc-dang/1",
    "ex": "Ghép hai nhiệt độ ở cùng một đầu thiết bị.",
    "page": 903,
    "given": [
     [
      "Uₒ = 200 W/(m²·K)",
      "wall",
      "Hệ số truyền nhiệt tổng quy về mặt ngoài ống trong."
     ],
     [
      "30 °C",
      "b",
      "Nhiệt độ vào của nước lạnh tại đầu B trên sơ đồ ngược chiều."
     ]
    ],
    "diagram": "h-ends"
   },
   {
    "name": "Hơi ngưng tụ và nước ngưng lỏng",
    "href": "index.html#N5/doc-dang/2",
    "ex": "Tính đủ cả phần ngưng tụ và phần nước ngưng nguội nếu có.",
    "page": 928,
    "given": [
     [
      "38 °C",
      "hot",
      "Nhiệt độ hơi bão hòa ngưng tụ trong bài nền."
     ],
     [
      "28 °C",
      "cold",
      "Nhiệt độ vào của nước giải nhiệt."
     ],
     [
      "A = 114 m²",
      "wall",
      "Diện tích truyền nhiệt của bình ngưng."
     ]
    ],
    "diagram": "h-exchange"
   },
   {
    "name": "Hiệu chỉnh LMTD cho vỏ–ống nhiều lượt",
    "href": "index.html#N5/doc-dang/3",
    "ex": "Chọn đúng cấu hình và trục của đồ thị hiệu chỉnh.",
    "page": 947,
    "given": [
     [
      "từ 80 xuống 35 °C",
      "shell",
      "Cặp nhiệt độ dầu nóng phía vỏ dùng để lập các tỷ số nhiệt độ."
     ],
     [
      "9,94 kg/s",
      "port",
      "Lưu lượng nước qua phía ống."
     ]
    ],
    "diagram": "h-passes"
   },
   {
    "name": "Kiểm tra công suất và nhiệt độ ra bằng ε–NTU",
    "href": "index.html#N5/doc-dang/4",
    "ex": "Bắt đầu cách tính hiệu quả bằng hai cửa vào và dòng giới hạn.",
    "page": 979,
    "given": [
     [
      "Nước vào 50 °C",
      "inputs",
      "Một trong hai nhiệt độ đầu vào để tìm giới hạn trao đổi."
     ],
     [
      "A = 15 m²",
      "core",
      "Diện tích của thiết bị cho trước để tính UA."
     ]
    ],
    "diagram": "h-epsilon"
   },
   {
    "name": "Thiết kế diện tích và đối chiếu với thiết bị đang có",
    "href": "index.html#N5/doc-dang/5",
    "ex": "Ghép hệ số truyền nhiệt với đúng mặt ống và chiều dài làm việc.",
    "page": 1001,
    "given": [
     [
      "Uₒ = 600 W/(m²·K)",
      "wall",
      "U dựa trên diện tích ngoài của ống."
     ],
     [
      "đường kính ngoài 25 mm",
      "wall",
      "Đường kính để tính diện tích mặt bên ngoài mỗi ống."
     ]
    ],
    "diagram": "h-exchange"
   },
   {
    "name": "Cáu bẩn, đánh giá tải thực và tính U từ số đo",
    "href": "index.html#N5/doc-dang/6",
    "ex": "Quy các trở về cùng cơ sở trước khi đánh giá bám cáu.",
    "page": 1026,
    "given": [
     [
      "0,00100 m²·K/W",
      "wall",
      "Trở cáu theo diện tích ngoài, được cộng trên cùng cơ sở với nghịch đảo U sạch."
     ]
    ],
    "diagram": "h-exchange"
   }
  ],
  "cards": [
   [
    "Ghép đúng hai đầu thiết bị và kiểm điểm nghẽn",
    "Tại mỗi đầu, lấy nhiệt độ của hai dòng thực sự đối diện nhau. Cùng chiều ghép vào–vào và ra–ra. Ngược chiều ghép nóng vào–lạnh ra và nóng ra–lạnh vào.",
    "Với hai dòng không đổi pha thất thoát nhỏ, Q̇ = C nóng ΔT nóng = C lạnh ΔT lạnh, trong đó C = ṁcₚ. Chênh nhiệt cục bộ phải phù hợp với chiều truyền nhiệt.",
    "Hai chênh dương cho ΔTlm = (ΔT₁ − ΔT₂)/ln(ΔT₁/ΔT₂). Khi chúng bằng nhau, dùng giá trị chung. LMTD nằm giữa hai chênh đầu cuối.",
    "Trong cấu hình ngược chiều, lạnh ra có thể nóng hơn nóng ra vì chúng nằm khác đầu. Hai nhiệt độ ở cùng một tiết diện mới kiểm được chiều truyền."
   ],
   [
    "Chia dàn ngưng theo trạng thái của môi chất",
    "Hơi quá nhiệt nguội tới bão hòa, hơi bão hòa ngưng, rồi nước ngưng có thể được làm nguội tiếp. Tải của từng vùng bằng lưu lượng nhân chênh enthalpy tương ứng.",
    "Với hơi tinh khiết ngưng ở áp suất gần như không đổi, chỉ đoạn ngưng có nhiệt độ gần cố định. Dùng diện tích và U đúng theo từng vùng.",
    "Diện tích toàn bộ là tổng Q̇ᵢ/(UᵢΔT hiệu dụng,ᵢ). Theo dõi nhiệt độ dòng lạnh qua từng vùng. Cùng một dòng không chia nhánh có cùng lưu lượng ở các vùng.",
    "Độ quá nhiệt và quá lạnh là hai phần nhiệt hiện; không cộng ẩn nhiệt lần thứ hai cho chúng."
   ],
   [
    "Khi LMTD ngược chiều cần hiệu chỉnh",
    "Thiết bị vỏ–ống nhiều lượt có cách ghép dòng khác ngược chiều lý tưởng. Hệ số F biến LMTD chuẩn thành chênh hiệu dụng, ΔT hiệu dụng = F × ΔTlm ngược chiều.",
    "Định nghĩa hai tham số P, R và cấu hình theo đúng đồ thị tra. Các nhiệt độ và U dùng cùng chế độ vận hành.",
    "Với tải và U giữ nguyên, diện tích tỷ lệ nghịch với F. F giảm từ 1 xuống 0,8 đòi diện tích gấp 1,25 lần.",
    "Nếu bộ số liệu nằm ngoài miền đồ thị, kiểm lại cấu hình và khả năng đạt các nhiệt độ ra."
   ],
   [
    "Từ giới hạn nhiệt dung tới nhiệt độ ra",
    "Cmin và Cmax là hai suất nhiệt dung của dòng. Tải cực đại tham chiếu là Cmin nhân chênh hai nhiệt độ vào. Hiệu quả ε bằng tải thực chia tải cực đại, NTU = UA/Cmin.",
    "Quan hệ ε–NTU phụ thuộc cấu hình dòng và Cr = Cmin/Cmax. Với ngưng đẳng nhiệt ở một phía, Cr tiến về 0. Dùng ε trong phạm vi khả thi của cấu hình.",
    "Từ ε suy tải, rồi dùng Q̇ = CΔT cho từng dòng. Ở cùng chiều, diện tích rất lớn đưa hai nhiệt độ ra về một giá trị chung, nhận được từ cân bằng cả hai dòng.",
    "Tải cực đại tham chiếu có thể lớn hơn giới hạn riêng của thiết bị cùng chiều. Không đồng nhất hiệu quả ε với hệ số hiệu chỉnh F."
   ],
   [
    "Diện tích, cấu tạo và chi phí bơm",
    "Diện tích yêu cầu bằng Q̇/(UΔT hiệu dụng). Diện tích thật của bó ống lấy theo số ống, chiều dài và mặt đường kính đã chọn cho U.",
    "Tải nhiệt và thủy lực phải cùng thỏa. Công trục bơm bằng lưu lượng thể tích nhân tổng sụt áp rồi chia hiệu suất bơm.",
    "So diện tích có sẵn với diện tích yêu cầu rồi kiểm sụt áp. Thiết bị ống chữ U cho phép giãn nở nhưng đoạn cong khó làm sạch cơ học; đầu nổi cho phép chùm ống dịch chuyển so với vỏ.",
    "Giãn nở tự do của một cấu kiện xấp xỉ αLΔT. Tính từng phần của ống và vỏ rồi lấy hiệu."
   ],
   [
    "Tải hai phía, hệ số U và tình trạng bẩn",
    "Tại chế độ ổn định, hai phía có cùng độ lớn tải khi bỏ qua thất thoát và công. Có thể suy U thực từ tải đo, diện tích và chênh nhiệt hiệu dụng.",
    "Kiểm đơn vị lưu lượng và nhiệt dung, thực trạng cảm biến, cấu hình và nhiệt độ ghép đầu trước khi quy chênh tải thành thất thoát.",
    "Cặn bổ sung nhiệt trở theo cùng mặt diện tích, vì vậy U giảm. Nếu ép giữ nguyên tải sẽ cần chênh nhiệt lớn hơn hoặc tăng diện tích.",
    "Trong bộ thu hồi nhiệt, hiệu quả trao đổi nhiệt của bộ và hiệu suất của bộ đốt sau đó là hai đại lượng riêng."
   ],
   [
    "Mặt ngăn cố định hay khối tích nhiệt tuần hoàn?",
    "Thiết bị thu hồi kiểu vách ngăn dẫn nhiệt liên tục từ một dòng qua vách tới dòng kia. Kiểu tái sinh dùng một khối vật liệu luân phiên tiếp xúc với nóng rồi lạnh.",
    "Phân biệt dòng qua hai phía cùng lúc với việc vật liệu tích và nhả nhiệt theo chu kỳ. Thiết bị tiếp xúc trực tiếp còn cho hai lưu chất gặp nhau.",
    "Gọi đúng cấu hình giúp chọn cách làm sạch, mức độ có thể trộn lẫn và quan hệ truyền nhiệt. Tải thu hồi hữu ích có thể giảm công suất mà bộ gia nhiệt đặt sau đó phải cung cấp.",
    "Cùng tên “thu hồi nhiệt” chưa quyết định cấu tạo bên trong."
   ],
   [
    "Từ cấu hình trao đổi nhiệt đến hiệu quả và NTU",
    "Với hai dòng cùng chiều, khi diện tích rất lớn chúng tiến đến nhiệt độ chung T* = (C nóng T nóng vào + C lạnh T lạnh vào)/(C nóng + C lạnh). Hiệu quả chuẩn vẫn bằng tải thực chia cho Cmin nhân chênh hai nhiệt độ vào.",
    "Theo mô hình tính chất không đổi và không thất thoát, thiết bị cùng chiều có ε = [1 − exp(−NTU(1 + Cr))]/(1 + Cr). Nếu một dòng đổi pha đẳng nhiệt thì Cr tiến về 0 và ε = 1 − exp(−NTU).",
    "Từ ε tìm NTU bằng cách cô lập số hạng mũ và lấy logarit tự nhiên, sau đó UA = NTU × Cmin. Khi Cr = 1 ở bố trí cùng chiều, ε không thể vượt 1/2.",
    "Phần trăm tải so với mức tiệm cận riêng của thiết bị có thể khác ε chuẩn so với Qmax = Cmin ΔT hai dòng vào."
   ],
   [
    "Kiểm công bơm và giãn nở của vỏ–ống",
    "Trên một đường dòng, cộng các sụt áp qua từng lượt ống và đoạn đổi hướng. Công suất thủy lực bằng Δp × lưu lượng thể tích. Công suất trục yêu cầu bằng công suất thủy lực chia hiệu suất bơm.",
    "Dùng Δp theo Pa và lưu lượng m³/s để nhận W. Với thanh hoặc ống được giãn nở tự do, ΔL = α L ban đầu ΔT trong phạm vi α coi như hằng.",
    "Lấy độ dãn dài ống trừ độ dãn dài vỏ để tìm dịch chuyển tương đối. Một đầu nổi cho phép xảy ra dịch chuyển đó. Đoạn cong chữ U cũng giúp giảm ứng suất do bị ngăn giãn nở.",
    "Chỉ cộng Δp dọc các đoạn thực sự nối tiếp trên cùng đường dòng; hai nhánh song song có chung chênh áp."
   ],
   [
    "Chọn kiểu tấm khi cần kiểm tra và vệ sinh bề mặt",
    "Bộ trao đổi nhiệt tấm có khung ép và gioăng có thể được mở để bộc lộ từng tấm. Nhiệt đi xuyên tấm giữa các kênh nóng và lạnh kế tiếp, hai lưu chất đi ở hai phía.",
    "Dạng tấm hàn kín không cho tháo rời và quan sát từng mặt theo cách của bộ có gioăng. Chọn kiểu phải xét yêu cầu vệ sinh, áp suất cho phép và độ tương thích vật liệu.",
    "Nếu đề đòi tiếp cận trực tiếp mặt truyền nhiệt để kiểm tra cáu sau rửa, khả năng tháo mở khung là dấu hiệu chọn thiết bị.",
    "Vệ sinh tại chỗ bằng bơm dung dịch rửa và kiểm tra trực tiếp từng bề mặt là hai yêu cầu vận hành khác nhau."
   ]
  ]
 },
 "N6": {
  "name": "Cô đặc",
  "lead": "Bảo toàn chất khô để tìm lượng nước bốc hơi, rồi tính tải nhiệt cho nồi cô đặc.",
  "href": "index.html#N6/doc-dang",
  "parts": [
   {
    "name": "Tính lượng sản phẩm và lượng nước bốc hơi",
    "href": "index.html#N6/doc-dang/1",
    "ex": "Viết cân bằng cho đúng khoang chứa chất tan.",
    "page": 1149,
    "given": [
     [
      "12 000 kg/h",
      "juice",
      "Lưu lượng toàn bộ dịch cấp vào nồi."
     ],
     [
      "8%",
      "juice",
      "Phần khối lượng chất khô trong nước mía cấp."
     ],
     [
      "50%",
      "juice",
      "Phần khối lượng chất khô cần đạt ở dịch đặc."
     ]
    ],
    "diagram": "h-evap"
   },
   {
    "name": "Tính tải nhiệt và lượng hơi đốt",
    "href": "index.html#N6/doc-dang/2",
    "ex": "Tính đủ hai tải phía dịch rồi quy về hơi đốt.",
    "page": 1166,
    "given": [
     [
      "2 150 kJ/kg",
      "steam",
      "Nhiệt ngưng của mỗi kg hơi đốt ở khoang cấp nhiệt."
     ],
     [
      "55 °C",
      "juice",
      "Nhiệt độ dịch cấp trước khi được đưa lên nhiệt độ sôi."
     ]
    ],
    "diagram": "h-evap"
   },
   {
    "name": "Từ áp suất đến chênh nhiệt độ hữu ích",
    "href": "index.html#N6/doc-dang/3",
    "ex": "Tách tác dụng của độ sâu và chất tan lên nhiệt độ sôi.",
    "page": 1190,
    "given": [
     [
      "ngưng ở 120,0 °C",
      "steam",
      "Nhiệt độ nguồn phía hơi đốt."
     ],
     [
      "4,0 K",
      "surface",
      "Tăng điểm sôi do nồng độ ở mặt thoáng."
     ],
     [
      "2,5 K",
      "depth",
      "Phần tăng thêm do cột dung dịch ở vị trí đại diện."
     ]
    ],
    "diagram": "h-level"
   },
   {
    "name": "Từ tải nhiệt đến diện tích và năng suất",
    "href": "index.html#N6/doc-dang/4",
    "ex": "Đổi tải tối đa qua vách thành phần thật sự dùng để bay hơi.",
    "page": 1209,
    "given": [
     [
      "U = 1 000 W/(m²·K)",
      "wall",
      "Hệ số truyền nhiệt ứng với diện tích vùng sôi."
     ],
     [
      "ngưng ở 126 °C",
      "steam",
      "Nhiệt độ nguồn nóng ở phía hơi đốt."
     ]
    ],
    "diagram": "h-evap"
   },
   {
    "name": "Theo dòng dịch trong hệ hai nồi",
    "href": "index.html#N6/doc-dang/5",
    "ex": "Phân biệt đường dịch trung gian và đường hơi cấp cho nồi sau.",
    "page": 1231,
    "given": [
     [
      "6 000 kg/h",
      "first",
      "Lưu lượng dịch cấp vào nồi 1 khi hai nồi làm việc xuôi chiều."
     ],
     [
      "36%",
      "second",
      "Nồng độ dịch đặc rời nồi cuối trong bài nền."
     ]
    ],
    "diagram": "h-effects"
   },
   {
    "name": "Cân bằng nhiệt và chia chênh nhiệt cho hai nồi",
    "href": "index.html#N6/doc-dang/6",
    "ex": "Phân bổ chênh nhiệt theo tải và khả năng truyền của từng nồi.",
    "page": 1250,
    "given": [
     [
      "nồi 2 sôi ở 78 °C",
      "second",
      "Nhiệt độ dịch sôi ở nồi thứ hai."
     ],
     [
      "nhiệt độ sôi nồi 1 là 100 °C",
      "first",
      "Nhiệt độ dịch sôi ở nồi thứ nhất."
     ]
    ],
    "diagram": "h-effects"
   }
  ],
  "cards": [
   [
    "Chất khô đi theo dòng nào trong nồi cô đặc?",
    "Ký hiệu F là dòng cấp, P là sản phẩm, V là hơi thứ. Khi chất tan không bay hơi, F = P + V và F xF = P xP nếu hơi sạch.",
    "Ổn định, thành phần tính trên cùng cơ sở khối lượng. Hơi thứ có giọt cuốn theo phải lập thêm nhánh chất tan và dung môi trong giọt.",
    "Từ cân bằng chất tan tìm P trước, rồi lấy hiệu F − P để ra lượng nước bay hơi. Trong nhiều nồi, giữ riêng từng dòng hơi và dòng dịch khi đặt biên.",
    "Hơi đốt thường ngưng ở phía kia của vách; nó không pha loãng dịch trong nồi kín nguyên vẹn."
   ],
   [
    "Hơi đốt cấp bao nhiêu nhiệt hữu ích?",
    "Hơi đốt nhả tải ṁₛ(h vào − h nước ngưng ra). Hơi thứ mang lượng dung môi tách. Suất kinh tế hơi là lượng dung môi bốc trên một đơn vị hơi đốt ngoài.",
    "Dùng xấp xỉ nhiệt ẩn cho hơi bão hòa ngưng thành nước bão hòa cùng áp suất. Xét riêng quá nhiệt, quá lạnh, tổn thất nếu có.",
    "Cùng lượng dung môi bốc, hiệu suất sử dụng hơi cao hơn cần ít hơi đốt hơn. Phải phân biệt kg/h hơi thứ với kW trao đổi.",
    "Khi dùng nhiệt ẩn kJ/kg và lưu lượng kg/h, tải nhận được là kJ/h."
   ],
   [
    "Điểm sôi của dung dịch và chênh nhiệt hữu ích",
    "Tại cùng áp suất, dung dịch chất tan không bay hơi thường sôi ở nhiệt độ cao hơn dung môi tinh khiết một mức BPE. T sôi dung dịch = T bão hòa dung môi tại áp suất địa phương + BPE.",
    "Phân biệt áp suất buồng hơi với áp suất tại đáy có thêm cột áp ρgH. Khi hơi vào khoang đốt bị sụt áp, tra nhiệt độ ngưng tại khoang đốt.",
    "Chênh hữu ích qua mặt đốt là T ngưng hơi đốt trừ T sôi thực của dịch. BPE hoặc cột áp lớn hơn làm giảm động lực nếu các điều kiện khác giữ nguyên.",
    "Nhiệt độ hơi thứ khi ngưng ở nồi sau khác nhiệt độ dịch đang sôi ở nồi trước do BPE và sụt áp."
   ],
   [
    "Mặt đốt, vùng trống và tải nồi",
    "Mặt đốt giới hạn tải theo U A ΔT hữu ích. Vùng tách hơi phía trên cần đủ tiết diện để vận tốc hơi thấp hơn mức cuốn giọt quy định.",
    "Tải, hệ số U, diện tích và đơn vị thời gian phải thống nhất. Vận tốc hơi bề mặt dùng diện tích trống và lưu lượng thể tích tại điều kiện thực tế.",
    "Diện tích mặt đốt bằng tải chia cho UΔT hữu ích. Suất bốc hơi theo diện tích là lượng dung môi bốc mỗi giờ chia A. Tiết diện tách hơi theo lưu lượng thể tích chia vận tốc cho phép.",
    "Diện tích trao đổi nhiệt và tiết diện ngang để hơi đi là hai mặt hình học khác nhau. Màng rơi cần bộ phân phối làm ướt đều ống."
   ],
   [
    "Nhập liệu lạnh, đúng điểm sôi hay nóng hơn?",
    "Nhập liệu dưới điểm sôi cần nhiệt hiện trước khi hóa hơi. Nếu đến đúng điểm sôi thì tải nâng nhiệt này bằng 0. Nhập liệu nóng vào áp thấp hơn có thể tự bốc hơi một phần.",
    "Với cₚ gần như cố định, tải hiện là F cₚ(T sôi − T vào). Khi tự bốc hơi sau giảm áp ổn định, không cấp công và nhiệt, sử dụng cân bằng enthalpy.",
    "Tải tổng gồm tải hiện, tải ẩn và tổn thất theo biên nồi. Nhiệt dư khi hạ áp có thể bổ sung nguồn hóa hơi ở nồi kế tiếp.",
    "Hơi do giảm áp lấy năng lượng từ chính dòng lỏng nóng; vẫn cần cân bằng chất tan ở pha lỏng."
   ],
   [
    "Chia chênh nhiệt và hơi giữa nhiều nồi",
    "Hơi thứ của một nồi có thể làm hơi đốt cho nồi kế tiếp. Tổng chênh nhiệt hữu ích của mặt đốt bằng chênh nhiệt toàn dãy trừ các tổn thất nhiệt độ.",
    "Ở mỗi nồi, ΔTᵢ = Q̇ᵢ/(UᵢAᵢ). Khi các mặt bằng nhau và tải bằng nhau mới có ΔTᵢ tỷ lệ nghịch Uᵢ.",
    "Phân bổ chênh khả dụng theo Q̇ᵢ/(UᵢAᵢ). Hơi thứ ngưng bên kia vách nồi sau; nước ngưng tách riêng. Với cấp nghịch, dịch đặc có thể gặp nồi nóng hơn, giảm độ nhớt khi nhiệt độ phù hợp.",
    "Đừng chia đều tổng ΔT theo số nồi trừ khi các tỷ lệ tải và UA thực sự cho phép."
   ]
  ]
 },
 "N7": {
  "name": "Kết tinh và thăng hoa",
  "lead": "Đọc mẫu số của độ hòa tan để tách lượng chất còn trong dịch mẹ khỏi lượng kết tinh.",
  "href": "index.html#N7/doc-dang",
  "parts": [
   {
    "name": "Kết tinh bằng làm nguội",
    "href": "index.html#N7/doc-dang/1",
    "ex": "Phân biệt độ hòa tan trên nước với nồng độ trong dung dịch.",
    "page": 1368,
    "given": [
     [
      "330 kg",
      "slurry",
      "Khối lượng mẻ dung dịch ban đầu."
     ],
     [
      "25 kg",
      "mother",
      "Số kg muối hòa tan được trên 100 kg nước ở nhiệt độ cuối của bài nền."
     ]
    ],
    "diagram": "h-crystal"
   },
   {
    "name": "Kết tinh kèm bốc hơi dung môi",
    "href": "index.html#N7/doc-dang/2",
    "ex": "Cập nhật lượng nước sau bay hơi trước khi tra lượng muối hòa tan.",
    "page": 1388,
    "given": [
     [
      "5%",
      "vapour",
      "Phần nước ban đầu bay hơi theo giả thiết của bài nền."
     ],
     [
      "31,6 kg",
      "mother",
      "Lượng muối tan trên 100 kg nước ở nhiệt độ cuối."
     ]
    ],
    "diagram": "h-crystal"
   },
   {
    "name": "Cân bằng khi tinh thể ngậm nước",
    "href": "index.html#N7/doc-dang/3",
    "ex": "Tách được nước mạng tinh thể khỏi muối khan trong sản phẩm.",
    "page": 1410,
    "given": [
     [
      "60%",
      "crystal",
      "Phần khối lượng muối khan tương đương trong tinh thể."
     ],
     [
      "40%",
      "crystal",
      "Phần khối lượng nước trong tinh thể hydrat."
     ],
     [
      "20%",
      "mother",
      "Nồng độ muối theo khối lượng của nước cái cuối."
     ]
    ],
    "diagram": "h-crystal"
   },
   {
    "name": "Tải lạnh và thời gian làm nguội khi kết tinh",
    "href": "index.html#N7/doc-dang/4",
    "ex": "Gộp đúng các khoản tải áo khi nhiệt độ và lượng tinh thể cùng đổi.",
    "page": 1431,
    "given": [
     [
      "330 kg",
      "slurry",
      "Khối lượng của mẻ cần hạ nhiệt."
     ],
     [
      "80 kg",
      "crystal",
      "Lượng tinh thể mới tạo và tỏa nhiệt khi kết tinh."
     ]
    ],
    "diagram": "h-crystal"
   },
   {
    "name": "Cân bằng ẩm và nhiệt của sấy thăng hoa",
    "href": "index.html#N7/doc-dang/5",
    "ex": "Giữ lượng chất khô cố định khi đổi cơ sở độ ẩm.",
    "page": 1452,
    "given": [
     [
      "125 kg",
      "product",
      "Khối lượng mẻ ban đầu trước khi tách nước."
     ],
     [
      "64%",
      "product",
      "Độ ẩm ban đầu của mẻ theo cơ sở ướt."
     ]
    ],
    "diagram": "h-drying"
   },
   {
    "name": "Tải bẫy lạnh và điện năng của sấy thăng hoa",
    "href": "index.html#N7/doc-dang/6",
    "ex": "Nhận ra bẫy lạnh là nơi lấy nhiệt khi hơi bám thành băng.",
    "page": 1473,
    "given": [
     [
      "60 kg",
      "trap",
      "Khối lượng hơi mà bẫy phải thu hết trong thời gian đã cho."
     ],
     [
      "−40 °C",
      "trap",
      "Nhiệt độ bẫy lạnh."
     ]
    ],
    "diagram": "h-drying"
   }
  ],
  "cards": [
   [
    "Độ tan, quá bão hòa và tinh thể khan",
    "Độ tan s thường ghi theo kg chất tan trên kg dung môi. Trong nước cái bão hòa L, chất tan là sL/(1+s), dung môi là L/(1+s). Khi làm nguội, dung môi còn có sức chứa mới theo đường độ tan.",
    "Xác định đúng đơn vị độ tan và xem dịch ban đầu có thực sự bão hòa không. Tinh thể khan không mang nước kết tinh, bỏ bay hơi chỉ khi đề cho.",
    "Lượng kết tinh bằng chất tan ban đầu trừ phần hòa tan còn lại. Độ quá bão hòa tương đối bằng phần vượt nồng độ cân bằng chia nồng độ cân bằng trên cùng cơ sở. Gieo mầm tạo diện tích để tinh thể lớn lên.",
    "Độ tan giảm khi làm nguội phụ thuộc vật chất; đọc đường độ tan. Rửa nhanh bằng dung dịch sạch bão hòa ở nhiệt độ lọc giúp giảm hòa tan tinh thể."
   ],
   [
    "Khi dung môi bay hơi hoặc có dòng hồi lưu",
    "Bay hơi dung môi làm giảm lượng nước còn để hòa tan muối. Hơi tinh khiết không mang chất tan. Lượng kết tinh là phần chất tan vượt sức chứa của nước cái ở nhiệt độ cuối.",
    "Lập riêng cân bằng dung môi và chất tan. Với hồi lưu, chọn biên thiết bị hoặc toàn hệ; nhánh hồi lưu không xuyên biên toàn hệ. Tạp chất phải có đường xả ở trạng thái ổn định.",
    "Cân bằng tạp chất giúp tìm nhánh xả. Cân bằng chất tan và nước toàn hệ cho tinh thể và dung môi bốc, sau đó mới giải lại dòng nội bộ.",
    "Dùng lưu lượng thực qua bộ lọc trước khi chia nhánh để tính phần xả. Tỷ lệ thu hồi phải nói rõ mẫu số."
   ],
   [
    "Cân bằng cho tinh thể ngậm nước",
    "Tinh thể hydrate mang chất tan khan và nước kết tinh theo tỷ lượng hóa học. Phần khối lượng nước trong hydrate bằng nM nước chia cho M hydrate.",
    "Phân biệt nước trong mạng tinh thể với nước cái bám ngoài và nước tự do trong dung dịch. Cân bằng riêng chất tan khan và nước.",
    "Lấy lượng hydrate nhân phần khan để tìm chất tan trong tinh thể. Trừ nước kết tinh khỏi nước sẵn cho nước cái trước khi dùng độ tan cuối.",
    "Nếu đầu bài cho sản lượng theo khối lượng khan, đổi cơ sở trước khi so với khối lượng tinh thể ướt."
   ],
   [
    "Nhiệt hiện và nhiệt giải phóng khi kết tinh",
    "Khi kết tinh tỏa nhiệt, áo lạnh phải rút cả nhiệt hiện làm nguội và nhiệt kết tinh giải phóng. Ở nhiệt độ cố định vẫn có thể có tải lạnh do chuyển pha.",
    "Chọn biên quanh mẻ. Dùng nhiệt kết tinh theo đúng khối lượng và đúng quy ước dấu của bảng. Đổi năng lượng theo mẻ về công suất bằng thời gian thực.",
    "Giữ công suất lạnh không đổi, thời gian tối thiểu bằng tổng nhiệt phải lấy đi chia công suất hữu ích. Nếu nhiệt kết tinh tỏa bằng tải áo đang lấy, nhiệt độ có thể đứng lại trong lúc tinh thể vẫn lớn.",
    "kW là kJ/s. Nhiệt tỏa trong mẻ là tải dương đối với máy lạnh."
   ],
   [
    "Tách nước trong giai đoạn sấy sơ cấp và thứ cấp",
    "Sơ cấp đưa băng thành hơi dưới áp suất thấp. Thứ cấp chủ yếu giải hấp phần ẩm liên kết còn lại. Dùng khối lượng chất khô làm mốc khi độ ẩm ghi trên cơ sở khô.",
    "Nhiệt thăng hoa theo kg băng. Giới hạn của kệ gia nhiệt, đường hơi và tải bẫy đều có thể khống chế tốc độ. Chọn điểm kết thúc từng giai đoạn.",
    "Tính kg nước cần tách rồi đổi thành năng lượng và thời gian. Nhiều giới hạn đồng thời cho thời gian sơ cấp ít nhất bằng giá trị lớn nhất trong các thời gian riêng. Hai giai đoạn nối tiếp thì cộng thời gian.",
    "Độ ẩm kg nước/kg chất khô không thể thế trực tiếp như phần khối lượng trên khối lượng ướt."
   ],
   [
    "Tải lạnh và điện của bẫy hơi nước",
    "Hơi thăng hoa rời buồng sấy bị giữ bằng cách kết băng trên bề mặt bẫy lạnh. Bẫy giúp giảm áp suất riêng phần hơi nước và bảo vệ bơm chân không.",
    "Giới hạn đồng thời gồm tốc độ bắt hơi, tải truyền nhiệt và khối lượng băng chứa được. COP lạnh phải lấy ở mức nhiệt vận hành của bẫy.",
    "Công suất điện máy lạnh bằng tải bẫy chia COP; cộng điện kệ và phụ trợ theo từng khoảng vận hành khi tính điện toàn ca. Thời gian tới xả băng dựa vào dung lượng còn lại chia tốc độ tích băng.",
    "Bộ gia nhiệt cấp năng lượng cho sản phẩm, còn bẫy phải lấy nhiệt đi từ dòng hơi đến nó."
   ],
   [
    "Tạo mầm khác với tăng trưởng tinh thể",
    "Quá bão hòa tạo động lực cho tạo mầm và tăng trưởng. Mầm có sẵn cho chất tan bám lên; kích thước có thể tăng đều khi tốc độ tăng trưởng tuyến tính G được giữ không đổi.",
    "G và kích thước phải dùng cùng định nghĩa, ví dụ cạnh hoặc bán kính. Khi giữ điều kiện tăng trưởng, thời gian bằng (L cuối − L đầu)/G.",
    "Gieo mầm làm thay đổi phân bố kích cỡ; thành phần cân bằng cuối vẫn phụ thuộc độ tan ở nhiệt độ cuối. Rửa bằng dung dịch bão hòa sạch giúp hạn chế hòa tan tinh thể ở bước lọc.",
    "Thu hồi khối lượng và kích thước tinh thể là hai mục tiêu khác nhau."
   ]
  ]
 },
 "N8": {
  "name": "Hệ thống lạnh và bơm nhiệt",
  "lead": "Gắn bốn điểm của môi chất vào các thiết bị, rồi dùng hiệu entanpi để tính công nén từ tải lạnh.",
  "href": "index.html#N8/doc-dang",
  "parts": [
   {
    "name": "Tải làm lạnh và đông lạnh sản phẩm",
    "href": "index.html#N8/doc-dang/1",
    "ex": "Dùng lượng nước thật sự tạo đá trong tải lạnh ẩn.",
    "page": 1597,
    "given": [
     [
      "70 kg",
      "ice",
      "Khối lượng nước thực tế đông thành đá trong mô hình của bài."
     ],
     [
      "−18 °C",
      "after",
      "Nhiệt độ của mẻ cuối chặng làm lạnh sau đông."
     ]
    ],
    "diagram": "h-freeze"
   },
   {
    "name": "Xác định bốn trạng thái trên giản đồ lg p–h",
    "href": "index.html#N8/doc-dang/2",
    "ex": "Tự chọn dàn bay hơi và ghép đúng h₄ ở cửa vào với h₁ ở cửa ra.",
    "page": 1619,
    "given": [
     [
      "h₁ = 1 744",
      "evap",
      "Entanpi môi chất ra dàn bay hơi ở điểm 1, kJ trên mỗi kg."
     ],
     [
      "h₂ = 2 004",
      "comp",
      "Entanpi môi chất ra máy nén tại điểm 2, kJ trên mỗi kg."
     ],
     [
      "h₃ = 669 kJ trên mỗi kg",
      "valve",
      "Entanpi trước van. Với van đoạn nhiệt, h₄ ở đầu vào dàn bay hơi cũng bằng 669 kJ trên mỗi kg."
     ],
     [
      "600 kW",
      "evap",
      "Tải lạnh của dàn bay hơi trong bài chu trình NH₃."
     ]
    ],
    "diagram": "h-cycle"
   },
   {
    "name": "Quá lạnh và hiệu suất nén thực",
    "href": "index.html#N8/doc-dang/3",
    "ex": "Dùng đúng trạng thái 2s để phân biệt nén lý tưởng và nén thực.",
    "page": 1640,
    "given": [
     [
      "h₃ = 190,39 kJ trên mỗi kg",
      "valve",
      "Entanpi trước van khi lỏng bão hòa."
     ],
     [
      "h₃ = 173,97 kJ trên mỗi kg",
      "valve",
      "Entanpi trước van khi lỏng được quá lạnh."
     ],
     [
      "h₂ = 316,84 kJ trên mỗi kg",
      "comp",
      "Trạng thái đẩy của máy nén giữ nguyên trong hai trường hợp của bài."
     ]
    ],
    "diagram": "h-cycle"
   },
   {
    "name": "COP lạnh và giới hạn Carnot",
    "href": "index.html#N8/doc-dang/4",
    "ex": "Tính giới hạn Carnot theo đúng hai nguồn và đúng thang nhiệt.",
    "page": 1663,
    "given": [
     [
      "35 °C",
      "high",
      "Nhiệt độ nguồn nóng, tương đương 308,15 K."
     ],
     [
      "48 kW",
      "low",
      "Tải lạnh đo được."
     ],
     [
      "12 kW",
      "machine",
      "Công suất đầu vào của máy trong bài so với giới hạn Carnot."
     ]
    ],
    "diagram": "h-carnot"
   },
   {
    "name": "Tải và diện tích dàn bay hơi hoặc bình ngưng",
    "href": "index.html#N8/doc-dang/5",
    "ex": "Chọn bình ngưng để tính tải nước và hai chênh nhiệt đầu cuối.",
    "page": 1684,
    "given": [
     [
      "80 kW",
      "evap",
      "Tải nhiệt chu trình lấy từ buồng lạnh."
     ],
     [
      "20 kW",
      "comp",
      "Công máy nén truyền vào môi chất."
     ],
     [
      "37 °C",
      "cond",
      "Nhiệt độ môi chất ngưng tụ."
     ],
     [
      "25 °C",
      "cond",
      "Nhiệt độ nước giải nhiệt vào bình ngưng."
     ],
     [
      "31 °C",
      "cond",
      "Nhiệt độ nước giải nhiệt rời bình ngưng."
     ]
    ],
    "diagram": "h-cycle"
   },
   {
    "name": "Bơm nhiệt và công suất điện khi cấp nhiệt",
    "href": "index.html#N8/doc-dang/6",
    "ex": "Chọn tải hữu ích ở phía nước và xác định đúng phạm vi điện vào.",
    "page": 1706,
    "given": [
     [
      "200 kW",
      "cond",
      "Nhiệt cần cấp cho phía nóng ở bình ngưng."
     ],
     [
      "h₂ = 309,8",
      "comp",
      "Entanpi riêng ra khỏi máy nén, kJ trên mỗi kg."
     ],
     [
      "h₃ = 175,1 kJ trên mỗi kg",
      "cond",
      "Entanpi môi chất ở cửa ra bình ngưng, dùng với h₂ để tính nhiệt hữu ích trên mỗi kg."
     ]
    ],
    "diagram": "h-cycle"
   }
  ],
  "cards": [
   [
    "Tải lạnh của mẻ và kho",
    "Tải mỗi mẻ gồm nhiệt hiện trên điểm đông, ẩn nhiệt của lượng nước thực sự đông, nhiệt hiện dưới điểm đông, và tải khay hay nhiệt lọt được cho. Khi làm tan đá dự trữ, lượng nhiệt hấp thu bằng khối lượng đá thực tan nhân ẩn nhiệt.",
    "Phân biệt khối lượng sản phẩm với khối lượng nước đông, công suất lúc máy chạy với tải trung bình cả ngày. Dùng nhiệt dung đúng pha, đúng chất.",
    "Cộng năng lượng trong cùng khoảng thời gian rồi chia cho số giờ máy thật sự hoạt động. Với kho lạnh có không khí ẩm lọt vào, tải bằng khối lượng khí khô nhân chênh enthalpy ẩm trên cùng cơ sở.",
    "Nếu gió hồi bị chặn, nhiệt độ các kệ không đồng đều dù công suất danh định đủ. Kiểm đường gió cấp và hồi trước khi quy hết cho công suất máy."
   ],
   [
    "Theo môi chất qua bốn thiết bị",
    "Theo thứ tự thường dùng, 1 ở cửa hút máy nén, 2 ở cửa đẩy, 3 ở cửa ra dàn ngưng, 4 sau van. Môi chất nhận công ở 1→2, thải nhiệt ở 2→3, hạ áp ở 3→4 rồi thu nhiệt ở 4→1.",
    "Chu trình nén hơi đơn, ổn định. Chọn cùng cơ sở 1 kg môi chất, bỏ qua biến thiên động năng, thế năng. Khi máy nén đoạn nhiệt thì công riêng cấp bằng h₂ − h₁.",
    "Suất lạnh là h₁ − h₄, nhiệt thải riêng là h₂ − h₃. Nhân với lưu lượng để được kW. Trên chu trình, nhiệt thải bằng nhiệt thu cộng công nén.",
    "Trên giản đồ lg p–h, trục đứng là áp suất và trục ngang là enthalpy. Phân biệt áp suất với nhiệt độ."
   ],
   [
    "Trạng thái thực, quá nhiệt và quá lạnh",
    "Điểm 2s mô tả nén đẳng entropy tới đúng áp suất đẩy. Hiệu suất nén đẳng entropy bằng (h₂s − h₁)/(h₂ − h₁). Quá lạnh lỏng trước van làm giảm h₃ và h₄.",
    "Máy nén đoạn nhiệt, bỏ qua động năng và thế năng. So ảnh hưởng của quá lạnh với cùng trạng thái hút nếu đề giữ h₁. Tra hơi quá nhiệt bằng cặp áp suất và nhiệt độ.",
    "Hơi rời dàn ở T cao hơn T bão hòa tại áp suất hút là hơi quá nhiệt. Khi hiệu suất nén dưới một, công thực lớn hơn công đẳng entropy. Với ΔT quá lạnh nhỏ, mức giảm h lỏng xấp xỉ cₚ,lΔT.",
    "ρ để đổi lưu lượng thể tích về lưu lượng khối phải lấy ở đúng trạng thái máy đo. Van tiết lưu nhiệt điều chỉnh độ quá nhiệt ở cửa ra dàn bay hơi."
   ],
   [
    "COP và giới hạn giữa hai nguồn nhiệt",
    "COP lạnh là tải lấy từ nguồn lạnh chia công cấp. Chu trình thuận nghịch giữa hai nguồn cho COP lạnh Carnot = T lạnh/(T nóng − T lạnh).",
    "Dùng nhiệt độ tuyệt đối ở tử số, chênh nhiệt ở mẫu có cùng trị số theo K và °C. Chỉ so COP trên cùng mức nhiệt và cùng biên công suất.",
    "Giữ T lạnh, tăng T nóng làm giới hạn COP giảm. Ở cùng biên, COP sưởi bằng COP lạnh cộng một theo cân bằng năng lượng. Với nhiều cấp, cộng các công cấp trước khi lấy tỷ số trên toàn hệ.",
    "COP có thể lớn hơn một vì công dùng để chuyển nhiệt giữa hai nguồn. Đây là tỷ số tải hữu ích trên công."
   ],
   [
    "Công suất qua dàn bay hơi và dàn ngưng",
    "Bên môi chất, dàn bay hơi thu ṁ(h₁ − h₄), dàn ngưng thải ṁ(h₂ − h₃). Bên dòng thứ cấp, tải một pha có thể tính bằng ṁcₚΔT.",
    "Ổn định, không thất thoát đáng kể, đúng chiều dòng. Nếu tính diện tích theo ngưng hoặc sôi đẳng nhiệt, giới hạn tính phải thuộc vùng có điều kiện ấy.",
    "Tải dàn ngưng lớn hơn tải dàn bay hơi một lượng bằng công cấp vào chu trình. Ghép nhiệt độ hai đầu khi dùng LMTD để suy diện tích.",
    "Với Δh theo kJ/kg và ṁ theo kg/s, tích có đơn vị kW. Không thay kJ/kg vào vị trí công suất."
   ],
   [
    "COP sưởi theo công trục hay công điện?",
    "Nhiệt sưởi hữu ích thường lấy ở dàn ngưng. Mỗi kW máy nén cấp vào môi chất đi cùng phần nhiệt đã lấy từ nguồn lạnh. Với cùng biên, Q̇ nóng = Q̇ lạnh + Ẇ vào.",
    "Phân biệt công trục, công điện của động cơ và điện phụ trợ. Chỉ tính nhiệt tổn thất động cơ là hữu ích khi nó đi tới không gian cần sưởi trong biên được chọn.",
    "Nếu hiệu suất động cơ dưới một, công điện cấp lớn hơn công trục. COP toàn hệ dùng tổng điện tương ứng. Nhiều chế độ theo thời gian cần cộng các kWh riêng.",
    "Nếu lấy tải tại nước nóng, hãy dùng nhiệt thực nhận ở nước thay cho tải danh định của dàn."
   ],
   [
    "Vì sao qua van 3 → 4 áp suất giảm mà enthalpy giữ nguyên?",
    "Cân bằng năng lượng dòng qua van cho h₃ + v₃²/2 + gz₃ + q = h₄ + v₄²/2 + gz₄ + w, với mọi hạng cùng đơn vị J/kg. Khi các số hạng ngoài enthalpy nhỏ thì h₄ ≈ h₃.",
    "Dòng ổn định, đoạn nhiệt, không công trục, bỏ qua biến đổi động năng và thế năng. Tiết lưu thật là quá trình không thuận nghịch; đẳng enthalpy không suy ra đẳng entropy hay đẳng nhiệt.",
    "Trên giản đồ trục ngang h, trục đứng lg p, đi từ điểm 3 xuống áp suất thấp hơn tại gần cùng hoành độ. Nếu rơi vào miền hai pha, tra h_f, h_g ở áp suất sau van để suy độ khô.",
    "h₄ bằng h₃ dù tỷ phần hơi có thể tăng. Áp suất đầu ra do phía dàn bay hơi quyết định, không giữ bằng áp trước van."
   ],
   [
    "Nhận biết hơi quá nhiệt, lỏng quá lạnh và vai trò van nhiệt",
    "Ở cùng áp suất, hơi có T trên T bão hòa là hơi quá nhiệt. Lỏng ở T dưới T bão hòa là lỏng quá lạnh. Nhiệt độ riêng lẻ chưa đủ nhận biết pha.",
    "Áp dụng cho môi chất tinh khiết theo bảng tương ứng. Tại bão hòa, p và T đi cùng nhau nên cần thêm trạng thái hay độ khô mới biết enthalpy hỗn hợp.",
    "Van tiết lưu nhiệt dùng tín hiệu tại cửa ra dàn bay hơi để điều chỉnh lưu lượng và giữ độ quá nhiệt mục tiêu. Độ quá nhiệt hút và độ quá lạnh lỏng được đo ở hai vị trí khác nhau.",
    "Ở ống hút, độ quá nhiệt bằng T đo trừ T bão hòa ứng với áp suất hút. Ở dòng lỏng trước van, đổi chiều hiệu khi tính độ quá lạnh."
   ],
   [
    "Từ tải lạnh đến thể tích quét máy nén",
    "Lưu lượng khối cần để cấp tải Q̇₀ là Q̇₀/q₀. Thể tích hút thực bằng ṁ nhân thể tích riêng của hơi tại đúng cửa hút.",
    "Hiệu suất thể tích ηᵥ bằng thể tích hút thực chia thể tích quét cùng thời gian. Khối lượng riêng thay đổi theo trạng thái, đặc biệt giữa cửa hút và cửa đẩy.",
    "Khi ηᵥ nhỏ hơn một, thể tích quét yêu cầu lớn hơn thể tích thật hút được. Với công tơ thể tích, dùng ρ ở ngay vị trí đo để suy ṁ.",
    "Hiệu suất thể tích và hiệu suất đẳng entropy của nén phục vụ hai phép tính khác nhau."
   ],
   [
    "Tích trữ bằng băng và tải của không khí lọt",
    "Tổng tải trong một khoảng là tích phân công suất theo thời gian. Một kho băng hấp thu m tan × λ khi tan ở nhiệt độ nóng chảy.",
    "Nếu chỉ phần f băng nạp được phép tan, lượng phải nạp bằng lượng thực tan chia f. Nước cấp ban đầu nóng hơn điểm đông còn cần được làm nguội trước khi đông.",
    "Nhân lượng không khí khô lọt vào với chênh enthalpy không khí ẩm nếu dữ kiện trên cơ sở kg khí khô. Đổi 3 600 kJ thành 1 kWh khi cần.",
    "Nhiệt lượng nạp băng lúc làm đá và năng lượng băng hấp thu lúc tan có thể khác vì chặng làm nguội nước nạp."
   ],
   [
    "Từ dàn lạnh đến kiện hàng và đường gió hồi",
    "Dàn bay hơi lấy nhiệt từ không khí. Quạt đưa khí lạnh qua các kiện hàng, khí nhận nhiệt rồi trở về dàn. Nhiệt rời lõi sản phẩm phải tới bề mặt rồi mới được dòng khí mang đi.",
    "Xét kho làm lạnh bằng gió. Nếu hàng che cửa cấp hoặc hồi, vận tốc và độ đồng đều của môi trường quanh các kiện giảm dù dàn vẫn hoạt động ở nhiệt độ thấp.",
    "Chừa đường gió giữa các kiện và đường hồi về dàn giúp đưa năng suất lạnh đến các vùng nóng. Nhiệt độ gió sát dàn chưa đại diện cho nhiệt độ ở tâm mọi kiện hàng.",
    "Phân biệt sự cố phân phối gió trong phòng với thiếu năng suất lạnh của chu trình môi chất."
   ],
   [
    "Các vùng ngoài chuyển pha và trở nhiệt do bám tuyết",
    "Trong bình ngưng, môi chất có thể lần lượt nguội từ hơi quá nhiệt đến bão hòa, ngưng tụ, rồi hạ nhiệt độ lỏng. Tổng tải lấy từ chênh enthalpy hai đầu, bao gồm mọi vùng thực có.",
    "Chỉ vùng ngưng hơi bão hòa thành lỏng bão hòa ở cùng áp suất mới tính riêng được bằng ṁλ. Ở dàn bay hơi làm lạnh không khí ẩm, tuyết có thể tích trên mặt lạnh khi điều kiện ẩm và nhiệt độ phù hợp.",
    "Lớp tuyết tăng trở dẫn nhiệt và có thể hẹp đường thoáng cho gió qua. Hai tác động làm giảm năng lực trao đổi ở cùng điều kiện còn lại. Khi tính tổng tải cả bình ngưng, giữ đủ nhiệt làm nguội hơi và nhiệt quá lạnh lỏng.",
    "Phân biệt đường môi chất bên trong với đường khí bên ngoài. Hai vị trí có thể cho hai nguyên nhân giảm tải rất khác."
   ]
  ]
 },
 "K1": {
  "name": "Khuếch tán",
  "lead": "Đi từ độ dốc nồng độ đến mật độ dòng, rồi nhân diện tích để tìm lượng chất đi qua ống.",
  "href": "index.html#K1/doc-dang",
  "parts": [
   {
    "name": "Đối mol trong ống khí, đổi áp suất riêng phần sang nồng độ",
    "href": "index.html#K1/doc-dang/1",
    "ex": "Phân biệt mật độ dòng qua một mét vuông với lượng qua cả ống.",
    "page": 22,
    "given": [
     [
      "60,79 kPa",
      "a",
      "pₐ₁ · áp suất riêng phần CH₄ tại tiết diện 1"
     ],
     [
      "20,26 kPa",
      "b",
      "pₐ₂ · áp suất riêng phần CH₄ tại tiết diện 2"
     ]
    ],
    "diagram": "mk-diff"
   },
   {
    "name": "Dòng mol đo so với ống và so với hỗn hợp",
    "href": "index.html#K1/doc-dang/2",
    "ex": "Chọn đúng chiều dương và cộng hai đóng góp tại cùng một mặt.",
    "page": 43,
    "given": [
     [
      "yₐ = 0,300",
      "cross",
      "yₐ · phần mol A tại mặt cắt, dùng tính phần bị dòng khối mang theo"
     ]
    ],
    "diagram": "mk-diff"
   },
   {
    "name": "Hơi nước qua cột khí với không khí có dòng mol ròng bằng 0",
    "href": "index.html#K1/doc-dang/3",
    "ex": "Xác định hai biên của cột khí và áp suất hơi tại từng biên.",
    "page": 61,
    "given": [
     [
      "0,1524 m",
      "film",
      "L · chiều dài cột khí từ mặt nước đến miệng"
     ],
     [
      "2341 Pa",
      "surface",
      "pₐ₁ · áp suất hơi ngay trên mặt nước"
     ]
    ],
    "diagram": "mk-stefan"
   },
   {
    "name": "Màng lỏng khi đề cho phần trăm khối lượng",
    "href": "index.html#K1/doc-dang/4",
    "ex": "Đổi riêng thành phần ở hai biên trước khi tính dòng.",
    "page": 85,
    "given": [
     [
      "1,50 mm",
      "span",
      "L · bề dày lớp nước mà A phải đi qua"
     ]
    ],
    "diagram": "mk-diff"
   },
   {
    "name": "Ước tính hệ số khuếch tán khí bằng Fuller",
    "href": "index.html#K1/doc-dang/5",
    "ex": "Đọc D đúng trạng thái, đơn vị và môi trường khí.",
    "page": 108,
    "given": [
     [
      "311,2 K",
      "env",
      "T · nhiệt độ khí trong tương quan Fuller"
     ]
    ],
    "diagram": "mk-prop"
   },
   {
    "name": "Ước tính hệ số khuếch tán lỏng theo kích thước chất tan",
    "href": "index.html#K1/doc-dang/6",
    "ex": "Phân biệt bán kính hạt và đường kính trước khi tra công thức.",
    "page": 134,
    "given": [
     [
      "20,0 nm",
      "particle",
      "d · đường kính hạt; chia hai để lấy bán kính"
     ]
    ],
    "diagram": "mk-prop"
   }
  ],
  "cards": [
   [
    "Dòng A qua một mặt cắt được tính bằng gì?",
    "Định luật Fick cho mật độ dòng theo chiều z bằng −D nhân gradient nồng độ. Với khí lý tưởng, Cₐ = yₐP/(RT) = pₐ/(RT).",
    "Ở chế độ đối mol nhị phân, tổng dòng mol bằng 0. Có thể dùng chênh nồng độ chia chiều dài nếu lớp phẳng ổn định, D hằng và không có nguồn trong lớp.",
    "Đổi trục làm đổi dấu dòng ghi trên trục. Đổi diện tích giữ nguyên mật độ dòng khi gradient và D giữ nguyên, nhưng làm đổi số mol qua toàn mặt mỗi giây.",
    "Đề hỏi mol/s hay mol/(m²·s)? Chỉ đại lượng đầu mới cần nhân diện tích."
   ],
   [
    "Mật độ dòng A được tính thế nào?",
    "Fick cho độ lớn Nₐ = D nhân độ lớn gradient. Với các đơn vị đã cho, 1 mm·mol/m³ bằng 1 mmol/m².",
    "Trong lớp khí phẳng, A và B khuếch tán đối mol ổn định. Hệ số D đồng đều; gradient Cₐ giữ cùng dấu.",
    "Mật độ dòng A = u × v, với u là hệ số khuếch tán D (mm²/s), v là độ lớn gradient Cₐ (mol/(m³·mm)). Với đúng các đơn vị trên, kết quả được đọc theo mmol/(m²·s).",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Nồng độ mol A được tính thế nào?",
    "Áp suất riêng phần bằng yₐP. Chia cho RT rồi đổi kmol sang mol.",
    "Khí A lý tưởng có nhiệt độ cố định 300 K; dùng R = 8,314 kPa·m³/(kmol·K).",
    "Nồng độ mol A = (u × v × 1 000) ÷ (8,314 × 300), với u là phần mol yₐ (mol/mol), v là áp suất tổng P (kPa). Với đúng các đơn vị trên, kết quả được đọc theo mol/m³.",
    "Ở nhiệt độ cố định, nồng độ tỉ lệ với tích phần mol và áp suất."
   ],
   [
    "Khi dòng mol tổng triệt tiêu, khối lượng có còn chuyển dời?",
    "Dòng A qua tiết diện cố định gồm khuếch tán tương đối và chuyển động trung bình của hỗn hợp. Tách chúng bằng Nₐ = Jₐ + yₐ(Nₐ + Nᵦ).",
    "Dùng cùng khung quy chiếu và cùng chiều dương cho cả hai cấu tử.",
    "Nếu Nₐ = −Nᵦ, dòng mol tổng bằng 0. Dòng khối lượng lại bằng Nₐ(Mₐ − Mᵦ), nên vẫn có thể khác 0.",
    "Hãy nhìn đơn vị của câu hỏi trước khi cộng hai dòng."
   ],
   [
    "Phần dòng A do chuyển động chung được tính thế nào?",
    "Dòng kéo theo của A bằng yₐ(Nₐ + Nᵦ); phần còn lại của Nₐ mới là dòng khuếch tán tương đối.",
    "Trong khí nhị phân, xét thành phần chuyển động kéo theo theo vận tốc trung bình mol, cùng chiều z dương.",
    "Phần dòng A do chuyển động chung = u × v, với u là phần mol A (mol/mol), v là mật độ dòng mol tổng (mol/(m²·s)). Với đúng các đơn vị trên, kết quả được đọc theo mol/(m²·s).",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Dòng khối lượng tổng theo chiều A được tính thế nào?",
    "Hai dòng mol triệt tiêu nhưng dòng khối lượng tổng bằng Nₐ(Mₐ − Mᵦ).",
    "Hai khí khuếch tán đối mol. Chọn chiều dương theo A; khối lượng mol A lớn hơn B và không đổi trong mỗi phép đo.",
    "Dòng khối lượng tổng theo chiều A = u × v, với u là độ lớn dòng mol mỗi khí (mol/(m²·s)), v là chênh khối lượng mol Mₐ − Mᵦ (g/mol). Với đúng các đơn vị trên, kết quả được đọc theo g/(m²·s).",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Vì sao khí B đứng yên vẫn có thể có gradient?",
    "Trong ống Stefan chỉ A bay hơi qua biên; Nᵦ = 0 là tổng hai phần khuếch tán và đối lưu của B. Chúng có thể bằng nhau và ngược chiều.",
    "Lớp khí phẳng, đẳng nhiệt, áp suất đều, trạng thái giả ổn định. Ở mặt lỏng, dùng áp suất hơi cân bằng; tại miệng ống dùng điều kiện dòng quét.",
    "Nếu yₐ cao phía mặt lỏng, A đi về phía khí quét. Độ lớn dòng bằng DC/L nhân ln[(1−yₐ,miệng)/(1−yₐ,mặt)].",
    "Độ sâu tức thời từ mặt lỏng đến miệng mới là quãng khuếch tán. Muốn tìm lượng bay hơi trong cả giai đoạn, nhân diện tích và thời gian."
   ],
   [
    "Dòng A đã hiệu chỉnh được tính thế nào?",
    "Với lớp phẳng, T và áp suất tổng không đổi, chia dòng Fick đối mol cho phần mol B trung bình logarit.",
    "A bay hơi qua lớp khí có Nᵦ = 0. So hai biểu thức dòng tại cùng điều kiện, dùng hệ số hiệu chỉnh Stefan theo phần mol B trung bình logarit.",
    "Dòng A đã hiệu chỉnh = u ÷ v, với u là dòng Fick đối mol tham chiếu (mmol/(m²·s)), v là phần mol B trung bình logarit (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mmol/(m²·s).",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Lượng A bay hơi mỗi giây được tính thế nào?",
    "Lấy dòng qua một đơn vị diện tích nhân với toàn bộ diện tích mặt thoáng.",
    "Đĩa bay hơi có mặt thoáng cố định. Chỉ A rời pha lỏng và mật độ dòng đã quy về khung thiết bị.",
    "Lượng A bay hơi mỗi giây = u × v, với u là mật độ dòng A (mmol/(m²·s)), v là diện tích mặt thoáng (m²). Với đúng các đơn vị trên, kết quả được đọc theo mmol/s.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Đổi thành phần sang nồng độ trước hay sau khi dùng Fick?",
    "Phần khối lượng wₐ cho kg A/kg dung dịch. Một mét khối dung dịch chứa ρwₐ kilôgam A; chia cho Mₐ để được nồng độ mol.",
    "Dùng ρ của đúng hỗn hợp và Mₐ theo đơn vị tương thích. Phép tính gradient trong màng phẳng cần nồng độ ở cả hai mặt.",
    "Hai mẫu có cùng wₐ vẫn có thể khác nồng độ theo thể tích. Cơ sở khối lượng và cơ sở mol có đơn vị dòng khác nhau.",
    "Kiểm tra kết quả đổi có ra kg/m³ hoặc mol/m³ như trục tung yêu cầu."
   ],
   [
    "Nồng độ khối lượng của A được tính thế nào?",
    "Trong một mét khối dung dịch có ρ kilôgam hỗn hợp và ρwₐ kilôgam A.",
    "Mẫu dung dịch đồng nhất ở một đầu màng. A được báo theo phần khối lượng; khối lượng riêng là của cả dung dịch.",
    "Nồng độ khối lượng của A = u × v, với u là phần khối lượng A (kg/kg), v là khối lượng riêng dung dịch (kg/m³). Với đúng các đơn vị trên, kết quả được đọc theo kg/m³.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Mật độ dòng khối lượng A được tính thế nào?",
    "Ở trạng thái ổn định, dòng theo khối lượng bằng D·Δρₐ chia bề dày.",
    "Một màng lỏng phẳng tuân theo Fick với hệ số khuếch tán và chênh nồng độ khối lượng đã xác định độc lập.",
    "Mật độ dòng khối lượng A = u ÷ v, với u là tích D·Δρₐ (g/(m·s)), v là bề dày màng (m). Với đúng các đơn vị trên, kết quả được đọc theo g/(m²·s).",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Khi nào có thể so hai hệ số khuếch tán khí bằng Fuller?",
    "Tương quan Fuller dùng nhiệt độ tuyệt đối, áp suất, khối lượng mol và tổng thể tích khuếch tán của từng phân tử.",
    "Dùng cho cặp khí loãng trong miền tương quan. Giữ đúng hệ đơn vị của hằng số.",
    "Cùng cặp khí, D gần tỉ lệ T^1,75/P. Đổi thứ tự tên A, B vẫn là cùng một cặp.",
    "Áp suất phải là áp suất tuyệt đối và nhiệt độ đổi sang kelvin trước khi nâng lũy thừa."
   ],
   [
    "Hệ số khuếch tán được tính thế nào?",
    "Với cùng cặp khí ở một nhiệt độ, tích DP cố định khi chỉ thay áp suất. Nếu đổi nhiệt độ giữa hai phép đo, phải dùng tích DP tương ứng với từng nhiệt độ.",
    "Xét khuếch tán của một cặp khí loãng lý tưởng. Mỗi phép đo giữ một nhiệt độ xác định. Hai phép đo có thể dùng nhiệt độ khác nhau. Theo Fuller, ở từng nhiệt độ, D tỉ lệ nghịch với áp suất tuyệt đối.",
    "Hệ số khuếch tán = u ÷ v, với u là tích D·P ở nhiệt độ đang xét (cm²·bar/s), v là áp suất tuyệt đối (bar). Với đúng các đơn vị trên, kết quả được đọc theo cm²/s.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Hệ số khuếch tán được tính thế nào?",
    "Tại áp suất đã chọn, T xuất hiện dưới dạng lũy thừa 1,75. Nhiệt độ dùng trong tỉ số phải là kelvin.",
    "Hai cặp khí được so bằng tương quan Fuller tại cùng áp suất. Với mỗi cặp, gom các đặc trưng phân tử và hệ số đổi đơn vị vào F để viết D = F(T/300 K)^1,75.",
    "Hệ số khuếch tán = u × (v ÷ 300)^1,75, với u là hệ số F của cặp khí ở 300 K (cm²/s), v là nhiệt độ tuyệt đối (K). Với đúng các đơn vị trên, kết quả được đọc theo cm²/s.",
    "Cả hệ số tại mốc nhiệt độ và nhiệt độ tuyệt đối đều làm D tăng."
   ],
   [
    "Chất tan to hơn hay môi trường nhớt hơn sẽ làm D thay đổi thế nào?",
    "Trong gần đúng Stokes–Einstein, D = kᴮT/(6πηrₕ). Trở nhớt phụ thuộc độ nhớt động lực của dung môi và bán kính thủy động của chất tan.",
    "Tiểu phân gần cầu, phân tán loãng, chuyển động trong môi trường liên tục; so hai hệ ở cùng điều kiện còn lại.",
    "Kết tụ làm rₕ tăng và D giảm. Đổi dung môi ở cùng nhiệt độ vẫn có thể làm D khác vì η khác.",
    "Nếu đề cho đường kính, chia hai trước khi dùng công thức với rₕ."
   ],
   [
    "Hệ số khuếch tán được tính thế nào?",
    "Quy mô phân tử và nhiệt độ quyết định hệ số tử. D giảm khi độ nhớt tăng.",
    "Xét chất tan gần cầu trong dung dịch rất loãng. Trong mỗi phép đo, nhiệt độ và bán kính hiệu dụng xác định tích Dη theo Stokes–Einstein. Giá trị của tích này có thể khác giữa hai phép đo nếu nhiệt độ hoặc bán kính khác nhau.",
    "Hệ số khuếch tán = u ÷ v, với u là tích Dη từ nhiệt độ và bán kính (µm²·mPa), v là độ nhớt động lực của dung môi (mPa·s). Với đúng các đơn vị trên, kết quả được đọc theo µm²/s.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Hệ số khuếch tán được tính thế nào?",
    "Ma sát của tiểu phân gần cầu tỉ lệ với bán kính; bán kính trong công thức bằng một nửa đường kính.",
    "Theo Stokes–Einstein, tại một nhiệt độ và độ nhớt xác định, D·r là hằng số. Hai mẫu khảo sát có thể có nhiệt độ hoặc độ nhớt khác nhau, nên mỗi mẫu dùng hằng số ứng với điều kiện đo.",
    "Hệ số khuếch tán = u ÷ v, với u là tích D·r (µm³/s), v là bán kính thủy động (µm). Với đúng các đơn vị trên, kết quả được đọc theo µm²/s.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Vì sao gradient ở tâm bằng 0 mà nồng độ ở tâm vẫn tăng?",
    "Hai mặt tấm phẳng giống nhau có cùng điều kiện biên làm profile đối xứng. Ở mặt phẳng giữa, đạo hàm theo chiều dày bằng 0. Fick II xét tích lũy: tốc độ đổi nồng độ theo thời gian phụ thuộc độ cong của profile.",
    "D hằng, điều kiện biên và kích thước được xác định rõ. Khi dùng nghiệm tấm, L thường là nửa bề dày nếu cả hai mặt tiếp xúc.",
    "Fo = Dt/L². Muốn có cùng nồng độ chuẩn hóa ở cùng vị trí và cùng điều kiện biên, giữ Fo. Với nghiệm một số hạng C_dư/C_dư,0 = A exp(−bFo), thời gian để giảm còn một nửa phụ thuộc ln 2, không phải nửa thời gian trước.",
    "Phân biệt giá trị tại tâm với nồng độ trung bình. Lượng đã nhả lấy từ chênh tồn kho toàn tấm. Vận tốc băng = chiều dài đoạn ngâm chia tổng thời gian cần ngâm."
   ],
   [
    "Độ rỗng và độ quanh co làm đổi khả năng khuếch tán thế nào?",
    "Diện tích lỗ có thể dẫn truyền chỉ là một phần tiết diện ngoài, và đường đi bên trong quanh co hơn chiều dài hình học.",
    "Dùng đúng định nghĩa τ của đề. Khi đề cho D_eff = εD/τ, không tự bình phương τ thêm một lần.",
    "Với ε<1 và τ>1, giá trị hữu hiệu theo quy ước này nhỏ hơn D của khí trong lỗ.",
    "Miền xốp cần D_eff tính trên tiết diện mà đề dùng."
   ],
   [
    "Từ phần mol đến khối lượng mol trung bình của khí?",
    "Lấy cơ sở 1 mol hỗn hợp; cấu tử i đóng góp yᵢ mol và khối lượng yᵢMᵢ. Tổng khối lượng trên 1 mol là ΣyᵢMᵢ.",
    "Dùng phần mol, không thay bằng phần khối lượng. Các M cùng đơn vị.",
    "Giá trị trung bình nằm giữa hai khối lượng mol riêng và gần cấu tử chiếm nhiều mol hơn.",
    "Nếu đề cho thể tích riêng từng khí ở cùng T,P và hỗn hợp khí lý tưởng thì có thể đổi sang phần mol."
   ]
  ]
 },
 "K2": {
  "name": "Truyền khối giữa hai pha",
  "lead": "Từ hai nồng độ trong lòng pha, xác định chiều truyền rồi tìm nồng độ ngay tại mặt khí–lỏng.",
  "href": "index.html#K2/doc-dang",
  "parts": [
   {
    "name": "Từ gradient sát mặt đến hệ số truyền khối đối lưu",
    "href": "index.html#K2/doc-dang/1",
    "ex": "Lấy độ dốc ở đúng phía của mặt tiếp xúc và đọc dấu dòng.",
    "page": 263,
    "given": [
     [
      "0 ≤ z ≤ 0,020 m",
      "layer",
      "Miền đo z · đi từ mặt vào phía chất lưu"
     ]
    ],
    "diagram": "mk-profile"
   },
   {
    "name": "Trạng thái cân bằng, dấu sao và chiều chuyển khối",
    "href": "index.html#K2/doc-dang/2",
    "ex": "Quy hai nồng độ khối về cùng cơ sở trước khi đoán chiều truyền.",
    "page": 282,
    "given": [
     [
      "x(O₂) = 0,0000200",
      "bulk",
      "x · phần mol O₂ trong lỏng khối, dùng tra áp suất cân bằng Henry"
     ]
    ],
    "diagram": "mk-films"
   },
   {
    "name": "Nồng độ mặt phân pha khi đường cân bằng tuyến tính",
    "href": "index.html#K2/doc-dang/3",
    "ex": "Phân biệt y* từ lỏng khối với yᵢ đo ngay tại mặt.",
    "page": 301,
    "given": [
     [
      "y = 0,600",
      "bulk",
      "y · phần mol A trong khí khối"
     ],
     [
      "x = 0,100",
      "bulk",
      "x · phần mol A trong lỏng khối"
     ],
     [
      "xᵢ, yᵢ",
      "face",
      "Cặp thành phần cần tìm ngay hai phía mặt tiếp xúc"
     ]
    ],
    "diagram": "mk-films"
   },
   {
    "name": "Hệ số tổng theo phần mol và tỷ phần trở lực",
    "href": "index.html#K2/doc-dang/4",
    "ex": "Quy trở lực về cùng cơ sở để tìm phía chi phối.",
    "page": 323,
    "given": [
     [
      "kᵧ = 1,07",
      "gas",
      "kᵧ · hệ số riêng màng khí trên cơ sở phần mol"
     ],
     [
      "kₓ = 22,0",
      "liquid",
      "kₓ · hệ số riêng màng lỏng trên cơ sở phần mol"
     ]
    ],
    "diagram": "mk-films"
   },
   {
    "name": "Dùng áp suất riêng phần và nồng độ mol trong hai pha",
    "href": "index.html#K2/doc-dang/5",
    "ex": "Chọn đúng quy ước Henry và ghép áp suất với áp suất.",
    "page": 342,
    "given": [
     [
      "85,0%",
      "gas",
      "Phần của trở lực màng khí trong tổng trở"
     ]
    ],
    "diagram": "mk-films"
   },
   {
    "name": "Đường cân bằng cong và độ dốc trên đúng khoảng",
    "href": "index.html#K2/doc-dang/6",
    "ex": "Lọc nghiệm mặt theo quan hệ pha, giới hạn thành phần và chiều dòng.",
    "page": 363,
    "given": [
     [
      "x = 0,0400",
      "bulk",
      "x · thành phần A trong lỏng khối để xác định chiều truyền"
     ]
    ],
    "diagram": "mk-films"
   }
  ],
  "cards": [
   [
    "Đi từ profile nồng độ tới dòng tại mặt như thế nào?",
    "Fick dùng tiếp tuyến ngay tại mặt để tính dòng. Hệ số màng k gom ảnh hưởng gradient thành quan hệ Nₐ = k·ΔC giữa lòng pha và mặt tiếp xúc.",
    "Phải thống nhất chiều dương với thứ tự trừ, và viết ΔC đúng đơn vị k đã dùng. Với sự đổi mới bề mặt, phần tử lỏng mới tiếp xúc có lớp khuếch tán mỏng hơn.",
    "k tính theo m/s nhân mol/m³ cho mol/(m²·s). Nhân diện tích đã thấm ướt mới ra mol/s. Tăng tốc độ đổi mới thường làm tăng hệ số màng lỏng.",
    "Đừng lấy độ dốc đường cân bằng x–y thay cho độ dốc không gian dC/dz."
   ],
   [
    "Độ lớn dòng khuếch tán được tính thế nào?",
    "Theo Fick, đạo hàm nồng độ phải lấy ngay tại mặt. Độ dốc trung bình cả lớp chỉ thay thế được nếu profile tuyến tính.",
    "Sát vách lỏng không thấm dung môi, dùng độ dốc nồng độ tại mặt để đánh giá dòng khuếch tán tại đó.",
    "Độ lớn dòng khuếch tán = u × v, với u là hệ số D (m²/s), v là độ lớn gradient tại mặt (mol/m⁴). Với đúng các đơn vị trên, kết quả được đọc theo mol/(m²·s).",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Hệ số riêng k được tính thế nào?",
    "N = kΔC trên cùng cơ sở nồng độ và diện tích thực sự tiếp xúc.",
    "Một mặt tiếp xúc có dòng ổn định; định nghĩa hệ số riêng k bằng N chia chênh nồng độ giữa mặt và lòng pha.",
    "Hệ số riêng k = u ÷ v, với u là mật độ dòng N (mol/(m²·s)), v là độ chênh nồng độ mặt–lòng (mol/m³). Với đúng các đơn vị trên, kết quả được đọc theo m/s.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "So y với y* thế nào để biết A đi về phía nào?",
    "y là phần mol A đo trong khí. y* là phần mol khí giả định cân bằng với lỏng có x đang xét. Đọc y* tại chính x đó trên đường cân bằng.",
    "Cùng tiết diện, cùng T và P; chọn chiều dương từ khí sang lỏng. Khi viết Nₐ = Kᵧ(y−y*) thì Kᵧ dương. Nếu dùng p* = Hx, kiểm tra quy ước và nhiệt độ của H.",
    "Điểm khí thực ở trên đường cân bằng cho dòng ròng khí → lỏng; đúng trên đường thì dòng ròng bằng 0; ở dưới thì A nhả từ lỏng sang khí. Cân bằng vẫn có trao đổi phân tử hai chiều.",
    "Đề chỉ hỏi chiều hoặc thời điểm dòng ngừng: so y với y* trước khi tra hệ số. Đảo chiều dương sẽ đảo dấu ghi cho cùng dòng vật lý."
   ],
   [
    "Áp suất riêng phần cân bằng p* được tính thế nào?",
    "Henry nối trạng thái cân bằng ở hai pha. Áp suất khí thực có thể khác p*.",
    "Một chất tan loãng tuân Henry tại nhiệt độ xét, p* = Hx. Xác định áp suất khí cân bằng với lỏng trong lòng pha.",
    "Áp suất riêng phần cân bằng p* = u × v, với u là hằng số Henry H (kPa), v là phần mol A trong lỏng (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo kPa.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Động lực theo áp suất được tính thế nào?",
    "Hấp thu có động lực pₐ − p*. Cả hai áp suất phải thuộc cùng tiết diện và cùng đơn vị.",
    "Ở một tiết diện hấp thu, áp suất riêng phần khí thực cao hơn giá trị cân bằng với lỏng. Chọn lực đẩy dương từ khí sang lỏng.",
    "Động lực theo áp suất = u − v, với u là áp suất khí thực pₐ (kPa), v là áp suất cân bằng p* (kPa). Với đúng các đơn vị trên, kết quả được đọc theo kPa.",
    "Tăng số bị trừ làm hiệu tăng; tăng số trừ làm hiệu giảm."
   ],
   [
    "Vì sao hai màng cùng mang một dòng mà hai nồng độ sát mặt có thể khác?",
    "Không tích lũy tại mặt nên Nₐ = kᵧ(y−yᵢ) = kₓ(xᵢ−x). Hai giá trị sát mặt liên hệ qua yᵢ = f(xᵢ), chẳng hạn yᵢ = mxᵢ.",
    "Mô hình hai màng ổn định, cân bằng cục bộ ngay tại mặt, không có phản ứng hoặc tích lũy ở mặt; hệ số và thành phần phải cùng cơ sở.",
    "Để tìm cặp sát mặt phải thỏa cả đường cân bằng và hai độ giảm qua màng. Cân bằng cục bộ không kéo theo hai lòng pha đã cân bằng.",
    "Khi hấp thu, kiểm yᵢ < y và xᵢ > x. Kiểm tra từng điều kiện riêng vẫn có thể để lọt một cặp sai."
   ],
   [
    "Phần mol A tại mặt phía khí được tính thế nào?",
    "Hai giá trị tại mặt khác nhau dù cân bằng, vì hệ số phân bố m không nhất thiết bằng 1.",
    "Ngay tại mặt phân pha khí–lỏng đã đạt cân bằng tuyến tính yᵢ = mxᵢ.",
    "Phần mol A tại mặt phía khí = u × v, với u là độ dốc m của đường cân bằng (không thứ nguyên), v là phần mol A tại mặt phía lỏng (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Độ giảm y qua màng khí được tính thế nào?",
    "y − yᵢ = N/kᵧ. Động lực riêng kết thúc ở mặt phân pha.",
    "A truyền từ khí về mặt phân pha. Chênh phần mol qua màng khí bằng dòng A chia hệ số riêng trên cơ sở y.",
    "Độ giảm y qua màng khí = u ÷ v, với u là mật độ dòng A (mol/(m²·s)), v là hệ số màng khí kᵧ (mol/(m²·s)). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Màng nào thực sự chi phối tổng trở?",
    "Với y* = mx, trên cơ sở khí 1/Kᵧ = 1/kᵧ + m/kₓ. Tỉ phần của một màng là trở đã quy đổi của nó chia tổng hai trở.",
    "Quy hai trở về cùng động lực, đơn vị và diện tích. Nếu làm trên cơ sở lỏng thì 1/Kₓ = 1/kₓ + 1/(mkᵧ).",
    "Màng có trở quy đổi lớn hơn gây sụt động lực lớn hơn. Giảm cùng một tỉ lệ ở trở lớn sẽ cho lợi nhiều hơn.",
    "Hệ số lớn tương ứng với trở nhỏ trên cùng cơ sở. So hai trị số k khác cơ sở trực tiếp dễ chọn nhầm."
   ],
   [
    "Tổng trở lực theo y được tính thế nào?",
    "Cộng 1/kᵧ và m/kₓ trên cùng cơ sở. Nghịch đảo của tổng mới là hệ số tổng.",
    "Hai màng nối tiếp, các trở lực đã quy về cơ sở khí y. Không có phản ứng hoặc tích lũy ở mặt.",
    "Tổng trở lực theo y = u + v, với u là trở lực màng khí (m²·s/mol), v là trở lực màng lỏng đã quy đổi (m²·s/mol). Với đúng các đơn vị trên, kết quả được đọc theo m²·s/mol.",
    "Tăng một số hạng trong khi giữ số kia làm tổng tăng."
   ],
   [
    "Phần trở lực lỏng đã quy đổi được tính thế nào?",
    "Trở lực của màng lỏng trên cơ sở khí bằng tỷ phần nhân tổng; nó khác 1/kₓ nếu độ dốc cân bằng khác 1.",
    "Trong thí nghiệm hai màng, đã xác định tỷ phần trở lực lỏng trên cơ sở khí từ số đo độc lập.",
    "Phần trở lực lỏng đã quy đổi = u × v, với u là tổng trở lực trên cơ sở khí (m²·s/mol), v là tỷ phần trở lực thuộc màng lỏng (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo m²·s/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Khi đổi giữa phần mol và áp suất, hệ số đổi theo ra sao?",
    "Với khí lý tưởng, pₐ = yₐP. Nếu viết p* = H·Cₐ, giá trị cân bằng theo nồng độ là Cₐ* = pₐ/H. Tổng lưu lượng cần tách mol A và mol khí trơ; Y = y/(1−y).",
    "Áp suất tổng phải tuyệt đối; H phải đúng quy ước, đơn vị và nhiệt độ. Hai thành phần đang so quy về cùng pha.",
    "Ở P cố định, Δp = PΔy. Để cùng dòng, kᵧ = Pkₚ khi kₚ và Δp dùng cùng đơn vị áp suất.",
    "Một hệ số tính trên Pa phải nhân chênh lệch theo Pa; bỏ phép đổi kPa sẽ làm sai một nghìn lần."
   ],
   [
    "Mật độ dòng A được tính thế nào?",
    "Dùng Kₚ với chênh áp, không ghép Kₚ với trực tiếp chênh phần mol.",
    "Hệ khí–lỏng dùng động lực áp suất ở phía khí, đo pₐ và p* tại cùng tiết diện.",
    "Mật độ dòng A = u × v, với u là hệ số tổng theo áp suất Kₚ (mmol/(m²·s·kPa)), v là hiệu áp suất riêng phần pₐ − p* (kPa). Với đúng các đơn vị trên, kết quả được đọc theo mmol/(m²·s).",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Hệ số tổng Kₚ được tính thế nào?",
    "Vì Δp = PΔy nên Kₚ = Kᵧ/P khi quy cùng diện tích và cùng dòng.",
    "Khí lý tưởng ở áp suất tổng cố định. Cùng mật độ dòng có thể biểu diễn bằng KᵧΔy hay KₚΔp.",
    "Hệ số tổng Kₚ = u ÷ v, với u là hệ số tổng Kᵧ (mmol/(m²·s)), v là áp suất tổng tuyệt đối P (kPa). Với đúng các đơn vị trên, kết quả được đọc theo mmol/(m²·s·kPa).",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Đường cân bằng cong thì chọn độ dốc và động lực ở đâu?",
    "Giá trị y*(x) cho tung độ cân bằng; độ dốc cục bộ dy*/dx cho biết tung độ đó nhạy với x ra sao.",
    "Với dữ liệu rời rạc, nội suy trong khoảng và lấy hiệu hữu hạn phù hợp. Dây cung chỉ thay được tiếp tuyến khi khoảng đủ hẹp.",
    "Khi độ cong đáng kể, tra y* cho từng x dọc thiết bị. Dùng nhầm y*/x làm độ dốc có thể làm sai trở quy đổi.",
    "Đường vận hành cho trạng thái dòng thực, đường cân bằng cho trạng thái giả định liên hợp."
   ],
   [
    "Độ dốc dây cung được tính thế nào?",
    "Ghép đúng hai cặp x,y*. Dùng Δy*/Δx cho cả khoảng, khác đạo hàm tại một điểm.",
    "Với đường cân bằng cong, lấy độ dốc dây cung giữa hai điểm đã đo trên cùng nhánh.",
    "Độ dốc dây cung = u ÷ v, với u là chênh phần mol hơi giữa hai điểm cân bằng (mol/mol), v là chênh phần mol lỏng tương ứng (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Độ tăng dự kiến của y* được tính thế nào?",
    "Tuyến tính hóa cục bộ cho Δy* ≈ m'Δx. Khi đổi khoảng lớn cần đọc lại đường cong.",
    "Ở một khoảng nồng độ hẹp, thay đường cong bằng tiếp tuyến tại điểm làm việc, bậc hai bỏ qua.",
    "Độ tăng dự kiến của y* = u × v, với u là độ dốc tiếp tuyến m' (không thứ nguyên), v là độ tăng nhỏ của phần mol lỏng (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ]
  ]
 },
 "K3": {
  "name": "Thiết bị truyền khối",
  "lead": "Dùng vận tốc khí cho phép để tìm tiết diện ngang tháp, rồi kiểm lại mức tải sau khi chọn đường kính.",
  "href": "index.html#K3/doc-dang",
  "parts": [
   {
    "name": "Đường kính từ lưu lượng thể tích và vận tốc ngập",
    "href": "index.html#K3/doc-dang/1",
    "ex": "Đổi lưu lượng khí thực thành vận tốc qua đúng tiết diện.",
    "page": 486,
    "given": [
     [
      "1,50 m/s",
      "area",
      "u · vận tốc thiết kế tính theo tiết diện tròn thân tháp"
     ]
    ],
    "diagram": "mk-trays"
   },
   {
    "name": "Áp suất, phần vận tốc ngập và dải vận hành",
    "href": "index.html#K3/doc-dang/2",
    "ex": "Kiểm vận hành ở cả tải thấp và tải cao trên đúng cơ sở.",
    "page": 506,
    "given": [
     [
      "75%",
      "area",
      "Tỉ lệ vận tốc ngập tối đa được dùng khi chọn vận tốc qua tiết diện"
     ]
    ],
    "diagram": "mk-trays"
   },
   {
    "name": "Chiều cao lớp đệm từ HTU và NTU cùng cơ sở",
    "href": "index.html#K3/doc-dang/3",
    "ex": "Ghép đúng cặp HTU–NTU để tính chiều cao vùng đệm.",
    "page": 529,
    "given": [
     [
      "125 m²/m³",
      "bed",
      "a · diện tích tiếp xúc riêng trên một đơn vị thể tích lớp đệm"
     ]
    ],
    "diagram": "mk-pack"
   },
   {
    "name": "HETP và chiều cao đệm tương đương bậc cân bằng",
    "href": "index.html#K3/doc-dang/4",
    "ex": "Đổi giữa số bậc tương đương và chiều cao đệm.",
    "page": 548,
    "given": [
     [
      "HETP = 0,45 m",
      "bed",
      "HETP · chiều cao đệm tương đương một bậc lý tưởng"
     ]
    ],
    "diagram": "mk-pack"
   },
   {
    "name": "Mâm lý thuyết, số mâm lắp và chiều cao",
    "href": "index.html#K3/doc-dang/5",
    "ex": "Đếm bậc trên cả dãy và quy đổi sang số mâm thực.",
    "page": 567,
    "given": [
     [
      "y₁ = 0,00200",
      "all",
      "y₁ · thành phần khí ra đầu trên; điểm bắt đầu khi đếm dãy bậc"
     ]
    ],
    "diagram": "mk-trays"
   },
   {
    "name": "Hiệu suất Murphree của mâm và hiệu suất toàn tháp",
    "href": "index.html#K3/doc-dang/6",
    "ex": "Chọn ba giá trị cùng mâm trước khi tính hiệu suất Murphree.",
    "page": 588,
    "given": [
     [
      "y_n = 0,080",
      "tray",
      "yₙ · phần mol trong khí rời mâm n"
     ]
    ],
    "diagram": "mk-trays"
   }
  ],
  "cards": [
   [
    "Từ lưu lượng khí đến đường kính tháp cần phân biệt mặt cắt nào?",
    "Tiết diện cần cho khí là Q thực/u thiết kế. Với mặt cắt tròn D = √(4A/π). Lưu lượng thể tích thay đổi theo nhiệt độ và áp suất.",
    "Dùng cùng điều kiện vận hành, và cùng định nghĩa diện tích với vận tốc. Với mâm có ống chảy chuyền, diện tích hoạt động chỉ là một phần diện tích tháp.",
    "Nếu u cố định, tăng đôi Q làm đường kính tăng √2 lần. Khi giữ Q, vận tốc tỉ lệ nghịch D².",
    "Vận tốc lỗ, vận tốc theo diện tích hoạt động và vận tốc bề mặt toàn tháp không dùng chung một tiết diện."
   ],
   [
    "Tiết diện yêu cầu được tính thế nào?",
    "Vận tốc bề mặt bằng lưu lượng thể tích chia tiết diện rỗng của cả cột.",
    "Tháp tròn có bề mặt tiết diện tự do quy ước bằng tiết diện tháp. Dùng lưu lượng khí ở điều kiện vận hành.",
    "Tiết diện yêu cầu = u ÷ v, với u là lưu lượng thể tích khí (m³/s), v là vận tốc khí bề mặt thiết kế (m/s). Với đúng các đơn vị trên, kết quả được đọc theo m².",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Vận tốc thiết kế được tính thế nào?",
    "Lấy tỷ phần thiết kế nhân vận tốc ngập; chưa dùng tiết diện lỗ mâm để thực hiện bước này.",
    "Chọn vận tốc thiết kế theo một phần của vận tốc ngập ở đúng điều kiện khí–lỏng.",
    "Vận tốc thiết kế = u × v, với u là vận tốc ngập (m/s), v là phần vận tốc ngập được phép (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo m/s.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Khi nào ngập, rò lỏng hoặc thiếu tưới quyết định khả năng vận hành?",
    "Khi tăng tải khí, lực cản lên lỏng tăng; lỏng dồn lại và sụt áp tăng mạnh gần ngập. Ở tải khí quá thấp trên mâm lỗ, lỏng có thể rơi qua lỗ.",
    "Chọn u là một phần vận tốc ngập ở điều kiện làm việc; kiểm cả sụt áp, phân phối lỏng, vùng tiếp xúc ướt và thời gian lưu lỏng V/Q.",
    "Chênh áp trên mỗi mét nhân chiều cao lớp cho sụt áp lớp đệm. Thiếu tưới làm diện tích hữu hiệu nhỏ hơn diện tích hình học; van nâng hạ thay đổi diện tích lỗ khi tải biến động.",
    "Lỏng ứ khi tăng khí và lỏng rò khi giảm khí là hai dấu hiệu khác nhau."
   ],
   [
    "Lưu lượng khí thực tại tháp được tính thế nào?",
    "Q = ṅRT/P. Áp suất dư phải đổi sang tuyệt đối trước.",
    "Trong mỗi lần quy đổi cho một dòng khí lý tưởng, lưu lượng mol và nhiệt độ giữ nguyên nên QP = ṅRT. Hai chế độ vận hành có thể có lưu lượng mol hoặc nhiệt độ khác nhau.",
    "Lưu lượng khí thực tại tháp = u ÷ v, với u là tích Q·P tại nhiệt độ xét (m³·bar/s), v là áp suất tuyệt đối tại tháp (bar). Với đúng các đơn vị trên, kết quả được đọc theo m³/s.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Tỷ phần tải so với ngập được tính thế nào?",
    "Lấy vận tốc thực chia vận tốc ngập; ngưỡng ngập có thể thay đổi khi tải lỏng hoặc tính chất khí đổi.",
    "So hai điểm vận hành với tỷ số tải so với ngập xác định từ cùng điều kiện đo.",
    "Tỷ phần tải so với ngập = u ÷ v, với u là vận tốc bề mặt thực (m/s), v là vận tốc ngập ở điểm vận hành (m/s). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Khi nào được nhân HTU với NTU?",
    "NTU biểu diễn yêu cầu tách bằng tích phân biến thiên thành phần chia động lực; HTU là chiều cao cho một đơn vị truyền. Z = H_OG N_OG theo cơ sở khí.",
    "Phải ghép H và N trên cùng cơ sở khí hoặc lỏng, cùng quy ước thành phần, tải vận hành đã dùng khi tính H.",
    "Cùng N, H nhỏ hơn nghĩa là cần lớp tiếp xúc ngắn hơn. Với H cố định, yêu cầu tách tăng làm Z tăng theo N.",
    "Phân biệt chiều cao đệm có tiếp xúc và phần rỗng dành cho phụ kiện."
   ],
   [
    "Chiều cao lớp đệm Z được tính thế nào?",
    "Z = HOG·NOG; số đơn vị truyền khối không phải số mâm nguyên.",
    "Lớp đệm có HOG xem như không đổi, động lực và NTU cùng quy về khí.",
    "Chiều cao lớp đệm Z = u × v, với u là chiều cao đơn vị truyền khối HOG (m), v là số đơn vị truyền khối NOG (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Chiều cao một NTU theo khí được tính thế nào?",
    "Chia chiều cao lớp đệm thực sự tiếp xúc cho NTU cùng cơ sở, không tính phần trống trên đỉnh.",
    "Đo chiều cao lớp đệm đang hoạt động và số đơn vị truyền khối từ cân bằng cùng cơ sở.",
    "Chiều cao một NTU theo khí = u ÷ v, với u là chiều cao vùng đệm ướt (m), v là số NTU theo pha khí (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "HETP có đo cùng đại lượng với HTU không?",
    "HETP = chiều cao đệm hữu hiệu chia số bậc cân bằng tương đương. Đại lượng này liên hệ chiều cao đệm với hiệu quả của các bậc lý tưởng.",
    "Dữ liệu HETP dùng lại khi hệ vật chất, loại đệm, tải khí và lỏng tương thích với thí nghiệm.",
    "Số bậc tương đương của một lớp đệm có thể là số lẻ. Bỏ sót một phần chiều cao hữu hiệu trong khi đếm đủ hiệu quả tách sẽ làm HETP bị tính thấp.",
    "Không nhân HETP với NTU chỉ vì HETP và HTU cùng có đơn vị chiều dài."
   ],
   [
    "Chiều cao đệm làm việc được tính thế nào?",
    "HETP nhân số bậc cân bằng tương đương cho chiều cao làm việc; phần phân phối lỏng cộng riêng.",
    "Đã xác định HETP thực nghiệm của đúng loại đệm và chế độ đang xét.",
    "Chiều cao đệm làm việc = u × v, với u là HETP (m/bậc), v là số bậc lý thuyết tương đương yêu cầu (bậc). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "HETP đo được được tính thế nào?",
    "Mẫu số là số bậc tương đương về mức tách, không phải số đơn vị truyền khối NOG.",
    "Phép hiệu chuẩn một đoạn đệm dùng chiều cao thực và số bậc tách tương đương đã suy từ số đo.",
    "HETP đo được = u ÷ v, với u là chiều cao đệm thử (m), v là số bậc cân bằng tương đương (bậc). Với đúng các đơn vị trên, kết quả được đọc theo m/bậc.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Từ số bậc cần thiết tới chiều cao vỏ tháp có mấy lần đổi?",
    "Số mâm thực tối thiểu bằng số nguyên làm tròn lên của N lý thuyết chia hiệu suất chung. n mâm tạo n−1 khoảng tâm–tâm.",
    "Kiểm quy ước về bình ngưng, nồi đun và các bậc bên ngoài. Khoảng cách tâm–tâm chỉ áp dụng cho số mâm thực sự lắp trong đoạn.",
    "Chiều cao chế tạo còn có khoảng chừa ở đỉnh, đáy và các phụ kiện đã nêu. Với phương trình Kremser hấp thu tuyến tính, chọn số bậc nguyên nhỏ nhất cho lượng A còn lại đạt chuẩn trước khi đổi qua hiệu suất.",
    "Đặt n dấu chấm trên giấy và đếm số khoảng ở giữa."
   ],
   [
    "Chiều cao từ mâm đầu đến mâm cuối được tính thế nào?",
    "Với n mâm có n−1 khoảng mâm; nhân số khoảng với khoảng cách tâm–tâm.",
    "Khoảng giữa mâm đầu và mâm cuối gồm những khoảng cách đều. Không kể khoảng trống đỉnh và đáy.",
    "Chiều cao từ mâm đầu đến mâm cuối = u × v, với u là số khoảng giữa các mâm (khoảng), v là bước mâm (m/khoảng). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Số bậc lý thuyết tương đương được tính thế nào?",
    "Hiệu suất chung bằng số mâm lý thuyết chia số mâm thực. Không gộp nồi đun cân bằng vào số mâm lắp.",
    "Tính số bậc cân bằng mà đoạn mâm thực đang cung cấp theo hiệu suất chung trên chính đoạn mâm đó.",
    "Số bậc lý thuyết tương đương = u × v, với u là số mâm lắp trong đoạn (mâm), v là hiệu suất chung của mâm (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo bậc.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Hiệu suất Murphree so hai mức thay đổi nào?",
    "Trên một mâm, E_MV = (y_ra−y_vào)/(y*−y_vào), trong đó y* cân bằng với lỏng rời chính mâm đó.",
    "Phải dùng cùng mâm, cùng hệ số cân bằng và biết y_vào, y_ra. Khi y* = y_vào, phép chia không xác định.",
    "Hiệu suất đo mức tiếp cận biến đổi lý tưởng của hơi. Một hiệu suất mâm không tự cho hiệu suất chung toàn tháp.",
    "Cả hai hiệu ở tử và mẫu đều bắt đầu từ cùng y_vào."
   ],
   [
    "Hiệu suất Murphree phía khí được tính thế nào?",
    "E_MV = (y_ra − y_vào)/(y* − y_vào), mọi thành phần thuộc đúng mâm.",
    "Một mâm có mức tăng y thực và mức tăng tối đa nếu hơi ra cân bằng với lỏng rời mâm. Cả hai mức tăng cùng chiều.",
    "Hiệu suất Murphree phía khí = u ÷ v, với u là độ tăng y thực (mol/mol), v là độ tăng y tối đa (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Độ tăng y thực của hơi được tính thế nào?",
    "Lấy hiệu suất nhân chênh thành phần tối đa. Đây là độ tăng, chưa cộng y ở cửa hơi vào.",
    "Đã đo hiệu suất Murphree phía hơi cho một mâm. Tính phần chênh lệch cân bằng mâm này thật sự khai thác.",
    "Độ tăng y thực của hơi = u × v, với u là hiệu suất Murphree (không thứ nguyên), v là độ tăng y ở mức cân bằng với lỏng ra (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Từ lượng còn trong khí đến số mâm hấp thu thực?",
    "Trong dãy bậc lý tưởng với dung môi sạch, phần A còn trong khí bằng (A−1)/(A^(n+1)−1), A=Lₛ/(mGₛ). A=1 cho giới hạn 1/(n+1).",
    "Cân bằng tuyến tính, chất mang không đổi. Dùng n là bậc cân bằng trước khi đổi qua hiệu suất chung.",
    "Thử n nguyên và chọn n nhỏ nhất cho tỷ phần còn dưới mức cho phép. Mâm lắp lấy tròn lên của n/E_o.",
    "Hiệu suất mâm không nhân vào A. Nếu đã cho công thức theo S của quá trình nhả, phải chọn đúng pha so sánh."
   ]
  ]
 },
 "K4": {
  "name": "Hấp thu và nhả hấp thu",
  "lead": "Ghép khí và lỏng ở cùng đầu tháp trước khi tính động lực, số đơn vị truyền khối và chiều cao đệm.",
  "href": "index.html#K4/doc-dang",
  "parts": [
   {
    "name": "Đổi thành phần và cân bằng chất tan",
    "href": "index.html#K4/doc-dang/1",
    "ex": "Gắn đúng thành phần vào hai cửa khí và chọn được khí trơ làm mốc.",
    "page": 705,
    "given": [
     [
      "0,0800",
      "bottom",
      "y vào = 8,00% · phần mol NH₃ trong khí vào đáy"
     ],
     [
      "0,0125",
      "top",
      "y ra = 1,25% · phần mol NH₃ trong khí ra đỉnh"
     ]
    ],
    "diagram": "mk-column"
   },
   {
    "name": "Chọn lượng dung môi và tìm điểm nghẽn",
    "href": "index.html#K4/doc-dang/2",
    "ex": "Định vị pinch rồi tách lưu lượng dung môi cực tiểu khỏi lưu lượng vận hành.",
    "page": 723,
    "given": [
     [
      "Yvào = 0,0869565",
      "bottom",
      "Y vào · tỉ số mol chất tan trên khí trơ ở đáy"
     ],
     [
      "Yra = 0,0126582",
      "top",
      "Y ra · tỉ số mol chất tan trên khí trơ ở đỉnh"
     ]
    ],
    "diagram": "mk-column"
   },
   {
    "name": "Tháp mâm và hệ số hấp thu",
    "href": "index.html#K4/doc-dang/3",
    "ex": "Nhận cặp dòng ra cân bằng của một mâm và kiểm giả thiết trước khi đếm bậc.",
    "page": 742,
    "given": [
     [
      "85%",
      "all",
      "Phần NH₃ phải thu hồi qua cả dãy mâm"
     ]
    ],
    "diagram": "mk-trays"
   },
   {
    "name": "Tính chiều cao đệm khi hai đường thẳng",
    "href": "index.html#K4/doc-dang/4",
    "ex": "Đặt hai thành phần cùng cao độ rồi tính động lực tổng ở lát cắt.",
    "page": 761,
    "given": [
     [
      "98%",
      "whole",
      "Mục tiêu thu hồi CO₂ qua toàn tháp"
     ]
    ],
    "diagram": "mk-column"
   },
   {
    "name": "Tính chiều cao đệm từ đường cân bằng cong",
    "href": "index.html#K4/doc-dang/5",
    "ex": "Tìm đoạn gần pinch từ bảng động lực thay vì chỉ kiểm hai đầu.",
    "page": 781,
    "given": [
     [
      "X = 0,020",
      "bottom",
      "X ra · tỉ số mol của lỏng rời đáy tháp"
     ]
    ],
    "diagram": "mk-column"
   },
   {
    "name": "Tính ngược lưu lượng và so mâm với đệm",
    "href": "index.html#K4/doc-dang/6",
    "ex": "Đổi lưu lượng bơm về đúng cơ sở rồi kiểm tải khí xử lý được.",
    "page": 800,
    "given": [
     [
      "8 m³/h",
      "top",
      "Lưu lượng thể tích nước sạch cấp từ đỉnh"
     ]
    ],
    "diagram": "mk-column"
   }
  ],
  "cards": [
   [
    "Cân bằng chất tan qua tháp theo cơ sở nào?",
    "Gₛ là lưu lượng khí trơ, Lₛ là lưu lượng dung môi tinh. Y = y/(1−y) và X = x/(1−x) là tỉ số mol trên chất mang. Khi hấp thu, Gₛ(Y_vào−Y_ra) = Lₛ(X_ra−X_vào).",
    "Dung môi không bay hơi, khí trơ không tan và không có tích lũy. Ở đỉnh ghép khí ra với lỏng vào; ở đáy ghép khí vào với lỏng ra.",
    "Đường vận hành trên trục X,Y có độ dốc Lₛ/Gₛ. Ở cùng mức thu hồi, tăng Lₛ làm mức tăng X nhỏ đi. Khi có nhánh đi vòng, cộng lượng A của các nhánh trên cùng cơ sở khí trơ.",
    "Nếu đề cho lưu lượng khí tổng và Y, khí trơ bằng tổng chia cho 1+Y. Nếu A phản ứng với B trong lỏng, dùng thêm tỉ lượng và phần B đã phản ứng."
   ],
   [
    "Lượng A được hấp thu được tính thế nào?",
    "Ở mỗi đầu, lưu lượng A bằng GₛY. Hiệu hai dòng bằng lượng đi vào pha lỏng.",
    "Hấp thu A từ khí mang trơ không tan. Dùng tỉ số mol Y trên một mol khí trơ; Gₛ giữ nguyên suốt tháp.",
    "Lượng A được hấp thu = u × v, với u là lưu lượng khí trơ Gₛ (kmol/h), v là mức giảm Y qua tháp (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Mức tăng X được tính thế nào?",
    "Cân bằng trên dung môi tinh cho X_ra − X_vào bằng lượng A hấp thu chia Lₛ.",
    "Dung môi không bay hơi. X là số mol A trên mỗi mol dung môi và Lₛ là lưu lượng dung môi tinh.",
    "Mức tăng X = u ÷ v, với u là lượng A chuyển vào pha lỏng (kmol/h), v là lưu lượng dung môi tinh Lₛ (kmol/h). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Vì sao giảm dung môi đến mức tối thiểu làm tháp khó tách?",
    "Ở điểm nghẽn, đường vận hành chạm đường cân bằng và động lực tại đó tiến tới 0. Với nghẽn đáy, lấy Y khí vào để tra X lỏng giàu giới hạn.",
    "Chỉ đặt nghẽn ở đáy nếu đề hoặc hình học đường cân bằng cho phép. Cân bằng cong có thể có tiếp điểm bên trong. Cố định mục tiêu Y_ra và X_vào khi tìm Lₛ,min.",
    "Ở đúng giới hạn, thiết bị lý tưởng cần vô số bậc hoặc chiều cao vô hạn. Dung môi đã mang A còn ít sức chứa hơn. Làm mát một hệ hấp thu tỏa nhiệt thường hạ p* và tăng động lực; dung môi ít bay hơi giúp giảm thất thoát.",
    "Kiểm dấu của động lực cả ở đỉnh, đáy và giữa tháp khi đường cong mạnh."
   ],
   [
    "Lưu lượng dung môi tối thiểu được tính thế nào?",
    "Ở giới hạn tháp vô hạn, khả năng nhận A trên một mol dung môi đạt chênh tải cân bằng ở đáy.",
    "Đường cân bằng thẳng và điểm nghẽn ở đáy. X* là tải lỏng cân bằng với khí vào, X₀ là tải lỏng vào.",
    "Lưu lượng dung môi tối thiểu = u ÷ v, với u là lượng A cần lấy khỏi khí (kmol/h), v là sức chứa giới hạn X* − X₀ (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Lưu lượng vận hành được tính thế nào?",
    "Hệ số dự trữ nhân với lượng tối thiểu. Ở lượng tối thiểu, một vùng tháp tiến đến hết động lực.",
    "Chọn dung môi ở một bội số lưu lượng tối thiểu cho một mức tách khí đã định.",
    "Lưu lượng vận hành = u × v, với u là lưu lượng dung môi tối thiểu (kmol/h), v là hệ số dự trữ trên tối thiểu (lần). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Khi nào đếm bậc bằng hệ số hấp thu hoặc nhả?",
    "Một bậc lý tưởng cho hai dòng ra cân bằng tại cùng mâm. Hệ số hấp thu A = Lₛ/(mGₛ), hệ số nhả S = mGₛ/Lₛ trên hệ tọa độ tỉ số mol và cân bằng tuyến tính.",
    "Kremser cần hệ số góc cân bằng và các lưu lượng chất mang gần không đổi. Dùng công thức hấp thu hoặc nhả đúng điều kiện dòng vào.",
    "Với dung môi sạch, phần A trong khí còn lại sau n bậc là (A−1)/(A^(n+1)−1); khi A=1 dùng giới hạn 1/(n+1). Với khí nhả sạch, áp dụng biểu thức tương tự theo S cho phần còn trong lỏng.",
    "Làm tròn số bậc lý tưởng lên nếu cần đạt ít nhất một tiêu chuẩn. Khi hạ áp ở y cố định, pₐ thực giảm, thuận chiều nhả nếu p* của lỏng giữ nguyên."
   ],
   [
    "Hệ số hấp thu A được tính thế nào?",
    "A bằng L chia mG. Với cùng đường cân bằng và cùng số bậc, tăng L/G làm A lớn hơn và thường tăng lượng chất tan được hấp thu. Việc tăng L/G chỉ đổi đường vận hành.",
    "Tháp mâm dùng khí và lỏng loãng, lưu lượng gần như hằng; y* = mx.",
    "Hệ số hấp thu A = u ÷ v, với u là tỉ số lưu lượng mol L/G (mol/mol), v là độ dốc cân bằng m (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Phần mol A trong khí ra được tính thế nào?",
    "Cân bằng A kết hợp y_ra = mx_ra cho y_ra = y_vào chia (1 + A).",
    "Một mâm lý tưởng nhận khí và dung môi sạch. Hỗn hợp loãng và đường cân bằng thẳng.",
    "Phần mol A trong khí ra = u ÷ (1 + v), với u là phần mol A trong khí vào (mol/mol), v là hệ số hấp thu A (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng tử làm kết quả tăng; tăng số hạng ở mẫu làm kết quả giảm."
   ],
   [
    "Khi nào dùng được động lực trung bình logarit?",
    "Trong hấp thu, động lực khí là ΔY = Y−Y*(X) ở cùng tiết diện. N_OG là tích phân dY/ΔY. Khi ΔY biến thiên tuyến tính theo Y, dùng hiệu Y giữa hai đầu chia ΔY trung bình logarit.",
    "Hai động lực đầu cùng dấu theo chiều đã chọn. Khi hai động lực bằng nhau, giới hạn trung bình logarit chính là trị số chung.",
    "Nếu một đầu có động lực âm hoặc bằng 0, kiểm lại cách ghép dòng và tính khả thi trước khi thay vào logarit. Z hữu hiệu bằng H_OG nhân N_OG.",
    "Ghép lỏng vào với khí ra ở đỉnh, lỏng ra với khí vào ở đáy."
   ],
   [
    "Chiều cao lớp đệm được tính thế nào?",
    "Z = H_OG nhân N_OG. Hai đại lượng phải cùng cơ sở động lực.",
    "Đệm làm việc với động lực được quy về pha khí. Dùng hệ số truyền tổng thể theo thể tích và diện tích tiết diện đồng nhất.",
    "Chiều cao lớp đệm = u × v, với u là chiều cao một đơn vị truyền tổng pha khí (m), v là số đơn vị truyền tổng pha khí (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Số đơn vị truyền theo khí được tính thế nào?",
    "Tích phân dy/(y − y*) bằng chênh y toàn đoạn chia cho động lực trung bình logarit khi quan hệ tuyến tính.",
    "Hai đường vận hành và cân bằng thẳng trên đoạn xét. Đã tính động lực trung bình logarit ở hai đầu theo cùng cơ sở y.",
    "Số đơn vị truyền theo khí = u ÷ v, với u là chênh y của dòng khí (mol/mol), v là động lực trung bình logarit (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Động lực cong hoặc gần điểm nghẽn thì lấy tích phân ra sao?",
    "Tại từng Y, đọc X thật trên đường vận hành rồi suy Y* từ đường cân bằng. Tích phân N_OG bằng diện tích dưới đồ thị 1/(Y−Y*) theo Y.",
    "Dùng lưới dày hơn ở nơi động lực nhỏ hoặc biến đổi nhanh. Mỗi cặp Y, X phải thuộc cùng vị trí; các hệ số HTU/NTU phải cùng cơ sở.",
    "Động lực nhỏ làm số nghịch đảo rất lớn. Một vùng hẹp gần nghẽn cũng có thể chi phối chiều cao yêu cầu.",
    "Dùng đường cân bằng để tìm cả X và Y* từ cùng Y sẽ buộc động lực về 0 một cách giả tạo."
   ],
   [
    "Phần đóng góp vào N_OG được tính thế nào?",
    "Lấy độ rộng khoảng nhân trung bình các nghịch đảo động lực tại hai đầu. Tính từng khoảng trước khi cộng.",
    "Trên một khoảng nhỏ của đường cân bằng cong, dùng quy tắc hình thang cho tích phân tính N_OG.",
    "Phần đóng góp vào N_OG = u × v, với u là độ rộng khoảng theo y (mol/mol), v là giá trị trung bình hai đầu của 1/(y − y*) (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Động lực hấp thu theo khí được tính thế nào?",
    "Hai tung độ so sánh ở cùng x. Hiệu dương cho hướng A rời pha khí.",
    "Chọn một điểm trên đường vận hành. Tra y* từ đúng x của điểm đó trên đường cân bằng cong.",
    "Động lực hấp thu theo khí = u − v, với u là y của dòng khí (mol/mol), v là y* đọc từ đồ thị (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng số bị trừ làm hiệu tăng; tăng số trừ làm hiệu giảm."
   ],
   [
    "Nên so tháp mâm với tháp đệm ở cùng điều kiện nào?",
    "So cùng mức tách và lưu lượng. Đệm tính Z = HTU × NTU hoặc HETP × số bậc tương đương. Mâm tính số mâm thực rồi dùng khoảng cách mâm.",
    "Kiểm riêng giới hạn ngập, chênh áp và chiều cao phụ kiện. Một thông số truyền chất không đủ đặc trưng cả thủy lực.",
    "Một phương án khớp cân bằng chất tan vẫn có thể thiếu chiều cao tiếp xúc hoặc sụt áp vượt mức. N_OG thường khác số bậc cân bằng.",
    "Ghi rõ chiều cao đang tính là lớp tiếp xúc hay cả thân thiết bị."
   ],
   [
    "Số đơn vị truyền khả dụng được tính thế nào?",
    "Từ Z = H_OG·N_OG, chiều cao hữu ích chỉ gồm phần đệm thực sự tiếp xúc hai pha.",
    "Một tháp đệm đang vận hành với H_OG coi như không đổi trong đoạn khảo sát.",
    "Số đơn vị truyền khả dụng = u ÷ v, với u là chiều cao lớp đệm hữu ích (m), v là H_OG (m). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Chiều cao đệm dự kiến được tính thế nào?",
    "HETP nối số bậc cân bằng với chiều cao đệm cho đúng hệ và chế độ thủy lực đang xét.",
    "Cùng mức tách và hệ dung môi, đem số bậc lý thuyết đối chiếu với số liệu HETP của loại đệm.",
    "Chiều cao đệm dự kiến = u × v, với u là số bậc lý thuyết tương đương (bậc), v là chiều cao tương đương một bậc HETP (m/bậc). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Khi hấp thu sinh nhiệt hoặc tiêu hao thuốc thử, tính tải phụ thế nào?",
    "Trước hết tính lượng A chuyển từ khí vào lỏng. Nhân với nhiệt hấp thu trên mỗi mol để được tải nhiệt. Nếu A phản ứng, nhân số mol A với tỷ lệ mol B/A phải tiêu hao.",
    "Tính trên lượng A thực sự được giữ. Công suất kW dùng kJ/s. Khi chỉ một phần B cấp vào phản ứng, lấy số mol B cần phản ứng chia hiệu suất sử dụng.",
    "Nếu biết giới hạn phát thải, mức thu hồi tối thiểu bằng một trừ lượng A được phép ra chia lượng A vào trong cùng khoảng thời gian.",
    "Phân biệt kg, mol và đơn vị thời gian giữa dữ kiện tải và hằng số."
   ]
  ]
 },
 "K5": {
  "name": "Cân bằng lỏng – hơi và chưng đơn",
  "lead": "Đọc x của lỏng và y của hơi tại cùng trạng thái cân bằng, rồi dùng thành phần dòng cấp để chia hai pha.",
  "href": "index.html#K5/doc-dang",
  "parts": [
   {
    "name": "Điểm sôi và điểm sương của hỗn hợp lý tưởng",
    "href": "index.html#K5/doc-dang/1",
    "ex": "Phân biệt bài bọt đầu từ lỏng với bài giọt đầu từ hơi.",
    "page": 919,
    "given": [
     [
      "x(benzen) = 0,300",
      "x",
      "x · thành phần benzen trong mẫu lỏng để tìm bọt đầu tiên"
     ],
     [
      "y(benzen) = 0,400",
      "y",
      "y · thành phần benzen trong mẫu hơi để tìm giọt đầu tiên"
     ]
    ],
    "diagram": "mk-equi"
   },
   {
    "name": "Lập và nội suy bảng cân bằng hơi–lỏng",
    "href": "index.html#K5/doc-dang/2",
    "ex": "Tra đúng trục, hai hàng kẹp và cơ sở biểu diễn thành phần.",
    "page": 939,
    "given": [
     [
      "101,3 kPa",
      "pair",
      "P · áp suất để ghép hai trạng thái hơi và lỏng cân bằng"
     ]
    ],
    "diagram": "mk-equi"
   },
   {
    "name": "Độ bay hơi tương đối và giới hạn làm giàu",
    "href": "index.html#K5/doc-dang/3",
    "ex": "Tính độ bay hơi tương đối từ một cặp pha cân bằng.",
    "page": 961,
    "given": [
     [
      "0,300",
      "x",
      "x · phần mol ancol đã cho trong lỏng"
     ]
    ],
    "diagram": "mk-equi"
   },
   {
    "name": "Quy tắc đòn bẩy và chuyển cơ sở khối lượng",
    "href": "index.html#K5/doc-dang/4",
    "ex": "Áp quy tắc đòn bẩy và kiểm phần pha nằm trong giới hạn vật lý.",
    "page": 981,
    "given": [
     [
      "x = 0,250",
      "liquid",
      "x · phần mol A trong lỏng ra"
     ],
     [
      "y = 0,700",
      "vapor",
      "y · phần mol A trong hơi ra"
     ]
    ],
    "diagram": "mk-flash"
   },
   {
    "name": "Giải đồng thời cân bằng pha và cân bằng vật chất",
    "href": "index.html#K5/doc-dang/5",
    "ex": "Cộng lượng cấu tử từng dòng trước khi tính thành phần chung.",
    "page": 998,
    "given": [
     [
      "100 kmol",
      "feed",
      "V vào · lượng hơi bão hòa trước tiếp xúc"
     ],
     [
      "110 kmol",
      "feed",
      "L vào · lượng lỏng bão hòa trước tiếp xúc"
     ]
    ],
    "diagram": "mk-contact"
   },
   {
    "name": "Cân bằng enthalpy và lượng nhiệt của bình flash",
    "href": "index.html#K5/doc-dang/6",
    "ex": "Đọc đúng entanpi từng dòng trước khi lập cân bằng năng lượng bình flash.",
    "page": 1020,
    "given": [
     [
      "F = 200 kmol/h",
      "feed",
      "F · lưu lượng mol nhập liệu đi qua biên bình"
     ]
    ],
    "diagram": "mk-flash"
   }
  ],
  "cards": [
   [
    "Điểm sôi và điểm sương khác nhau ở pha nào đã biết?",
    "Ở điểm sôi biết thành phần lỏng x; P_sôi = ΣxᵢPᵢ^sat. Ở điểm sương biết thành phần hơi y; 1/P_sương = Σ(yᵢ/Pᵢ^sat). Với khí và dung dịch lý tưởng, yᵢP = xᵢPᵢ^sat.",
    "Dùng áp suất hơi bão hòa tại đúng nhiệt độ và cùng đơn vị áp suất. Với hai lỏng hầu như không trộn lẫn còn cùng hiện diện, hơi tổng là tổng áp suất hơi riêng của từng chất gần tinh khiết.",
    "Tại điểm sôi mới xuất hiện bọt hơi đầu; tại điểm sương mới xuất hiện giọt lỏng đầu. Thành phần của pha vừa hình thành cần tính từ cân bằng.",
    "Gạch chân “bọt đầu” hoặc “giọt đầu” và tên pha đã biết."
   ],
   [
    "Áp suất riêng phần A được tính thế nào?",
    "Tại điểm sôi, đóng góp của từng cấu tử bằng xᵢPᵢˢ; cộng các áp suất riêng phần mới ra áp suất tổng.",
    "Ở nhiệt độ cho trước, dung dịch lỏng lý tưởng tuân Raoult. Xét riêng đóng góp của A vào áp suất điểm sôi.",
    "Áp suất riêng phần A = u × v, với u là phần mol lỏng xₐ (mol/mol), v là áp suất hơi bão hòa Pₐˢ (kPa). Với đúng các đơn vị trên, kết quả được đọc theo kPa.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Phần mol A trong giọt lỏng được tính thế nào?",
    "Tại điểm sương, áp suất riêng phần A bằng xₐPₐˢ. Áp dụng cùng nhiệt độ cho mọi cấu tử.",
    "Hỗn hợp hơi lý tưởng vừa xuất hiện giọt lỏng đầu tiên, A tuân Raoult.",
    "Phần mol A trong giọt lỏng = u ÷ v, với u là áp suất riêng phần yₐP (kPa), v là áp suất hơi bão hòa Pₐˢ (kPa). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Đường ngang trên giản đồ T–x–y cho biết gì?",
    "Ở áp suất xác định, đường ngang trong miền hai pha cắt đường bọt tại x và đường sương tại y. Đây là hai thành phần cân bằng ở cùng nhiệt độ.",
    "Sử dụng bảng hoặc giản đồ đúng áp suất. Nội suy giữa hai điểm bao quanh dữ kiện cần tìm.",
    "Đổi áp suất có thể làm đổi nhiệt độ và cặp x,y cân bằng. Vị trí ngoài phạm vi số liệu cần mô hình thích hợp hoặc bảng khác.",
    "Đường nối hai pha cho thành phần; muốn biết lượng hai pha phải dùng thêm thành phần tổng z."
   ],
   [
    "Khoảng tăng y* được tính thế nào?",
    "Chỉ dùng hai dòng bao quanh x. Cộng mức tăng này vào y* ở đầu dưới mới ra giá trị cần tra.",
    "Trên khoảng nội suy ngắn của bảng VLE, xem y* biến thiên tuyến tính theo x.",
    "Khoảng tăng y* = u × v, với u là độ dốc dây cung ∆y*/∆x (không thứ nguyên), v là khoảng tăng x từ dòng dưới (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Hệ số phân bố Kₐ được tính thế nào?",
    "Tử và mẫu phải là thành phần của cùng cấu tử ở hai pha cân bằng, cùng nhiệt độ và áp suất.",
    "Một cặp (x,y*) trên bảng cân bằng cho hệ số phân bố Kₐ = yₐ*/xₐ.",
    "Hệ số phân bố Kₐ = u ÷ v, với u là phần mol A trong hơi cân bằng (mol/mol), v là phần mol A trong lỏng (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Độ bay hơi tương đối nói gì về giới hạn tách?",
    "Với hệ nhị phân, α_AB = [y_A/(1−y_A)]/[x_A/(1−x_A)]. Với 0<x_A<1, α>1 nghĩa là hơi giàu A hơn lỏng.",
    "Ở cân bằng tại một T,P đã xác định. Đổi thứ tự A/B cho 1/α. α xấp xỉ hằng chỉ trong khoảng thích hợp.",
    "Khi y=x tại điểm đẳng phí, hơi mới sinh không làm giàu thêm. Chưng một áp suất gặp giới hạn tại đó. Với chưng mẻ, thành phần trung bình của dịch hứng phải tính từ cân bằng A toàn mẻ.",
    "Chớ dùng x hoặc y ở cuối mẻ làm ngay thành phần trung bình của dịch cất."
   ],
   [
    "Tỉ số mol A/B trong hơi cân bằng được tính thế nào?",
    "Định nghĩa độ bay hơi tương đối là tỉ số của hai tỉ số mol A/B, lấy pha hơi chia pha lỏng.",
    "Trong hệ nhị phân lý tưởng, gọi Oₓ = xₐ/(1 − xₐ) là tỉ số mol A/B trong lỏng.",
    "Tỉ số mol A/B trong hơi cân bằng = u × v, với u là tỉ số mol Oₓ trong lỏng (mol/mol), v là độ bay hơi tương đối αₐᵦ (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Độ bay hơi tương đối αₐᵦ được tính thế nào?",
    "αₐᵦ là Kₐ chia Kᵦ. Khi α gần một, một bậc cân bằng làm giàu rất ít.",
    "Hai hệ số phân bố được đo trên cùng đường liên hợp hơi–lỏng.",
    "Độ bay hơi tương đối αₐᵦ = u ÷ v, với u là Kₐ (không thứ nguyên), v là Kᵦ (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Vì sao z phải nằm giữa x và y khi có hai pha?",
    "F=L+V và Fz=Lx+Vy. Vì vậy β=V/F=(z−x)/(y−x) nếu y≠x. Lượng A trong hơi bằng Vy, trong lỏng bằng Lx.",
    "Nếu x,y,z là phần mol thì đòn bẩy cho tỷ phần mol hai pha. Muốn tỷ phần khối lượng phải chuyển cơ sở với khối lượng mol tương ứng.",
    "Khi z=x thì V/F=0; khi z=y thì V/F=1. Giá trị ngoài [0,1] báo cặp x,y không thể mô tả dòng cấp đó ở trạng thái đã chọn.",
    "Độ thu hồi A theo hơi là Vy/(Fz), khác với phần dòng hóa hơi V/F."
   ],
   [
    "Phần mol dòng cấp chuyển thành hơi được tính thế nào?",
    "Quy tắc đòn bẩy V/F = (z − x)/(y − x) là cân bằng cấu tử viết theo phần mol.",
    "Một điểm hỗn hợp z nằm giữa x lỏng và y hơi trên đường liên hợp. Xét cấu tử dễ bay hơi.",
    "Phần mol dòng cấp chuyển thành hơi = u ÷ v, với u là khoảng z − x (mol/mol), v là khoảng y − x (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Lưu lượng khối lượng hơi được tính thế nào?",
    "Đổi từ mol sang khối lượng bằng khối lượng mol của đúng pha hơi, vì hai pha có thành phần khác nhau.",
    "Thu riêng dòng hơi thoát bình flash. Thành phần đã quy ra khối lượng mol trung bình pha hơi.",
    "Lưu lượng khối lượng hơi = u × v, với u là lưu lượng hơi theo mol (kmol/h), v là khối lượng mol trung bình hơi (kg/kmol). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Kiểm tra nghiệm flash nhiều cấu tử bằng cách nào?",
    "Nếu Kᵢ=yᵢ/xᵢ và β=V/F, xᵢ=zᵢ/[1+β(Kᵢ−1)]. Cả x và y phải được chuẩn hóa, với Σzᵢ(Kᵢ−1)/[1+β(Kᵢ−1)] = 0.",
    "Các hệ số K phải ứng với cùng nhiệt độ và áp suất. Phải có nghiệm β trong [0,1] và thỏa cân bằng của mọi cấu tử.",
    "Nếu tất cả Kᵢ>1, hàm dư dương suốt miền, không có nghiệm hai pha; theo mô hình K này thuộc miền hơi. Nếu Kᵢ=1 thì xᵢ=yᵢ, không suy được lượng cấu tử đó nằm trọn trong một pha.",
    "Khi ghép flash với dòng hồi lưu hay dòng phối, cân bằng thêm trên nút trộn: tổng mol và mol A cùng phải khép kín."
   ],
   [
    "Mẫu số của xᵢ = zᵢ/[1 + β(Kᵢ − 1)] được tính thế nào?",
    "Từ zᵢ = (1 − β)xᵢ + βKᵢxᵢ. Dấu cộng ở mẫu phản ánh hỗn hợp gồm cả phần lỏng lẫn phần hơi.",
    "Với một cấu tử trong bình flash, đặt β = V/F. Từ cân bằng, mẫu số dùng trong phép lặp là 1 + β(Kᵢ − 1).",
    "Mẫu số của xᵢ = zᵢ/[1 + β(Kᵢ − 1)] = 1 + u × v, với u là phần hơi β (mol/mol), v là giá trị Kᵢ − 1 dương (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Số hạng 1 không đổi; chiều biến thiên do tích hai đại lượng dương quyết định."
   ],
   [
    "Phần mol A trong pha lỏng được tính thế nào?",
    "Cân bằng zₐ = dₐxₐ cho phép khôi phục thành phần lỏng. Còn phải kiểm tra tổng phần mol khi chọn nghiệm cuối.",
    "Tại một giá trị thử β trong phép tính flash, mẫu số dᵢ = 1 + β(Kᵢ − 1) đã được tính riêng.",
    "Phần mol A trong pha lỏng = u ÷ v, với u là phần mol A trong dòng cấp (mol/mol), v là mẫu dₐ (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Tải nhiệt của bình flash hoặc bình ngưng lấy từ đâu?",
    "Cân bằng ổn định dùng tổng dòng enthalpy vào, ra và nhiệt trao đổi. Nếu h theo kJ/mol, dùng lưu lượng mol; nếu h theo kJ/kg, dùng lưu lượng khối lượng.",
    "Cùng mốc enthalpy cho tất cả dòng. Với hơi ngưng rồi làm nguội, tách nhiệt ngưng và nhiệt cảm theo đúng phạm vi thiết bị.",
    "Đoạn nhiệt chỉ cho Q=0; nhiệt độ và lượng hơi vẫn phải đồng thời thỏa cân bằng năng lượng lẫn cân bằng pha. Dòng hơi ngưng toàn phần giữ thành phần tổng của hơi ban đầu.",
    "Kiểm từng số h đi với pha, nhiệt độ và đơn vị lưu lượng nào."
   ],
   [
    "Công suất nhiệt phải cấp được tính thế nào?",
    "Chọn nhiệt cấp dương. Phải dùng cùng mốc enthalpy của lỏng và hơi khi lấy hiệu.",
    "Bình flash chạy ổn định. Đã cân bằng dòng và biết tổng dòng enthalpy ra và vào; bỏ qua công và thất thoát.",
    "Công suất nhiệt phải cấp = u − v, với u là dòng enthalpy ra (kW), v là dòng enthalpy vào (kW). Với đúng các đơn vị trên, kết quả được đọc theo kW.",
    "Tăng số bị trừ làm hiệu tăng; tăng số trừ làm hiệu giảm."
   ],
   [
    "Công suất dành cho chuyển pha được tính thế nào?",
    "Tích khối lượng hóa hơi mỗi giây với ẩn nhiệt cho kJ/s. Chỉ hạng tử này ứng với chuyển pha.",
    "Nhiệt hóa hơi ở nhiệt độ flash coi như hằng, phần gia nhiệt cảm đã tính riêng.",
    "Công suất dành cho chuyển pha = u × v, với u là lưu lượng hóa hơi (kg/s), v là ẩn nhiệt hóa hơi (kJ/kg). Với đúng các đơn vị trên, kết quả được đọc theo kW.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Vì sao hai lỏng không trộn lẫn có thể cùng sôi dưới nhiệt độ sôi riêng?",
    "Khi cả hai pha lỏng tinh khiết gần như không tan lẫn còn tồn tại, áp suất hơi tổng là tổng hai áp suất hơi bão hòa tại T.",
    "Phải còn cả hai lớp lỏng. Không nhân áp suất bão hòa của mỗi chất với phần mol tổng như dung dịch lý tưởng một pha.",
    "Tìm T sao cho tổng p_sat bằng áp suất ngoài. Theo khí lý tưởng, tỉ số mol trong hơi bằng tỉ số hai áp suất hơi; đổi ra khối lượng bằng M của từng chất.",
    "Nếu ngưng toàn phần, thành phần tổng của dịch ngưng giữ thành phần hơi. Lượng thu trong khoảng thời gian bằng lưu lượng nhân thời gian."
   ]
  ]
 },
 "K6": {
  "name": "Chưng luyện",
  "lead": "Khoanh bình ngưng ở đỉnh tháp và lần theo phần dịch ngưng quay lại tháp trước khi tính tải nhiệt.",
  "href": "index.html#K6/doc-dang",
  "parts": [
   {
    "name": "Tính sản phẩm đỉnh, đáy và độ thu hồi",
    "href": "index.html#K6/doc-dang/1",
    "ex": "Cân bằng các dòng ngoài và nhận ra dòng hồi lưu nội.",
    "page": 1139,
    "given": [
     [
      "1 000 kg/h",
      "head",
      "D · lưu lượng khối sản phẩm đỉnh"
     ]
    ],
    "diagram": "mk-distill"
   },
   {
    "name": "Dựng ba đường từ hồi lưu và trạng thái nhập liệu",
    "href": "index.html#K6/doc-dang/2",
    "ex": "Đánh dấu mâm nhập và phân biệt chênh dòng lỏng với chênh dòng hơi.",
    "page": 1156,
    "given": [
     [
      "350 kmol/h",
      "feed",
      "F · lưu lượng nguyên liệu vào mâm nhập"
     ],
     [
      "600 kmol/h",
      "head",
      "V · lưu lượng hơi đỉnh đi vào bình ngưng"
     ]
    ],
    "diagram": "mk-distill"
   },
   {
    "name": "Hai giới hạn của hồi lưu",
    "href": "index.html#K6/doc-dang/3",
    "ex": "Nối tỉ số hồi lưu với mức tách và điều kiện giới hạn.",
    "page": 1179,
    "given": [
     [
      "xᴅ = 0,90",
      "head",
      "xᴅ · thành phần sản phẩm đỉnh từ bình ngưng toàn phần"
     ]
    ],
    "diagram": "mk-distill"
   },
   {
    "name": "Dựng bậc McCabe–Thiele",
    "href": "index.html#K6/doc-dang/4",
    "ex": "Đọc điểm cân bằng và chuyển đúng đường làm việc khi đi qua mâm nhập.",
    "page": 1200,
    "given": [
     [
      "q ≈ 1,19495",
      "feed",
      "q · thông số nhiệt của dòng nhập dùng để dựng đường q"
     ]
    ],
    "diagram": "mk-distill"
   },
   {
    "name": "Đổi từ bậc lý thuyết sang mâm thực",
    "href": "index.html#K6/doc-dang/5",
    "ex": "Tách đúng thiết bị được tính như bậc rồi quy đổi hiệu suất.",
    "page": 1229,
    "given": [
     [
      "70%",
      "tray",
      "Hiệu suất chung dùng riêng cho các mâm trong thân tháp"
     ]
    ],
    "diagram": "mk-distill"
   },
   {
    "name": "Tính tải ngưng tụ, tải nồi đun và dòng phụ trợ",
    "href": "index.html#K6/doc-dang/6",
    "ex": "Tính tải bình ngưng cho cả hồi lưu và sản phẩm rồi đổi ra nước làm mát.",
    "page": 1248,
    "given": [
     [
      "R = 8",
      "head",
      "R · số mol hồi lưu trên một mol sản phẩm đỉnh"
     ]
    ],
    "diagram": "mk-distill"
   }
  ],
  "cards": [
   [
    "Độ tinh khiết và độ thu hồi khác nhau ở mẫu số nào?",
    "Với cột hai sản phẩm, F=D+W và Fz_F=Dx_D+Wx_W. Độ tinh khiết đỉnh là x_D, còn độ thu hồi A ở đỉnh là Dx_D/(Fz_F).",
    "Giữ cùng cơ sở thành phần, lưu lượng; nếu đổi giữa khối lượng và mol, cần Mᵢ.",
    "Khi x_D=x_W=z_F, hai phương trình phụ thuộc nhau, không xác định duy nhất cách phân dòng. Muốn so năng suất và chất lượng, kiểm cả lượng A rút ở đỉnh.",
    "Kiểm z_F có nằm giữa x_D và x_W trước khi chia hai hiệu thành phần."
   ],
   [
    "Lưu lượng sản phẩm đáy W được tính thế nào?",
    "Cân bằng tổng F = D + W. Để xác định D từ thành phần cần thêm cân bằng cấu tử.",
    "Cột chưng nhị phân làm việc ổn định không có dòng cạnh. Dùng cân bằng tổng.",
    "Lưu lượng sản phẩm đáy W = u − v, với u là lưu lượng cấp F (kmol/h), v là lưu lượng sản phẩm đỉnh D (kmol/h). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Tăng số bị trừ làm hiệu tăng; tăng số trừ làm hiệu giảm."
   ],
   [
    "Lượng A thu ở đỉnh được tính thế nào?",
    "D x_D là lượng cấu tử, muốn tính hiệu suất thu hồi phải chia cho F z_F.",
    "Lấy dòng trên đỉnh cột làm sản phẩm. Dựa trên một cấu tử nhẹ A cho trước.",
    "Lượng A thu ở đỉnh = u × v, với u là lưu lượng đỉnh D (kmol/h), v là phần mol x_D của A (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Từ trạng thái dòng nhập đến đường q và đường vận hành?",
    "Ở đoạn luyện, y = [R/(R+1)]x + x_D/(R+1), nếu bình ngưng toàn phần và lưu lượng mol không đổi. Đường q qua (z_F,z_F) có độ dốc q/(q−1).",
    "Với q=1 (lỏng bão hòa) đường q thẳng đứng; q=0 (hơi bão hòa) đường q nằm ngang. Đường đoạn chưng đi qua điểm đáy theo quy ước nồi đun.",
    "Giao giữa đường q và đường đoạn luyện giúp dựng đường đoạn chưng. Khi ngưng toàn phần, hồi lưu và sản phẩm đỉnh có cùng thành phần hơi vào bình.",
    "q mô tả trạng thái nhiệt của dòng nhập, không phải độ thu hồi."
   ],
   [
    "Lưu lượng lỏng hồi lưu L được tính thế nào?",
    "R được định nghĩa bằng L/D. Dòng hơi trên mâm đỉnh còn phải cung cấp cả D lẫn L.",
    "Ở đoạn luyện, giả thiết lưu lượng mol không đổi và thiết bị ngưng tụ toàn phần.",
    "Lưu lượng lỏng hồi lưu L = u × v, với u là chỉ số hồi lưu R (mol/mol), v là lưu lượng đỉnh D (kmol/h). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Mức tăng lưu lượng lỏng khi qua mâm nhập liệu xuống dưới được tính thế nào?",
    "Hiệu L_dưới − L_trên bằng qF. Phần còn lại của dòng cấp góp vào lưu lượng hơi đi lên.",
    "Trong xấp xỉ lưu lượng mol hằng, q là phần lỏng hiệu dụng của dòng cấp. Dòng cấp hai pha có 0 < q < 1.",
    "Mức tăng lưu lượng lỏng khi qua mâm nhập liệu xuống dưới = u × v, với u là lưu lượng cấp F (kmol/h), v là phần lỏng hiệu dụng q (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo kmol/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tại hai giới hạn hồi lưu, số bậc thay đổi ra sao?",
    "Khi hồi lưu toàn phần, đường vận hành trùng đường chéo, cho số bậc lý thuyết nhỏ nhất. Tại R_min có điểm nghẽn giữa cân bằng và vận hành.",
    "Cùng yêu cầu thành phần và mô hình cân bằng. Nếu nghẽn nội bộ, cần xét tiếp tuyến thay cho một giao điểm đơn giản.",
    "Khi R tiến về R_min từ trên, mỗi bậc quanh nghẽn chỉ đổi thành phần rất ít, số bậc cần tăng mạnh. Với R<R_min, chỉ thêm mâm không khôi phục được mức tách yêu cầu.",
    "Độ dốc đoạn luyện là R/(1+R); không đồng nhất R với chính độ dốc."
   ],
   [
    "Tung độ gốc của đường vận hành giới hạn được tính thế nào?",
    "Thế (x_D,x_D) vào y = s_min x + b để được b = x_D(1 − s_min).",
    "Đường vận hành đoạn luyện qua điểm (x_D,x_D). Ở hồi lưu tối thiểu, hệ số góc lấy từ phép dựng điểm nghẽn, s_min = R_min/(1 + R_min).",
    "Tung độ gốc của đường vận hành giới hạn = u × v, với u là phần mol A trong sản phẩm đỉnh x_D (mol/mol), v là phần bù hệ số góc 1 − s_min (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Hồi lưu vận hành R được tính thế nào?",
    "R phải vượt R_min để tránh điểm nghẽn với số bậc hữu hạn; lưu lượng hoàn lưu tăng làm tải nhiệt tăng.",
    "Một phương án chưng được chọn ở một bội số xác định của hồi lưu tối thiểu.",
    "Hồi lưu vận hành R = u × v, với u là hồi lưu tối thiểu R_min (mol/mol), v là hệ số vận hành R/R_min (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Mỗi đoạn ngang và dọc trong phép dựng McCabe–Thiele đại diện điều gì?",
    "Đoạn ngang đến đường cân bằng nối hai pha ra khỏi cùng một bậc. Đoạn dọc đến đường vận hành ghép hai dòng qua mặt cắt giữa hai bậc.",
    "Dùng các đường vận hành riêng cho đoạn luyện và đoạn chưng. Chọn quy ước đếm rõ cho bình ngưng và nồi đun.",
    "Đổi đường ở vùng nạp liệu vì lưu lượng nội bộ đổi sau khi nhận dòng cấp. Dựng tới đường chéo thay cho đường cân bằng sẽ làm mất thông tin dễ bay hơi.",
    "Bình ngưng toàn phần không tạo thêm một bậc cân bằng hơi–lỏng."
   ],
   [
    "Chiều dài bước ngang theo x được tính thế nào?",
    "Đo chênh hoành độ khi tung độ giữ nguyên. Điểm chạm đường cân bằng biểu diễn hai pha cân bằng của cùng bậc.",
    "Trên đồ thị McCabe–Thiele, xét một bước ngang từ đường vận hành tới đường cân bằng tại cùng y.",
    "Chiều dài bước ngang theo x = u − v, với u là hoành độ điểm bên phải (mol/mol), v là hoành độ điểm bên trái (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo mol/mol.",
    "Tăng số bị trừ làm hiệu tăng; tăng số trừ làm hiệu giảm."
   ],
   [
    "Số bậc lý thuyết đọc được được tính thế nào?",
    "Cộng phần bậc cuối vào số bậc nguyên. Việc tính nồi đun như một bậc phải thống nhất với sơ đồ.",
    "Một đồ thị McCabe–Thiele có các bậc trọn và bậc cuối chỉ dùng một phần; quy ước đếm đã cố định.",
    "Số bậc lý thuyết đọc được = u + v, với u là số bậc trọn (bậc), v là phần của bậc cuối (bậc). Với đúng các đơn vị trên, kết quả được đọc theo bậc.",
    "Tăng một số hạng trong khi giữ số kia làm tổng tăng."
   ],
   [
    "Bao nhiêu bậc lý thuyết thật sự phải bố trí bằng mâm?",
    "Tách những bậc ngoài thân cột đã được tính, sau đó dùng n_mâm thực ≥ n_lý thuyết / E_o và làm tròn lên.",
    "Nồi đun một phần cho một bậc khi hơi và lỏng rời nồi cân bằng. Chỉ trừ nồi đó khỏi số bậc trên đồ thị khi đồ thị đã đếm nó. Bình ngưng toàn phần chỉ cho một pha lỏng và không thêm bậc tách. Khi đề cho hiệu suất riêng từng đoạn, xử lý từng đoạn theo giả thiết thiết kế.",
    "E_o<1 đòi hỏi số mâm thực ít nhất bằng số mâm lý tưởng cần thay. Hai phần trăm hiệu suất không thể lấy trung bình cơ học cho mọi phân bố bậc.",
    "Khi dùng 75%, thế 0,75; ghi riêng số bậc và số mâm."
   ],
   [
    "Số mâm thực trước khi làm tròn được tính thế nào?",
    "Số mâm thực bằng số bậc lý thuyết chia hiệu suất tổng. Thiết kế chế tạo làm tròn lên ở cuối.",
    "Số bậc dành riêng cho đoạn mâm đã trừ nồi đun riêng và chưa làm tròn. Dùng hiệu suất tổng thể.",
    "Số mâm thực trước khi làm tròn = u ÷ v, với u là số bậc cân bằng tương đương của đoạn mâm (bậc), v là hiệu suất tổng (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mâm.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Hiệu suất Murphree pha hơi được tính thế nào?",
    "So độ tăng thực với độ tăng cực đại từ cùng dòng hơi vào, dùng hơi cân bằng với lỏng rời mâm.",
    "Trên một mâm, thành phần hơi thay đổi một lượng đo được; mức thay đổi cân bằng lý tưởng cùng điều kiện đã xác định.",
    "Hiệu suất Murphree pha hơi = u ÷ v, với u là độ tăng thành phần hơi thực (mol/mol), v là độ tăng thành phần hơi lý tưởng (mol/mol). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Nhiệt ở bình ngưng và nồi đun được tính trên dòng nào?",
    "Bình ngưng toàn phần nhận V=L+D=(R+1)D khi không có dòng phụ. Toàn bộ hơi này giải phóng nhiệt; lưu lượng nước làm mát bằng tải lấy đi chia cₚΔT.",
    "Ổn định, cùng cơ sở enthalpy. Nếu có hơi quá nhiệt và lỏng quá lạnh, cần thêm nhiệt cảm ở hai phía chuyển pha. Nồi đun có biên năng lượng riêng.",
    "Bình ngưng nhả nhiệt nên Q âm nếu chọn nhiệt vào dòng công nghệ là dương. Dịch ngưng trong bình có thành phần tổng của toàn bộ hơi đỉnh.",
    "Phân biệt công suất (kW) với năng lượng trong nửa giờ hoặc cả mẻ."
   ],
   [
    "Độ lớn tải ngưng được tính thế nào?",
    "Nhiệt lấy đi bằng lưu lượng hơi đi vào thiết bị nhân ẩn nhiệt. Bao gồm cả phần chất lỏng hồi lưu.",
    "Bình ngưng toàn phần không quá lạnh; bỏ qua thay đổi enthalpy cảm và tổn thất.",
    "Độ lớn tải ngưng = u × v, với u là lưu lượng ngưng tụ (kg/s), v là ẩn nhiệt ngưng tụ (kJ/kg). Với đúng các đơn vị trên, kết quả được đọc theo kW.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Lưu lượng hơi cấp được tính thế nào?",
    "Một kilôgam hơi cấp cho lượng nhiệt bằng ẩn nhiệt. Lấy kJ/s chia kJ/kg.",
    "Nồi đun sử dụng hơi bão hòa, hơi phụ trợ ngưng hoàn toàn và nước ngưng ra ngay ở nhiệt độ bão hòa.",
    "Lưu lượng hơi cấp = u ÷ v, với u là tải nhiệt truyền vào nồi đun (kW), v là ẩn nhiệt hơi cấp (kJ/kg). Với đúng các đơn vị trên, kết quả được đọc theo kg/s.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Hạ áp làm thay đổi tải thể tích trong cột như thế nào?",
    "Dòng hơi gần khí lý tưởng có lưu lượng thể tích Q_V = ṅRT/P. Cùng lưu lượng mol và nhiệt độ gần như cố định, giảm P làm mỗi mol chiếm nhiều thể tích hơn.",
    "Dùng áp suất tuyệt đối, cùng cơ sở thời gian. Chỉ so công suất nhiệt trong biên thiết bị đang xét.",
    "Ở cùng đường kính, vận tốc hơi sẽ lớn hơn khi áp suất hạ. Khi giới hạn lưu lượng hơi qua bình ngưng, R tối đa từ V = (1+R)D.",
    "Giới hạn tải khí theo m³/s khác giới hạn nhiệt theo kW."
   ]
  ]
 },
 "K7": {
  "name": "Trích ly lỏng – lỏng",
  "lead": "Theo chất tan trong pha còn lại sau mỗi lần chiết và so hiệu suất khi chia cùng một lượng dung môi.",
  "href": "index.html#K7/doc-dang",
  "parts": [
   {
    "name": "Một bậc và hệ số phân bố",
    "href": "index.html#K7/doc-dang/1",
    "ex": "Tính lượng thu hồi từ thành phần và lượng pha trích.",
    "page": 1366,
    "given": [
     [
      "30%",
      "feed",
      "wA,F · phần khối lượng A trong dòng cấp"
     ]
    ],
    "diagram": "mk-extract"
   },
   {
    "name": "Giản đồ tam giác và quy tắc đòn bẩy",
    "href": "index.html#K7/doc-dang/2",
    "ex": "Đặt điểm trộn đúng và đọc nhánh đối diện của quy tắc đòn bẩy.",
    "page": 1386,
    "given": [
     [
      "400 kg",
      "solv",
      "S · khối lượng dung môi C tinh khiết đem trộn"
     ]
    ],
    "diagram": "mk-extract"
   },
   {
    "name": "Nhiều bậc giao chiều với dung môi mới",
    "href": "index.html#K7/doc-dang/3",
    "ex": "Theo lượng A còn trong R khi chuyển từ bậc này sang bậc sau.",
    "page": 1406,
    "given": [
     [
      "X₀ = 0,060",
      "feed",
      "X₀ · khối lượng A trên một đơn vị khối lượng B trong dịch cấp"
     ]
    ],
    "diagram": "mk-extract"
   },
   {
    "name": "Cascade ngược chiều với cân bằng tuyến tính",
    "href": "index.html#K7/doc-dang/4",
    "ex": "Nhận ra hai dòng ngược chiều và kiểm thu hồi bằng cân bằng toàn dãy.",
    "page": 1426,
    "given": [
     [
      "S = 75 kg C/h",
      "ends",
      "S · dung môi sạch vào đầu dãy đối diện cửa cấp dịch"
     ]
    ],
    "diagram": "mk-stage"
   },
   {
    "name": "Điểm chênh lệch và dựng bậc trên giản đồ tam giác",
    "href": "index.html#K7/doc-dang/5",
    "ex": "Phân biệt đường liên hợp một bậc với đường qua điểm chênh.",
    "page": 1447,
    "given": [
     [
      "F = 150 kg/h",
      "ends",
      "F · lưu lượng dòng cấp tại đầu dãy"
     ]
    ],
    "diagram": "mk-stage"
   },
   {
    "name": "Tính ngược lượng dung môi và mức thu hồi",
    "href": "index.html#K7/doc-dang/6",
    "ex": "Chuyển mục tiêu thu hồi thành giới hạn chất tan ở pha còn lại.",
    "page": 1468,
    "given": [
     [
      "80%",
      "R",
      "Mức thu hồi yêu cầu; phần A còn ở R tối đa bằng 20% lượng A nhập"
     ]
    ],
    "diagram": "mk-extract"
   }
  ],
  "cards": [
   [
    "Hệ số phân bố chỉ dùng được khi hai nồng độ cùng quy ước nào?",
    "Ở cân bằng một bậc, K là tỉ số nồng độ A trong pha trích và raffinat theo định nghĩa đã nêu. K cùng cân bằng A quyết định lượng chuyển sang dung môi.",
    "Hai pha rời bậc phải tách sạch để đo. Nếu giả thiết hai chất mang không tan lẫn thì lượng các chất mang giữ nguyên trong mỗi pha.",
    "Với nồng độ theo thể tích, hai pha thể tích cố định và dung môi sạch, phần A còn lại là V_R/(V_R+K V_E). Nếu dùng tỉ số khối lượng trên chất mang, cân bằng theo khối lượng chất mang.",
    "Không lấy K theo phần khối lượng rồi nhân trực tiếp cho tỉ số kg A/kg chất mang."
   ],
   [
    "Tải A của pha trích cân bằng Y* được tính thế nào?",
    "Chỉ hai pha ở trạng thái cân bằng mới lập thành cặp tọa độ Y* và X trên đường phân bố.",
    "Một bậc trích ly dùng hai chất mang gần như không hòa tan lẫn nhau. Đường phân bố tuyến tính Y* = KX theo cùng cơ sở chất mang.",
    "Tải A của pha trích cân bằng Y* = u × v, với u là hệ số phân bố K (không thứ nguyên), v là tải A của pha raffinat cân bằng X (kg/kg). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tải còn lại của raffinat được tính thế nào?",
    "Cân bằng A kết hợp Y* = KX cho X_sau = X_F/(1 + E). E dùng lưu lượng chất mang, không dùng khối lượng hỗn hợp chứa A.",
    "Khuấy một lần với dung môi sạch, hai chất mang không tan lẫn nhau và K không đổi. Đặt E = KS/R.",
    "Tải còn lại của raffinat = u ÷ (1 + v), với u là tải ban đầu X_F (kg/kg), v là hệ số trích E (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg.",
    "Tăng tử làm kết quả tăng; tăng số hạng ở mẫu làm kết quả giảm."
   ],
   [
    "Đọc điểm trộn và hai pha trên giản đồ tam giác thế nào?",
    "Ba phần khối lượng cộng thành một. Điểm trộn là trung bình có trọng số của hai dòng nên nằm trên đường nối hai điểm đầu; dùng quy tắc đòn bẩy để chia lượng hai pha.",
    "Tại cùng nhiệt độ và áp suất. Điểm trộn phải ở vùng hai pha thì mới có hai đầu liên hợp biểu diễn cấu tạo hai pha lỏng cân bằng.",
    "Ngoài vùng hai pha, hỗn hợp lỏng đồng nhất; trên cạnh đối diện đỉnh A thì hàm lượng A bằng 0. Hai pha tách phải nằm trên cùng đường liên hợp đi qua điểm trộn.",
    "Độ dài hai đoạn đòn bẩy phải ghép với lượng của pha đối diện."
   ],
   [
    "Phần khối lượng pha E được tính thế nào?",
    "Đòn bẩy cho E/M bằng RM/RE; pha ở đầu E nhận đoạn đối diện RM.",
    "Hỗn hợp M tách thành raffinat R và extract E trên một đường liên hợp. Đo khoảng cách cùng một thước.",
    "Phần khối lượng pha E = u ÷ v, với u là độ dài RM (cm), v là độ dài RE (cm). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Khối lượng dung môi trong pha trích được tính thế nào?",
    "Tọa độ tam giác cho thành phần của riêng dòng, nhân với khối lượng dòng ấy để đổi về kilôgam.",
    "Trên giản đồ tam giác dùng phần khối lượng, tính lượng dung môi có trong dòng pha trích.",
    "Khối lượng dung môi trong pha trích = u × v, với u là khối lượng pha trích (kg), v là phần khối lượng dung môi trong pha trích (kg/kg). Với đúng các đơn vị trên, kết quả được đọc theo kg.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Vì sao nhiều lần chiết bằng dung môi mới làm giảm phần A còn lại?",
    "Mỗi bậc giao chiều nhận raffinat bậc trước và một phần dung môi mới. Với cân bằng tuyến tính và chất mang cố định, tính một phần còn lại cho từng bậc rồi nhân các phần đó.",
    "Công thức dung môi sạch đòi A vào theo mỗi phần dung môi bằng 0. Nếu dung môi đã tải A, phải cộng lượng đó vào cân bằng.",
    "Phần trăm thu ở bậc sau tính trên lượng A còn ở đầu bậc đó. Muốn cộng lượng thu, đổi tất cả về cùng lượng A ban đầu.",
    "Giữ riêng các pha trích của từng lần cho đến khi cân bằng tổng."
   ],
   [
    "Tải sau bậc kế tiếp được tính thế nào?",
    "Nhân các phần còn lại theo từng lần tiếp xúc. Không được cộng trực tiếp các phần trăm lấy đi trên các lượng đầu khác nhau.",
    "Mỗi bậc trích giao chiều dùng dung môi mới sạch và có cùng điều kiện. Chất mang R được bảo toàn.",
    "Tải sau bậc kế tiếp = u × v, với u là tải còn lại trước bậc kế tiếp (kg/kg), v là tỉ lệ tải còn lại sau một bậc (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Khối lượng A thu chung được tính thế nào?",
    "Chỉ cộng lượng chất tan sau khi đã nhân nồng độ từng pha với khối lượng pha tương ứng.",
    "Hai bậc trích giao chiều dùng hai phần dung môi sạch, pha trích thu từ mỗi bậc được gom chung.",
    "Khối lượng A thu chung = u + v, với u là khối lượng A trong pha trích thứ nhất (kg), v là khối lượng A trong pha trích thứ hai (kg). Với đúng các đơn vị trên, kết quả được đọc theo kg.",
    "Tăng một số hạng trong khi giữ số kia làm tổng tăng."
   ],
   [
    "Chiết ngược dòng phải ghép đúng hai dòng ở đâu?",
    "Raffinat qua các bậc theo một chiều, pha trích chạy ngược. Vẽ bốn dòng thật của từng bậc và hai cặp dòng biên của toàn dãy; hai dòng rời cùng bậc cân bằng.",
    "Dùng lưu lượng chất mang cố định và đường cân bằng tuyến tính khi áp dụng hệ số trích E = mS/B. Dung môi tươi ở đầu raffinat cuối.",
    "Nếu dung môi sạch, phần chất tan còn sau n bậc lý tưởng là (E−1)/(E^(n+1)−1), dùng giới hạn khi E=1. Luôn kiểm lại bằng cân bằng cả dãy.",
    "Không ghép hai dòng rời hai bậc khác nhau vào cùng phương trình cân bằng pha."
   ],
   [
    "Hệ số trích E được tính thế nào?",
    "S và R phải biểu diễn trên cùng cơ sở lưu lượng chất mang. E chi phối mức tách của một dãy bậc lý tưởng.",
    "Dãy bậc ngược chiều có dung môi sạch vào đầu cuối. K tuyến tính; E = KS/R.",
    "Hệ số trích E = u ÷ v, với u là tích K·S (kg/h), v là lưu lượng chất mang R (kg/h). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Lượng A rời dòng raffinat trong bậc được tính thế nào?",
    "Ở trạng thái ổn định lượng A mất từ raffinat đúng bằng lượng pha trích nhận tại bậc đó.",
    "Quanh một bậc trích, dùng dòng chất mang R không đổi và tải tan X trên R.",
    "Lượng A rời dòng raffinat trong bậc = u × v, với u là lưu lượng R (kg/h), v là mức giảm X khi qua bậc (kg/kg). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Điểm chênh lệch và đường liên hợp có vai trò khác nhau thế nào?",
    "Đường liên hợp nối hai pha cân bằng cùng bậc. Điểm chênh lệch được dựng từ hiệu có dấu của các dòng ngược qua mặt cắt. Qua điểm này dựng được đường nối hai dòng kề nhau.",
    "Giản đồ và các đường liên hợp lấy tại điều kiện đang xét. Khi hai đầu liên hợp gần nhau về thành phần, khả năng phân chia hai pha giảm.",
    "Điểm chênh có thể nằm ngoài tam giác bởi nó biểu diễn hiệu, không phải một dòng hỗn hợp thực. Dựng bậc cần luân phiên đường qua điểm chênh và đường liên hợp.",
    "Không đọc tọa độ điểm chênh như công thức pha dung môi."
   ],
   [
    "Lưu lượng hiệu có dấu Δ được tính thế nào?",
    "Cùng Δ có thể viết R_N − S. Dòng hiệu là phép trừ hai dòng khi dựng đồ thị, không phải dòng vật chất đi trong một ống.",
    "Khi dựng tam giác ngược chiều, định nghĩa dòng hiệu Δ = F − E₁ trên toàn bộ hệ; trị số có thể mang dấu theo quy ước.",
    "Lưu lượng hiệu có dấu Δ = u − v, với u là khối lượng dòng F (kg/h), v là khối lượng dòng trích E₁ (kg/h). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Tăng số bị trừ làm hiệu tăng; tăng số trừ làm hiệu giảm."
   ],
   [
    "Tọa độ A của điểm hiệu được tính thế nào?",
    "Chia hiệu lượng A của hai dòng cho hiệu lượng tổng. Điểm hiệu có thể nằm ngoài miền thành phần của các dòng vật lý.",
    "Lập định vị điểm hiệu theo A với Δ dương và đã biết, dùng phần khối lượng.",
    "Tọa độ A của điểm hiệu = u ÷ v, với u là lưu lượng hiệu của A (kg/h), v là lưu lượng hiệu tổng Δ (kg/h). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Độ thu hồi A có quyết định ngay độ tinh khiết pha trích?",
    "Cân bằng A cho lượng chiết. Độ thu hồi lấy lượng A lấy từ nguyên liệu chia lượng A trong nguyên liệu. Độ tinh khiết cần lượng A chia toàn bộ khối lượng pha trích.",
    "Khi dung môi vào có A, phải tính lượng A ban đầu của nó; ghi rõ thu hồi ròng hay tổng. Kiểm tổng mọi chất khi dung môi kéo theo nước hay chất mang.",
    "Giải ngược lượng dung môi bằng điều kiện cân bằng pha và lượng A còn cho phép. Một mức thu hồi có thể đạt ở nhiều độ loãng khác nhau.",
    "Nêu mẫu số của mỗi phần trăm trong lời giải."
   ],
   [
    "Lưu lượng dung môi sạch cần dùng được tính thế nào?",
    "Giải E = KS/R theo S. Khi K lớn, một kilôgam dung môi nhận được nhiều A hơn tại cùng X.",
    "Một bậc trích lý tưởng dùng dung môi sạch, hai chất mang không hòa tan. Khi đã chọn yêu cầu sản phẩm thì KS/R cần đạt một giá trị xác định.",
    "Lưu lượng dung môi sạch cần dùng = u ÷ v, với u là tích E yêu cầu và R (kg/h), v là hệ số phân bố K (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Lượng A thu trong sản phẩm trích được tính thế nào?",
    "Tỉ lệ thu hồi dùng lượng A lấy ra chia lượng A cấp. Độ tinh khiết lại chia cho khối lượng sản phẩm.",
    "Toàn quá trình trích, biết lượng A đầu vào và phần thu hồi đo trên đúng lượng đầu đó.",
    "Lượng A thu trong sản phẩm trích = u × v, với u là lượng A đầu vào (kg/h), v là tỉ lệ thu hồi A (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Có đủ thời gian cho hai pha lỏng tách lớp không?",
    "Nhận diện pha trích theo dung môi mang chất tan. Khối lượng riêng cho pha nằm trên hay dưới, độc lập với tên pha trích hoặc raffinat.",
    "Giọt chuyển động với vận tốc lắng cho trước; dòng chảy ngang có vận tốc gần đều theo mô hình bài. Thời gian lắng cần bằng quãng đường thẳng đứng chia vận tốc lắng.",
    "Thời gian lưu theo chiều ngang cần ít nhất bằng thời gian lắng, nên chiều dài tối thiểu bằng vận tốc ngang nhân thời gian lắng. Giọt cuốn theo gây sai số thành phần pha lấy mẫu.",
    "Đánh dấu mũi tên lắng và mũi tên dòng ngang trên hai phương khác nhau."
   ],
   [
    "Thu hồi nhiều A có bảo đảm tách A khỏi B tốt không?",
    "Với cùng định nghĩa nồng độ, độ chọn lọc β_AB = K_A/K_B. β>1 nghĩa là dung môi ưu tiên A tương đối so với B.",
    "Tính từng K từ nồng độ của cùng cấu tử trong hai pha cân bằng; giữ cùng quy ước cho cả A và B.",
    "Muốn tính độ tinh khiết trong tổng các chất tan thì chia A cho A+B đã chiết. Nếu hỏi trong toàn pha, mẫu số còn gồm dung môi.",
    "Chọn đúng mẫu số mà cụm từ “trong các chất tan” hay “trong sản phẩm” chỉ ra."
   ]
  ]
 },
 "K8": {
  "name": "Sấy",
  "lead": "Chọn cơ sở ẩm và giữ riêng khối lượng chất khô khi tính lượng nước tách khỏi vật liệu.",
  "href": "index.html#K8/doc-dang",
  "parts": [
   {
    "name": "Độ chứa ẩm của khí và hai cách ghi phần trăm",
    "href": "index.html#K8/doc-dang/1",
    "ex": "Phân biệt độ ẩm tương đối của khí với hàm ẩm trên khí khô.",
    "page": 1582,
    "given": [
     [
      "pᵥ = 2,00 kPa",
      "gas",
      "pᵥ · áp suất riêng phần hơi nước có thật trong khí"
     ]
    ],
    "diagram": "mk-dry"
   },
   {
    "name": "Nhiệt của khí ẩm và bão hòa đoạn nhiệt",
    "href": "index.html#K8/doc-dang/2",
    "ex": "Theo đúng đường gia nhiệt khí và nhận ra điều kiện Y giữ nguyên.",
    "page": 1601,
    "given": [
     [
      "H = 0,020 kg/kg khí khô",
      "gas",
      "H · hàm ẩm giữ nguyên khi khí được gia nhiệt khô"
     ]
    ],
    "diagram": "mk-heater"
   },
   {
    "name": "Cân bằng khối lượng nước của vật liệu",
    "href": "index.html#K8/doc-dang/3",
    "ex": "Nối hai phía vật liệu và khí qua cùng lượng nước.",
    "page": 1617,
    "given": [
     [
      "900 kg",
      "solid",
      "Khối lượng mẻ vật liệu ướt trước khi sấy"
     ]
    ],
    "diagram": "mk-dry"
   },
   {
    "name": "Đoạn sấy đẳng tốc",
    "href": "index.html#K8/doc-dang/4",
    "ex": "Nhận đoạn đẳng tốc và ghép đúng diện tích vào phép tính thời gian.",
    "page": 1635,
    "given": [
     [
      "2,0 kg/(m²·h)",
      "flat",
      "R꜀ · tốc độ trên đoạn đẳng tốc"
     ]
    ],
    "diagram": "mk-rate"
   },
   {
    "name": "Đoạn sấy giảm tốc",
    "href": "index.html#K8/doc-dang/5",
    "ex": "Chọn đoạn giảm tốc và phân biệt Xc với X*.",
    "page": 1652,
    "given": [
     [
      "Xₜ,tới hạn = 0,25",
      "critical",
      "Xₜ,c · độ ẩm toàn phần tại điểm chuyển chế độ"
     ]
    ],
    "diagram": "mk-rate"
   },
   {
    "name": "Từ vận tốc khí đến tốc độ sấy và tính ngược",
    "href": "index.html#K8/doc-dang/6",
    "ex": "Liên hệ nhiệt hữu ích ở mặt ướt với lưu lượng nước hóa hơi.",
    "page": 1672,
    "given": [
     [
      "32,5 °C",
      "surface",
      "T ướt · nhiệt độ bề mặt tham chiếu trong chặng đẳng tốc"
     ]
    ],
    "diagram": "mk-dry"
   }
  ],
  "cards": [
   [
    "Ba cách ghi độ ẩm khác nhau ra sao?",
    "Tỉ ẩm H = kg hơi nước/kg khí khô. Độ ẩm tương đối φ = p_h/p_sat(T). Phần trăm bão hòa = 100H/H_sat ở cùng T,P. Với không khí lý tưởng H ≈ 0,622p_h/(P−p_h).",
    "Áp suất riêng phần, áp suất tổng tuyệt đối và áp suất bão hòa phải cùng đơn vị. Chỉ dùng hệ số 0,622 cho hơi nước–không khí khô.",
    "Ở bão hòa p_h=p_sat. Dòng khí thay đổi nhiệt độ mà chưa nhận hoặc mất nước giữ nguyên tỉ ẩm, nhưng φ có thể thay đổi.",
    "Xem “phần trăm” đang so áp suất hơi hay số kg hơi trên khí khô."
   ],
   [
    "Tỉ ẩm ω được tính thế nào?",
    "ω = 0,622 p_v/p_khô. p_khô bằng áp suất tổng trừ áp suất hơi nước.",
    "Khí ẩm lý tưởng, ω là lượng nước trên khối lượng không khí khô; lấy khối lượng mol nước và không khí khô lần lượt 18,0 và 28,95.",
    "Tỉ ẩm ω = 0,622 × u ÷ v, với u là áp suất riêng phần hơi nước (kPa), v là áp suất riêng phần khí khô (kPa). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg khí khô.",
    "Hệ số 0,622 dương nên dấu biến thiên theo tỷ số áp suất ở tử và mẫu."
   ],
   [
    "Độ ẩm tương đối dưới dạng phân số được tính thế nào?",
    "φ = p_v/p_bão hòa. Không lấy tỉ ẩm chia tỉ ẩm bão hòa thay φ khi cần giá trị chính xác.",
    "Khi đo độ ẩm tương đối φ của khí ẩm, tra áp suất bão hòa nước ở đúng nhiệt độ bầu khô.",
    "Độ ẩm tương đối dưới dạng phân số = u ÷ v, với u là áp suất riêng phần hơi nước (kPa), v là áp suất hơi bão hòa (kPa). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Trộn khí ẩm hay làm ẩm đoạn nhiệt phải cân bằng theo cơ sở nào?",
    "Dùng một kg khí khô làm cơ sở enthalpy: I ≈ cₚ,khô t + H(λ₀ + cₚ,hơi t) với mốc đã chọn. Khi trộn, cộng G_khô I và G_khô H của từng dòng.",
    "Các enthalpy phải dùng chung mốc. Khi nước lỏng tham gia, giữ hạng enthalpy của nó theo đúng giả thiết của đề.",
    "Nước bay hơi lấy nhiệt cảm nên khí có thể nguội. Trộn hai dòng cho tỉ ẩm trung bình có trọng số theo lưu lượng khí khô.",
    "Hai dòng cùng thể tích chưa chắc mang cùng khối lượng khí khô."
   ],
   [
    "Phần enthalpy do hơi nước được tính thế nào?",
    "Tỉ ẩm nhân enthalpy của một kilôgam hơi cho phần enthalpy của hơi tính trên một kilôgam khí khô.",
    "Tách riêng phần enthalpy của hơi nước trong biểu thức không khí ẩm. Mốc là nước lỏng ở 0 °C.",
    "Phần enthalpy do hơi nước = u × v, với u là tỉ ẩm (kg/kg khí khô), v là enthalpy riêng hơi nước so cùng mốc (kJ/kg hơi). Với đúng các đơn vị trên, kết quả được đọc theo kJ/kg khí khô.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tốc độ nước bay hơi được tính thế nào?",
    "Cân bằng nước theo khối lượng khí khô bảo toàn. Năng lượng để bay hơi làm dòng khí nguội đi trong điều kiện bão hòa đoạn nhiệt thông thường.",
    "Thiết bị bão hòa đoạn nhiệt ở trạng thái ổn định, biết lưu lượng khí khô và phần tỉ ẩm tăng khi ra khỏi thiết bị.",
    "Tốc độ nước bay hơi = u × v, với u là lưu lượng không khí khô (kg/s), v là mức tăng tỉ ẩm (kg/kg khí khô). Với đúng các đơn vị trên, kết quả được đọc theo kg/s.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tại sao nước bay hơi thường không bằng khối lượng đầu nhân chênh phần trăm ẩm?",
    "Độ ẩm cơ sở ướt w = m_nước/m_ướt; cơ sở khô X = m_nước/m_khô = w/(1−w). Khi chất khô được giữ lại, nước tách bằng m_khô(X_đầu−X_cuối).",
    "Chọn cùng cơ sở ở hai đầu. Nếu cuốn theo hạt rắn, lập thêm cân bằng chất khô thoát.",
    "Khối lượng ướt thay đổi theo mẻ; không dùng một mẫu số ướt cho hai lần đo. Độ ẩm w=0,5 ứng với X=1 kg/kg khô.",
    "Viết ra một mẫu 1 kg lúc đầu để tự đổi cơ sở."
   ],
   [
    "Lượng nước tách được tính thế nào?",
    "Khối lượng nước bằng khối lượng khô nhân X. Lấy cùng cơ sở khô cho cả đầu và cuối.",
    "Mẻ vật liệu chứa chất khô không bay hơi. X là độ ẩm trên chất khô.",
    "Lượng nước tách = u × v, với u là khối lượng chất khô (kg), v là mức giảm độ ẩm X (kg/kg khô). Với đúng các đơn vị trên, kết quả được đọc theo kg.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Độ ẩm mẫu theo cơ sở khô được tính thế nào?",
    "Cơ sở khô lấy khối lượng chất khô làm mẫu số; cơ sở ướt phải dùng khối lượng ban đầu của mẫu.",
    "Một mẫu ướt được cân rồi sấy đến khối lượng không đổi, khối lượng mất đi giả thiết chỉ là nước.",
    "Độ ẩm mẫu theo cơ sở khô = u ÷ v, với u là khối lượng nước tách khi sấy mẫu đến khô (kg), v là khối lượng chất khô còn lại (kg). Với đúng các đơn vị trên, kết quả được đọc theo kg/kg khô.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Đoạn đẳng tốc bị chi phối ở đâu?",
    "Khi mặt đủ ướt, trao đổi nhiệt và khối với dòng khí quyết định thông lượng sấy N_c. Trong đoạn đẳng tốc t = m_khô(X₁−X₂)/(A N_c).",
    "Khoảng độ ẩm hoàn toàn nằm trong đoạn tốc độ không đổi. A là diện tích ướt thực tiếp xúc với khí.",
    "Dòng nước tách theo thời gian bằng A N_c; đổi đúng giờ và giây theo đơn vị N_c. Tăng luồng khí có thể tăng tốc sấy ở giai đoạn này.",
    "Phân biệt kg nước trên m²·s với kg nước/s của toàn khay."
   ],
   [
    "Lượng nước tách mỗi giờ được tính thế nào?",
    "A N_c cho tốc độ tách nước toàn khay khi hoạt tính bề mặt và điều kiện khí không đổi.",
    "Giai đoạn đẳng tốc có bề mặt ướt đều; tốc độ sấy N_c đo trên diện tích thực sự phơi khí.",
    "Lượng nước tách mỗi giờ = u × v, với u là tốc độ sấy N_c (kg/(m²·h)), v là diện tích bề mặt hữu hiệu (m²). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Thời gian giai đoạn đẳng tốc được tính thế nào?",
    "Lượng nước chia cho tốc độ không đổi mới ra thời gian. Kết thúc đoạn tại độ ẩm tới hạn.",
    "Mẻ ở giai đoạn đẳng tốc trong toàn khoảng ẩm đang xét.",
    "Thời gian giai đoạn đẳng tốc = u ÷ v, với u là lượng nước phải tách trước khi đến X_c (kg), v là tốc độ tách nước toàn mẻ (kg/h). Với đúng các đơn vị trên, kết quả được đọc theo h.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Vì sao sấy đến gần độ ẩm cân bằng kéo dài thời gian?",
    "Dưới độ ẩm tới hạn, chuyển ẩm từ trong vật liệu ra mặt có thể chi phối. Nếu N=N_c(X−X*)/(X_c−X*), tích phân thời gian cho một số hạng logarit của độ ẩm tự do.",
    "Sử dụng đúng đường đặc tính sấy của vật liệu và điều kiện khí. Độ ẩm tự do X−X* phải dương trên đoạn đang sấy.",
    "Khi X tiến tới X*, N tiến tới 0; sấy thấp hơn X* đòi đổi khí hoặc điều kiện vận hành. Nếu mẻ đi qua X_c, tách thời gian hai giai đoạn.",
    "Trong logarit dùng X−X* chứ không lấy trực tiếp X."
   ],
   [
    "Tốc độ sấy N được tính thế nào?",
    "Động lực là phần độ ẩm vượt mức cân bằng với khí, nên đường tốc độ tiến về không khi X tiến tới X*.",
    "Giai đoạn giảm tốc có mô hình N = k(X − X*), dùng độ ẩm tự do trên chất khô.",
    "Tốc độ sấy N = u × v, với u là hệ số k (kg chất khô/(m²·h)), v là độ ẩm tự do X − X* (kg/kg khô). Với đúng các đơn vị trên, kết quả được đọc theo kg/(m²·h).",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Thời gian đoạn giảm tốc được tính thế nào?",
    "Kết quả tích phân có logarit vì tốc độ nhỏ dần theo độ ẩm tự do. X_f phải cao hơn X*.",
    "Trong đoạn giảm tốc tuyến tính, thời gian bằng M_s/(Ak) nhân ln[(X_c − X*)/(X_f − X*)].",
    "Thời gian đoạn giảm tốc = u × v, với u là hệ số thời gian M_s/(Ak) (h), v là logarit tự nhiên của tỉ số ẩm tự do đầu/cuối (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo h.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Lưu lượng nào đi qua buồng sấy khi có hồi lưu?",
    "Dòng qua buồng gồm khí tươi và khí hồi; chỉ khí xả vượt biên toàn hệ. Với khí ẩm dùng lưu lượng khí khô và cân bằng nước bằng G_khôΔH.",
    "Cùng cơ sở khí khô ở mọi điểm. Hiệu quả tăng tốc khí trong đoạn cuối có thể bị giới hạn bởi chuyển ẩm trong vật liệu.",
    "Hỗn hợp vào buồng có tỉ ẩm trung bình theo khối lượng khí khô. Tách cân bằng buồng và cân bằng cả vòng để tìm lưu lượng tuần hoàn, khí tươi hay khí xả.",
    "Không lấy lưu lượng khí tươi thay ngay cho toàn bộ khí qua buồng."
   ],
   [
    "Tốc độ bay hơi tại mặt được tính thế nào?",
    "Cân bằng trên một mét vuông cho Nλ bằng dòng nhiệt đến bề mặt. Dùng kW = kJ/s.",
    "Sấy đối lưu đẳng tốc, coi toàn bộ dòng nhiệt tại mặt dùng cho bay hơi.",
    "Tốc độ bay hơi tại mặt = u ÷ v, với u là mật độ dòng nhiệt vào mặt ướt (kW/m²), v là ẩn nhiệt hóa hơi (kJ/kg). Với đúng các đơn vị trên, kết quả được đọc theo kg/(m²·s).",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Lưu lượng khí khô cần được tính thế nào?",
    "Cân bằng nước toàn thiết bị cho G_khô bằng lượng bốc hơi chia chênh tỉ ẩm. Lưu lượng khí ẩm tổng có thể đổi.",
    "Quạt cung cấp dòng khí khô để nhận nước. Tỉ ẩm tăng đã xác định từ điều kiện vào và ra.",
    "Lưu lượng khí khô cần = u ÷ v, với u là tốc độ bốc nước yêu cầu (kg/h), v là độ tăng tỉ ẩm qua thiết bị (kg/kg khí khô). Với đúng các đơn vị trên, kết quả được đọc theo kg/h.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Bầu ướt và độ ẩm cân bằng ứng với quá trình nào?",
    "Trong tiếp xúc đoạn nhiệt với nước, khí mất nhiệt cảm để hóa hơi. Bề mặt ướt ở giai đoạn đẳng tốc thường gần nhiệt độ bầu ướt của dòng khí khi điều kiện phù hợp.",
    "Đọc giản đồ ở đúng áp suất. Với vật liệu có trễ hấp phụ–giải hấp, nhánh làm khô từ mẫu ướt là nhánh giải hấp ở nhiệt độ vật liệu.",
    "Hiệu quả làm mát có thể so độ giảm nhiệt thực với độ giảm tối đa tới bầu ướt. Nếu X ban đầu dưới X* ứng với khí, vật liệu hút ẩm thay vì tiếp tục khô.",
    "Độ ẩm không khí và độ ẩm vật liệu có mẫu số khác nhau."
   ]
  ]
 },
 "K9": {
  "name": "Hấp phụ và trao đổi ion",
  "lead": "Khép cân bằng chất tan giữa nước và hạt, kể cả lượng chất đã có trên hạt trước khi đưa vào mẻ.",
  "href": "index.html#K9/doc-dang",
  "parts": [
   {
    "name": "Đọc và khớp đẳng nhiệt Langmuir, Freundlich",
    "href": "index.html#K9/doc-dang/1",
    "ex": "Đọc q và c của cùng trạng thái cân bằng và giữ đúng đơn vị.",
    "page": 1792,
    "given": [
     [
      "0,080 kg/m³",
      "solution",
      "c · nồng độ cân bằng trong lỏng tại đó cần tính q"
     ]
    ],
    "diagram": "mk-batch"
   },
   {
    "name": "Cân bằng mẻ và giao điểm với đẳng nhiệt",
    "href": "index.html#K9/doc-dang/2",
    "ex": "Dùng hiệu tải cuối–đầu khi hạt đã qua sử dụng.",
    "page": 1808,
    "given": [
     [
      "M = 1,60 kg",
      "grain",
      "M · khối lượng hạt khô ban đầu sạch"
     ]
    ],
    "diagram": "mk-batch"
   },
   {
    "name": "Đường thoát của cột và tích phân lượng giữ",
    "href": "index.html#K9/doc-dang/3",
    "ex": "Đọc ngưỡng ở cửa ra và tách thời điểm đột phá khỏi lượng đã giữ.",
    "page": 1827,
    "given": [
     [
      "r_b = 0,020",
      "out",
      "rᵦ · tỉ số nồng độ nước ra trên nồng độ vào tại đột phá"
     ]
    ],
    "diagram": "mk-sorb"
   },
   {
    "name": "Chiều dài chưa sử dụng và chiều dài vùng truyền khối",
    "href": "index.html#K9/doc-dang/4",
    "ex": "Đổi phần dung lượng còn dư sang chiều dài tương đương có điều kiện.",
    "page": 1848,
    "given": [
     [
      "20,0 cm",
      "bed",
      "Hₜ · chiều cao lớp hạt ban đầu"
     ]
    ],
    "diagram": "mk-sorb"
   },
   {
    "name": "Cân bằng trao đổi ion trên cơ sở đương lượng",
    "href": "index.html#K9/doc-dang/5",
    "ex": "Bảo toàn đương lượng điện tích khi nhựa đổi ion với nước.",
    "page": 1868,
    "given": [
     [
      "0,0100 mol/L",
      "solution",
      "cCa · nồng độ Ca²⁺ trong lỏng sau khi cân bằng với nhựa"
     ]
    ],
    "diagram": "mk-batch"
   },
   {
    "name": "Dung lượng làm việc, tải độ cứng và thể tích xử lý",
    "href": "index.html#K9/doc-dang/6",
    "ex": "Tính thể tích nước mỗi chu kỳ từ sức chứa sử dụng và chênh tải ion.",
    "page": 1886,
    "given": [
     [
      "3,00 mmol Ca²⁺/L",
      "in",
      "cCa · nồng độ ion gây độ cứng trong nước cấp"
     ]
    ],
    "diagram": "mk-sorb"
   }
  ],
  "cards": [
   [
    "Khi tăng nồng độ, tải của chất hấp phụ có thể bão hòa không?",
    "Langmuir q = q_m bC/(1+bC) tiến tới q_m ở C lớn. Freundlich q = KC^(1/n) là quan hệ thực nghiệm trên miền nồng độ đã khớp.",
    "C là nồng độ cân bằng, q tính trên chất hấp phụ khô. Tích bC phải không thứ nguyên; đổi đơn vị C kéo theo đổi b hoặc K.",
    "So hai vật liệu ở cùng C và cơ sở q. Giá trị q_m lớn chưa bảo đảm tải lớn hơn ở mọi C nếu b khác nhau.",
    "Đừng ngoại suy Freundlich thành một sức chứa đơn lớp hữu hạn."
   ],
   [
    "Tải hấp phụ cân bằng được tính thế nào?",
    "Mỗi phần tâm bị chiếm đóng góp tương ứng vào dung lượng đơn lớp nên q* = q_m θ.",
    "Hấp phụ theo Langmuir, một loại tâm và một lớp. Với θ đã suy từ bC/(1 + bC), tính tải tại trạng thái cân bằng.",
    "Tải hấp phụ cân bằng = u × v, với u là dung lượng đơn lớp q_m (mg/g), v là phần tâm bị chiếm θ (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo mg/g.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tải hấp phụ cân bằng được tính thế nào?",
    "Với e = 0,5, nhân K với căn bậc hai của C. Hệ số K phụ thuộc đơn vị chọn cho C và q.",
    "Đẳng nhiệt Freundlich viết q* = K Cᵉ. Ở hệ đơn vị đã hiệu chuẩn, e = 0,5 và nồng độ dùng số đo bằng mg/L.",
    "Tải hấp phụ cân bằng = u × √v, với u là hệ số K ((mg/g)/(mg/L)^0,5), v là nồng độ cân bằng C (mg/L). Với đúng các đơn vị trên, kết quả được đọc theo mg/g.",
    "Tăng thừa số hoặc tăng số dương dưới dấu căn đều làm kết quả tăng."
   ],
   [
    "Muốn tìm nồng độ cuối mẻ phải ghép hai phương trình nào?",
    "V(C₀−C_e) = m_s(q_e−q₀) khi thể tích không đổi. q_e đọc từ đường đẳng nhiệt tại chính C_e.",
    "Mẫu trắng giúp tách tổn thất ngoài hấp phụ nếu điều kiện phù hợp. Nếu rút mẫu, phải cộng lượng chất tan rời mẻ qua mỗi mẫu.",
    "Điểm cuối đồng thời thỏa cân bằng vật chất và đẳng nhiệt; một điểm chỉ nằm trên đẳng nhiệt vẫn có thể sai tổng lượng.",
    "Lấy hiệu q_e−q₀ mới là tải hấp phụ bổ sung."
   ],
   [
    "Lượng A chuyển sang chất rắn được tính thế nào?",
    "Bảo toàn chất tan cho m_A = V(C₀ − C_e). Sau đó mới chia cho khối lượng chất hấp phụ nếu cần tính q.",
    "Cân bằng mẻ hấp phụ trong dung dịch, thể tích gần như không đổi và không có thất thoát.",
    "Lượng A chuyển sang chất rắn = u × v, với u là thể tích lỏng (L), v là độ giảm nồng độ pha lỏng (mg/L). Với đúng các đơn vị trên, kết quả được đọc theo mg.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Khối lượng chất hấp phụ cần được tính thế nào?",
    "Chỉ phần tăng tải của mỗi gam vật liệu mới góp vào xử lý mẻ này.",
    "Để xử lý một mẻ đến nồng độ cuối, đã tra tải cân bằng tương ứng và trừ tải ban đầu của chất hấp phụ.",
    "Khối lượng chất hấp phụ cần = u ÷ v, với u là lượng chất tan phải lấy đi (mg), v là mức tăng tải khả dụng q_e − q₀ (mg/g). Với đúng các đơn vị trên, kết quả được đọc theo g.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Điểm xuyên thủng và lượng giữ tích lũy có phải cùng một đại lượng?",
    "Thời điểm xuyên thủng là khi C_ra chạm ngưỡng chất lượng quy định. Lượng giữ trong cột tới t là tích phân Q(t)[C_vào(t)−C_ra(t)]dt khi không có dòng chất tan khác.",
    "Dùng số liệu vào, ra cùng thời gian và cùng đơn vị; nếu quy về C/C₀ phải dùng đúng C₀ của lượt chạy.",
    "Khi Q hoặc C₀ đổi, không kéo chúng ra ngoài tích phân tùy ý. Ngưỡng chất lượng tuyệt đối có thể tương ứng tỉ lệ khác ở dòng cấp mới.",
    "Phân biệt xuyên thủng với lúc C_ra gần C_vào khi toàn cột gần bão hòa."
   ],
   [
    "Khối lượng chất tan được giữ đến thời điểm khảo sát được tính thế nào?",
    "Nhân tốc độ vào với tích phân lượng tương đối được giữ. Tích phân C_ra/C_vào cho phần đã thoát.",
    "Lưu lượng và nồng độ vào cột giữ hằng. Đo diện tích dưới đường 1 − C_ra/C_vào đến một thời điểm quy định.",
    "Khối lượng chất tan được giữ đến thời điểm khảo sát = u × v, với u là tốc độ chất tan vào cột (mg/min), v là tích phân phần giữ lại theo thời gian (min). Với đúng các đơn vị trên, kết quả được đọc theo mg.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tỉ số thoát C/C₀ được tính thế nào?",
    "So tỉ số này với ngưỡng quy định của sản phẩm. Tới ngưỡng vận hành không có nghĩa cột đã bão hòa hoàn toàn.",
    "Tại thời điểm quan sát, xét đường cong thoát của cột có nồng độ đầu vào C₀ không đổi.",
    "Tỉ số thoát C/C₀ = u ÷ v, với u là nồng độ ra C (mg/L), v là nồng độ vào C₀ (mg/L). Với đúng các đơn vị trên, kết quả được đọc theo đại lượng không thứ nguyên.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Tại sao cột đã xuyên thủng mà vật liệu vẫn còn sức chứa?",
    "Vùng truyền khối có bề rộng hữu hạn và dịch dọc lớp. Đầu trước của vùng tới cửa ra trong khi phía sau nó còn phần hạt chưa tải đầy.",
    "Ước tính chiều dài chưa sử dụng từ đường thoát cần cùng quy ước thời gian hữu ích, tổng thời gian tương đương và dạng mặt sóng. Không mặc định phần chưa dùng bằng cả vùng truyền.",
    "LUB có thể ước từ phần dung lượng chưa dùng nhân chiều cao khi sức chứa riêng đồng đều. Khi đổi tải hoặc kích thước hạt, kiểm lại động học trước khi dùng số từ cột cũ.",
    "Phân biệt chiều dài lớp, chiều dài vùng chuyển tiếp và chiều dài chưa sử dụng quy đổi."
   ],
   [
    "Chiều dài lớp chưa dùng được tính thế nào?",
    "Nhân tổng chiều cao lớp với phần dung lượng tương đương còn chưa khai thác theo xấp xỉ đã chọn.",
    "Mô hình vùng chưa dùng cho cột có dạng mặt truyền chuyển động ổn định; biết phần chiều dài hữu dụng tại thời điểm dừng.",
    "Chiều dài lớp chưa dùng = u × v, với u là chiều cao lớp vật liệu (m), v là tỉ lệ chiều dài chưa dùng (không thứ nguyên). Với đúng các đơn vị trên, kết quả được đọc theo m.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Vận tốc mặt truyền khối được tính thế nào?",
    "Theo dõi cùng một mức nồng độ để tốc độ suy ra là của mặt truyền, khác vận tốc dòng lỏng.",
    "Qua hai cửa lấy mẫu trong cùng lớp đệm, cùng một mức C/C₀ đi qua lần lượt; giả thiết dạng vùng truyền khối được bảo toàn.",
    "Vận tốc mặt truyền khối = u ÷ v, với u là khoảng cách dọc cột của hai cửa (m), v là thời gian trễ của cùng mức C/C₀ (h). Với đúng các đơn vị trên, kết quả được đọc theo m/h.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Đổi ion theo số mol hay số điện tích?",
    "Cân bằng trao đổi ion theo đương lượng. Với một ion, meq = mmol × trị tuyệt đối hóa trị. Một mmol Ca²⁺ tương đương hai mmol điện tích đơn.",
    "Các tải phải quy về cùng đơn vị và đúng loại nhựa. Nhựa cation đổi cation; anion đi kèm có thể còn trong nước.",
    "Cùng khối lượng hai ion chưa chắc tương đương cùng điện tích. Muốn đổi mg ra meq, chia cho khối lượng đương lượng M chia độ lớn điện tích z theo đơn vị thích hợp.",
    "Độ cứng “tính theo CaCO₃” dùng khối lượng đương lượng xấp xỉ 50 mg/meq."
   ],
   [
    "Tải điện tích canxi bị lấy đi được tính thế nào?",
    "Nhân chênh nồng độ với lưu lượng để có mmol Ca²⁺/min, rồi nhân hai meq cho mỗi mmol ion hóa trị hai.",
    "Nước chứa Ca²⁺ đi qua nhựa trao đổi ion. Chỉ tính số đương lượng canxi bị lấy đi; một mmol Ca²⁺ ứng với hai meq.",
    "Tải điện tích canxi bị lấy đi = 2 × u × v, với u là độ giảm nồng độ Ca²⁺ (mmol/L), v là lưu lượng nước (L/min). Với đúng các đơn vị trên, kết quả được đọc theo meq/min.",
    "Hóa trị không đổi, tích nồng độ với lưu lượng càng lớn thì tải điện tích càng lớn."
   ],
   [
    "Số đương lượng có thể trao đổi được tính thế nào?",
    "Nhân dung lượng thể tích với thể tích lớp nhựa; dùng giá trị làm việc ở chế độ vận hành.",
    "Trao đổi ion theo số đương lượng. Đã biết dung lượng làm việc của mỗi lít lớp nhựa ướt.",
    "Số đương lượng có thể trao đổi = u × v, với u là thể tích nhựa ướt (L), v là dung lượng làm việc (eq/L nhựa). Với đúng các đơn vị trên, kết quả được đọc theo eq.",
    "Hai thừa số đều làm kết quả tăng khi thừa số kia cố định."
   ],
   [
    "Tính thể tích xử lý tới ngưỡng bằng dung lượng nào?",
    "Lấy dung lượng làm việc tới chất lượng nước quy định chia cho tải độ cứng thật sự loại trên mỗi lít. Tải thực là C_vào−C_ra theo cùng cơ sở đương lượng.",
    "Dùng dung lượng hữu ích sau tái sinh ở điều kiện đang xét. Khi nước cấp hoặc lưu lượng thay đổi, tích phân Q(t)ΔC(t) qua chu kỳ.",
    "Thể tích xử lý bằng tổng lượng điện tích có thể giữ chia mức loại trên đơn vị thể tích nếu tải không đổi. Thời gian chu kỳ còn phụ thuộc lưu lượng.",
    "Dung lượng cực đại trong phòng thí nghiệm có thể lớn hơn dung lượng sử dụng trước ngưỡng."
   ],
   [
    "Thể tích nước xử lý được tính thế nào?",
    "Chia lượng đương lượng dùng được cho số đương lượng cần loại khỏi mỗi lít. Chỉ dùng phần chênh độ cứng vào và ra.",
    "Một cột làm mềm được dừng ở ngưỡng sản phẩm định trước, lấy dung lượng trao đổi hữu ích đến ngưỡng đó.",
    "Thể tích nước xử lý = u ÷ v, với u là dung lượng hữu ích toàn lớp nhựa (meq), v là độ cứng thực sự loại được mỗi lít (meq/L). Với đúng các đơn vị trên, kết quả được đọc theo L.",
    "Tăng tử số làm kết quả tăng; tăng mẫu số làm kết quả giảm."
   ],
   [
    "Tải độ cứng vào theo đương lượng được tính thế nào?",
    "Nhân nồng độ với lưu lượng để có mg CaCO₃/min, sau đó chia 50 mg/meq.",
    "Dòng nước vào được báo theo CaCO₃; khối lượng đương lượng CaCO₃ lấy bằng 50 mg/meq.",
    "Tải độ cứng vào theo đương lượng = u × v ÷ 50, với u là nồng độ độ cứng (mg CaCO₃/L), v là lưu lượng nước (L/min). Với đúng các đơn vị trên, kết quả được đọc theo meq/min.",
    "Hệ số 50 là hằng số đổi đơn vị; tăng một trong hai thừa số làm kết quả tăng."
   ],
   [
    "Hai lượt giữ và nhả chất tan của lớp than liên hệ ra sao?",
    "Tải làm việc trên hạt bằng chênh tải sau hấp phụ và sau tái sinh. Chất tan có thể xử lý mỗi chu kỳ bằng khối lượng hạt khô nhân chênh tải.",
    "Với tái sinh bằng hơi, phân biệt tổng lượng hơi theo ca với lưu lượng trong đúng khoảng cấp hơi. Dịch ngưng có thể gồm dung môi lẫn nước.",
    "Cân bằng riêng dung môi để tìm phần thu thực. Độ tinh khiết dòng sản phẩm lấy khối lượng dung môi chia tổng dòng sản phẩm sau lắng, không lấy trên lượng dung môi trong khí vào.",
    "Nhiều lỗ xốp trong hạt tạo diện tích hấp phụ. Hạt nhỏ có thể giảm trở nội nhưng tăng sụt áp toàn lớp."
   ],
   [
    "Hai chất tan cùng tranh vị trí hấp phụ thì mẫu số Langmuir đổi ra sao?",
    "Với vị trí tương đương cạnh tranh, q_A = q_m b_AC_A/(1 + b_AC_A + b_BC_B). Trạng thái cân bằng một cấu tử có C tại nửa tải là 1/b nếu viết q=q_m bC/(1+bC), hoặc K nếu viết q=q_m C/(K+C).",
    "Kiểm chính xác đề chọn b (nghịch đảo nồng độ) hay K (nồng độ). Với hấp phụ vật lý tỏa nhiệt, so tại cùng nồng độ và trong khoảng mô hình.",
    "Khi có B cạnh tranh, tử số của A giữ nguyên và mẫu tăng, tải A giảm. Hạ nhiệt độ có thể tăng tải cân bằng của quá trình hấp phụ tỏa nhiệt.",
    "Không xóa số 1 ở mẫu: nó biểu diễn phần vị trí chưa bị chiếm."
   ]
  ]
 },
 "V1": {
  "name": "Lịch sử phát triển vi sinh vật học",
  "lead": "Hãy lần theo hai thứ riêng biệt: không khí có tới dịch không, và bụi có tới dịch không. Một thứ đi qua chưa có nghĩa thứ kia cũng đi qua.",
  "href": "vi-sinh-vat/chuong/vsv-ch-01.html",
  "parts": [
   {
    "name": "Nhìn thấy tế bào và vi sinh vật",
    "en": "Observing cells and microorganisms",
    "href": "vi-sinh-vat/chuong/vsv-ch-01.html#vsv-ch-01-muc-1",
    "ex": "Một ảnh càng lớn chưa chắc cho nhiều chi tiết hơn. Hãy dùng thanh chuẩn (scale bar) để ước lượng kích thước rồi xét độ phân giải (resolution) để biết có tách được hai vật ở sát nhau hay không."
   },
   {
    "name": "Tự sinh, tạo sinh và biến gây nhiễu",
    "en": "Spontaneous generation, biogenesis and confounding variables",
    "href": "vi-sinh-vat/chuong/vsv-ch-01.html#vsv-ch-01-muc-2",
    "ex": "Thuyết tự sinh (theory of spontaneous generation) cho rằng sinh vật có thể tự xuất hiện từ chất không sống trong những điều kiện đang xét. Để so với thuyết tạo sinh (theory of biogenesis), đối chứng (control) phải tách được đường tiếp xúc của mẫu khỏi các biến gây nhiễu (confounding variable) như nhiệt độ hay việc đậy kín."
   },
   {
    "name": "Đọc bằng chứng bình cổ cong của Pasteur",
    "en": "Interpreting evidence from Pasteur’s swan-neck flask",
    "href": "vi-sinh-vat/chuong/vsv-ch-01.html#vsv-ch-01-muc-3",
    "ex": "Hãy theo riêng hai đường đi trong cổ bình cong. Không khí vào được nhưng hạt bụi nằm lại ở chỗ uốn, nên khi dịch chỉ đổi sau khi chạm phần bụi, đối chứng (control) giúp giới hạn kết luận về nguồn sinh vật. Dữ kiện này ủng hộ tạo sinh (biogenesis) trong hệ bình đã xét."
   },
   {
    "name": "Từ lên men tới thuyết mầm bệnh",
    "en": "From fermentation to the germ theory of disease",
    "href": "vi-sinh-vat/chuong/vsv-ch-01.html#vsv-ch-01-muc-4",
    "ex": "Thấy bọt là một quan sát. Khi đường giảm và sản phẩm của lên men (fermentation) tăng, ta có thêm một liên hệ về chuyển hóa. Muốn gán nguyên nhân cho một sinh vật cụ thể, vẫn cần đối chứng (control) thích hợp."
   },
   {
    "name": "Miễn dịch, chất kháng vi sinh và câu hỏi thường gặp",
    "en": "Immunity and antimicrobial agents",
    "href": "vi-sinh-vat/chuong/vsv-ch-01.html#vsv-ch-01-muc-5",
    "ex": "Hai biểu đồ cùng ghi “đáp ứng tăng” có thể nói về hai đối tượng khác nhau. Khi xét trí nhớ miễn dịch (immunological memory), hãy tìm lần vật chủ (host) gặp lại cùng kháng nguyên (antigen). Khi xét chất kháng vi sinh (antimicrobial agent), hãy đọc tác động đo được ở vi sinh vật (microorganism)."
   }
  ],
  "cards": [
   [
    "Bình cổ cong cho phép kết luận tới đâu?",
    "Khi hai bình cùng tiếp xúc với không khí, đường đi của bụi có thể phân biệt hai cách giải thích.",
    "Hãy lần theo hai thứ riêng biệt: không khí có tới dịch không, và bụi có tới dịch không. Một thứ đi qua chưa có nghĩa thứ kia cũng đi qua.",
    "Đối chiếu yếu tố giống nhau ở hai bình trước khi tìm yếu tố khác nhau.",
    ""
   ],
   [
    "Đối chứng (control)",
    "Tình huống dùng để so sánh khi yếu tố cần xét khác đi.",
    "",
    "",
    ""
   ],
   [
    "Biến gây nhiễu (confounder)",
    "Yếu tố khác cùng thay đổi khiến ta khó biết nguyên nhân của kết quả.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Giải thích vai trò của đối chứng trong thí nghiệm lịch sử",
   [
    "Vi sinh vật đi theo bụi",
    "Chỉ cần không khí tiếp xúc với dịch"
   ],
   [
    "Dấu hiệu sinh trưởng đi cùng việc bụi tới được dịch.",
    "Hai bình đều có thể xuất hiện dấu hiệu sinh trưởng sau khi thông khí, dù bụi bị giữ lại."
   ]
  ]
 },
 "V2": {
  "name": "Vi khuẩn và Archaea",
  "lead": "Hai tế bào giống dáng nhau vẫn có thể thuộc hai miền khác nhau. Hãy xem bằng chứng đang so sánh hình thể hay so sánh các đặc điểm được truyền qua nhiều thế hệ.",
  "href": "vi-sinh-vat/chuong/vsv-ch-02-03.html",
  "parts": [
   {
    "name": "Hình thái, sắp xếp và các cấu trúc ngoài vách",
    "en": "Cell shapes, arrangements and structures outside the wall",
    "href": "vi-sinh-vat/chuong/vsv-ch-02-03.html#vsv-ch-02-03-muc-1",
    "ex": "Trước tiên phân biệt hình thái (morphology) của một tế bào (cell) với cách nhiều tế bào xếp cạnh nhau. Một hàng gồm nhiều tế bào dạng que là một kiểu sắp xếp, còn roi (flagellum) là cấu trúc trên từng tế bào."
   },
   {
    "name": "Thành, màng ngoài và cách đọc Gram",
    "en": "The cell wall, outer membrane and Gram stain",
    "href": "vi-sinh-vat/chuong/vsv-ch-02-03.html#vsv-ch-02-03-muc-2",
    "ex": "Đi trên hình từ trong tế bào (cell) ra ngoài. Ở Gram âm (Gram-negative) điển hình, sau màng sinh chất (plasma membrane) là khoang chu chất (periplasmic space) chứa lớp peptidoglycan mỏng, rồi mới tới màng ngoài (outer membrane). Vị trí này giải thích vì sao hình có hai đường màng nhưng chỉ một lớp vách."
   },
   {
    "name": "Màng sinh chất và ba cách đọc dòng chất",
    "en": "The plasma membrane and three modes of transport",
    "href": "vi-sinh-vat/chuong/vsv-ch-02-03.html#vsv-ch-02-03-muc-3",
    "ex": "Theo một chất qua màng sinh chất (plasma membrane). Nó đi xuôi hay ngược gradient của mình, có cần protein chở và có tiêu tốn năng lượng trực tiếp hay gián tiếp không? Với ion, còn phải xét điện thế hai phía màng."
   },
   {
    "name": "Bào tương, thông tin và cấu trúc chống chịu",
    "en": "Cytoplasm, genetic information and protective structures",
    "href": "vi-sinh-vat/chuong/vsv-ch-02-03.html#vsv-ch-02-03-muc-4",
    "ex": "Vùng nhân (nucleoid) cho biết DNA nằm đâu khi tế bào (cell) hoạt động. Nếu hình tiếp theo vẽ một nội bào tử (endospore) trong một tế bào, đó là đổi trạng thái bảo tồn. Khi cùng một tế bào cho hai tế bào con (daughter cell), số cá thể mới tăng."
   },
   {
    "name": "Phân loại bằng đặc điểm và bằng quan hệ họ hàng",
    "en": "Classification by traits and evolutionary relationships",
    "href": "vi-sinh-vat/chuong/vsv-ch-02-03.html#vsv-ch-02-03-muc-5",
    "ex": "Một tế bào (cell) Archaea và một vi khuẩn (bacteria) có thể có cùng hình thái (morphology) dạng que. Khi đọc cây dựa vào rRNA (ribosomal RNA), lần từng nhánh đến nút chung (ancestral node) gần nhất. Vị trí trái hay phải của đầu nhánh trên giấy có thể đổi khi xoay hình."
   }
  ],
  "cards": [
   [
    "Hai tế bào dạng que có cùng họ hàng?",
    "Hình dạng là một đặc điểm quan sát được; vị trí trên cây họ hàng phải dựa vào dữ kiện so sánh.",
    "Hai tế bào giống dáng nhau vẫn có thể thuộc hai miền khác nhau. Hãy xem bằng chứng đang so sánh hình thể hay so sánh các đặc điểm được truyền qua nhiều thế hệ.",
    "Tìm đặc điểm có thể đặt từng mẫu vào một nhóm tham chiếu cụ thể.",
    ""
   ],
   [
    "Hình thái (morphology)",
    "Hình dạng và cách sắp xếp quan sát được của tế bào.",
    "",
    "",
    ""
   ],
   [
    "Miền (domain)",
    "Bậc phân loại rộng; Bacteria và Archaea là hai miền khác nhau.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Tách dấu hiệu hình thái khỏi bằng chứng họ hàng",
   [
    "X và Y cùng miền vì có nét hình thái chung",
    "X và Y thuộc hai miền khác nhau"
   ],
   [
    "Các chỉ dấu dùng dựng cây dự kiến đặt hai mẫu trong cùng một miền tham chiếu.",
    "Các chỉ dấu dùng dựng cây dự kiến tách hai mẫu vào hai miền tham chiếu."
   ]
  ]
 },
 "V3": {
  "name": "Kiểm soát vi khuẩn",
  "lead": "Một hạt biến mất khỏi ảnh phía sau màng có thể vẫn nằm ở mặt trước. Muốn biết hạt còn hay đã vỡ, phải biết hạt được đếm ở đâu.",
  "href": "vi-sinh-vat/chuong/vsv-ch-04.html",
  "parts": [
   {
    "name": "Mục tiêu đặt trước khi đọc kết quả",
    "en": "Defining the goal of microbial control",
    "href": "vi-sinh-vat/chuong/vsv-ch-04.html#vsv-ch-04-muc-1"
   },
   {
    "name": "Động học giảm log và cách đọc hai điểm đầu",
    "en": "Log reduction kinetics and interpreting initial measurements",
    "href": "vi-sinh-vat/chuong/vsv-ch-04.html#vsv-ch-04-muc-2"
   },
   {
    "name": "Điều gì làm đáp ứng thay đổi",
    "en": "Factors that affect the response",
    "href": "vi-sinh-vat/chuong/vsv-ch-04.html#vsv-ch-04-muc-3"
   },
   {
    "name": "Cơ chế vật lý và hóa học ở mức khái niệm",
    "en": "Physical and chemical mechanisms of microbial control",
    "href": "vi-sinh-vat/chuong/vsv-ch-04.html#vsv-ch-04-muc-4"
   },
   {
    "name": "Bảo quản mẫu và kiểm chất lượng",
    "en": "Sample preservation and quality control",
    "href": "vi-sinh-vat/chuong/vsv-ch-04.html#vsv-ch-04-muc-5"
   }
  ],
  "cards": [
   [
    "Ít hạt sau màng lọc có nghĩa là gì?",
    "Số hạt ở một phía của màng và tổng số hạt ở cả hệ là hai đại lượng khác nhau.",
    "Một hạt biến mất khỏi ảnh phía sau màng có thể vẫn nằm ở mặt trước. Muốn biết hạt còn hay đã vỡ, phải biết hạt được đếm ở đâu.",
    "Đặt số hạt tìm lại ở từng phía vào cùng một phép cộng.",
    ""
   ],
   [
    "Tỷ lệ thu hồi (recovery)",
    "Phần số hạt ban đầu tìm lại được ở các nơi đã kiểm tra.",
    "",
    "",
    ""
   ],
   [
    "Khả năng sống (viability)",
    "Khả năng còn hoạt động sống theo một tiêu chí đã xác định; hình dạng riêng lẻ chưa đủ để kết luận.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt giữ hạt ở màng với đánh giá khả năng sống",
   [
    "Hạt nguyên vẹn bị giữ ở màng",
    "Hạt vỡ thành mảnh nhỏ"
   ],
   [
    "Nhiều hạt nguyên vẹn còn ở màng và cộng hai phía sẽ tìm lại gần đủ số đầu.",
    "Tổng số hạt nguyên vẹn thu hồi ở hai phía sẽ thấp dù tìm thấy nhiều mảnh."
   ]
  ]
 },
 "V4": {
  "name": "Sinh trưởng phần 1: nhu cầu và môi trường",
  "lead": "Trên nhãn, gam nước cho biết có bao nhiêu nước. Đại lượng a_w trả lời câu khác: trạng thái của lượng nước đó trong mẫu so với nước tinh khiết ra sao.",
  "href": "vi-sinh-vat/chuong/vsv-ch-05.html",
  "parts": [
   {
    "name": "Nhiệt độ, pH và nước khả dụng",
    "en": "Temperature, pH and water availability",
    "href": "vi-sinh-vat/chuong/vsv-ch-05.html#vsv-ch-05-muc-1"
   },
   {
    "name": "Chất dinh dưỡng và yếu tố sinh trưởng",
    "en": "Nutrients and growth factors",
    "href": "vi-sinh-vat/chuong/vsv-ch-05.html#vsv-ch-05-muc-2"
   },
   {
    "name": "Oxy là nguồn lợi trong một số đường chuyển hóa và cũng là áp lực",
    "en": "Oxygen in metabolism and oxidative stress",
    "href": "vi-sinh-vat/chuong/vsv-ch-05.html#vsv-ch-05-muc-3"
   },
   {
    "name": "Thành phần môi trường và mục đích sử dụng",
    "en": "Growth media and their uses",
    "href": "vi-sinh-vat/chuong/vsv-ch-05.html#vsv-ch-05-muc-4"
   },
   {
    "name": "Đọc điều kiện khi câu hỏi về nguyên nhân",
    "en": "Interpreting conditions in causal questions",
    "href": "vi-sinh-vat/chuong/vsv-ch-05.html#vsv-ch-05-muc-5"
   }
  ],
  "cards": [
   [
    "Cùng lượng nước, nước có sẵn như nhau?",
    "Hoạt độ nước mô tả mức nước sẵn có trong một hệ so với nước tinh khiết ở cùng nhiệt độ.",
    "Trên nhãn, gam nước cho biết có bao nhiêu nước. Đại lượng a_w trả lời câu khác: trạng thái của lượng nước đó trong mẫu so với nước tinh khiết ra sao.",
    "Đọc tên đại lượng đứng cạnh số đo. Số gam và tỷ số a_w trả lời hai câu hỏi khác nhau.",
    ""
   ],
   [
    "Hàm lượng nước (water content)",
    "Lượng nước trên một khối lượng hoặc thể tích mẫu đã nêu.",
    "",
    "",
    ""
   ],
   [
    "Hoạt độ nước (water activity, a_w)",
    "Tỷ số áp suất hơi nước cân bằng phía trên mẫu so với nước tinh khiết ở cùng nhiệt độ.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đọc đúng hàm lượng nước và hoạt độ nước",
   [
    "Cùng hàm lượng nên a_w bằng nhau",
    "Cùng hàm lượng vẫn có thể khác a_w"
   ],
   [
    "Tỷ số áp suất hơi cân bằng của hai mẫu với chuẩn nước tinh khiết sẽ bằng nhau.",
    "Hai tỷ số đo được có thể khác nhau dù số gam nước bằng nhau."
   ]
  ]
 },
 "V5": {
  "name": "Sinh trưởng phần 2: định lượng và đường cong",
  "lead": "Hãy nhìn nhãn trục tung trước. Một đường OD nằm ngang nghĩa là máy cho cùng số đọc. Để biết số tế bào có ngừng tăng hay chưa, có thể đối chiếu với một phép đếm độc lập.",
  "href": "vi-sinh-vat/chuong/vsv-ch-06.html",
  "parts": [
   {
    "name": "Phân đôi và công thức thời gian thế hệ",
    "en": "Binary fission and generation time",
    "href": "vi-sinh-vat/chuong/vsv-ch-06.html#vsv-ch-06-muc-1"
   },
   {
    "name": "Bốn pha và dấu hiệu trong hình gốc",
    "en": "Recognizing the four phases of a growth curve",
    "href": "vi-sinh-vat/chuong/vsv-ch-06.html#vsv-ch-06-muc-2"
   },
   {
    "name": "Buồng đếm và CFU đổi về mật độ bằng hai mẫu số khác nhau",
    "en": "Counting chambers and colony counts use different denominators",
    "href": "vi-sinh-vat/chuong/vsv-ch-06.html#vsv-ch-06-muc-3"
   },
   {
    "name": "Lọc, MPN, OD, chuyển hóa và sinh khối",
    "en": "Filtration, MPN, optical density, metabolism and biomass",
    "href": "vi-sinh-vat/chuong/vsv-ch-06.html#vsv-ch-06-muc-4"
   },
   {
    "name": "Đọc song song các đường theo thời gian",
    "en": "Comparing time courses",
    "href": "vi-sinh-vat/chuong/vsv-ch-06.html#vsv-ch-06-muc-5"
   }
  ],
  "cards": [
   [
    "Một đường nằm ngang có thật sự là pha cân bằng?",
    "Độ đục phản ánh ánh sáng bị tán xạ bởi các hạt trong mẫu; số tế bào và độ đục không phải lúc nào cũng tăng theo cùng một tỷ lệ.",
    "Hãy nhìn nhãn trục tung trước. Một đường OD nằm ngang nghĩa là máy cho cùng số đọc. Để biết số tế bào có ngừng tăng hay chưa, có thể đối chiếu với một phép đếm độc lập.",
    "Tìm kết quả có đơn vị trực tiếp là tế bào trên thể tích.",
    ""
   ],
   [
    "OD (optical density)",
    "Đại lượng quang học dùng để theo dõi độ đục; chỉ có thể quy sang mật độ trong miền hiệu chuẩn thích hợp.",
    "",
    "",
    ""
   ],
   [
    "Mật độ tế bào (cell density)",
    "Số tế bào trong một đơn vị thể tích, chẳng hạn tế bào/mL.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đối chiếu OD với độ tăng mật độ tế bào",
   [
    "Mật độ tế bào giữ nguyên",
    "Mật độ tăng trong lúc số đọc OD đứng yên"
   ],
   [
    "Phép đếm trực tiếp trong cùng đơn vị thể tích cho hai giá trị xấp xỉ nhau.",
    "Phép đếm trực tiếp ở phút 60 cao hơn phút 30, vượt sai số đếm."
   ]
  ]
 },
 "V6": {
  "name": "Nấm men",
  "lead": "Lùi về khung sớm rồi theo cùng một tế bào đến khung muộn. Tìm chỗ mới xuất hiện trên đường viền và xem khối tế bào nhỏ lớn lên từ đâu.",
  "href": "vi-sinh-vat/chuong/vsv-ch-07.html",
  "parts": [
   {
    "name": "Nhìn tế bào mẹ, chồi và giả sợi",
    "en": "Recognizing mother cells, buds and pseudohyphae",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-1",
    "ex": "Trong nảy chồi (budding), hãy nhìn chỗ lồi đầu tiên, rồi theo dõi nó lớn lên trên tế bào (cell) nào. Nếu nhiều tế bào kéo dài tiếp tục dính nhau, các eo qua nhiều chỗ nối giúp nhận ra giả sợi (pseudohyphae)."
   },
   {
    "name": "Nhận biết nấm men bằng cấu trúc tế bào",
    "en": "Identifying yeasts by cell structure",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-2",
    "ex": "Nấm men (yeast) có thể chỉ gồm một tế bào (cell) nhưng tế bào ấy có nhân được bao bởi màng. Dấu hiệu ở nhân tế bào (nucleus) cho biết đây là sinh vật nhân thực (eukaryotic) ngay cả khi kích thước trên ảnh còn nhỏ."
   },
   {
    "name": "Vách, chu chất và màng khác nhau thế nào",
    "en": "The cell wall, periplasm and plasma membrane",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-3",
    "ex": "Vách nấm men (yeast cell wall) ở ngoài giúp chịu lực. Màng sinh chất (plasma membrane) nằm phía trong và kiểm soát chất ra vào, còn chu chất (periplasm) của nấm men (yeast) là khoảng giữa màng và vách. Tên “chu chất” ở đây phải được đọc theo cấu trúc riêng của nấm men."
   },
   {
    "name": "Đọc các bào quan như một tuyến công việc",
    "en": "Following the secretory pathway through organelles",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-4",
    "ex": "Hãy theo một protein được tiết thay vì học thuộc tên các bào quan (organelle) tách rời. Protein đi qua lưới nội chất (endoplasmic reticulum) và bộ Golgi (Golgi apparatus), rồi theo túi đến màng sinh chất (plasma membrane) để được giải phóng ra ngoài."
   },
   {
    "name": "Khi nào hô hấp, khi nào lên men",
    "en": "Respiration and fermentation in yeasts",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-5",
    "ex": "Đường phân (glycolysis) tạo pyruvate và cung cấp một phần năng lượng cho tế bào (cell). Trong lên men (fermentation) rượu, chuyển pyruvate thành ethanol giúp tái tạo NAD⁺ (oxidized nicotinamide adenine dinucleotide). Nhờ có lại chất nhận electron (electron acceptor) này, đường phân có thể tiếp tục."
   },
   {
    "name": "Nảy chồi, chia đôi và vòng đời n ↔ 2n",
    "en": "Budding, fission and the haploid–diploid life cycle",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-6",
    "ex": "Nảy chồi (budding) và phân đôi (binary fission) mô tả cách tế bào (cell) tạo con. Bội thể (ploidy) trả lời một câu khác về số bộ nhiễm sắc thể (chromosome) trong mỗi nhân. Nhìn thấy vách ngăn (septum) chưa cho biết nhân đang là n hay 2n."
   },
   {
    "name": "Định danh và phân loại",
    "en": "Identification and classification",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-7",
    "ex": "Hình thái (morphology) và cách sinh sản giúp thu hẹp số ứng viên. Khi nhiều loài có dáng giống nhau, cần một chỉ dấu phân tử (molecular marker) có thể phân biệt chúng và một bộ tham chiếu có các loài cần so."
   },
   {
    "name": "Đếm trực tiếp và đếm khuẩn lạc đo hai đại lượng khác nhau",
    "en": "Direct cell counts and colony counts",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-muc-8",
    "ex": "Đếm tế bào mẹ (mother cell) với chồi phải nói rõ tiêu chí tính một hay hai tế bào (cell). Còn CFU (colony-forming unit) phụ thuộc số đơn vị tạo được khuẩn lạc (colony), nên một cặp chưa tách có thể chỉ đóng góp một CFU."
   },
   {
    "name": "Phân biệt nấm men, nấm sợi và nguyên sinh vật",
    "en": "Distinguishing yeasts, molds and protists",
    "href": "vi-sinh-vat/chuong/vsv-ch-07.html#vsv-ch-07-so-sanh",
    "ex": "Tìm ngay vị trí vật liệu mới xuất hiện. Nảy chồi (budding) tạo một phần lồi trên thân mẹ, còn khuẩn ty (hypha) dài ra ở đỉnh. Nếu hình có các eo giữa nhiều tế bào (cell) dài, hãy xét thêm giả sợi (pseudohyphae). Đối với nguyên sinh vật (protist), các dấu hiệu như lục lạp (chloroplast) hay thu nhận hạt thức ăn giúp phân biệt chức năng."
   }
  ],
  "cards": [
   [
    "Chồi xuất hiện ở đâu giữa hai khung?",
    "Nấm men nảy chồi tạo một chỗ lồi khu trú trên tế bào mẹ; ở nấm men phân đôi điển hình, tế bào dài ra và hình thành vách ngăn ngang.",
    "Lùi về khung sớm rồi theo cùng một tế bào đến khung muộn. Tìm chỗ mới xuất hiện trên đường viền và xem khối tế bào nhỏ lớn lên từ đâu.",
    "Theo vị trí chỗ nối qua hai khung. Độ lớn hai phần ở một thời điểm có thể đánh lừa mắt.",
    ""
   ],
   [
    "Chồi (bud)",
    "Phần mọc ra ở một vị trí trên tế bào mẹ, lớn dần thành tế bào con.",
    "",
    "",
    ""
   ],
   [
    "Vách ngăn (septum)",
    "Vách hình thành giữa hai phần sắp tách; ý nghĩa phụ thuộc vị trí và hình dạng tế bào trước đó.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt nảy chồi và phân đôi bằng trình tự hình",
   [
    "Nảy chồi",
    "Phân đôi ở nấm men hình que"
   ],
   [
    "Một chỗ lồi ban đầu nhỏ ở bên tế bào mẹ sẽ lớn lên, vẫn nối với mẹ qua cổ hẹp.",
    "Một tế bào dài ra trước khi xuất hiện vách ngang gần giữa thân."
   ]
  ]
 },
 "V7": {
  "name": "Nấm sợi",
  "lead": "Một cụm hạt trong ảnh phẳng có thể trông giống một túi. Hãy lần theo thành bao xem nó có thực sự khép kín quanh cả cụm ở giai đoạn trước khi hạt rời ra hay không. Trong bài này, bào tử vô tính trong nang là sporangiospore. Bào tử hữu tính trong túi ascus được gọi là ascospore.",
  "href": "vi-sinh-vat/chuong/vsv-ch-08.html",
  "parts": [
   {
    "name": "Khuẩn ty và hệ sợi đảm nhiệm vai trò khác nhau",
    "en": "Roles of individual hyphae and the mycelium",
    "href": "vi-sinh-vat/chuong/vsv-ch-08.html#vsv-ch-08-muc-1",
    "ex": "Khuẩn ty (hypha) là từng ống đang lớn, hệ sợi (mycelium) là cả mạng các ống. Một đỉnh sợi mọc xa sẽ tăng phạm vi lan, trong khi mọc thêm nhiều nhánh trong phạm vi cũ có thể làm mạng dày hơn."
   },
   {
    "name": "Đọc vị trí của bào tử vô tính",
    "en": "Locating asexual spores",
    "href": "vi-sinh-vat/chuong/vsv-ch-08.html#vsv-ch-08-muc-2",
    "ex": "Nhìn quanh từng hạt xem có thành túi bao ngoài cả cụm hay không. Túi bào tử (sporangium) chứa bào tử (spore) bên trong, còn bào tử đính (conidia) phát sinh ra ngoài, đôi khi xếp thành chuỗi."
   },
   {
    "name": "Bào tử hữu tính và dấu hiệu vòng đời",
    "en": "Sexual spores and life cycle stages",
    "href": "vi-sinh-vat/chuong/vsv-ch-08.html#vsv-ch-08-muc-3",
    "ex": "Hình một hạt nhỏ chưa cho biết hạt thuộc nhánh hữu tính. Lần theo sự thay đổi bội thể (ploidy) và tìm hai sự kiện riêng là hợp nhân (karyogamy) và giảm phân (meiosis)."
   },
   {
    "name": "Tên nhóm và cách nhận biết đại diện",
    "en": "Recognizing representative fungal groups",
    "href": "vi-sinh-vat/chuong/vsv-ch-08.html#vsv-ch-08-muc-4",
    "ex": "Sau khi có bằng chứng về giảm phân (meiosis) trên nhánh đang theo, hãy trở lại vị trí bào tử (spore). Nang hữu tính (ascus) của nấm túi (sac fungi) chứa bào tử bên trong, còn đảm của nấm đảm (basidiomycetes) thường mang bào tử bên ngoài."
   },
   {
    "name": "Định lượng nấm sợi, nấm men và vi khuẩn",
    "en": "Quantifying molds, yeasts and bacteria",
    "href": "vi-sinh-vat/chuong/vsv-ch-08.html#vsv-ch-08-muc-5",
    "ex": "Đếm được mười đoạn khuẩn ty (hypha) chưa cho biết chúng bắt nguồn từ bao nhiêu cá thể, vì một mạng có thể bị chia thành nhiều mảnh. Khi hỏi lượng vật chất, sinh khối (biomass) khô phù hợp hơn. Khi hỏi số đơn vị tạo khuẩn lạc (colony-forming unit), hãy báo CFU."
   }
  ],
  "cards": [
   [
    "Bào tử nằm trong túi hay gắn ở bên ngoài?",
    "Vị trí bào tử so với cấu trúc mang bào tử giúp phân biệt bào tử túi vô tính với bào tử đính.",
    "Một cụm hạt trong ảnh phẳng có thể trông giống một túi. Hãy lần theo thành bao xem nó có thực sự khép kín quanh cả cụm ở giai đoạn trước khi hạt rời ra hay không. Trong bài này, bào tử vô tính trong nang là sporangiospore. Bào tử hữu tính trong túi ascus được gọi là ascospore.",
    "Phân biệt vách của từng bào tử với thành chung bao quanh nhiều bào tử.",
    ""
   ],
   [
    "Túi bào tử vô tính (sporangium)",
    "Cấu trúc bao chứa bào tử túi vô tính (sporangiospore).",
    "",
    "",
    ""
   ],
   [
    "Bào tử đính (conidium)",
    "Trong ví dụ này, bào tử vô tính phát triển phía ngoài cấu trúc mang nó, không có thành túi chung bao quanh.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Truy vị trí bào tử về cấu trúc sinh ra chúng",
   [
    "Bào tử hình thành trong túi",
    "Bào tử đính hình thành bên ngoài"
   ],
   [
    "Mặt cắt sẽ cho thấy một thành chung bao quanh các bào tử đang ở bên trong.",
    "Có thể lần theo đường tiếp xúc giữa từng bào tử với cấu trúc sinh nó ở phía ngoài."
   ]
  ]
 },
 "V8": {
  "name": "Nguyên sinh vật",
  "lead": "Hai vùng sáng trên ảnh đều có thể là khoang chứa dịch. Hãy theo vật chất đi vào và theo dõi khoang có xẹp lặp lại hay di chuyển cùng thức ăn.",
  "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html",
  "parts": [
   {
    "name": "Năm nhóm của slide và cách đặt SAR",
    "en": "The five groups in the course and the SAR clade",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-1",
    "ex": "SAR (stramenopiles, alveolates and rhizarians) là tên của nút chung (ancestral node) quy tụ ba nhánh trong cây đang xét. Khi đối chiếu với cách chia năm nhóm trong slide, hãy giữ nguyên từng ví dụ sinh vật rồi xem nhãn ở tầng trên của nó thay đổi thế nào."
   },
   {
    "name": "Roi và bào quan có nguồn gốc ty thể ở Excavata",
    "en": "Flagella and mitochondrion-derived organelles in excavates",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-2",
    "ex": "Trên hình tế bào (cell) có roi, hãy đặt câu hỏi vùng chứa DNA thứ hai nằm trong khoang nào. Kinetoplast là khối DNA trong ty thể (mitochondrion), còn mitosome là tên một bào quan (organelle) có nguồn gốc ty thể ở các đại diện khác. Hai tên ấy chỉ hai đặc điểm khác nhau. Hydrogenosome cũng chỉ cả một bào quan có nguồn gốc ty thể."
   },
   {
    "name": "Hình thể và chức năng của Alveolates và Stramenopiles",
    "en": "Form and function in alveolates and stramenopiles",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-3",
    "ex": "Cả Alveolata và Stramenopiles đều có đại diện thuộc SAR (stramenopiles, alveolates and rhizarians). Túi dưới màng (cortical alveoli) gợi cấu trúc của nhiều Alveolata, còn vỏ silica (siliceous shell) hai phần gợi tảo silic thuộc Stramenopiles. Hãy gắn dấu hiệu ấy với đúng đại diện đang quan sát."
   },
   {
    "name": "Trùng lông qua hai loại nhân và hai loại không bào",
    "en": "Two types of nuclei and vacuoles in ciliates",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-4",
    "ex": "Theo hạt thức ăn để nhận không bào thức ăn (food vacuole), theo chu kỳ thu và đẩy nước để nhận không bào co bóp (contractile vacuole). Hai loại nhân tế bào (nucleus) lại đảm nhiệm việc khác: nhân lớn (macronucleus) chủ yếu phụ trách biểu hiện gene phục vụ hoạt động thường ngày, còn nhân nhỏ (micronucleus) tham gia truyền thông tin di truyền qua quá trình hữu tính."
   },
   {
    "name": "Đọc n và 2n trong vòng đời tảo nâu",
    "en": "Haploid and diploid stages in brown algae",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-5",
    "ex": "Theo số bộ nhiễm sắc thể (chromosome) trên vòng đời tảo nâu (brown alga). Giảm phân (meiosis) đưa từ 2n xuống n, hợp nhất hai giao tử (gamete) đưa từ n lên 2n. Một cơ thể lớn lên qua nguyên phân (mitosis) có thể vẫn giữ nguyên bội thể (ploidy) từ đầu đến cuối pha ấy."
   },
   {
    "name": "Chân giả và vật liệu vỏ ở Rhizaria",
    "en": "Pseudopods and shell composition in rhizarians",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-6",
    "ex": "Hai khung giàu silica có thể thuộc hai nhóm khác nhau. Hãy xem bộ xương tỏa tia hay vỏ hai phần, rồi xét thêm kiểu chân giả (pseudopod). Nhiều trùng lỗ (foraminifer) có mạng chân giả và vỏ calcium carbonate."
   },
   {
    "name": "Archaeplastida và nhánh amip trong khung slide",
    "en": "Archaeplastida and amoeboid groups in the course",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-7",
    "ex": "Lục lạp (chloroplast) giúp hiểu khả năng quang hợp ở các đại diện tảo đỏ (red alga) và tảo lục (green alga) trong Archaeplastida. Ở amip, hãy theo chân giả (pseudopod) và hạt thức ăn. Hai loại dấu hiệu này nói về chức năng của tế bào (cell) trước khi giúp đặt tên nhóm."
   },
   {
    "name": "Hai dạng nấm nhầy có tổ chức khác nhau",
    "en": "Plasmodial and cellular slime molds",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-8",
    "ex": "Quan sát ranh giới quanh từng nhân tế bào (nucleus). Một thể hợp bào nhiều nhân (multinucleate plasmodium) có bào tương (cytosol) chung, còn ở nấm nhầy (slime mold) dạng tế bào, nhiều tế bào tụ họp vẫn giữ màng sinh chất (plasma membrane) riêng. Dáng cả khối có thể khiến hai tổ chức này trông giống nhau."
   },
   {
    "name": "Dinh dưỡng, sinh sản và suy luận từ ảnh",
    "en": "Nutrition, reproduction and interpreting images",
    "href": "vi-sinh-vat/chuong/vsv-ch-09-10.html#vsv-ch-09-10-muc-9",
    "ex": "Thực bào (phagocytosis) cho thấy tế bào (cell) có thể lấy chất hữu cơ qua hạt thức ăn. Nếu nghĩ tới dinh dưỡng hỗn hợp (mixotrophy), hãy tìm cả bằng chứng về nguồn carbon (carbon source) dùng khi quang hợp và sự thu nhận chất hữu cơ ở chính đối tượng đó."
   }
  ],
  "cards": [
   [
    "Trong trùng giày, khoang nào đang làm gì?",
    "Ở trùng giày, không bào thức ăn tiếp nhận các hạt thức ăn, còn không bào co bóp thu và thải nước dư.",
    "Hai vùng sáng trên ảnh đều có thể là khoang chứa dịch. Hãy theo vật chất đi vào và theo dõi khoang có xẹp lặp lại hay di chuyển cùng thức ăn.",
    "Theo một khoang qua thời gian, chú ý thứ rời khoang và nơi thứ đó đi tới.",
    ""
   ],
   [
    "Không bào thức ăn (food vacuole)",
    "Khoang chứa và tiêu hóa các hạt được tế bào tiếp nhận làm thức ăn.",
    "",
    "",
    ""
   ],
   [
    "Không bào co bóp (contractile vacuole)",
    "Hệ khoang tham gia cân bằng nước, thải nước dư ra ngoài theo chu kỳ.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Nhận chức năng không bào từ dòng vật chất",
   [
    "Không bào tiêu hóa thức ăn",
    "Không bào điều hòa nước"
   ],
   [
    "Hạt thức ăn đã được nhận diện sẽ đi vào và di chuyển cùng khoang.",
    "Khoang đầy lên rồi xẹp khi tống dịch ra ngoài, lặp lại ở vùng thải."
   ]
  ]
 },
 "V9": {
  "name": "Virus, viroid và prion",
  "lead": "Dòng chữ «có RNA» mới cho biết loại phân tử. Nó chưa kể phân tử ấy có được bao trong hạt riêng hay có mang thông tin mã hóa protein hay không.",
  "href": "vi-sinh-vat/chuong/vsv-ch-11.html",
  "parts": [
   {
    "name": "Virion, capsid và màng bao",
    "en": "Virions, capsids and envelopes",
    "href": "vi-sinh-vat/chuong/vsv-ch-11.html#vsv-ch-11-muc-1"
   },
   {
    "name": "Ba trục phân loại và câu hỏi về tế bào chủ",
    "en": "Three classification criteria and the role of host cells",
    "href": "vi-sinh-vat/chuong/vsv-ch-11.html#vsv-ch-11-muc-2"
   },
   {
    "name": "Đọc mũi tên thông tin tới mRNA",
    "en": "Following the flow of information to mRNA",
    "href": "vi-sinh-vat/chuong/vsv-ch-11.html#vsv-ch-11-muc-3"
   },
   {
    "name": "Kết cục sinh tan và tiềm tan ở thể thực khuẩn",
    "en": "Lytic and lysogenic outcomes in bacteriophages",
    "href": "vi-sinh-vat/chuong/vsv-ch-11.html#vsv-ch-11-muc-4"
   },
   {
    "name": "Viroid, prion và đủ bằng chứng khi gọi tên",
    "en": "Distinguishing viroids and prions from viruses",
    "href": "vi-sinh-vat/chuong/vsv-ch-11.html#vsv-ch-11-muc-5"
   }
  ],
  "cards": [
   [
    "Cùng có RNA, dữ kiện nào còn thiếu?",
    "Viroid là một RNA vòng nhỏ không mã hóa protein; virus RNA dùng để so sánh trong bài có bộ gene RNA nằm trong hạt mang vỏ protein.",
    "Dòng chữ «có RNA» mới cho biết loại phân tử. Nó chưa kể phân tử ấy có được bao trong hạt riêng hay có mang thông tin mã hóa protein hay không.",
    "Tìm một tập hợp đặc điểm mà chỉ một trong hai hồ sơ có.",
    ""
   ],
   [
    "Viroid",
    "Tác nhân có bộ gene là RNA vòng nhỏ, không mã hóa protein và không có capsid riêng.",
    "",
    "",
    ""
   ],
   [
    "Capsid",
    "Vỏ protein của hạt virus, phân biệt với một protein tình cờ có mặt trong cùng mẫu.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đọc đủ bộ đặc điểm trước khi gọi tên tác nhân",
   [
    "Viroid điển hình",
    "Virus RNA của bảng tham chiếu"
   ],
   [
    "RNA vòng nhỏ, không có phần mã hóa protein, không tạo hạt có capsid riêng.",
    "Bộ gene RNA nằm trong hạt có capsid; bộ gene của virus tham chiếu này mang thông tin mã hóa protein."
   ]
  ]
 },
 "V10": {
  "name": "Định danh vi sinh vật",
  "lead": "Nếu 20 ký tự trùng hết, ta biết chắc về 20 vị trí đó. Muốn suy ra cả đoạn dài hay tên loài, còn phải biết vị trí chưa xét và đoạn nào giúp phân biệt các ứng viên.",
  "href": "vi-sinh-vat/chuong/vsv-ch-12.html",
  "parts": [
   {
    "name": "Định danh, phân loại và tài liệu tham chiếu",
    "en": "Microbial identification, classification and reference materials",
    "href": "vi-sinh-vat/chuong/vsv-ch-12.html#vsv-ch-12-muc-1"
   },
   {
    "name": "Đọc khóa kiểu hình và đối chứng",
    "en": "Interpreting phenotypic keys and controls",
    "href": "vi-sinh-vat/chuong/vsv-ch-12.html#vsv-ch-12-muc-2"
   },
   {
    "name": "Chọn chỉ dấu phân tử theo nhóm",
    "en": "Selecting molecular markers by taxonomic group",
    "href": "vi-sinh-vat/chuong/vsv-ch-12.html#vsv-ch-12-muc-3"
   },
   {
    "name": "Đọc bảng căn chỉnh và cây",
    "en": "Interpreting sequence alignments and phylogenetic trees",
    "href": "vi-sinh-vat/chuong/vsv-ch-12.html#vsv-ch-12-muc-4"
   },
   {
    "name": "Phổ protein và cách viết kết luận",
    "en": "Protein spectra and reporting confidence",
    "href": "vi-sinh-vat/chuong/vsv-ch-12.html#vsv-ch-12-muc-5"
   }
  ],
  "cards": [
   [
    "Hai kết quả giống nhau 100% ở đâu?",
    "Độ giống của phần đã căn chỉnh và tỷ lệ trình tự được phần đó bao phủ là hai thông tin khác nhau.",
    "Nếu 20 ký tự trùng hết, ta biết chắc về 20 vị trí đó. Muốn suy ra cả đoạn dài hay tên loài, còn phải biết vị trí chưa xét và đoạn nào giúp phân biệt các ứng viên.",
    "Hãy tìm vị trí mà nếu đổi từ A sang B, ký tự dự đoán cũng đổi.",
    ""
   ],
   [
    "Độ đồng nhất (identity)",
    "Tỷ lệ vị trí trùng nhau trong phần đã căn chỉnh, theo quy ước của bảng.",
    "",
    "",
    ""
   ],
   [
    "Độ bao phủ truy vấn (query coverage)",
    "Phần chiều dài của trình tự đang hỏi nằm trong đoạn căn chỉnh.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Cân sức phân biệt của đoạn căn chỉnh",
   [
    "Mẫu thuộc A",
    "Mẫu thuộc B"
   ],
   [
    "Ký tự đã đọc ở vị trí đã xác nhận phân biệt A/B phải khớp A.",
    "Ký tự ở chính vị trí phân biệt ấy phải khớp B."
   ]
  ]
 },
 "V11": {
  "name": "Protein đơn bào",
  "lead": "Đọc 50% như «50 g protein trong 100 g chất khô». Túi có tỷ lệ thấp hơn vẫn có thể chứa nhiều protein hơn nếu khối lượng chất khô đủ lớn.",
  "href": "vi-sinh-vat/chuong/vsv-tuan-13.html",
  "parts": [
   {
    "name": "Protein đơn bào là gì",
    "en": "What is single-cell protein?",
    "href": "vi-sinh-vat/chuong/vsv-tuan-13.html#vsv-tuan-13-muc-1"
   },
   {
    "name": "Từ nguồn dinh dưỡng tới đầu ra",
    "en": "From nutrients to products",
    "href": "vi-sinh-vat/chuong/vsv-tuan-13.html#vsv-tuan-13-muc-2"
   },
   {
    "name": "Hàm lượng protein và khối lượng protein",
    "en": "Protein content and protein mass",
    "href": "vi-sinh-vat/chuong/vsv-tuan-13.html#vsv-tuan-13-muc-3"
   },
   {
    "name": "Tín hiệu dinh dưỡng, đối tượng và giới hạn",
    "en": "Nutritional evidence, study population and limitations",
    "href": "vi-sinh-vat/chuong/vsv-tuan-13.html#vsv-tuan-13-muc-4"
   },
   {
    "name": "Cách đọc bài tổng quan để trả lời một câu thi",
    "en": "Reading a review to answer an exam question",
    "href": "vi-sinh-vat/chuong/vsv-tuan-13.html#vsv-tuan-13-muc-5"
   }
  ],
  "cards": [
   [
    "Túi nào cung cấp nhiều gam protein hơn?",
    "Hàm lượng protein theo phần trăm chất khô phải nhân với khối lượng chất khô để ra khối lượng protein.",
    "Đọc 50% như «50 g protein trong 100 g chất khô». Túi có tỷ lệ thấp hơn vẫn có thể chứa nhiều protein hơn nếu khối lượng chất khô đủ lớn.",
    "Viết đơn vị sau phép nhân: g chất khô × g protein/g chất khô.",
    ""
   ],
   [
    "Hàm lượng protein (protein content)",
    "Trong bài này là gam protein trên 100 g chất khô.",
    "",
    "",
    ""
   ],
   [
    "Khối lượng chất khô (dry mass)",
    "Phần khối lượng sau khi loại nước theo định nghĩa đo của bảng.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đổi phần trăm protein sang gam trong cả mẫu",
   [
    "Túi A có nhiều gam protein hơn",
    "Túi B có nhiều gam protein hơn"
   ],
   [
    "Tích khối lượng chất khô với tỷ phần protein của A sẽ lớn hơn tích của B.",
    "Tích đó của B sẽ lớn hơn dù phần trăm protein của B thấp hơn."
   ]
  ]
 },
 "V12": {
  "name": "Bioethanol từ Azolla",
  "lead": "Nồng độ cho biết mỗi lít có bao nhiêu gam ethanol. Hiệu suất theo đường cho biết một gam đường đã tiêu thụ tương ứng bao nhiêu gam ethanol tạo thành. Bài này giả sử lượng ethanol ban đầu bằng không.",
  "href": "vi-sinh-vat/chuong/vsv-tuan-14.html",
  "parts": [
   {
    "name": "Đọc nguyên liệu và tách hai bước",
    "en": "From feedstock to product in two stages",
    "href": "vi-sinh-vat/chuong/vsv-tuan-14.html#vsv-tuan-14-muc-1"
   },
   {
    "name": "Đường, NAD⁺ và sản phẩm ethanol",
    "en": "Sugar, NAD⁺ and ethanol production",
    "href": "vi-sinh-vat/chuong/vsv-tuan-14.html#vsv-tuan-14-muc-2"
   },
   {
    "name": "Đọc Hình 6a–b và giải quyết phần tên bị đảo",
    "en": "Interpreting Figure 6a–b when labels are reversed",
    "href": "vi-sinh-vat/chuong/vsv-tuan-14.html#vsv-tuan-14-muc-3"
   },
   {
    "name": "Nồng độ, hiệu suất và đúng mẫu số",
    "en": "Concentration, yield and the correct denominator",
    "href": "vi-sinh-vat/chuong/vsv-tuan-14.html#vsv-tuan-14-muc-4"
   },
   {
    "name": "Từ một bảng kết quả tới phát biểu có căn cứ",
    "en": "Drawing conclusions from a data table",
    "href": "vi-sinh-vat/chuong/vsv-tuan-14.html#vsv-tuan-14-muc-5"
   }
  ],
  "cards": [
   [
    "Nhiều ethanol hơn trên mỗi lít hay mỗi gam đường?",
    "Nồng độ ethanol và hiệu suất tính theo lượng đường đã tiêu thụ dùng hai mẫu số khác nhau.",
    "Nồng độ cho biết mỗi lít có bao nhiêu gam ethanol. Hiệu suất theo đường cho biết một gam đường đã tiêu thụ tương ứng bao nhiêu gam ethanol tạo thành. Bài này giả sử lượng ethanol ban đầu bằng không.",
    "Đi từ g/L đến g, rồi mới chia cho số gam đường đã tiêu thụ.",
    ""
   ],
   [
    "Nồng độ ethanol (ethanol concentration)",
    "Khối lượng ethanol trên một đơn vị thể tích dịch, chẳng hạn g/L.",
    "",
    "",
    ""
   ],
   [
    "Hiệu suất theo đường (ethanol yield on sugar)",
    "Khối lượng ethanol tạo thành chia cho khối lượng đường đã tiêu thụ, tính bằng g/g.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Tách nồng độ ethanol khỏi hiệu suất theo đường",
   [
    "Hồ sơ có nồng độ cao hơn cũng đạt hiệu suất cao hơn",
    "Hiệu suất của hai hồ sơ bằng nhau"
   ],
   [
    "Sau khi đổi g/L ra tổng gam và chia lượng đường đã tiêu thụ, tỷ số sẽ nghiêng về hồ sơ có nồng độ cao.",
    "Hai tỷ số gam ethanol/gam đường đã tiêu thụ sẽ bằng nhau."
   ]
  ]
 },
 "V13": {
  "name": "Penicillin",
  "lead": "Phần trăm tinh khiết theo khối lượng cho biết trong 100 g mẫu có bao nhiêu gam chất đích. Con số này trả lời câu hỏi về thành phần hóa học; tác dụng sinh học cần bằng chứng riêng.",
  "href": "vi-sinh-vat/chuong/vsv-tuan-16.html",
  "parts": [
   {
    "name": "Đọc vòng β-lactam trong lõi cấu trúc",
    "en": "Recognizing the beta-lactam ring in the core structure",
    "href": "vi-sinh-vat/chuong/vsv-tuan-16.html#vsv-tuan-16-muc-1"
   },
   {
    "name": "Đích phân tử và lớp vách",
    "en": "The molecular target and the bacterial cell wall",
    "href": "vi-sinh-vat/chuong/vsv-tuan-16.html#vsv-tuan-16-muc-2"
   },
   {
    "name": "Sinh tổng hợp và các tầng đầu ra của báo cáo",
    "en": "Biosynthesis and the quantities reported at each stage",
    "href": "vi-sinh-vat/chuong/vsv-tuan-16.html#vsv-tuan-16-muc-3"
   },
   {
    "name": "Đọc nồng độ, lượng sản phẩm và độ tinh khiết",
    "en": "Concentration, product amount and purity",
    "href": "vi-sinh-vat/chuong/vsv-tuan-16.html#vsv-tuan-16-muc-4"
   },
   {
    "name": "Cách kết nối bài đọc với câu thi",
    "en": "Connecting the readings to exam questions",
    "href": "vi-sinh-vat/chuong/vsv-tuan-16.html#vsv-tuan-16-muc-5"
   }
  ],
  "cards": [
   [
    "Khối lượng mẫu và khối lượng penicillin",
    "Hai mẫu có cùng khối lượng vẫn có thể chứa lượng penicillin khác nhau do khác tỷ phần khối lượng của chất đích.",
    "Phần trăm tinh khiết theo khối lượng cho biết trong 100 g mẫu có bao nhiêu gam chất đích. Con số này trả lời câu hỏi về thành phần hóa học; tác dụng sinh học cần bằng chứng riêng.",
    "Xác định mẫu số của dấu % trước khi đổi ra gam chất đích.",
    ""
   ],
   [
    "Độ tinh khiết theo khối lượng (mass purity)",
    "Khối lượng chất đích chia cho tổng khối lượng mẫu, cùng đơn vị.",
    "",
    "",
    ""
   ],
   [
    "Hoạt tính sinh học (biological activity)",
    "Đáp ứng theo tiêu chí sinh học xác định; không tự suy ra toàn bộ từ số gam mẫu.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt tỷ phần, khối lượng và hoạt tính của penicillin",
   [
    "Hai mẫu cùng khối lượng penicillin",
    "Mẫu A có nhiều penicillin hơn"
   ],
   [
    "Trong hai mẫu có cùng khối lượng, phần trăm khối lượng penicillin sẽ bằng nhau.",
    "Trong hai mẫu có cùng khối lượng, phần trăm khối lượng penicillin ở A sẽ cao hơn."
   ]
  ]
 },
 "T1": {
  "name": "Những khái niệm căn bản về sự sống và tế bào",
  "lead": "Hãy hỏi riêng hai việc. Cái gì cung cấp năng lượng cho tế bào? Nguyên tử carbon trong phần tế bào mới đến từ đâu? Cùng dùng ánh sáng, hai tế bào vẫn có thể lấy carbon từ hai nguồn khác nhau.",
  "href": "sinh-hoc-te-bao/chuong/vn01.html",
  "parts": [
   {
    "name": "Tế bào là đơn vị của sự sống",
    "en": "The cell as the basic unit of life",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-1",
    "ex": "Hãy nhìn đường ranh giới quanh một tế bào rồi hỏi chất nào có thể qua đó. Bên trong ranh giới ấy, tế bào dùng vật liệu và năng lượng để tiếp tục sống."
   },
   {
    "name": "Tổ chức, thông tin và đáp ứng môi trường",
    "en": "Cell organization, biological information and responses to the environment",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-2",
    "ex": "Một tế bào đổi hướng bơi ngay sau khi nhận tín hiệu có thể dùng ngay những protein đã có. DNA (deoxyribonucleic acid) vẫn mang chỉ dẫn tạo protein, còn thời gian đáp ứng giúp đoán tế bào đã dùng bộ máy sẵn có hay chờ tổng hợp thêm."
   },
   {
    "name": "Từ hóa học tiền sinh học đến mô hình tế bào sơ khai",
    "en": "From prebiotic chemistry to model protocells",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-3",
    "ex": "Trước hết cần nguyên liệu để tạo các phân tử lớn, rồi cần một khoang giữ chúng ở gần nhau. Một mô hình có thêm khả năng sao chép thông tin sẽ giải thích được vì sao đặc điểm có thể truyền sang thế hệ sau."
   },
   {
    "name": "Tiến hóa khoang nội bào và nội cộng sinh",
    "en": "The evolution of cellular compartments and endosymbiosis",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-4",
    "ex": "Khi xét nguồn gốc ty thể (mitochondrion), hãy ghép hai câu hỏi. Cấu trúc màng hiện ra thế nào trên ảnh, và DNA (deoxyribonucleic acid) của ty thể gần với nhóm sinh vật nào khi so trình tự?"
   },
   {
    "name": "Dị hóa, đồng hóa và các kiểu dinh dưỡng",
    "en": "Catabolism, anabolism and modes of nutrition",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-5",
    "ex": "Muốn hiểu cách tế bào tự nuôi mình, hãy lần riêng đường vật liệu và đường năng lượng. Dị hóa (catabolism) có thể cung cấp năng lượng, còn đồng hóa (anabolism) dùng năng lượng và nguồn carbon (carbon source) để xây chất mới."
   },
   {
    "name": "Virus, viroid và prion ở cấp độ cấu trúc",
    "en": "Comparing the structures of viruses, viroids and prions",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-6",
    "ex": "Khi gặp tác nhân nhỏ hơn tế bào, hãy kiểm kê thành phần trước. Hạt virus (virus particle) có bộ gene và vỏ protein, viroid là RNA vòng nhỏ, còn prion truyền một kiểu gấp của protein."
   },
   {
    "name": "Vận dụng vào một hồ sơ dinh dưỡng và nguồn gốc",
    "en": "Interpreting evidence about nutrition and evolutionary origins",
    "href": "sinh-hoc-te-bao/chuong/vn01.html#vn01-muc-7",
    "ex": "Phát hiện chất hữu cơ trong bình chỉ cho biết chất đó có mặt. Muốn nói tế bào dùng CO₂ làm nguồn carbon (carbon source), cần bằng chứng carbon của CO₂ xuất hiện trong vật chất mới của tế bào."
   }
  ],
  "cards": [
   [
    "Cơ thể này lấy carbon từ đâu?",
    "Biết ánh sáng cung cấp năng lượng vẫn chưa xác định được nguồn carbon dùng để tạo sinh khối.",
    "Hãy hỏi riêng hai việc. Cái gì cung cấp năng lượng cho tế bào? Nguyên tử carbon trong phần tế bào mới đến từ đâu? Cùng dùng ánh sáng, hai tế bào vẫn có thể lấy carbon từ hai nguồn khác nhau.",
    "Tìm phép đo đi theo chính nguyên tử đang được hỏi.",
    ""
   ],
   [
    "Sinh khối (biomass)",
    "Vật chất cấu tạo cơ thể. Ở đây ta chỉ theo dõi phần tế bào mới tạo.",
    "",
    "",
    ""
   ],
   [
    "Chất đánh dấu đồng vị (isotope tracer)",
    "Một dạng của nguyên tố có thể nhận biết khi nó đi vào sản phẩm. ¹³C giúp lần theo carbon.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt nguồn carbon và nguồn năng lượng",
   [
    "Phần lớn carbon đến từ CO₂",
    "Phần lớn carbon đến từ đường"
   ],
   [
    "Khi chỉ nguồn CO₂ mang ¹³C, phần lớn carbon trong sinh khối mới mang dấu.",
    "Khi chỉ nguồn đường mang ¹³C, phần lớn carbon trong sinh khối mới mang dấu."
   ]
  ]
 },
 "T2": {
  "name": "Cấu trúc tế bào",
  "lead": "Một ảnh cuối giống như ảnh chụp một kiện hàng: thấy nó ở đâu, nhưng chưa biết nó đã qua những trạm nào. Theo dõi cùng một nhóm protein mới tạo sẽ cho biết chặng nào chúng đã đi qua.",
  "href": "sinh-hoc-te-bao/chuong/vn02.html",
  "parts": [
   {
    "name": "Kích thước, hình dạng và phép quan sát",
    "en": "Cell size, shape and microscopy",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-1",
    "ex": "Đọc ảnh bắt đầu bằng kích thước thật của vật. Khi kích thước tăng, phần cần nuôi ở bên trong và phần bề mặt để trao đổi tăng theo hai tốc độ khác nhau."
   },
   {
    "name": "Các lớp bề mặt và bộ máy bên trong vi khuẩn",
    "en": "Bacterial surface layers and intracellular structures",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-2",
    "ex": "Đi từ ngoài vào trong để phân biệt lớp chịu lực với lớp kiểm soát trao đổi. Trong màng vẫn có ribosome tổng hợp protein dù vi khuẩn thiếu nhân được bao bằng màng."
   },
   {
    "name": "Nhân thực, bào tương và sự phân khoang",
    "en": "Eukaryotes, the cytosol and cellular compartments",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-3",
    "ex": "Ở tế bào nhân thực (eukaryotic cell), mRNA (messenger RNA) được tạo trong nhân, đi qua lỗ nhân (nuclear pore) rồi mới gặp ribosome trong tế bào chất (cytoplasm). Hãy lấy phân tử đang theo dõi làm mốc để biết nó đang ở khoang nào."
   },
   {
    "name": "Lớp phủ, mối nối và chức năng ở mô",
    "en": "Cell coats, junctions and tissue function",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-4",
    "ex": "Có hai đường đi khi hai tế bào đứng cạnh nhau. Chất lọt qua khe giữa chúng gợi câu hỏi về mối nối kín (tight junction), còn ion đi từ bào tương (cytosol) này sang bào tương kia gợi câu hỏi về mối nối khe (gap junction)."
   },
   {
    "name": "Lưới nội chất, Golgi và tuyến vận chuyển hàng",
    "en": "The endoplasmic reticulum, Golgi apparatus and cargo trafficking",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-5",
    "ex": "Lần theo một protein sắp tiết từ lưới nội chất (endoplasmic reticulum (ER)) qua Golgi (Golgi apparatus) rồi vào túi. Lúc túi mở ra ngoài, phần protein vốn nằm trong lòng túi (vesicle lumen) tiếp xúc được với dịch ngoài tế bào."
   },
   {
    "name": "Phân giải, khử peroxide và dự trữ",
    "en": "Degradation, peroxide detoxification and storage",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-6",
    "ex": "Xác định chất tế bào cần xử lý trước khi chọn bào quan (organelle). Một protein cũ có thể được lysosome phân giải, còn peroxide phát sinh trong một số phản ứng được xử lý bởi enzyme như catalase ở peroxisome."
   },
   {
    "name": "Ty thể và các kiểu lạp thể",
    "en": "Mitochondria and types of plastids",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-7",
    "ex": "Ty thể (mitochondrion) và lục lạp (chloroplast) đều có hai màng bao, nên cần xem thêm hệ màng bên trong. Mào ty thể là nếp màng trong, còn lục lạp có những túi màng chứa sắc tố quang hợp (photosynthesis)."
   },
   {
    "name": "Vận dụng đọc ảnh và chọn phép kiểm",
    "en": "Interpreting images and choosing an independent test",
    "href": "sinh-hoc-te-bao/chuong/vn02.html#vn02-muc-8",
    "ex": "Sau khi đọc thanh chuẩn (scale bar), hãy xét hai chấm sáng có thể được phân biệt rõ đến đâu. Theo dõi vật liệu tới gần lysosome rồi đo sự phân giải của nó sẽ cung cấp hai loại thông tin bổ sung cho nhau."
   }
  ],
  "cards": [
   [
    "Protein tiết đã đi đến đâu?",
    "Vị trí tích tụ của một protein gợi ý chặng vận chuyển bị nghẽn khi biết vị trí của nó ở các mốc trước đó.",
    "Một ảnh cuối giống như ảnh chụp một kiện hàng: thấy nó ở đâu, nhưng chưa biết nó đã qua những trạm nào. Theo dõi cùng một nhóm protein mới tạo sẽ cho biết chặng nào chúng đã đi qua.",
    "Muốn loại khả năng kẹt trước một trạm, hãy tìm bằng chứng hàng đã đến trạm ấy.",
    ""
   ],
   [
    "Lưới nội chất hạt (rough ER)",
    "Mạng màng gắn ribosome ở phía bào tương. Nhiều protein tiết đi vào lòng lưới nội chất khi được tổng hợp.",
    "",
    "",
    ""
   ],
   [
    "Bộ máy Golgi (Golgi apparatus)",
    "Hệ túi màng nhận hàng từ lưới nội chất, biến đổi rồi phân loại hàng đi tiếp.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Xác định chặng đã đi qua trên tuyến tiết",
   [
    "Chặng từ lưới nội chất đến Golgi bị nghẽn",
    "Chặng từ Golgi ra bề mặt bị nghẽn"
   ],
   [
    "Protein mới tích tụ bên lưới nội chất, rất ít dấu xuất hiện ở Golgi.",
    "Dấu xuất hiện ở Golgi sau lưới nội chất, rồi lưu lại ở Golgi hoặc túi sau Golgi."
   ]
  ]
 },
 "T3": {
  "name": "Màng và vận chuyển vật chất qua màng",
  "lead": "Lúc đầu nước có thể rời tế bào nhanh hơn chất tan đi vào. Muốn đoán thể tích về sau, hãy hỏi thêm liệu chất tan bên ngoài có dần đi vào trong hay không.",
  "href": "sinh-hoc-te-bao/chuong/vn03.html",
  "parts": [
   {
    "name": "Lớp kép lipid và mô hình khảm lỏng",
    "en": "The lipid bilayer and the fluid mosaic model",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-1",
    "ex": "Hai lớp lipid (lipid bilayer) tạo nên ranh giới vẫn cho nhiều phân tử trượt sang bên. Trong thí nghiệm FRAP (fluorescence recovery after photobleaching), những phân tử còn sáng từ vùng lân cận di chuyển vào nên vùng đã tẩy có thể sáng trở lại."
   },
   {
    "name": "Độ lỏng, sterol và tính bất đối xứng",
    "en": "Membrane fluidity, sterols and asymmetry",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-2",
    "ex": "Màng chuyển động được vì các đuôi lipid có thể thay đổi cách xếp cạnh nhau. Hai lá của màng vẫn có thể giữ thành phần khác nhau dù phân tử di chuyển ngay trong từng lá."
   },
   {
    "name": "Tính thấm và các đường vận chuyển thụ động",
    "en": "Permeability and passive transport pathways",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-3",
    "ex": "Muốn dự đoán chiều đi của một ion, ghi riêng bên nào có nồng độ cao và bên nào có điện thế thuận lợi cho điện tích ấy. Sau đó mới hỏi kênh có mở để ion đi qua hay chưa."
   },
   {
    "name": "Thẩm thấu và thể tích tế bào",
    "en": "Osmosis and cell volume",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-4",
    "ex": "Lần này phân tử cần theo dõi là nước. Khi màng giữ lại một chất tan (solute), nước có thể di chuyển và làm đổi thể tích tế bào, cho phép ta nhận ra tác động của dung dịch ngoài."
   },
   {
    "name": "Vận chuyển tích cực nguyên phát và bơm Na⁺/K⁺",
    "en": "Primary active transport and the sodium–potassium pump",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-5",
    "ex": "Bơm dùng ATP (adenosine triphosphate) để duy trì chênh lệch ion mà dòng thụ động (Passive transport) có xu hướng làm giảm. Đếm số Na⁺ và K⁺ theo hai chiều riêng rồi mới tính điện tích chuyển ròng."
   },
   {
    "name": "Đồng chuyển, đối chuyển và hấp thu glucose biểu mô",
    "en": "Symport, antiport and glucose absorption across an epithelium",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-6",
    "ex": "Theo glucose đi qua hai mặt của một tế bào ruột. Ở mặt đỉnh, glucose có thể đi cùng Na⁺ qua SGLT (sodium–glucose cotransporter), còn ở mặt hướng về mô, glucose có thể rời tế bào qua GLUT (facilitative glucose transporter)."
   },
   {
    "name": "Chuyển nhóm trong khi vận chuyển",
    "en": "Group translocation during transport",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-7",
    "ex": "Thông thường ta theo dõi cùng một chất ở hai phía của màng. Với hệ PTS (phosphotransferase system), đường còn nhận phosphate trong lúc được chuyển vào, vì vậy tên phân tử sau khi đi qua cũng thay đổi."
   },
   {
    "name": "Xuất bào, nhập bào và hướng của màng qua túi",
    "en": "Exocytosis, endocytosis and membrane orientation in vesicles",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-8",
    "ex": "Theo một phần protein lúc đầu hướng ra dịch ngoài. Sau nhập bào (endocytosis), nó hướng vào lòng túi (vesicle lumen). Khi túi hòa lại với màng, phần đó lại tiếp xúc với dịch ngoài."
   },
   {
    "name": "Vận dụng tách hàng rào, gradient và năng lực chất tải",
    "en": "Distinguishing barrier properties, gradients and carrier capacity",
    "href": "sinh-hoc-te-bao/chuong/vn03.html#vn03-muc-9",
    "ex": "Khi hấp thu giảm, hãy tách số protein có mặt ở đúng phía khỏi sức kéo của gradient và khả năng làm việc của mỗi protein. Hai tế bào có cùng tổng lượng SGLT (sodium–glucose cotransporter) vẫn có thể có lượng SGLT ở mặt đỉnh khác nhau."
   }
  ],
  "cards": [
   [
    "Cùng co lại, vì sao một tế bào lại nở ra?",
    "Chất tan chỉ duy trì chênh lệch thẩm thấu lâu dài nếu nó khó vượt qua màng trong thời gian quan sát.",
    "Lúc đầu nước có thể rời tế bào nhanh hơn chất tan đi vào. Muốn đoán thể tích về sau, hãy hỏi thêm liệu chất tan bên ngoài có dần đi vào trong hay không.",
    "So một mốc sớm với một mốc muộn và theo dõi cả chất tan lẫn nước.",
    ""
   ],
   [
    "Thẩm thấu (osmosis)",
    "Dòng nước qua màng do chênh lệch thế nước giữa hai phía.",
    "",
    "",
    ""
   ],
   [
    "Chất tan thấm qua màng (permeant solute)",
    "Chất tan có thể đi qua màng đang xét. Mức thấm có ý nghĩa trong một khoảng thời gian cụ thể.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Dùng diễn biến thể tích để suy ra tính thấm",
   [
    "Màng cho X qua chậm",
    "Màng không cho X qua trong thời gian theo dõi"
   ],
   [
    "X dần đi vào, nước trở lại và thể tích hồi phục về gần mức đầu trong mô hình này.",
    "X vẫn ở ngoài, chênh lệch do X duy trì thể tích thấp hơn mức đầu."
   ]
  ]
 },
 "T4": {
  "name": "Trao đổi chất và năng lượng",
  "lead": "Khi cơ chất và chất ức chế tranh cùng một vị trí, cơ chất dồi dào làm enzyme gặp cơ chất thường xuyên hơn. Muốn phân biệt các kiểu ức chế, hãy xem đường tốc độ ở cả vùng cơ chất thấp và vùng gần bão hòa.",
  "href": "sinh-hoc-te-bao/chuong/vn04.html",
  "parts": [
   {
    "name": "Dòng vật chất và tổ chức mạng chuyển hóa",
    "en": "Metabolic flux and the organization of metabolic networks",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-1",
    "ex": "Một bể có nhiều cơ chất (substrate) có thể do đầu vào tăng hoặc đầu ra giảm. Muốn biết nhánh nào đang hoạt động nhanh, phải theo lượng chất đi qua nhánh đó trong một khoảng thời gian."
   },
   {
    "name": "Năng lượng tự do, ATP và ghép phản ứng",
    "en": "Free energy, ATP and coupled reactions",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-2",
    "ex": "Tách hai câu hỏi khi nhìn đồ thị. Chênh lệch hai đầu cho biết ΔG (Gibbs free energy change), còn độ cao tới đỉnh cho biết rào cản. Ghép với thủy phân ATP (adenosine triphosphate) có thể làm tổng ΔG của quá trình trở nên âm."
   },
   {
    "name": "Oxy hóa, khử và các chất mang electron",
    "en": "Oxidation, reduction and electron carriers",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-3",
    "ex": "Kẻ mũi tên theo chiều electron đi. Chất ở đầu mũi tên nhường electron và bị oxy hóa (oxidation), chất ở cuối nhận electron và bị khử (reduced)."
   },
   {
    "name": "Ba bối cảnh tạo ATP",
    "en": "Three mechanisms of ATP production",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-4",
    "ex": "Hãy hỏi phosphate được chuyển thẳng sang ADP (adenosine diphosphate) hay ATP (adenosine triphosphate) được tạo nhờ proton chảy qua màng. Hô hấp và quang hợp (photosynthesis) đều có thể dùng dòng proton, nhưng nguồn năng lượng dựng gradient trong hai hệ khác nhau."
   },
   {
    "name": "Cơ chất, vị trí hoạt động và nhóm hỗ trợ",
    "en": "Substrates, active sites and cofactors",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-5",
    "ex": "Để phản ứng xảy ra, cơ chất (substrate) phải gặp đúng chỗ gắn và enzyme phải ở trạng thái làm việc được. Vì vậy thấy đủ protein enzyme vẫn chưa bảo đảm phản ứng nhanh nếu thiếu yếu tố hỗ trợ (cofactor)."
   },
   {
    "name": "Độ bão hòa và các kiểu ức chế",
    "en": "Enzyme saturation and types of inhibition",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-6",
    "ex": "Khi nhiều vị trí hoạt động (active site) đã bận, thêm cơ chất (substrate) làm tốc độ tăng rất ít. Đọc mức trần Vmax (maximum reaction velocity) rồi tìm nồng độ cơ chất ở nửa trần để so Km (Michaelis constant) giữa hai điều kiện."
   },
   {
    "name": "Phản hồi và đọc kết quả thí nghiệm",
    "en": "Feedback regulation and experimental evidence",
    "href": "sinh-hoc-te-bao/chuong/vn04.html#vn04-muc-7",
    "ex": "Nếu nồng độ sản phẩm cuối cao đi cùng tốc độ nhánh đầu thấp, có thể có phản hồi. Hãy so các điều kiện có cùng lượng enzyme và cơ chất (substrate) ban đầu để xem dữ kiện có thực sự ủng hộ cách giải thích ấy không."
   }
  ],
  "cards": [
   [
    "Tăng cơ chất có cứu được tốc độ phản ứng?",
    "Chất ức chế cạnh tranh thuận nghịch làm tăng nồng độ cơ chất cần để đạt cùng tốc độ, trong khi tốc độ cực đại lý thuyết vẫn giữ nguyên.",
    "Khi cơ chất và chất ức chế tranh cùng một vị trí, cơ chất dồi dào làm enzyme gặp cơ chất thường xuyên hơn. Muốn phân biệt các kiểu ức chế, hãy xem đường tốc độ ở cả vùng cơ chất thấp và vùng gần bão hòa.",
    "So giới hạn mà mỗi đường cong tiến tới khi tăng cơ chất.",
    ""
   ],
   [
    "Cơ chất (substrate)",
    "Chất được enzyme biến đổi trong phản ứng.",
    "",
    "",
    ""
   ],
   [
    "Vận tốc cực đại (Vmax)",
    "Giới hạn tốc độ khi cơ chất bão hòa, với lượng enzyme và điều kiện đo đã cho.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt hai kiểu ức chế từ đường tốc độ",
   [
    "Ức chế cạnh tranh thuận nghịch",
    "Ức chế không cạnh tranh thuần túy"
   ],
   [
    "Đường có I tiến tới cùng Vmax khi nồng độ cơ chất rất cao.",
    "Đường có I tiến tới Vmax thấp hơn ngay cả khi cơ chất bão hòa."
   ]
  ]
 },
 "T5": {
  "name": "Hô hấp tế bào",
  "lead": "Chuỗi hô hấp giúp dồn proton qua màng trong. ATP synthase sử dụng chênh lệch ấy. Khi proton đi đường khác, dòng electron vẫn có thể chạy dù lượng ATP thu được trên mỗi oxygen giảm.",
  "href": "sinh-hoc-te-bao/chuong/vn05.html",
  "parts": [
   {
    "name": "Bản đồ các khoang và các dòng cần theo",
    "en": "Mapping compartments and metabolic fluxes",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-1",
    "ex": "Vạch hai vùng trên sơ đồ: bào tương (cytosol) ở ngoài ty thể (mitochondrion) và chất nền ở trong màng trong. Theo đường carbon từ glucose đến pyruvate rồi tới CO₂, sau đó mới lần đường electron."
   },
   {
    "name": "Đường phân từ glucose đến hai pyruvate",
    "en": "Glycolysis from glucose to two pyruvate molecules",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-2",
    "ex": "Một glucose cho hai phân tử ba carbon, nên những phản ứng sau chỗ tách chạy hai lần trên mỗi glucose. Phần ATP (adenosine triphosphate) tế bào giữ lại bằng số thu trừ số đã chi."
   },
   {
    "name": "Mười bước đường phân trên cùng một cơ sở tính",
    "en": "Following all ten steps of glycolysis per glucose",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-3",
    "ex": "Ở bước PEP (phosphoenolpyruvate) chuyển thành pyruvate, một lần phản ứng cho một ATP (adenosine triphosphate). Hãy ghi rõ đang tính trên một PEP hay trên một glucose để biết khi nào phải nhân hai."
   },
   {
    "name": "Oxy hóa pyruvate và hai vòng acid citric",
    "en": "Pyruvate oxidation and two turns of the citric acid cycle",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-4",
    "ex": "Một pyruvate mất một carbon khi thành acetyl-CoA (acetyl coenzyme A). Hai carbon của nhóm acetyl đi vào chu trình. Hãy đếm CO₂ ròng theo từng bước, vì carbon vừa vào có thể còn nằm trong chất trung gian sau vòng đầu."
   },
   {
    "name": "Chuỗi hô hấp và chất nhận cuối",
    "en": "The respiratory chain and its terminal electron acceptor",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-5",
    "ex": "Lần theo electron từ chất mang đã nhận electron tới oxy ở cuối chuỗi. Các proton được bơm qua màng nhờ năng lượng của dòng đó, nên mũi tên electron và mũi tên proton biểu diễn hai vật khác nhau."
   },
   {
    "name": "Gradient điện hóa proton và ATP synthase",
    "en": "The proton electrochemical gradient and ATP synthase",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-6",
    "ex": "Màng trong giữ hai phía có chênh lệch về proton và điện thế. Khi proton trở về chất nền qua ATP synthase, năng lượng của dòng này giúp ghép ADP (adenosine diphosphate) với phosphate."
   },
   {
    "name": "Hạch toán ATP theo giả định đã công bố",
    "en": "Calculating ATP yield under stated assumptions",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-7",
    "ex": "Cùng một NADH (reduced nicotinamide adenine dinucleotide) được tạo ngoài ty thể (mitochondrion) có thể cho mức ATP (adenosine triphosphate) quy đổi khác nhau tùy đường electron đi vào chuỗi. Trước khi cộng tổng, ghi hệ chuyển và các hệ số ATP mà đề cho."
   },
   {
    "name": "Lên men và cách tái sinh NAD⁺",
    "en": "Fermentation and regeneration of NAD⁺",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-8",
    "ex": "Nếu NAD⁺ (oxidized nicotinamide adenine dinucleotide) không được tái tạo, một bước oxy hóa (oxidation) trong đường phân (glycolysis) sẽ thiếu chất nhận electron (electron acceptor). Lên men (fermentation) chuyển electron của NADH (reduced nicotinamide adenine dinucleotide) sang chất hữu cơ và trả lại NAD⁺ cho đường phân."
   },
   {
    "name": "Nguồn cơ chất và đọc lỗi bằng nhiều chỉ số",
    "en": "Substrate sources and identifying defects from multiple measurements",
    "href": "sinh-hoc-te-bao/chuong/vn05.html#vn05-muc-9",
    "ex": "Nếu ATP (adenosine triphosphate) giảm, hãy xem oxy tiêu thụ và gradient proton (proton gradient) thay đổi theo chiều nào. Dòng electron chậm và proton rò khỏi đường tạo ATP đều có thể làm giảm ATP nhưng tạo các kiểu số đo khác nhau."
   }
  ],
  "cards": [
   [
    "ATP giảm dù ty thể vẫn tiêu thụ oxygen",
    "Dòng electron và dòng tổng hợp ATP có thể thay đổi khác chiều khi proton trở về chất nền theo đường rò.",
    "Chuỗi hô hấp giúp dồn proton qua màng trong. ATP synthase sử dụng chênh lệch ấy. Khi proton đi đường khác, dòng electron vẫn có thể chạy dù lượng ATP thu được trên mỗi oxygen giảm.",
    "Ngoài ATP, đại lượng nào trực tiếp cho biết electron vẫn đi tới cuối chuỗi?",
    ""
   ],
   [
    "Gradient proton (proton gradient)",
    "Chênh lệch điện hóa của proton giữa hai bên màng trong ty thể.",
    "",
    "",
    ""
   ],
   [
    "Tách ghép (uncoupling)",
    "Sự suy giảm liên kết giữa tiêu thụ oxygen và tổng hợp ATP, chẳng hạn do proton rò qua màng.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đối chiếu oxygen, gradient proton và ATP",
   [
    "Khâu chuyển electron tới oxygen bị chặn",
    "Proton rò về chất nền"
   ],
   [
    "Mức tiêu thụ oxygen do chuỗi giảm cùng với ATP.",
    "Gradient giảm trong khi oxygen vẫn được tiêu thụ; số ATP tạo trên mỗi oxygen giảm."
   ]
  ]
 },
 "T6": {
  "name": "Quang hợp",
  "lead": "CO₂ và H₂O đều chứa nguyên tử oxygen. Viết phương trình tổng quát chỉ đếm được bao nhiêu nguyên tử vào và ra. Gắn dấu cho một nguồn rồi xét O₂ thoát ra mới giúp lần theo đường đi của nguyên tử ấy.",
  "href": "sinh-hoc-te-bao/chuong/vn06.html",
  "parts": [
   {
    "name": "Phương trình tổng quát và bằng chứng về nguồn oxygen",
    "en": "The overall photosynthesis equation and evidence for the origin of oxygen",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-1",
    "ex": "Phương trình tổng quát cho biết chất nào vào và ra, nhưng một nguyên tử cụ thể có thể đi theo nhiều đường. Dùng đồng vị (isotope) của oxy để phân biệt oxy từ nước với oxy ở trong CO₂."
   },
   {
    "name": "Cấu trúc lục lạp, ánh sáng và sắc tố",
    "en": "Chloroplast structure, light and pigments",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-2",
    "ex": "Vẽ một túi thylakoid rồi ghi tên phần bên trong và bên ngoài túi. Sắc tố hấp thụ ánh sáng ở màng, còn nhiều enzyme sử dụng ATP (adenosine triphosphate) và NADPH (reduced nicotinamide adenine dinucleotide phosphate) nằm trong stroma (chloroplast stroma)."
   },
   {
    "name": "Dòng electron thẳng qua PSII và PSI",
    "en": "Linear electron flow through photosystems II and I",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-3",
    "ex": "Theo một electron từ nước qua PSII (photosystem II) rồi tới PSI (photosystem I). Hai lần hấp thụ ánh sáng nối tiếp nhau giúp electron cuối cùng có thể đi tới quá trình tạo NADPH (reduced nicotinamide adenine dinucleotide phosphate)."
   },
   {
    "name": "Dòng vòng quanh PSI và các kiểu quang hợp",
    "en": "Cyclic electron flow around photosystem I and modes of photosynthesis",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-4",
    "ex": "Ở dòng vòng, electron từ phía nhận của PSI (photosystem I) quay lại chuỗi vận chuyển thay vì đi tiếp tới NADP⁺ (oxidized nicotinamide adenine dinucleotide phosphate). Đường quay này có thể hỗ trợ tích lũy proton và tạo thêm ATP (adenosine triphosphate)."
   },
   {
    "name": "Chu trình Calvin và hạch toán G3P",
    "en": "The Calvin cycle and the net yield of G3P",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-5",
    "ex": "Theo ba CO₂ vào chu trình và đếm xem bao nhiêu carbon cần giữ lại để tái tạo chất nhận. Phần ba carbon còn dư là một G3P (glyceraldehyde 3-phosphate) ròng mà lục lạp (chloroplast) có thể dùng cho tổng hợp."
   },
   {
    "name": "Quang hô hấp, C3, C4 và CAM",
    "en": "Photorespiration and C₃, C₄ and CAM photosynthesis",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-6",
    "ex": "Nếu Rubisco (ribulose-1,5-bisphosphate carboxylase/oxygenase) gặp O₂ thay cho CO₂, tế bào phải xử lý sản phẩm qua quang hô hấp (photorespiration). Cây C4 (C₄ photosynthesis) thường gom CO₂ qua các loại tế bào khác nhau, còn cây CAM (crassulacean acid metabolism) tách thời điểm thu nhận CO₂ ban đêm với thời điểm sử dụng ban ngày."
   },
   {
    "name": "Điểm bù, bão hòa và yếu tố giới hạn",
    "en": "Light compensation, light saturation and limiting factors",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-7",
    "ex": "Khi đọc đồ thị, tìm chỗ đường cắt mức CO₂ ròng bằng không trước, rồi tìm vùng đường gần nằm ngang. Một vị trí nói về cân bằng hấp thu và giải phóng, vị trí kia nói về mức đáp ứng khi tăng sáng."
   },
   {
    "name": "Vận dụng từ đồ thị đến cơ chế",
    "en": "Inferring mechanisms from photosynthesis curves",
    "href": "sinh-hoc-te-bao/chuong/vn06.html#vn06-muc-8",
    "ex": "Để so hoạt động của hai lá khác kích thước, chia lượng CO₂ trao đổi cho cùng một đơn vị diện tích và thời gian. Sau đó mới giải thích giá trị ròng bằng các quá trình hấp thu và giải phóng bên trong lá."
   }
  ],
  "cards": [
   [
    "Theo dấu nguyên tử oxygen thoát ra từ lá",
    "O₂ giải phóng trong quang hợp có nguồn gốc từ nước được oxy hóa ở quang hệ II.",
    "CO₂ và H₂O đều chứa nguyên tử oxygen. Viết phương trình tổng quát chỉ đếm được bao nhiêu nguyên tử vào và ra. Gắn dấu cho một nguồn rồi xét O₂ thoát ra mới giúp lần theo đường đi của nguyên tử ấy.",
    "Cần tìm dấu trong đúng sản phẩm khí đang xét.",
    ""
   ],
   [
    "Quang hệ II (photosystem II)",
    "Phức hệ hấp thụ ánh sáng có bộ phận lấy electron từ nước, giải phóng O₂.",
    "",
    "",
    ""
   ],
   [
    "¹⁸O (oxygen-18)",
    "Đồng vị bền của oxygen; có thể phân biệt ¹⁸O với oxygen thường trong các phân tử.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Lần theo nguyên tử qua hai phần của quang hợp",
   [
    "Nguyên tử O của O₂ đến từ H₂O",
    "Nguyên tử O của O₂ đến từ CO₂"
   ],
   [
    "Đánh dấu oxygen của nước sẽ thấy dấu trong O₂ mới thoát ra.",
    "Đánh dấu oxygen của CO₂ sẽ thấy dấu trong O₂ mới thoát ra."
   ]
  ]
 },
 "T7": {
  "name": "Bộ xương tế bào",
  "lead": "Muốn hiểu vì sao một túi đứng yên, hãy xem đồng thời đường nó đang đi và những túi khác trên đường ấy. Nếu các túi dùng motor khác vẫn vượt qua cùng vị trí, đoạn đường còn sử dụng được.",
  "href": "sinh-hoc-te-bao/chuong/vn07.html",
  "parts": [
   {
    "name": "Bản đồ ba hệ sợi và cách đọc ảnh",
    "en": "Recognizing the three cytoskeletal filament systems in images",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-1",
    "ex": "Trước hết dùng chú giải để biết màu nào đang đánh dấu loại sợi nào. Sau đó lấy thanh chuẩn (scale bar) để tính chiều dài thật, vì màu chỉ cho biết dấu được theo dõi."
   },
   {
    "name": "Vi ống, khởi tạo và bất ổn động học",
    "en": "Microtubules, nucleation and dynamic instability",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-2",
    "ex": "Một ảnh tĩnh cho biết vi ống (microtubule) đang dài bao nhiêu. Muốn nhận ra bất ổn động học (dynamic instability), hãy lần theo chính đầu vi ống đó và tìm thời điểm nó đổi từ mọc sang co."
   },
   {
    "name": "Motor vi ống và hướng vận chuyển hàng",
    "en": "Microtubule motors and the direction of cargo transport",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-3",
    "ex": "Chọn một chiều làm dương trên sợi rồi ghi từng đoạn túi đi. Điều này giúp tách tổng quãng đường khỏi độ dời (displacement) và tránh suy hướng của motor (motor protein) chỉ từ vị trí cuối."
   },
   {
    "name": "Lông chuyển, roi và chuyển động do dynein",
    "en": "Cilia, flagella and dynein-driven movement",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-4",
    "ex": "Trong lông chuyển (cilium) vận động điển hình, dynein tạo lực làm các đôi vi ống (microtubule) kề nhau trượt. Vì bộ khung hạn chế độ trượt tự do của chúng, lực ấy có thể chuyển thành chuyển động uốn."
   },
   {
    "name": "Actin, luân chuyển tiểu đơn vị và hình dạng tế bào",
    "en": "Actin, treadmilling and cell shape",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-5",
    "ex": "Nếu sợi giữ nguyên chiều dài, hãy theo các tiểu đơn vị thay vì chỉ đo hai đầu. Đầu này có thể lắp thêm trong khi đầu kia tháo ra, nên sợi vẫn đổi thành phần từng lúc."
   },
   {
    "name": "Myosin, sarcomere và công việc của Ca²⁺",
    "en": "Myosin, sarcomeres and the role of calcium",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-6",
    "ex": "Mốc cần đo là khoảng cách giữa hai vạch Z (Z disc). Ca²⁺ (calcium ion) giúp làm lộ vị trí tương tác trên sợi mảnh của cơ vân, rồi myosin dùng ATP (adenosine triphosphate) kéo sợi trượt để sarcomere ngắn lại."
   },
   {
    "name": "Sợi trung gian và tính bền của mô",
    "en": "Intermediate filaments and tissue strength",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-7",
    "ex": "Mô chịu kéo nhờ cả mạng sợi trong tế bào lẫn những chỗ nối lực sang tế bào kề bên. Vì vậy cùng lượng keratin vẫn có thể cho độ bền mô khác nhau nếu các mối neo khác nhau."
   },
   {
    "name": "Vận dụng tách nhô màng, chạy hàng và chịu lực",
    "en": "Distinguishing membrane protrusion, cargo transport and resistance to stress",
    "href": "sinh-hoc-te-bao/chuong/vn07.html#vn07-muc-8",
    "ex": "Tách ba quan sát trên phim: mép tế bào nhô ra, túi đi có hướng và mô chịu kéo. Từng quan sát gợi một hệ sợi cần xem kỹ, rồi phải ghép thêm dấu hiệu của hệ sợi ấy để kiểm tra."
   }
  ],
  "cards": [
   [
    "Túi hàng đứng yên vì đường ray hay vì motor?",
    "Túi nội bào dừng di chuyển chưa đủ để xác định motor bị hỏng, vì motor cần một vi ống liên tục và đúng hướng.",
    "Muốn hiểu vì sao một túi đứng yên, hãy xem đồng thời đường nó đang đi và những túi khác trên đường ấy. Nếu các túi dùng motor khác vẫn vượt qua cùng vị trí, đoạn đường còn sử dụng được.",
    "Hãy dùng chuyển động của Y như một phép kiểm độc lập đối với cùng đoạn đường.",
    ""
   ],
   [
    "Vi ống (microtubule)",
    "Sợi rỗng có hai đầu khác nhau. Nhiều loại hàng được motor vận chuyển dọc theo sợi.",
    "",
    "",
    ""
   ],
   [
    "Motor phân tử (motor protein)",
    "Protein dùng năng lượng để tạo chuyển động có hướng, ví dụ di chuyển túi dọc vi ống.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt hỏng đường ray và mất gắn motor",
   [
    "Đường ray đứt tại điểm X dừng",
    "Motor K tách khỏi túi X"
   ],
   [
    "Hàng từ cả hai phía đều khó vượt qua đúng chỗ đứt trên sợi ấy.",
    "Túi Y vẫn qua đoạn đó; tín hiệu K trên túi X giảm trong khi sợi còn liên tục."
   ]
  ]
 },
 "T8": {
  "name": "Nhân và sự phân chia tế bào",
  "lead": "Hãy vẽ hai nhánh sau lần chia thứ nhất. Nếu cả hai nhiễm sắc thể tương đồng về cùng một nhánh ngay từ đầu, cả hai nhánh đều sai số lượng. Nếu lỗi chỉ xảy ra ở lần chia sau trong một nhánh, nhánh kia vẫn cho hai sản phẩm bình thường.",
  "href": "sinh-hoc-te-bao/chuong/vn08.html",
  "parts": [
   {
    "name": "Nhân, nhiễm sắc chất và hai đại lượng n/C",
    "en": "The nucleus, chromatin, chromosome sets and DNA content",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-1",
    "ex": "Hãy đếm mỗi nhiễm sắc thể (chromosome) trước rồi mới đếm lượng DNA (DNA content) trên đó. Sao chép tạo hai chromatid chị em còn gắn với nhau, nên lượng DNA có thể tăng gấp đôi trong khi số bộ không đổi."
   },
   {
    "name": "Pha chu kỳ và cách đọc phân bố DNA",
    "en": "Cell-cycle phases and DNA content distributions",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-2",
    "ex": "Trên biểu đồ, trục lượng DNA (DNA content) cho biết mỗi tế bào mang bao nhiêu DNA (deoxyribonucleic acid), còn trục số lượng cho biết có bao nhiêu tế bào ở mức đó. Riêng nhóm 4C có thể gồm cả G₂ lẫn M nên cần thêm dấu hiệu để tách."
   },
   {
    "name": "Cyclin–Cdk và các điểm kiểm soát",
    "en": "Cyclin–Cdk complexes and cell-cycle checkpoints",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-3",
    "ex": "Chu kỳ chỉ tiến tiếp khi những protein điều khiển có thể hoạt động. Một tín hiệu tổn thương DNA (deoxyribonucleic acid) có thể làm giảm hoạt tính cyclin–Cdk (cyclin–cyclin-dependent kinase complex), nhờ vậy tế bào chậm vào pha sao chép."
   },
   {
    "name": "Thoi phân bào và những dấu nhận biết các pha M",
    "en": "The spindle and the stages of M phase",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-4",
    "ex": "Để gọi pha nguyên phân (mitosis) trên ảnh, hãy ghép vị trí nhiễm sắc thể (chromosome) với trạng thái thoi. Xếp ở giữa, đang tách về hai cực và đã hình thành lại màng nhân (nuclear envelope) là những dấu hiệu ở các thời điểm khác nhau."
   },
   {
    "name": "Tách chromatid và phân chia bào tương",
    "en": "Chromatid separation and cytokinesis",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-5",
    "ex": "Khi hai bản chị em rời nhau, mỗi bản đã trở thành một nhiễm sắc thể (chromosome) con. Tế bào có thể vẫn còn một bào tương (cytosol) chung cho tới khi rãnh phân cắt hoặc tấm tế bào hoàn tất."
   },
   {
    "name": "Giảm phân, bắt cặp và nguồn biến dị",
    "en": "Meiosis, homolog pairing and sources of genetic variation",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-6",
    "ex": "Đánh hai màu cho cặp tương đồng (homologous pair), rồi thêm một bản sao cùng nguồn vào mỗi màu. Lần I tách hai chiếc tương đồng, lần II mới tách các bản chị em. Trao đổi chéo (crossing over) có thể làm các bản mang tổ hợp alen mới."
   },
   {
    "name": "Tạo giao tử và thụ tinh đưa hai bộ về hợp tử",
    "en": "Gamete formation and restoration of diploidy at fertilization",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-7",
    "ex": "Hãy đếm riêng bộ nhiễm sắc thể (chromosome) mà mỗi giao tử (gamete) góp. Trứng có thể góp phần lớn bào tương (cytosol) trong khi hai giao tử vẫn góp ngang nhau về số nhiễm sắc thể."
   },
   {
    "name": "Không phân ly và kết quả khi giao tử hợp nhất",
    "en": "Nondisjunction and its consequences at fertilization",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-8",
    "ex": "Xem cả bốn sản phẩm trước khi phán đoán lần phân bào bị lỗi. Nếu có giao tử (gamete) thừa hoặc thiếu một chiếc, hãy cộng số chiếc thật của nó với số chiếc do giao tử kia mang tới khi tính hợp tử (zygote)."
   },
   {
    "name": "Liên hệ mất kiểm soát tăng sinh và telomere",
    "en": "Uncontrolled proliferation and telomeres",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-9",
    "ex": "Tần suất tế bào chia, cơ chế bảo vệ đầu mút nhiễm sắc thể (telomere) và khả năng xâm lấn mô là ba đặc điểm khác nhau. Một ảnh có nhiều tế bào đang chia cần được đọc cùng bằng chứng khác để biết hậu quả ở mô."
   },
   {
    "name": "Chuyển trạng thái tế bào và kiểu câu tích hợp",
    "en": "Cell-state transitions and integrated reasoning",
    "href": "sinh-hoc-te-bao/chuong/vn08.html#vn08-muc-10",
    "ex": "Một tế bào đổi protein biểu hiện và bắt đầu co hoặc tiết có thể đang đổi chức năng. Để nói nó đang tăng sinh (proliferation), hãy tìm thêm bằng chứng về sự phân chia và số tế bào con."
   }
  ],
  "cards": [
   [
    "Bốn sản phẩm giảm phân kể lại lần phân chia bị lỗi",
    "Phân bố nhiễm sắc thể trong cả bốn sản phẩm giúp phân biệt không phân ly ở giảm phân I với không phân ly ở giảm phân II.",
    "Hãy vẽ hai nhánh sau lần chia thứ nhất. Nếu cả hai nhiễm sắc thể tương đồng về cùng một nhánh ngay từ đầu, cả hai nhánh đều sai số lượng. Nếu lỗi chỉ xảy ra ở lần chia sau trong một nhánh, nhánh kia vẫn cho hai sản phẩm bình thường.",
    "Đếm số sản phẩm bình thường trước, rồi mới đếm số thừa hoặc thiếu.",
    ""
   ],
   [
    "Không phân ly (nondisjunction)",
    "Hai nhiễm sắc thể tương đồng, hoặc hai chromatid chị em, không tách về hai cực như dự kiến ở lần chia tương ứng.",
    "",
    "",
    ""
   ],
   [
    "n + 1 và n − 1",
    "Sản phẩm thừa hoặc thiếu một nhiễm sắc thể so với bộ đơn bội chuẩn n.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Định vị lỗi giảm phân từ bốn sản phẩm",
   [
    "Không phân ly ở giảm phân I",
    "Không phân ly ở giảm phân II của một tế bào con"
   ],
   [
    "Bốn sản phẩm đều lệch: hai sản phẩm n + 1 và hai sản phẩm n − 1.",
    "Hai sản phẩm có n bình thường; nhánh xảy ra lỗi tạo một n + 1 và một n − 1."
   ]
  ]
 },
 "T9": {
  "name": "Phát sinh bào quan, phân hóa và truyền tín hiệu",
  "lead": "Thấy nhiều protein P sau xung chưa nói được tế bào còn sản xuất P hay lượng P đã tạo vẫn còn đó. Cần xem ba việc riêng: kinase còn hoạt động không, P có được tạo mới không và P cũ mất đi nhanh hay chậm.",
  "href": "sinh-hoc-te-bao/chuong/vn09.html",
  "parts": [
   {
    "name": "Thay mới màng và định tuyến theo khoang",
    "en": "Membrane renewal and compartment-specific targeting",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-1",
    "ex": "Một thụ thể (receptor) có thể vẫn còn trong tế bào nhưng ligand ở ngoài không tiếp cận được nó. Theo dõi đường đến màng và đường thu hồi giúp hiểu vì sao tổng lượng protein và lượng ở bề mặt có thể thay đổi khác nhau."
   },
   {
    "name": "Lắp ribosome, phân chia ty thể và biệt hóa lạp thể",
    "en": "Ribosome assembly, mitochondrial division and plastid differentiation",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-2",
    "ex": "Hãy xác định kiểu thay đổi đang quan sát. Tiểu đơn vị ribosome được lắp từ RNA và protein ở nhân con (nucleolus), ty thể (mitochondrion) có thể phân chia từ bào quan (organelle) có sẵn, còn lạp thể (plastid) có thể phát triển thêm màng cho chức năng mới."
   },
   {
    "name": "Phát triển, biệt hóa và trí nhớ tế bào",
    "en": "Development, differentiation and cellular memory",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-3",
    "ex": "Khi tế bào phôi di chuyển vào vị trí mới, các tín hiệu nó nhận có thể thay đổi. Sau khi hình thành bản sắc, mạng điều hòa gene có thể tiếp tục duy trì trạng thái đó qua các lần phân bào."
   },
   {
    "name": "Tự đổi mới, tiềm năng và tái lập trình",
    "en": "Self-renewal, developmental potency and reprogramming",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-4",
    "ex": "Một tế bào gốc (stem cell) cần được xét bằng hai câu hỏi: hậu duệ còn giữ trạng thái gốc không, và chúng tạo được bao nhiêu loại tế bào? Đếm tốc độ chia chỉ trả lời về mức tăng số lượng."
   },
   {
    "name": "Chết tế bào có kiểm soát và hai đường apoptosis",
    "en": "Regulated cell death and the two apoptotic pathways",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-5",
    "ex": "Để tìm nguồn khởi phát apoptosis, hãy quan sát trước khi tế bào phân mảnh. Cytochrome c đi từ ty thể (mitochondrion) vào bào tương (cytosol) gợi nhánh nội sinh, còn tín hiệu ở thụ thể chết (death receptor) gợi nhánh ngoại sinh. Hai đường có thể cùng đến caspase thực thi."
   },
   {
    "name": "Đường truyền, lớp thụ thể và tổ chức đáp ứng",
    "en": "Signaling pathways, receptor classes and cellular responses",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-6",
    "ex": "Lần theo ligand từ tế bào phát đến nơi có thụ thể (receptor). Hai mô gặp cùng ligand có thể khác nhau ở bước gắn, ở đường truyền bên trong hoặc ở chức năng được huy động."
   },
   {
    "name": "GPCR, cAMP và nhánh PLC–IP₃–DAG",
    "en": "GPCRs, cAMP and the PLC–IP₃–DAG pathway",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-7",
    "ex": "GPCR (G protein-coupled receptor) có thể huy động những loại protein G khác nhau. Một nhánh dẫn tới cAMP (cyclic adenosine monophosphate), nhánh khác tới PLC (phospholipase C), từ đó sinh IP₃ (inositol 1,4,5-trisphosphate) giúp giải phóng Ca²⁺ và DAG (diacylglycerol) ở lại gần màng. Hãy ghi tên chất đang theo ngay tại mỗi chỗ rẽ."
   },
   {
    "name": "RTK, Akt và các tuyến điều hòa gene khác",
    "en": "Receptor tyrosine kinases, Akt and other pathways regulating gene expression",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-8",
    "ex": "Khi RTK (receptor tyrosine kinase) hoạt hóa, nhiều protein truyền tin có thể bám vào mặt trong màng để mở các nhánh khác nhau. Akt (protein kinase B) thấp cần được giải thích bằng dữ kiện của nhánh Akt, còn muốn kết luận về tăng sinh (proliferation) phải đo sự phân chia."
   },
   {
    "name": "NO, cGMP và những tuyến điều hòa khác trong slide tiếng Anh",
    "en": "Nitric oxide, cGMP and additional regulatory pathways",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-9",
    "ex": "Ghi loại tế bào cạnh chữ cGMP (cyclic guanosine monophosphate). Trong cơ trơn mạch, NO (nitric oxide) có thể làm cGMP tăng và giúp giãn cơ. Trong tế bào que nhận ánh sáng, cGMP giảm làm một số kênh cation đóng bớt."
   },
   {
    "name": "Vận dụng đo riêng vị trí, tín hiệu và đáp ứng",
    "en": "Measuring protein localization, signaling and functional responses separately",
    "href": "sinh-hoc-te-bao/chuong/vn09.html#vn09-muc-10",
    "ex": "Xếp lần lượt ba số đo: lượng thụ thể (receptor) ở đúng vị trí, mức hoạt hóa của protein truyền tin và chức năng thực tế. Nếu tác động đi vòng qua thụ thể làm Akt (protein kinase B) tăng, vẫn cần đo riêng thụ thể bề mặt và đầu ra chức năng (functional output)."
   }
  ],
  "cards": [
   [
    "Xung đã tắt, vì sao protein đáp ứng vẫn còn?",
    "Sản phẩm ở cuối đường truyền có thể còn nhiều sau khi kích thích chấm dứt vì việc tạo mới và việc phân giải diễn ra ở những tốc độ khác nhau.",
    "Thấy nhiều protein P sau xung chưa nói được tế bào còn sản xuất P hay lượng P đã tạo vẫn còn đó. Cần xem ba việc riêng: kinase còn hoạt động không, P có được tạo mới không và P cũ mất đi nhanh hay chậm.",
    "Phân biệt lượng K với hoạt tính K, rồi hỏi phép đo nào theo dõi đúng phần P cũ.",
    ""
   ],
   [
    "Kinase",
    "Enzyme chuyển nhóm phosphate sang phân tử đích. Mức hoạt động của kinase có thể thay đổi mà lượng protein kinase gần như giữ nguyên.",
    "",
    "",
    ""
   ],
   [
    "Thời gian bán hủy (half-life)",
    "Khoảng thời gian để lượng của một nhóm phân tử đã có giảm còn một nửa, khi theo riêng nhóm phân tử đó.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Tách tín hiệu kéo dài khỏi sản phẩm phân giải chậm",
   [
    "K còn hoạt động, tiếp tục tạo P",
    "K đã tắt, P cũ mất chậm"
   ],
   [
    "Mức hoạt động K và tốc độ tạo P mới vẫn cao sau xung.",
    "Hoạt động K và tốc độ tạo P mới trở về nền, phần P có sẵn được giữ lại lâu."
   ]
  ]
 },
 "D1": {
  "name": "Đại phân tử sinh học",
  "lead": "Hãy hình dung mỗi cặp base là một bậc thang. Có 7.500 bậc, mỗi bậc gồm hai nucleotide nằm đối diện nhau.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-01.html",
  "parts": [
   {
    "name": "Acid nucleic lưu và xử lý thông tin",
    "en": "How nucleic acids store and process information",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-01.html#shpt-ch-01-muc-1",
    "ex": "Khi thấy một dãy chữ A, T, G, C, hãy hình dung mỗi chữ ghi tên một base trên một mạch có hai đầu khác nhau. Muốn tìm mạch đối diện, ghép đúng từng cặp rồi ghi chiều ngược lại."
   },
   {
    "name": "Protein gấp từ một chuỗi thành cấu trúc làm việc",
    "en": "How a polypeptide folds into a functional protein",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-01.html#shpt-ch-01-muc-2",
    "ex": "Cùng một chuỗi amino acid có thể giữ đúng chiều dài nhưng mất khả năng gắn ligand nếu bị gấp sai. Hãy nhìn chỗ hai phân tử tiếp xúc để hiểu vì sao hình dạng ảnh hưởng công việc của protein."
   },
   {
    "name": "Lipid, carbohydrate và vật liệu màng",
    "en": "Lipids, carbohydrates, and membrane components",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-01.html#shpt-ch-01-muc-3",
    "ex": "Hai phía của màng tiếp xúc với nước, còn ở giữa là các đuôi lipid kỵ nước (hydrophobic). Điều này giải thích vì sao phần xuyên màng của protein khác phần mang chuỗi đường (saccharide chain) nhô ra bề mặt."
   },
   {
    "name": "Chọn phép tách và phép nhận diện",
    "en": "Choosing separation and detection methods",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-01.html#shpt-ch-01-muc-4"
   },
   {
    "name": "Nối các nhóm phân tử trong một hệ tế bào",
    "en": "Connecting classes of biomolecules in the cell",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-01.html#shpt-ch-01-muc-5",
    "ex": "Theo một thụ thể từ phần nằm trong lớp lipid đến phần gắn ligand ở ngoài tế bào. Nếu lượng thụ thể bình thường mà tế bào đáp ứng yếu, hãy tách câu hỏi về vị trí, khả năng gắn và bước truyền tin sau đó."
   }
  ],
  "cards": [
   [
    "Chiều dài một phân tử DNA được tính theo mạch nào?",
    "DNA mạch kép dài 7,5 kb có 7.500 cặp base và chứa tổng cộng 15.000 nucleotide nếu hai mạch bắt cặp suốt chiều dài.",
    "Hãy hình dung mỗi cặp base là một bậc thang. Có 7.500 bậc, mỗi bậc gồm hai nucleotide nằm đối diện nhau.",
    "Thử đếm số bậc và số nửa bậc riêng biệt.",
    ""
   ],
   [
    "cặp base (base pair; bp)",
    "Hai base ở hai mạch DNA bắt cặp tại cùng một vị trí.",
    "",
    "",
    ""
   ],
   [
    "kilobase (kb)",
    "Trong bản đồ DNA mạch kép, 1 kb tương ứng 1.000 cặp base.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đổi chiều dài DNA thành số nucleotide",
   [
    "7.500 cặp base",
    "7.500 nucleotide tính gộp hai mạch"
   ],
   [
    "Mỗi mạch dài 7.500 nucleotide.",
    "Nếu chia đều cho hai mạch bắt cặp trọn vẹn, mỗi mạch chỉ dài 3.750 nucleotide."
   ]
  ]
 },
 "D2": {
  "name": "Cơ chế di truyền phân tử cơ bản",
  "lead": "Vật liệu cũ nặng và vật liệu mới nhẹ. Đo tỉ trọng cho biết chúng phân bố ra sao giữa các phân tử DNA qua từng vòng.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html",
  "parts": [
   {
    "name": "DNA ổn định nhưng có thể đổi cấu hình",
    "en": "DNA stability and changes in conformation",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html#shpt-ch-02-muc-1",
    "ex": "Hai mạch DNA (deoxyribonucleic acid) có thể tách ra khi đun nóng. Để so độ bền qua nhiệt độ nóng chảy (melting temperature), cần đặt hai đoạn trong cùng điều kiện dung dịch, vì môi trường cũng làm thay đổi mức ổn định của xoắn kép."
   },
   {
    "name": "Sao chép bán bảo tồn ở chạc",
    "en": "Semiconservative replication at the fork",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html#shpt-ch-02-muc-2",
    "ex": "Chạc sao chép (replication fork) mở ra theo một hướng, còn hai mạch khuôn (template strand) quay ngược chiều nhau. DNA polymerase chỉ kéo dài đầu 3′, nên một phía phải tổng hợp nhiều đoạn ngắn rồi nhờ ligase nối lại."
   },
   {
    "name": "Tổ chức nhiều điểm khởi đầu và vấn đề đầu mút",
    "en": "Multiple replication origins and the end-replication problem",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html#shpt-ch-02-muc-3",
    "ex": "Nhiều điểm khởi đầu giúp các vùng DNA (deoxyribonucleic acid) dài được sao chép đồng thời. Ở đầu một NST (chromosome) thẳng, sự mất đoạn mồi (primer) cuối cùng đặt ra vấn đề khác với nối hai đoạn ở giữa mạch."
   },
   {
    "name": "Chọn dấu vết của lỗi và đường sửa",
    "en": "Identifying replication errors and repair pathways",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html#shpt-ch-02-muc-4",
    "ex": "Một base được lắp sai tạo ra cặp không khớp. Một phân tử bị đứt cả hai mạch lại để lại dấu hiệu khác. Xác định dạng bất thường trước sẽ giúp hiểu vì sao tế bào cần nhiều hệ sửa chữa."
   },
   {
    "name": "Phân biệt tổn thương, đột biến và yếu tố di động",
    "en": "DNA damage, mutations, and mobile elements",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html#shpt-ch-02-muc-5",
    "ex": "Một base bị biến đổi hóa học hôm nay có thể còn được sửa trước lần sao chép sau. Hãy phân biệt tổn thương đang có với đột biến (mutation) đã để lại thay đổi ổn định trong trình tự (sequence), rồi xét riêng trường hợp một đoạn DNA (deoxyribonucleic acid) di chuyển."
   },
   {
    "name": "Luyện đọc Tm và suy độ bền",
    "en": "Using melting temperature to assess duplex stability",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-02.html#shpt-ch-02-muc-6",
    "ex": "Trên đồ thị nóng chảy, hãy tìm điểm giữa của mỗi chuyển tiếp rồi đọc nhiệt độ trên trục ngang. Đoạn có Tm (melting temperature) cao hơn cần nhiệt độ cao hơn để đạt cùng mức tách mạch trong điều kiện đó."
   }
  ],
  "cards": [
   [
    "Băng DNA nào phân biệt được hai mô hình nhân đôi?",
    "Sau một vòng nhân đôi, DNA có tỉ trọng trung gian có thể xuất hiện trong cả mô hình bán bảo tồn lẫn phân tán.",
    "Vật liệu cũ nặng và vật liệu mới nhẹ. Đo tỉ trọng cho biết chúng phân bố ra sao giữa các phân tử DNA qua từng vòng.",
    "Hãy theo riêng từng mạch nặng có từ đầu.",
    ""
   ],
   [
    "bán bảo tồn (semiconservative)",
    "Mỗi phân tử con giữ nguyên một mạch của phân tử mẹ trực tiếp.",
    "",
    "",
    ""
   ],
   [
    "phân tán (dispersive)",
    "Trong mô hình lý tưởng, từng mạch con mang các đoạn cũ và mới xen kẽ.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt hai mô hình từ băng tỉ trọng",
   [
    "Bán bảo tồn",
    "Phân tán"
   ],
   [
    "Sau vòng 2 có phân tử lai nặng–nhẹ và phân tử nhẹ–nhẹ.",
    "Sau vòng 2, các phân tử vẫn chứa vật liệu cũ xen vật liệu mới và cùng dịch về phía nhẹ."
   ]
  ]
 },
 "D3": {
  "name": "Phiên mã và điều hòa",
  "lead": "Hãy nghĩ đến mực nước trong bồn. Muốn biết vì sao mực nước cao hơn, cần xem cả dòng chảy vào và dòng chảy ra.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html",
  "parts": [
   {
    "name": "Cấu trúc gen và chiều đọc",
    "en": "Gene structure and the direction of transcription",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html#shpt-ch-03-muc-1",
    "ex": "Với một gen cụ thể, trước hết tìm promoter và hướng phiên mã (transcription). Từ đó mới biết mạch nào được đọc làm khuôn, mạch nào có thứ tự base tương ứng với RNA (ribonucleic acid) khi cùng viết theo chiều 5′ đến 3′."
   },
   {
    "name": "Khởi đầu, kéo dài và kết thúc ở vi khuẩn",
    "en": "Initiation, elongation, and termination in bacteria",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html#shpt-ch-03-muc-2",
    "ex": "Đọc sơ đồ như theo dõi một enzyme di chuyển dọc DNA (deoxyribonucleic acid). RNA polymerase phải nhận đúng nơi bắt đầu, nối thêm nucleotide để RNA (ribonucleic acid) dài ra, rồi dừng và giải phóng bản RNA."
   },
   {
    "name": "Tách hai đầu vào của lac và đối chiếu trp",
    "en": "The two inputs to the lac operon and comparison with trp",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html#shpt-ch-03-muc-3",
    "ex": "Trong ví dụ lac, một tín hiệu liên quan đến việc có đường lactose để sử dụng, tín hiệu kia phản ánh tình trạng glucose. Giữ hai điều kiện ở hai cột riêng sẽ dễ giải thích vì sao có lactose chưa luôn cho mức phiên mã (transcription) cao nhất."
   },
   {
    "name": "Nhân thực tổ chức bộ máy phiên mã theo nhiều lớp",
    "en": "Layers of the eukaryotic transcription machinery",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html#shpt-ch-03-muc-4",
    "ex": "Ở nhân thực, protein điều hòa có thể nhận tín hiệu ở vùng xa rồi góp phần chi phối việc bắt đầu tại promoter. DNA (deoxyribonucleic acid) được đóng gói trong chất nhiễm sắc (chromatin), nên còn phải xét bộ máy phiên mã (transcription) có tiếp cận được vùng đó hay không."
   },
   {
    "name": "Xử lý RNA và chọn dữ kiện để định vị nguyên nhân",
    "en": "Using RNA processing data to locate a regulatory change",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html#shpt-ch-03-muc-5",
    "ex": "Từ DNA (deoxyribonucleic acid) đến protein còn một chặng ở giữa. Nếu tiền mRNA (precursor messenger RNA (pre-mRNA)) có mặt mà mRNA trưởng thành (mature mRNA) giảm, hãy xét việc cắt nối (RNA splicing) và độ bền của RNA (ribonucleic acid) trước khi suy rằng phiên mã (transcription) đã dừng."
   },
   {
    "name": "Ghép tiền chất, sản phẩm và protein",
    "en": "Comparing precursor RNA, mature RNA, and protein",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-03.html#shpt-ch-03-muc-6",
    "ex": "Hãy xếp ba phép đo theo thứ tự hình thành sản phẩm: tiền mRNA (precursor messenger RNA (pre-mRNA)), mRNA trưởng thành (mature mRNA), rồi protein. Hai mẫu khác nhau từ điểm nào thì điểm đó cho biết chặng nào cần được xét kỹ hơn."
   }
  ],
  "cards": [
   [
    "RNA nhiều hơn vì được tạo ra nhanh hay tồn tại lâu?",
    "Lượng mRNA ở một thời điểm phụ thuộc vào cả tốc độ tổng hợp lẫn tốc độ phân hủy.",
    "Hãy nghĩ đến mực nước trong bồn. Muốn biết vì sao mực nước cao hơn, cần xem cả dòng chảy vào và dòng chảy ra.",
    "Một đại lượng mô tả kho hiện có. Đại lượng nào đo dòng bổ sung vào kho?",
    ""
   ],
   [
    "RNA mới sinh (nascent RNA)",
    "RNA vừa được tổng hợp, giúp ước lượng tốc độ tạo RNA.",
    "",
    "",
    ""
   ],
   [
    "thời gian bán hủy (half-life)",
    "Thời gian để một nửa số phân tử trong nhóm đang theo dõi bị phân hủy.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Tách tốc độ tạo mRNA khỏi độ bền mRNA",
   [
    "Tốc độ tổng hợp tăng",
    "Tốc độ phân hủy mỗi phân tử giảm"
   ],
   [
    "Số bản RNA mới tạo mỗi phút tăng nếu thời gian bán hủy giữ nguyên.",
    "Số bản tạo mỗi phút giữ nguyên, còn mRNA đã có tồn tại lâu hơn."
   ]
  ]
 },
 "D4": {
  "name": "Ngoại di truyền",
  "lead": "Locus là địa chỉ đang xét. Cùng một đoạn DNA tại địa chỉ ấy có thể được đóng gói khác nhau. Protein điều hòa vì thế có thể tiếp cận nó dễ hơn hoặc khó hơn.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-04.html",
  "parts": [
   {
    "name": "Dấu hóa học trên DNA",
    "en": "Chemical marks on DNA",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-04.html#shpt-ch-04-muc-1",
    "ex": "Hãy giữ nguyên một vị trí trên DNA (deoxyribonucleic acid), gọi là locus, rồi so vị trí ấy ở hai tế bào. Cả hai có thể cùng các chữ A, T, G, C nhưng khác số bản DNA mang nhóm methyl (methyl group). Để hiểu con số, hãy hỏi dấu nằm ở promoter hay trong thân gen (gene body)."
   },
   {
    "name": "Thiết lập và duy trì methyl hóa qua pha S",
    "en": "Establishing and maintaining DNA methylation through S phase",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-04.html#shpt-ch-04-muc-2",
    "ex": "Ở một CpG (CpG dinucleotide) đã methyl hóa trên cả hai mạch, mỗi phân tử DNA con (daughter DNA) vừa sao chép nhận một mạch cũ mang dấu và một mạch mới chưa có dấu tương ứng. Đếm theo phân tử sẽ cho kết quả khác đếm theo từng mạch."
   },
   {
    "name": "Histone, khả năng tiếp cận và tổ chức không gian",
    "en": "Histones, accessibility, and spatial organization",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-04.html#shpt-ch-04-muc-3",
    "ex": "DNA (deoxyribonucleic acid) quấn quanh lõi protein histone tạo thành nucleosome. Khi cách đóng gói hoặc dấu trên histone thay đổi, các protein khác có thể tiếp cận đoạn DNA ấy dễ hơn hoặc khó hơn, tùy vị trí và protein nhận dấu (epigenetic reader protein)."
   },
   {
    "name": "RNA không mã hóa và so sánh hệ nhân sơ",
    "en": "Noncoding RNA and comparison with prokaryotes",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-04.html#shpt-ch-04-muc-4",
    "ex": "Một RNA không mã hóa (noncoding RNA) vẫn có thể làm việc nhờ nhận ra phân tử khác. Khi so các hệ tế bào, hãy xác định dấu hoặc RNA (ribonucleic acid) đang tác động lên DNA (deoxyribonucleic acid), lên protein đóng gói, hay lên bản RNA đã được tạo."
   },
   {
    "name": "Đọc một bảng dấu theo thời điểm",
    "en": "Reading a time course of epigenetic marks",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-04.html#shpt-ch-04-muc-5",
    "ex": "Nếu dấu methyl tăng lúc 2 giờ nhưng RNA (ribonucleic acid) chỉ giảm lúc 4 giờ, bảng cho biết hiện tượng nào đến trước. Muốn nói dấu làm RNA giảm, còn phải phân biệt tác dụng của dấu với một tác nhân có thể làm cả hai thay đổi."
   }
  ],
  "cards": [
   [
    "Cùng locus, điều gì thật sự đổi?",
    "Hai tế bào có cùng trình tự tại một locus vẫn có thể khác nhau về khả năng tiếp cận DNA tại đó.",
    "Locus là địa chỉ đang xét. Cùng một đoạn DNA tại địa chỉ ấy có thể được đóng gói khác nhau. Protein điều hòa vì thế có thể tiếp cận nó dễ hơn hoặc khó hơn.",
    "Hãy hỏi kết quả được tính trên mỗi tế bào hay trên mỗi bản DNA.",
    ""
   ],
   [
    "locus",
    "Vị trí xác định trên nhiễm sắc thể, có thể chứa một gen hoặc một đoạn DNA khác.",
    "",
    "",
    ""
   ],
   [
    "chromatin",
    "DNA cùng các protein liên kết, trong đó có histone, tạo nên vật liệu của nhiễm sắc thể.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt độ tiếp cận promoter với số bản DNA",
   [
    "Promoter dễ tiếp cận hơn trên mỗi bản sao",
    "Tế bào có nhiều bản sao X hơn"
   ],
   [
    "Khi quy về cùng số bản DNA, mức tiếp cận promoter vẫn cao hơn.",
    "Số bản DNA tính trên một tế bào tăng, còn mức tiếp cận trên mỗi bản có thể như cũ."
   ]
  ]
 },
 "D5": {
  "name": "Dịch mã",
  "lead": "Đọc mRNA theo từng nhóm ba base từ codon mở đầu. Khi gặp tín hiệu dừng cùng khung, chuỗi vừa tạo được giải phóng.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-05.html",
  "parts": [
   {
    "name": "Mã di truyền và vai trò tRNA",
    "en": "The genetic code and the role of tRNA",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-05.html#shpt-ch-05-muc-1",
    "ex": "Đọc từng nhóm ba chữ của mRNA từ đúng điểm bắt đầu. Một đầu tRNA (transfer RNA) nhận ra codon, đầu còn lại mang amino acid. Vì thế bắt cặp đúng và nạp đúng amino acid là hai việc riêng."
   },
   {
    "name": "Khởi đầu và vị trí P",
    "en": "Translation initiation and the P site",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-05.html#shpt-ch-05-muc-2",
    "ex": "Khởi đầu xác lập cách chia các bộ ba cho cả đoạn phía sau. tRNA khởi đầu (initiator tRNA) nằm ở P, nên A còn trống để nhận tRNA tiếp theo."
   },
   {
    "name": "Một vòng A–P–E",
    "en": "One elongation cycle through the A, P, and E sites",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-05.html#shpt-ch-05-muc-3",
    "ex": "Hãy theo chuỗi peptide, vì chuỗi không nằm mãi trên cùng một tRNA (transfer RNA). Chuỗi được chuyển sang amino acid trên tRNA ở A trước khi ribosome tiến thêm một codon."
   },
   {
    "name": "Dừng ở codon stop và đọc hệ số S",
    "en": "Stop codons and the sedimentation coefficient",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-05.html#shpt-ch-05-muc-4",
    "ex": "Khi codon kết thúc (stop codon) vào vị trí A (aminoacyl site (A site)), yếu tố giải phóng (release factor) giúp tách chuỗi mới khỏi tRNA. Nếu sơ đồ còn ghi 70S hoặc 80S, chữ S mô tả hành vi lắng của hạt, độc lập với số amino acid trong chuỗi."
   },
   {
    "name": "Vận dụng khi đọc protein ngắn",
    "en": "Interpreting a short protein product",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-05.html#shpt-ch-05-muc-5",
    "ex": "Khoanh codon khởi đầu ở đúng khung rồi đếm các bộ ba cho amino acid đến trước codon kết thúc (stop codon). Một đoạn có cả AUG và UAA vẫn cần biết hai bộ ba đó có nằm cùng khung hay không."
   }
  ],
  "cards": [
   [
    "Một codon dừng có góp một amino acid không?",
    "Ở bộ mã di truyền chuẩn, codon dừng kết thúc việc kéo dài chuỗi mà không bổ sung amino acid.",
    "Đọc mRNA theo từng nhóm ba base từ codon mở đầu. Khi gặp tín hiệu dừng cùng khung, chuỗi vừa tạo được giải phóng.",
    "Đếm riêng số bộ ba và số bộ ba mã hóa amino acid.",
    ""
   ],
   [
    "codon",
    "Nhóm ba nucleotide liên tiếp trong khung đọc trên mRNA.",
    "",
    "",
    ""
   ],
   [
    "yếu tố giải phóng (release factor)",
    "Protein nhận biết tín hiệu kết thúc và thúc đẩy giải phóng chuỗi polypeptide.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đếm amino acid khi vị trí dừng thay đổi",
   [
    "UAA báo kết thúc ở bộ ba thứ 9",
    "Cả 9 bộ ba đều cho amino acid"
   ],
   [
    "Chuỗi mới giải phóng có 8 amino acid.",
    "Nếu mỗi bộ ba đều cho một amino acid thì phải có ít nhất 9 amino acid."
   ]
  ]
 },
 "D6": {
  "name": "Protein",
  "lead": "Một tế bào có thể chứa đủ protein màng nhưng vẫn đáp ứng yếu nếu phần lớn protein còn ở lưới nội chất.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-06.html",
  "parts": [
   {
    "name": "Tín hiệu định tuyến và đường tiết",
    "en": "Targeting signals and the secretory pathway",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-06.html#shpt-ch-06-muc-1",
    "ex": "Một chuỗi protein tiết (secreted protein) bắt đầu được tạo trên ribosome ở bào tương. Khi đoạn tín hiệu lộ ra, bộ máy nhận diện đưa chuỗi đang dài tới lưới nội chất (endoplasmic reticulum), mở đầu đường vận chuyển ra ngoài."
   },
   {
    "name": "Gấp, glycosyl hóa và lắp tiểu đơn vị",
    "en": "Folding, glycosylation, and subunit assembly",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-06.html#shpt-ch-06-muc-2",
    "ex": "Tới đúng khoang là điều kiện đầu tiên. Protein còn phải gấp, có thể tạo cầu disulfide (disulfide bond), nhận chuỗi đường (saccharide chain) và lắp với các tiểu đơn vị (subunit) khác để đạt dạng làm việc."
   },
   {
    "name": "Giữ lại để gấp tiếp hoặc đưa đi phân hủy",
    "en": "Refolding or degradation of misfolded proteins",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-06.html#shpt-ch-06-muc-3",
    "ex": "Nếu chuỗi chưa gấp đúng, protein hỗ trợ gấp (molecular chaperone) có thể giữ nó trong lưới nội chất (endoplasmic reticulum). Khi nhiều chuỗi nằm lại ở đây, tổng lượng đo được vẫn có thể cao dù ít phân tử tới đích."
   },
   {
    "name": "Điều hòa tổng hợp và thải bỏ",
    "en": "Regulation of protein synthesis and turnover",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-06.html#shpt-ch-06-muc-4",
    "ex": "Một tế bào vừa tổng hợp protein vừa loại protein cũ. Hai tế bào có cùng lượng protein hôm nay vẫn có thể thay mới với tốc độ khác nhau, vì thế hãy theo dõi lượng còn lại của cùng một nhóm phân tử theo thời gian."
   },
   {
    "name": "Đọc bảng tổng lượng, vị trí và chức năng",
    "en": "Interpreting protein abundance, localization, and function",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-06.html#shpt-ch-06-muc-5",
    "ex": "Đặt ba câu hỏi theo thứ tự: có bao nhiêu protein, bao nhiêu tới đúng khoang, bao nhiêu thực sự thực hiện chức năng? Cách đọc này giải thích được trường hợp tổng thụ thể bằng nhau mà đáp ứng với ligand khác nhau."
   }
  ],
  "cards": [
   [
    "Protein thiếu ở bề mặt vì bị giữ lại hay bị phân hủy?",
    "Tổng lượng protein và lượng protein ở đúng vị trí chức năng là hai đại lượng khác nhau.",
    "Một tế bào có thể chứa đủ protein màng nhưng vẫn đáp ứng yếu nếu phần lớn protein còn ở lưới nội chất.",
    "Cần biết cả thụ thể đang ở đâu lẫn nó còn nguyên vẹn hay không.",
    ""
   ],
   [
    "lưới nội chất (endoplasmic reticulum)",
    "Khoang nơi nhiều protein màng mới được tổng hợp, gấp và kiểm tra.",
    "",
    "",
    ""
   ],
   [
    "thụ thể màng (membrane receptor)",
    "Protein nhận tín hiệu; thụ thể bề mặt phải có mặt trên màng sinh chất để tiếp cận ligand bên ngoài.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Theo dõi đồng thời vị trí và số phận protein",
   [
    "Giữ lại thụ thể nguyên vẹn trong lưới nội chất",
    "Phân hủy sớm thụ thể mới"
   ],
   [
    "Sau cùng khoảng thời gian, nhiều phân tử đã đánh dấu vẫn nguyên vẹn trong lưới nội chất.",
    "Số phân tử nguyên vẹn trong nhóm đã đánh dấu giảm nhanh hơn."
   ]
  ]
 },
 "D7": {
  "name": "Quy luật Mendel và xác suất",
  "lead": "Hai kết quả “đứa đầu aa” và “trong hai đứa có đúng một đứa aa” cho phép những chuỗi kết quả khác nhau.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-07.html",
  "parts": [
   {
    "name": "Từ dòng thuần qua F₁, F₂ và F₃",
    "en": "Following true-breeding lines through the F₁, F₂, and F₃ generations",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-07.html#shpt-ch-07-muc-1",
    "ex": "Bắt đầu từ một cặp alen (allele) như Aa rồi theo xem mỗi giao tử (gamete) nhận chữ nào. Khi sang F₂ hoặc F₃, tách kiểu gen (genotype) của cây bố mẹ khỏi màu hay dạng quan sát được ở đời con."
   },
   {
    "name": "Phân ly độc lập và bảng xác suất theo nhánh",
    "en": "Independent assortment and branching probability diagrams",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-07.html#shpt-ch-07-muc-2",
    "ex": "Tại một locus, các alen của Aa phân ly (segregation) vào giao tử (gamete). Muốn nhân kết quả đó với xác suất ở locus thứ hai, cần thêm giả thiết rằng hai locus phân ly độc lập (independent assortment)."
   },
   {
    "name": "Lai phân tích và cách đọc ký hiệu",
    "en": "Testcrosses and genetic notation",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-07.html#shpt-ch-07-muc-3",
    "ex": "Trong phép lai với cá thể aa, bên aa chỉ có thể cho a. Nhờ đó, kiểu gen (genotype) của con cho biết trực tiếp bên còn lại đã truyền A hay a."
   },
   {
    "name": "Nhân, cộng, điều kiện và nhị thức",
    "en": "Product and sum rules, conditional probability, and binomial probabilities",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-07.html#shpt-ch-07-muc-4",
    "ex": "Trong hai lần sinh, hãy tách câu “con đầu aa” khỏi câu “có đúng một con aa”. Câu sau chấp nhận hai thứ tự khác nhau. Bảng ngay dưới giúp đếm mỗi gia đình đúng một lần."
   },
   {
    "name": "Dùng χ² để kiểm độ phù hợp của mô hình",
    "en": "Testing goodness of fit with χ²",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-07.html#shpt-ch-07-muc-5",
    "ex": "Mô hình đưa ra tỷ lệ, nhưng phép kiểm cần số cá thể. Đổi tỷ lệ kỳ vọng thành số đếm cho từng lớp rồi mới so với số quan sát. Mức chênh lệch ngẫu nhiên được đánh giá trên toàn bộ bảng."
   }
  ],
  "cards": [
   [
    "Đúng một con aa có bao nhiêu thứ tự?",
    "Trong cùng phép lai, yêu cầu về thứ tự sinh và thông tin đã biết có thể làm đổi xác suất cần tính.",
    "Hai kết quả “đứa đầu aa” và “trong hai đứa có đúng một đứa aa” cho phép những chuỗi kết quả khác nhau.",
    "Thử đổi chỗ hai đứa con. Yêu cầu của đề còn đúng không?",
    ""
   ],
   [
    "biến cố (event)",
    "Tập kết quả thỏa yêu cầu của đề.",
    "",
    "",
    ""
   ],
   [
    "xác suất có điều kiện (conditional probability)",
    "Xác suất tính lại khi đã biết một thông tin, chỉ xét các trường hợp thỏa thông tin đó.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Tách thứ tự sinh khỏi thông tin đã biết",
   [
    "Chỉ đếm aa ở lần sinh đầu",
    "Đếm cả hai thứ tự thỏa điều kiện"
   ],
   [
    "Một thứ tự cụ thể aa rồi khác aa có xác suất (1/4) × (3/4).",
    "Hai thứ tự loại trừ nhau, mỗi thứ tự có xác suất 3/16 và được cộng lại."
   ]
  ]
 },
 "D8": {
  "name": "Những biến đổi của tỉ lệ Mendel",
  "lead": "Phép lai Aa × Aa có thể tạo đủ ba kiểu gen từ đầu, rồi mất dần một lớp. Nhìn riêng thế hệ sống sót sẽ bỏ qua bước đó.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html",
  "parts": [
   {
    "name": "Tính trội, độ thấm và độ biểu hiện",
    "en": "Dominance, penetrance, and expressivity",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html#shpt-ch-08-muc-1",
    "ex": "Khi nhiều cá thể có cùng kiểu gen (genotype), hãy hỏi hai câu khác nhau: bao nhiêu cá thể xuất hiện dấu hiệu, và ở những cá thể có dấu hiệu thì mức độ ra sao? Câu đầu nói về độ thấm (penetrance), câu sau nói về độ biểu hiện (expressivity)."
   },
   {
    "name": "Allele gây chết và vai trò mẫu số",
    "en": "Lethal alleles and the choice of denominator",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html#shpt-ch-08-muc-2",
    "ex": "Lập bảng hợp tử (zygote) trước, sau đó gạch lớp kiểu gen (genotype) không sống đến lúc khảo sát. Muốn dự đoán tỷ lệ trong số con sống phải chia lại cho tổng còn lại sau bước gạch ấy."
   },
   {
    "name": "Tương tác giữa hai locus làm các lớp nhập lại",
    "en": "How interactions between loci combine phenotypic classes",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html#shpt-ch-08-muc-3",
    "ex": "Hai locus có thể phân ly (segregation) bình thường nhưng sản phẩm của hai gen lại tham gia cùng một quá trình. Vì thế nhiều kiểu gen (genotype) khác nhau có thể dẫn đến cùng màu hoa hoặc cùng một dấu hiệu."
   },
   {
    "name": "Phép bổ sung giữa hai dòng lặn",
    "en": "Complementation testing between two recessive lines",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html#shpt-ch-08-muc-4",
    "ex": "Hai dòng lặn cùng có một biểu hiện chưa chắc hỏng cùng một gen. Phép bổ sung (complementation test) hỏi liệu khi con nhận một bộ từ mỗi dòng, chúng có cung cấp lại đủ chức năng cho con hay không."
   },
   {
    "name": "Hiệu ứng mẹ, bào quan và biểu hiện phụ thuộc giới",
    "en": "Maternal effects, organelle inheritance, and sex-dependent expression",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html#shpt-ch-08-muc-5",
    "ex": "Nếu đổi vai trò bố và mẹ làm kết quả khác đi, có nhiều lời giải thích. Sản phẩm mẹ đặt sẵn trong trứng tác động theo một cách, còn ty thể truyền qua trứng mang theo chính vật chất di truyền của bào quan."
   },
   {
    "name": "Bối cảnh môi trường và các mẫu hình xuyên thế hệ",
    "en": "Environmental effects and patterns across generations",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-08.html#shpt-ch-08-muc-6",
    "ex": "Kết quả ở thế hệ sau có thể phụ thuộc môi trường, nguồn gốc bố mẹ của alen hoặc nhiều yếu tố cùng lúc. Muốn phân biệt, hãy so những nhóm có cùng kiểu gen (genotype) nhưng khác đúng yếu tố đang hỏi."
   }
  ],
  "cards": [
   [
    "Ít cá thể biểu hiện do giảm sức sống hay độ thấm thấp?",
    "Tỉ lệ kiểu gen phụ thuộc vào giai đoạn lấy mẫu nếu các kiểu gen có sức sống khác nhau.",
    "Phép lai Aa × Aa có thể tạo đủ ba kiểu gen từ đầu, rồi mất dần một lớp. Nhìn riêng thế hệ sống sót sẽ bỏ qua bước đó.",
    "Xem bảng đang phân nhóm theo kiểu gen hay theo hình dáng, rồi so cùng lớp giữa hai thời điểm.",
    ""
   ],
   [
    "sức sống (viability)",
    "Khả năng sống tới giai đoạn đang xét của cá thể mang một kiểu gen.",
    "",
    "",
    ""
   ],
   [
    "độ thấm (penetrance)",
    "Tỉ lệ cá thể có một kiểu gen biểu hiện kiểu hình gắn với kiểu gen ấy.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Chọn mẫu số để tính độ thấm",
   [
    "Giảm sức sống của aa",
    "Độ thấm của kiểu hình lặn thấp"
   ],
   [
    "Tần số kiểu gen aa giảm từ giai đoạn hợp tử đến trưởng thành.",
    "Có thể vẫn còn nhiều cá thể aa trưởng thành dù ít cá thể biểu hiện kiểu hình lặn."
   ]
  ]
 },
 "D9": {
  "name": "Di truyền liên kết giới tính",
  "lead": "Muốn biết allele đi đâu, hãy theo dõi bản DNA bố cho con, kể cả ở con chưa biểu hiện kiểu hình.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-09.html",
  "parts": [
   {
    "name": "XX/XY, XX/XO, ZZ/ZW và hệ khác",
    "en": "XX/XY, XX/XO, ZZ/ZW, and other sex-determination systems",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-09.html#shpt-ch-09-muc-1",
    "ex": "Xem giới nào tạo hai loại giao tử (gamete) theo NST (chromosome) giới tính rồi mới lập bảng. Trong hệ XX/XY điển hình đó là cá thể XY, còn trong hệ ZZ/ZW điển hình đó là cá thể ZW."
   },
   {
    "name": "Liên kết X và lai thuận nghịch ở ruồi",
    "en": "X linkage and reciprocal crosses in fruit flies",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-09.html#shpt-ch-09-muc-2",
    "ex": "Nếu gen ở vùng chỉ có trên X, hãy lần đường đi của X từ bố và mẹ. Hai phép lai thuận nghịch (reciprocal cross) có thể cho các nhóm con khác nhau ngay cả khi vẫn dùng hai dòng mang cùng các alen."
   },
   {
    "name": "Liên kết Z, Y và xác suất có điều kiện",
    "en": "Z linkage, Y linkage, and conditional probability",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-09.html#shpt-ch-09-muc-3",
    "ex": "Viết rõ mẫu số là tất cả con, chỉ con đực hay chỉ con cái. Đổi hệ XX/XY sang ZZ/ZW cũng đổi cá thể có hai loại giao tử (gamete), nên cần dựng lại đường truyền từ đầu."
   },
   {
    "name": "Vùng tương đồng, biểu hiện và cân bằng liều lượng",
    "en": "Pseudoautosomal regions, expression, and dosage compensation",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-09.html#shpt-ch-09-muc-4",
    "ex": "Đầu tiên xác định locus chỉ có trên X hay nằm trong phần tương đồng giữa X và Y. Sau đó mới xét số bản sao được biểu hiện, vì tế bào có thể điều chỉnh liều lượng của nhiều gen trên X."
   },
   {
    "name": "Đọc đúng phạm vi phát triển giới và dữ kiện",
    "en": "Interpreting evidence about sexual development",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-09.html#shpt-ch-09-muc-5",
    "ex": "Một số đo như bộ NST (chromosome) cho biết một tầng thông tin. Khi câu hỏi chuyển sang quá trình phát triển hoặc biểu hiện của một đặc điểm, cần bằng chứng ở tầng tương ứng thay vì chỉ gọi tên NST."
   }
  ],
  "cards": [
   [
    "Bố truyền allele cho con trai hay con gái?",
    "Trong hệ XX/XY điển hình, bố truyền X cho con gái và Y cho con trai. Allele trên nhiễm sắc thể thường có thể đi tới cả hai giới.",
    "Muốn biết allele đi đâu, hãy theo dõi bản DNA bố cho con, kể cả ở con chưa biểu hiện kiểu hình.",
    "Hãy xét giới nào nhận hai loại nhiễm sắc thể khác nhau từ bố trong hai mô hình.",
    ""
   ],
   [
    "liên kết X (X-linked)",
    "Locus nằm trên nhiễm sắc thể X. Ví dụ ở đây nằm ngoài vùng tương đồng với Y.",
    "",
    "",
    ""
   ],
   [
    "dị hợp tử (heterozygote)",
    "Cá thể có hai allele khác nhau tại một locus.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Theo dõi X của bố ở hai giới",
   [
    "Allele lặn nằm trên X của bố",
    "Allele lặn nằm trên nhiễm sắc thể thường của bố"
   ],
   [
    "Mọi con gái nhận allele lặn từ bố. Con trai nhận Y từ bố nên không mang allele này.",
    "Bố aa truyền một bản a cho mọi con, cả con trai lẫn con gái."
   ]
  ]
 },
 "D10": {
  "name": "Liên kết gen và bản đồ di truyền",
  "lead": "Ký hiệu AB có thể thuộc nhóm bố mẹ ở một phép lai, nhưng thuộc nhóm tái tổ hợp ở phép lai có pha allele khác.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html",
  "parts": [
   {
    "name": "Liên kết, trao đổi chéo và pha allele",
    "en": "Linkage, crossing over, and linkage phase",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-1",
    "ex": "Hai cá thể đều viết AaBb vẫn có thể mang AB trên cùng một NST (chromosome) hoặc mang Ab trên cùng một NST. Ghi pha trước sẽ cho biết tổ hợp nào đã có sẵn và tổ hợp nào xuất hiện sau tái tổ hợp (recombination)."
   },
   {
    "name": "Hai điểm và giới hạn 50%",
    "en": "Two-point mapping and the 50% recombination limit",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-2",
    "ex": "Ở hai locus gần nhau, số con có tổ hợp mới trong phép lai phân tích (testcross) giúp ước tính khoảng cách di truyền (genetic distance). Khi khoảng xa hơn, nhiều trao đổi có thể bị bỏ sót nếu chỉ nhìn hai điểm đầu và cuối."
   },
   {
    "name": "Ba điểm, điểm giữa và khoảng cộng",
    "en": "Three-point mapping, the middle locus, and additive distances",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-3",
    "ex": "Trong bài ba điểm, so lớp bố mẹ với lớp trao đổi kép để tìm alen đổi vị trí tương đối ở giữa. Sau đó tính riêng từng khoảng, nhớ rằng một trao đổi kép đóng góp cho cả hai khoảng."
   },
   {
    "name": "Hệ số trùng hợp và cản trở",
    "en": "Coefficient of coincidence and crossover interference",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-4",
    "ex": "Nếu hai khoảng độc lập, tần số tái tổ hợp (recombination) kép kỳ vọng bằng r₁ × r₂. Nhân tiếp với tổng số con để có số con tái tổ hợp kép kỳ vọng. So với số kép thực thấy sẽ cho biết mẫu có nhiều hay ít trao đổi kép hơn dự đoán đó."
   },
   {
    "name": "Chỉ thị, định vị vật lý và mối liên hệ kiểu hình",
    "en": "Markers, physical mapping, and associations with phenotype",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-10.html#shpt-ch-10-muc-5",
    "ex": "Điểm bám để đọc bảng là đơn vị. cM (centimorgan) đo khoảng cách di truyền (genetic distance), kb (kilobase) đo chiều dài DNA (deoxyribonucleic acid), còn việc một chỉ thị đi cùng kiểu hình (phenotype) là quan hệ quan sát cần thêm chứng cứ chức năng."
   }
  ],
  "cards": [
   [
    "Loại giao tử hiếm có luôn mang cùng hai chữ cái?",
    "Giao tử tái tổ hợp được nhận ra bằng cách so tổ hợp allele của nó với hai nhiễm sắc thể mà cá thể dị hợp vốn mang.",
    "Ký hiệu AB có thể thuộc nhóm bố mẹ ở một phép lai, nhưng thuộc nhóm tái tổ hợp ở phép lai có pha allele khác.",
    "Giữ hai chữ cái đi cùng trên một giao tử khi cộng số lượng.",
    ""
   ],
   [
    "pha liên kết (linkage phase)",
    "Cách các allele ở hai locus được sắp cùng nhau trên hai nhiễm sắc thể tương đồng.",
    "",
    "",
    ""
   ],
   [
    "tần số tái tổ hợp (recombination frequency)",
    "Tỉ lệ giao tử có tổ hợp hai allele khác hai tổ hợp trên nhiễm sắc thể bố mẹ.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Xác định pha liên kết từ bốn lớp giao tử",
   [
    "Pha AB/ab",
    "Pha Ab/aB"
   ],
   [
    "Hai lớp phổ biến là AB và ab.",
    "Hai lớp phổ biến là Ab và aB."
   ]
  ]
 },
 "D11": {
  "name": "Biến đổi số lượng và cấu trúc nhiễm sắc thể",
  "lead": "Xếp các thẻ A–B–C–D–E–F theo đúng thứ tự. Lật ngược cả cụm B–C–D vẫn giữ đủ sáu thẻ. Nhấc cụm ấy ra thì số thẻ còn lại giảm.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-11.html",
  "parts": [
   {
    "name": "Đọc bộ NST và ba mức thay đổi",
    "en": "Reading a chromosome complement and classifying variation",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-11.html#shpt-ch-11-muc-1",
    "ex": "Sau khi nhân đôi, lượng DNA (deoxyribonucleic acid) tăng nhưng hai chromatide (chromatid) chị em vẫn được giữ với nhau. Vì thế một ảnh có nhiều DNA hơn chưa đủ để kết luận số nhiễm sắc thể (chromosome) tăng."
   },
   {
    "name": "Mất, lặp, đảo và chuyển đoạn",
    "en": "Deletions, duplications, inversions, and translocations",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-11.html#shpt-ch-11-muc-2",
    "ex": "Hãy ghi thứ tự các dấu mốc và số lần chúng xuất hiện. Mất hoặc lặp đoạn (duplication) làm đổi số bản của đoạn ấy, còn đảo đoạn (inversion) có thể đổi thứ tự mà vẫn giữ số bản."
   },
   {
    "name": "Không phân ly ở I, II và nguyên phân",
    "en": "Nondisjunction in meiosis I, meiosis II, and mitosis",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-11.html#shpt-ch-11-muc-3",
    "ex": "Ở lần giảm phân (meiosis) I, hai NST (chromosome) tương đồng cần tách nhau. Ở lần II, hai chromatide (chromatid) chị em mới cần tách. Xác định đơn vị phân ly (segregation) giúp đọc ngược từ loại giao tử (gamete) về bước có thể sai."
   },
   {
    "name": "Đa bội và cách bộ NST bắt cặp",
    "en": "Polyploidy and chromosome pairing",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-11.html#shpt-ch-11-muc-4",
    "ex": "Đếm số bộ đầy đủ rồi mới hỏi các NST (chromosome) tương đồng có thể bắt cặp ra sao. Thêm cả một bộ khác với chỉ thêm một NST vào một cặp đang có."
   },
   {
    "name": "Từ ảnh đến kết luận có mức độ",
    "en": "What evidence can a chromosome image support?",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-11.html#shpt-ch-11-muc-5",
    "ex": "Ảnh bộ NST (chromosome) cho thấy được nhiều thay đổi lớn về số lượng hoặc hình dạng. Nếu đề yêu cầu xác định một base cụ thể, phải biết độ phân giải của ảnh trước khi kết luận."
   }
  ],
  "cards": [
   [
    "Một đoạn nhiễm sắc thể đảo chiều hay đã mất?",
    "Đảo đoạn đơn giản đổi thứ tự và hướng của một vùng nhiễm sắc thể, còn mất đoạn làm giảm số bản của những locus trong vùng đó.",
    "Xếp các thẻ A–B–C–D–E–F theo đúng thứ tự. Lật ngược cả cụm B–C–D vẫn giữ đủ sáu thẻ. Nhấc cụm ấy ra thì số thẻ còn lại giảm.",
    "Đọc từ cùng đầu A trên cả hai bản đồ. Hãy kiểm tra cả thứ tự lẫn số lần xuất hiện của từng mốc.",
    ""
   ],
   [
    "đảo đoạn (inversion)",
    "Một đoạn nhiễm sắc thể đổi hướng so với hai vùng hai bên.",
    "",
    "",
    ""
   ],
   [
    "mất đoạn (deletion)",
    "Một phần vật liệu DNA trên nhiễm sắc thể bị mất.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Đọc riêng thứ tự và số bản của đoạn NST",
   [
    "Đảo đoạn B–C–D",
    "Mất đoạn B–C–D"
   ],
   [
    "Trên cùng nhiễm sắc thể, thứ tự ba mốc ở giữa bị đảo và từng mốc vẫn có một bản.",
    "Hai mốc A và E kề nhau, ba mốc B, C, D đều vắng mặt trên nhiễm sắc thể đó."
   ]
  ]
 },
 "D12": {
  "name": "Di truyền ở vi khuẩn và thể thực khuẩn",
  "lead": "Một danh sách gồm các đoạn DNA có mặt trong tế bào chưa cho biết những đoạn nào thực sự nối liền nhau trên cùng một phân tử.",
  "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-12.html",
  "parts": [
   {
    "name": "Nhiễm sắc thể, plasmid và hai chiều truyền thông tin",
    "en": "Chromosomes, plasmids, and vertical versus horizontal inheritance",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-12.html#shpt-ch-12-muc-1"
   },
   {
    "name": "Đọc ba kiểu dấu vết chuyển gen ngang",
    "en": "Interpreting evidence for three forms of horizontal gene transfer",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-12.html#shpt-ch-12-muc-2"
   },
   {
    "name": "Lý do dữ kiện đồng xuất hiện có thể gợi quan hệ giữa marker",
    "en": "What marker co-occurrence can tell us about marker associations",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-12.html#shpt-ch-12-muc-3"
   },
   {
    "name": "Hệ gen virus và các trạng thái trong ví dụ phage",
    "en": "Viral genomes and the states of a bacteriophage",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-12.html#shpt-ch-12-muc-4"
   },
   {
    "name": "Bổ sung chức năng và giới hạn khi đọc dữ liệu",
    "en": "Interpreting functional complementation and its limits",
    "href": "sinh-hoc-phan-tu-di-truyen/chuong/shpt-ch-12.html#shpt-ch-12-muc-5"
   }
  ],
  "cards": [
   [
    "Phát hiện DNA của phage có cho biết nó đang nằm ở đâu?",
    "Việc nhận diện một đoạn DNA có nguồn gốc phage và việc xác định vị trí vật lý của nó là hai kết luận khác nhau.",
    "Một danh sách gồm các đoạn DNA có mặt trong tế bào chưa cho biết những đoạn nào thực sự nối liền nhau trên cùng một phân tử.",
    "Chú ý những gì nằm trên cùng một đường biểu diễn phân tử.",
    ""
   ],
   [
    "phage (bacteriophage)",
    "Virus có vật chủ là vi khuẩn.",
    "",
    "",
    ""
   ],
   [
    "tích hợp (integration)",
    "DNA được gắn vào một phân tử DNA khác thành một đoạn liên tục.",
    "",
    "",
    ""
   ]
  ],
  "compare": [
   "Phân biệt sự có mặt với vị trí của DNA",
   [
    "P tích hợp vào nhiễm sắc thể chính",
    "P nằm trên một phân tử DNA riêng biệt"
   ],
   [
    "Trên cùng một phân tử, hai đầu P tiếp nối với các vùng đã xác định của nhiễm sắc thể chính.",
    "P nằm trên đường biểu diễn một phân tử khác, tách khỏi nhiễm sắc thể chính."
   ]
  ]
 }
};
window.makeCases={};
window.practiceBank=[];

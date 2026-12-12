// Truyền nhiệt. Giữ số chưa làm tròn qua các bước, chỉ định dạng khi hiển thị.
(() => {
  const fmt = (x, n = 3) => x.toLocaleString('vi-VN', { maximumFractionDigits: n, useGrouping: false });
  const lm = (a, b) => a === b ? a : (a-b) / Math.log(a/b);
  const num = (prompt, hint, answer, unit, solution, tolerance = 0.015) =>
    ({ prompt, hint, answer, unit, solution, tolerance });
  window.makeCases.N = (seed = 0) => {
    const s = seed % 4, result = [];
    const add = (id, part, title, context, ...steps) =>
      result.push({ id, chapter: id.split('-')[0], part, title, context, steps });
    // Dịch vòng cả cặp phương án và giải thích để vị trí đúng thay đổi theo bộ số.
    const pick = (prompt, hint, ...pairs) => {
      const correct = (result.length + s) % pairs.length;
      const rows = pairs.slice(pairs.length - correct).concat(pairs.slice(0, pairs.length - correct));

      return { prompt, hint, options: rows.map(p => p[0]), correct, why: rows.map(p => p[1]) };
    };

    {
      const m = 0.5 + 0.1*s, t = 22 + s, w = 2 + s;
      const q = m*4*(50-t)-w, q2 = q - 5*m*4;
      add('N1-a', 5, 'Bể khuấy có dòng cấp liên tục',
        `Bể khuấy đều ở 50 °C. Dịch vào ở ${t} °C và ra với cùng lưu lượng ${fmt(m)} kg/s. Lấy cₚ = 4 kJ/(kg·K). Trục truyền ${w} kW vào dịch. Bể làm việc ổn định, chỉ trao đổi nhiệt qua áo. Bỏ qua biến thiên cơ năng.`,
        pick('Gọi Q là công suất áo cấp vào dịch và W là công suất trục. Cân bằng nào đúng?', 'Dòng ra có nhiệt độ của dịch trong bể.',
          ['Q + W = ṁcₚ(Tra − Tvào)', 'Cả áo và trục đều cấp năng lượng, bù phần entanpi tăng lên của dòng ra.'],
          ['Q = W', 'Tích lũy bằng 0 nhưng dòng vật chất vẫn mang năng lượng qua biên.'],
          ['Q − W = ṁcₚ(Tra − Tvào)', 'Dấu trừ này dùng cho công do dịch sinh ra. Ở đây động cơ truyền công vào dịch.']),
        num('Áo phải cấp bao nhiêu kW để giữ bể ở 50 °C?', 'Lấy nhu cầu của dòng dịch trừ công trục.', q, 'kW',
          `Dòng ra mang thêm ${fmt(m)} × 4 × (50 − ${t}) = ${fmt(q+w)} kW. Trục đã cấp ${w} kW, nên áo cấp ${fmt(q+w)} − ${w} = ${fmt(q)} kW.`),
        num('Dùng nhiệt thu hồi nâng nhiệt độ dòng vào thêm 5 K. Công suất áo mới bằng bao nhiêu nếu các điều kiện khác giữ nguyên?', 'Khoản tiết kiệm là ṁcₚ nhân với 5 K.', q2, 'kW',
          `Dịch đi vào ở ${t+5} °C. Áo cấp ${fmt(m)} × 4 × (50 − ${t+5}) − ${w} = ${fmt(q2)} kW, giảm ${fmt(20*m)} kW.`));
    }
    {
      const mass = 120 + 30*s, final = 60 + 5*s, q = mass*4.2*(final-20);
      const dh = 2200 + 4.2*(120-final), a = q/dh, b = 100*0.1*mass/(mass+a);
      add('N1-b', 4, 'Phun hơi trực tiếp vào mẻ dịch',
        `Mẻ dịch ${mass} kg chứa 10% chất khô, ban đầu ở 20 °C. Phun hơi bão hòa 120 °C đến khi cả mẻ đạt ${final} °C. Hơi ngưng hết và nước ngưng hòa vào dịch. Lấy nhiệt ngưng 2200 kJ/kg, cₚ của dịch và nước đều là 4,2 kJ/(kg·K). Bỏ qua nhiệt trộn, nhiệt dung bồn, thất thoát và bay hơi.`,
        pick('Một kg hơi đã nhả những phần nhiệt nào khi mẻ đạt nhiệt độ cuối?', 'Theo dõi riêng một kg hơi từ lúc vào đến khi hòa trong dịch.',
          ['Nhiệt ngưng và nhiệt do nước ngưng nguội đi', 'Hơi đổi pha ở 120 °C. Sau đó nước lỏng hạ nhiệt đến nhiệt độ mẻ.'],
          ['Chỉ nhiệt ngưng ở 120 °C', 'Điều này phù hợp nếu nước ngưng được tháo ngay ở 120 °C. Ở đây nước ngưng còn nguội đi trong bể.'],
          ['Chỉ nhiệt do hơi giảm nhiệt độ', 'Hơi vào ở trạng thái bão hòa và chuyển thành nước lỏng. Bỏ nhiệt ẩn sẽ thiếu phần lớn nhiệt cấp.']),
        num('Cần phun bao nhiêu kg hơi?', 'Chia nhiệt cần cho mẻ ban đầu cho tổng nhiệt nhả từ mỗi kg hơi.', a, 'kg',
          `Mẻ ban đầu nhận ${mass} × 4,2 × (${final} − 20) = ${fmt(q)} kJ. Mỗi kg hơi nhả 2200 + 4,2 × (120 − ${final}) = ${fmt(dh)} kJ. Khối lượng hơi bằng ${fmt(q)} / ${fmt(dh)} ≈ ${fmt(a)} kg.`),
        num('Sau gia nhiệt, chất khô còn chiếm bao nhiêu phần trăm khối lượng mẻ?', 'Nước ngưng làm mẫu số tăng. Chất khô được giữ nguyên.', b, '%',
          `Chất khô có ${fmt(0.1*mass)} kg. Tổng khối lượng tăng lên ${mass} + ${fmt(a)} kg. Nồng độ cuối là 100 × ${fmt(0.1*mass)} / (${mass} + ${fmt(a)}) ≈ ${fmt(b)}%.`));
    }
    {
      const t = 85 + 5*s, d = 0.02 + 0.005*s, r1 = d/0.2, r2 = 0.04/0.1;
      const flux = (t-25)/(r1+r2), face = t - flux*r1, swapped = t - flux*r2;
      add('N2-a', 1, 'Đổi thứ tự hai lớp vách',
        `Vách phẳng dẫn nhiệt ổn định một chiều. Mặt nóng ở ${t} °C tiếp xúc lớp A dày ${fmt(1000*d)} mm, k = 0,2 W/(m·K). Lớp B dày 40 mm, k = 0,1 W/(m·K) tiếp giáp mặt lạnh ở 25 °C. Hai lớp tiếp xúc hoàn hảo, cùng diện tích và không sinh nhiệt.`,
        pick('Đại lượng nào có cùng giá trị khi đi qua cả hai lớp?', 'Xét một lát vách mỏng ở sát mặt tiếp xúc.',
          ['Mật độ dòng nhiệt', 'Ở trạng thái ổn định, cùng một công suất đi qua hai diện tích bằng nhau.'],
          ['Độ giảm nhiệt độ trên mỗi lớp', 'Độ giảm nhiệt bằng mật độ dòng nhiệt nhân d/k. Hai lớp có d/k khác nhau.'],
          ['Độ lớn gradient nhiệt độ', 'Theo Fourier, độ lớn gradient bằng mật độ dòng nhiệt chia cho k. Hai hệ số k khác nhau.']),
        num('Nhiệt độ mặt tiếp xúc A–B là bao nhiêu?', 'R″ = d/k. Từ mặt nóng, trừ độ giảm nhiệt trên lớp A.', face, '°C',
          `R″A = ${fmt(d)} / 0,2 = ${fmt(r1)}, R″B = 0,04 / 0,1 = 0,4 m²·K/W. q″ = (${t} − 25) / (${fmt(r1)} + 0,4) ≈ ${fmt(flux)} W/m². Tại mặt tiếp xúc, T = ${t} − q″ × ${fmt(r1)} ≈ ${fmt(face)} °C.`),
        num('Đặt B sát mặt nóng và A sát mặt lạnh, giữ nguyên nhiệt độ hai mặt ngoài. Nhiệt độ tại mặt tiếp xúc mới là bao nhiêu?', 'Tổng trở giữ nguyên. Lớp đứng trước quyết định mức giảm nhiệt đến mặt tiếp xúc.', swapped, '°C',
          `Mật độ dòng nhiệt vẫn là ${fmt(flux)} W/m², nhưng lớp B giờ đứng trước. T = ${t} − ${fmt(flux)} × 0,4 ≈ ${fmt(swapped)} °C. Kiểm tra từ mặt lạnh cũng được 25 + q″ × ${fmt(r1)}.`));
    }
    {
      const t = 350 + s*10, area = 2+s/2, h=8+2*s, rad=5.67e-8*area*(t**4-300**4), conv = area*h*(t-300);
      add('N2-b', 5, 'Tấm nóng dưới mái che',
        `Tấm có một mặt hở rộng ${fmt(area)} m² ở ${t} K. Không khí và các vách bao lớn xung quanh đều ở 300 K. Hệ số đối lưu h = ${h} W/(m²·K), độ phát xạ ε = 0,8. Dùng σ = 5,67 × 10⁻⁸ W/(m²·K⁴). Coi mặt tấm là vật xám, mặt sau cách nhiệt.`,
        pick('Nhiệt rời mặt hở theo mô hình nào?', 'Không khí và vách bao có thể nhận nhiệt đồng thời.',
          ['Cộng công suất đối lưu và bức xạ ròng', 'Hai quá trình cùng lấy nhiệt từ một bề mặt và có hai nơi nhận nhiệt.'],
          ['Cộng nối tiếp trở đối lưu và trở bức xạ', 'Nối tiếp buộc cùng công suất đi qua cả hai quá trình. Ở đây nhiệt chia thành hai nhánh.'],
          ['Chỉ tính εσAT⁴ của tấm', 'Vách bao cũng chiếu xạ về tấm. Ngoài phần bức xạ ròng còn có đối lưu với không khí.']),
        num('Tổng công suất tấm mất ra môi trường là bao nhiêu?', 'Dùng hiệu hai lũy thừa bậc bốn. Giữ nhiệt độ theo kelvin.', conv+0.8*rad, 'W',
          `Đối lưu lấy ${h} × ${fmt(area)} × (${t} − 300) = ${fmt(conv)} W. Bức xạ ròng lấy 0,8 × 5,67 × 10⁻⁸ × ${fmt(area)} × (${t}⁴ − 300⁴) ≈ ${fmt(0.8*rad)} W. Cộng lại được ${fmt(conv+0.8*rad)} W.`,0.1),
        num('Phủ bề mặt để ε giảm từ 0,8 xuống 0,2. Giữ nguyên h và các nhiệt độ. Công suất thất thoát giảm bao nhiêu W?', 'Chỉ lấy hiệu giữa hai công suất bức xạ ròng.', 0.6*rad,'W',
          `Đối lưu giữ nguyên. Mức tiết kiệm bằng (0,8 − 0,2) × 5,67 × 10⁻⁸ × ${fmt(area)} × (${t}⁴ − 300⁴) ≈ ${fmt(0.6*rad)} W. Phần bức xạ giảm 75%, tổng thất thoát giảm ít hơn 75%.`,0.1));
    }

    {
      const di = 0.02+0.002*s, de=di+0.004, uf=600+50*s, rf=0.0004+s*0.0001;
      const r=rf*de/di, dirty=1/(1/uf+r), loss=100*(1-dirty/uf);
      add('N3-a', 1, 'Cáu bên trong, hệ số tính ở mặt ngoài',
        `Ống có đường kính trong ${fmt(di*1000)} mm, ngoài ${fmt(1000*de)} mm. Hệ số tổng quát sạch Uₒ = ${uf} W/(m²·K) quy về mặt ngoài. Cáu bên trong gây thêm nhiệt trở riêng R″ᵢ = ${fmt(rf,5)} m²·K/W tính trên diện tích trong. Giữ nguyên các nhiệt trở khác và kích thước quy ước.`,
        pick('Khi cộng vào 1/Uₒ, số hạng cáu phải quy đổi thế nào?', 'Tổng nhiệt trở K/W của lớp cáu giữ nguyên dù chọn mặt tham chiếu nào.',
          ['R″ᵢ × dₒ/dᵢ', 'Từ R″ᵢ/Aᵢ = R″ₒ/Aₒ suy ra R″ₒ = R″ᵢAₒ/Aᵢ. Diện tích mặt bên tỉ lệ thuận với đường kính.'],
          ['R″ᵢ × dᵢ/dₒ', 'Đây là chiều quy đổi từ mặt ngoài về mặt trong.'],
          ['R″ᵢ × (dₒ/dᵢ)²', 'Bình phương đường kính xuất hiện trong tiết diện tròn. Diện tích truyền nhiệt ở đây là πdL.']),
        num('Hệ số Uₒ khi có cáu là bao nhiêu?', 'Cộng các nhiệt trở riêng trên cùng mặt rồi lấy nghịch đảo.', dirty, 'W/(m²·K)',
          `Phần trở tăng trên mặt ngoài là ${fmt(rf,5)} × ${fmt(1000*de)} / ${fmt(1000*di)} ≈ ${fmt(r,8)} m²·K/W. Uₒ mới = 1 / (1/${uf} + ${fmt(r,8)}) ≈ ${fmt(dirty)} W/(m²·K).`,0.1),
        num('Nếu diện tích và chênh nhiệt trung bình vẫn giữ được như cũ, công suất giảm bao nhiêu phần trăm so với khi sạch?', 'Q tỉ lệ với U khi A và chênh nhiệt không đổi.',loss,'%',
          `Tỷ lệ giảm bằng 100 × (1 − Uₒ mới / Uₒ sạch) = 100 × (1 − ${fmt(dirty)} / ${uf}) ≈ ${fmt(loss)}%. Nếu các nhiệt độ ra thay đổi thì phải tính lại chênh nhiệt.`));
    }
    {
      const ri=0.002+s*0.0005, rc=0.006, k=0.06, h=10, dt=60;
      const q=r=>2*Math.PI*dt/(Math.log(r/ri)/k+1/(h*r));
      add('N3-b', 5, 'Khi bọc thêm lại làm tăng thất thoát',
        `Bề mặt ống trụ dài bán kính ${fmt(ri*1000)} mm được giữ ở 85 °C. Không khí ở 25 °C, h = 10 W/(m²·K) không đổi. Bọc vật liệu k = 0,06 W/(m·K). Bỏ qua bức xạ, nhiệt trở tiếp xúc và tổn thất ở hai đầu.`,
        pick('Trong mô hình này, bán kính ngoài nào làm công suất thất thoát lớn nhất?', 'Khi tăng bán kính ngoài, trở dẫn nhiệt tăng nhưng trở đối lưu giảm.',
          ['6 mm, bằng k/h', 'Với ống trụ, tổng trở nhỏ nhất ở r = k/h = 0,006 m. Bán kính ống trần nhỏ hơn mức này.'],
          ['12 mm, bằng 2k/h', 'Hệ số 2 áp dụng cho hình cầu. Với mặt trụ, diện tích đối lưu tỉ lệ với r.'],
          ['Ngay ở ống trần', 'Bán kính ống trần nhỏ hơn k/h. Lúc vừa bọc, mức giảm trở đối lưu lớn hơn mức tăng trở dẫn nhiệt.']),
        num('Tính thất thoát trên một mét ống khi bán kính ngoài lớp bọc đạt 6 mm.', 'Lấy ΔT chia cho tổng trở dẫn hình trụ và đối lưu ngoài của đoạn 1 m.', q(rc), 'W/m',
          `Dùng r theo mét, q′ = 2π × 60 / [ln(0,006/${fmt(ri,5)}) / 0,06 + 1/(10 × 0,006)] ≈ ${fmt(q(rc))} W/m. Ở đây 6 mm là bán kính ngoài, chưa phải bề dày.`),
        num('Tăng bán kính ngoài từ 6 lên 12 mm. Mức thất thoát mới bằng bao nhiêu phần trăm so với ống trần?', 'So với q′ trần = 2πrᵢhΔT. Nhập tỷ số nhân 100, kể cả khi lớn hơn 100.', 100*q(0.012)/q(ri), '%',
          `Tại 12 mm, q′ = 2π × 60 / [ln(0,012/${fmt(ri,5)})/0,06 + 1/(10 × 0,012)] ≈ ${fmt(q(0.012),5)} W/m. Ống trần mất 2π × ${fmt(ri,5)} × 10 × 60 ≈ ${fmt(q(ri),5)} W/m. Tỷ số là ${fmt(100*q(0.012)/q(ri))}%. Vượt bán kính tới hạn chỉ đảm bảo q′ giảm so với cực đại.`));
    }
    {
      const a=0.03+s*0.004, b=a+0.02, m=0.9+0.2*s, area=Math.PI/4*(b*b-a*a), v=m/(1000*area), re=1000*v*(b-a)/0.001;
      add('N4-a', 1, 'Dòng nước trong khe vành khăn',
        `Nước đi dọc khe giữa hai ống đồng tâm với lưu lượng ${fmt(m)} kg/s. Đường kính ngoài ống nhỏ d = ${fmt(a*1000)} mm, đường kính trong ống lớn D = ${fmt(b*1000)} mm. Nước lấp đầy khe, ρ = 1000 kg/m³, μ = 0,001 Pa·s. Chỉ thành ống nhỏ trao đổi nhiệt.`,
        pick('Tính Reynolds theo đường kính thủy lực Dₕ = 4A/P. Chu vi P nào cần dùng?', 'Phân biệt diện tích truyền nhiệt với chu vi tiếp xúc của dòng chảy.',
          ['π(D + d)', 'Nước tiếp xúc và chịu ma sát ở cả hai thành. Vì vậy Dₕ = (D² − d²)/(D + d) = D − d.'],
          ['πd', 'Chỉ thành trong truyền nhiệt, nhưng thành ngoài cũng tiếp xúc với dòng chảy.'],
          ['π(D − d)', 'Hai chu vi tiếp xúc được cộng. Phần phải trừ là diện tích tiết diện của ống nhỏ.']),
        num('Tính vận tốc trung bình trong khe. Ghi ít nhất ba chữ số sau dấu phẩy.', 'Dùng lưu lượng thể tích bằng ṁ/ρ chia cho tiết diện vành khăn.',v,'m/s',
          `Tiết diện A = π(${fmt(b)}² − ${fmt(a)}²)/4 ≈ ${fmt(area,8)} m². Vận tốc v = ${fmt(m)} / (1000 × A) ≈ ${fmt(v,5)} m/s.`,0.001),
        num('Tính Reynolds của dòng trong khe, làm tròn đến hàng đơn vị.', 'Dùng v chưa làm tròn và Dₕ = 0,020 m. Cũng có thể rút gọn công thức để khử v.',re,'không thứ nguyên',
          `Re = ρvDₕ/μ = 4ṁ/[πμ(D + d)] = 4 × ${fmt(m)} / [π × 0,001 × (${fmt(b)} + ${fmt(a)})] ≈ ${fmt(re,1)}. Chiều rộng hướng kính của khe chỉ là 10 mm, bằng nửa Dₕ.`,1));
    }
    {
      const a=2+0.5*s, dt=4+s, q=3*a*dt, m=q*3600/2200;
      add('N4-b', 5, 'Màng ngưng tụ trên vách lạnh',
        `Hơi bão hòa ở 120 °C ngưng trên diện tích ${fmt(a)} m². Nhiệt độ trung bình của mặt kim loại tiếp xúc màng là ${120-dt} °C, dịch bên kia vách ở 60 °C. Hệ số truyền nhiệt trung bình qua màng ngưng h = 3000 W/(m²·K), nhiệt ngưng r = 2200 kJ/kg. Bỏ qua độ nguội nước ngưng.`,
        pick('Để tính tải từ h của màng, nên lấy hiệu nhiệt độ nào?', 'Xác định đúng hai bề mặt giới hạn màng nước ngưng.',
          [`120 − ${120-dt} K`, 'Hai phía của màng lần lượt là mặt phân cách hơi–lỏng ở nhiệt độ bão hòa và vách kim loại.'],
          ['120 − 60 K', 'Đây là hiệu nhiệt độ cho toàn bộ các lớp. Muốn dùng nó phải biết hệ số truyền nhiệt tổng quát.'],
          [`${120-dt} − 60 K`, 'Khoảng này nằm từ mặt kim loại về phía dịch, bỏ qua chính màng cần tính.']),
        num('Mỗi giờ có bao nhiêu kg hơi ngưng lại?', 'Từ hAΔT đổi W sang kW, sau đó đổi kJ/s sang kJ/h.',m,'kg/h',
          `Màng truyền 3000 × ${fmt(a)} × ${dt} / 1000 = ${fmt(q)} kW. Mỗi giờ lượng hơi ngưng bằng ${fmt(q)} × 3600 / 2200 ≈ ${fmt(m)} kg/h. Hơi nhả nhiệt ẩn dù nhiệt độ bão hòa giữ nguyên.`,0.05),
        num('Vẫn giữ h, diện tích và nhiệt độ bão hòa như trên. Muốn tăng tải ngưng thêm 25%, nhiệt độ mặt kim loại cần bằng bao nhiêu?', 'Chênh nhiệt qua màng phải tăng theo cùng tỷ lệ với tải.',120-1.25*dt,'°C',
          `Chênh nhiệt mới bằng 1,25 × ${dt} = ${fmt(1.25*dt)} K. Mặt kim loại phải lạnh hơn, ở 120 − ${fmt(1.25*dt)} = ${fmt(120-1.25*dt)} °C. Kết quả dùng giả thiết h không đổi.`));
    }

    {
      const co = 50+5*s, q = 2*(co-20), ho = 100-q/4, a = 100-co, b = ho-20;
      const delta = lm(a,b), area = q/(0.5*delta), length = area/(Math.PI*0.04);
      add('N5-a', 4, 'Bài II · Chọn chiều dài ống để đạt nhiệt độ ra',
        `Thiết bị ống lồng ống ngược chiều, một lượt. Dòng nóng vào 100 °C có Cₙ = 4 kW/K. Dòng lạnh vào 20 °C có Cₗ = 2 kW/K, cần ra ở ${co} °C. Hệ số Uₒ = 500 W/(m²·K) tính trên đường kính ngoài 40 mm của ống nhỏ. Chế độ ổn định, hai dòng không đổi pha, bỏ qua thất thoát.`,
        pick('Khi nhiệt độ ra lạnh đã được ấn định, nên bắt đầu từ đâu?', 'Biết hai nhiệt độ của dòng nào thì xác định được tải từ dòng đó.',
          ['Tính tải của dòng lạnh, suy nhiệt độ nóng ra rồi tính LMTD', 'Cân bằng năng lượng cho đủ bốn nhiệt độ. Từ đó tìm chênh nhiệt logarit trung bình và diện tích.'],
          ['Thế ngay 100 − 20 vào Q = UAΔT', 'Hai cửa vào nằm ở hai đầu khác nhau. Hiệu này dùng để tính giới hạn tải, không đại diện cho chênh nhiệt trung bình.'],
          ['Lấy NTU = 500/2', 'NTU cần cả diện tích A và hệ đơn vị nhất quán giữa UA và C. Chiều dài ống còn là ẩn.']),
        num('Chênh nhiệt độ logarit trung bình (LMTD) bằng bao nhiêu?', 'Ghép nóng vào với lạnh ra. Ghép nóng ra với lạnh vào.',delta,'K',
          `Q = 2 × (${co} − 20) = ${q} kW. Nóng ra ở 100 − ${q}/4 = ${fmt(ho)} °C. Hai đầu có ΔT₁ = 100 − ${co} = ${a} K và ΔT₂ = ${fmt(ho)} − 20 = ${fmt(b)} K. LMTD = (${fmt(b)} − ${a}) / ln(${fmt(b)}/${a}) ≈ ${fmt(delta)} K.`),
        num('Tổng chiều dài trao đổi nhiệt cần có của ống nhỏ là bao nhiêu mét?', 'Đổi 500 W/(m²·K) thành 0,5 kW/(m²·K), sau đó dùng Aₒ = πdₒL.',length,'m',
          `Aₒ = Q/(Uₒ × LMTD) ≈ ${q}/(0,5 × ${fmt(delta)}) = ${fmt(area)} m². Suy ra L = ${fmt(area)}/(π × 0,040) ≈ ${fmt(length)} m. Đường kính thủy lực của khe chỉ dùng khi xét dòng chảy.`));
    }
    {
      const area = 4+2*s, ntu = 0.5*area/2, e=Math.exp(-0.5*ntu), eps=(1-e)/(1-0.5*e), q=160*eps;
      add('N5-b', 3, 'Bài IV · Biết sẵn thiết bị, tìm nhiệt độ ra',
        `Hai dòng trao đổi nhiệt ngược chiều một lượt. Nóng vào 100 °C với Cₙ = 4 kW/K, lạnh vào 20 °C với Cₗ = 2 kW/K. Diện tích có sẵn ${area} m², U = 500 W/(m²·K) theo diện tích này. Hai dòng không đổi pha, bỏ qua tổn thất. Chưa biết cả hai nhiệt độ ra.`,
        pick('Tải cực đại tham chiếu Qmax bằng bao nhiêu? Vì sao?', 'Nếu cùng nhận hoặc nhả một lượng nhiệt, dòng có C nhỏ đổi nhiệt độ nhiều hơn.',
          ['160 kW vì dòng lạnh chạm giới hạn trước', 'Với 160 kW, dòng lạnh đã tăng 80 K đến 100 °C. Dòng nóng chỉ cần giảm 40 K.'],
          ['320 kW vì dòng nóng có thể nhả nhiều hơn', 'Nếu nhận 320 kW, dòng lạnh sẽ tăng 160 K và vượt nhiệt độ nóng vào.'],
          ['480 kW vì cộng hai suất nhiệt dung', 'Một bên nhả đúng phần bên kia nhận. Cộng hai C không cho giới hạn của một quá trình trao đổi nhiệt.']),
        num('Tính hiệu quả ε theo phần trăm. Đặt z = Cmin/Cmax và E = exp[−NTU(1 − z)]. Với dòng ngược chiều, ε = (1 − E)/(1 − zE).', 'NTU = UA/Cmin. Đổi U sang kW/(m²·K) và dùng z = 2/4.',100*eps,'%',
          `NTU = 0,5 × ${area}/2 = ${fmt(ntu)}. Với z = 0,5, E = exp(−${fmt(ntu*0.5)}) ≈ ${fmt(e,6)}. Hiệu quả ε = (1 − ${fmt(e,6)})/(1 − 0,5 × ${fmt(e,6)}) ≈ ${fmt(100*eps)}%.`,0.025),
        num('Nhiệt độ dòng lạnh ra khỏi thiết bị bằng bao nhiêu?', 'Dùng ε dạng thập phân để tìm Q, rồi lấy Q chia cho C của chính dòng lạnh.',20+q/2,'°C',
          `Q = ${fmt(eps,6)} × 160 ≈ ${fmt(q)} kW. Lạnh ra ở 20 + ${fmt(q)}/2 ≈ ${fmt(20+q/2)} °C. Nóng ra ở 100 − ${fmt(q)}/4 ≈ ${fmt(100-q/4)} °C. Hai cửa ra ở hai đầu khác nhau nên có thể có lạnh ra nóng hơn nóng ra.`,0.025));
    }
    {
      const flow=0.6+0.2*s, q=flow*4*50, steam=q*3600/2200, t=100-5*s, dh=2200+4.2*(120-t), less=steam-q*3600/dh;
      add('N5-c', 1, 'Bài I và III · Hơi vào, nước ngưng ra cùng 120 °C',
        `Hơi bão hòa 120 °C ngưng hoàn toàn trong áo, nước ngưng ra ở 120 °C. Áo gia nhiệt gián tiếp cho ${fmt(flow)} kg/s dịch từ 25 lên 75 °C. Dùng cₚ dịch = 4 kJ/(kg·K), cₚ nước ngưng = 4,2 kJ/(kg·K), nhiệt ngưng r = 2200 kJ/kg. Bỏ qua thất thoát.`,
        pick('Vì sao dịch nóng lên dù nhiệt kế ở hai cửa phía hơi đều chỉ 120 °C?', 'Hãy so trạng thái pha của dòng vào và dòng ra.',
          ['Hơi chuyển thành lỏng và nhả nhiệt ẩn', 'Ở cùng áp suất bão hòa, entanpi hơi cao hơn entanpi lỏng đúng bằng r. Nhiệt này truyền qua vách sang dịch.'],
          ['Nhiệt từ hơi bằng 0 vì ΔT phía hơi bằng 0', 'Công thức cₚΔT mô tả nhiệt hiện. Quá trình đổi pha còn có nhiệt ẩn.'],
          ['Nước ngưng nóng hòa trực tiếp vào dịch', 'Áo và dịch được ngăn bởi vách. Khối lượng dòng dịch giữ nguyên khi gia nhiệt gián tiếp.']),
        num('Với nước ngưng ra ở 120 °C, cần bao nhiêu kg hơi mỗi giờ?', 'Tính tải từ phía dịch theo kW rồi đổi sang kJ/h.',steam,'kg/h',
          `Q = ${fmt(flow)} × 4 × (75 − 25) = ${fmt(q)} kW. Hơi cần dùng bằng ${fmt(q)} × 3600 / 2200 ≈ ${fmt(steam)} kg/h. Chênh nhiệt qua vách luôn dương vì dịch lạnh hơn 120 °C.`,0.05),
        num(`Nếu nước ngưng nguội đến ${t} °C ngay trong thiết bị và truyền hết phần nhiệt đó cho dịch, mỗi giờ tiết kiệm bao nhiêu kg hơi với cùng tải?`,'Tính lượng hơi mới trước rồi lấy lượng cũ trừ lượng mới.',less,'kg/h',
          `Mỗi kg hơi nay nhả 2200 + 4,2 × (120 − ${t}) = ${fmt(dh)} kJ/kg. Lượng hơi mới là ${fmt(q)} × 3600 / ${fmt(dh)} ≈ ${fmt(steam-less)} kg/h. Tiết kiệm ${fmt(steam)} − ${fmt(steam-less)} ≈ ${fmt(less)} kg/h.`,0.05));
    }
    {
      const f=0.95-s*0.02, q=120+s*30, u=0.8, dt=40, area=q/(f*u*dt);
      add('N5-d', 2, 'Đổi từ ngược chiều lý tưởng sang vỏ–ống nhiều lượt',
        `Thiết bị vỏ–ống nhiều lượt cần truyền ${q} kW. Từ bốn nhiệt độ đầu cuối đã tính được LMTD tham chiếu ngược chiều là 40 K. Hệ số hiệu chỉnh F tra đúng cấu hình bằng ${fmt(f)}. U = 800 W/(m²·K). Xét chế độ ổn định với U và các nhiệt độ cho trước.`,
        pick('Nên đặt F vào đâu khi tính diện tích?', 'Động lực trung bình thực bị giảm so với sơ đồ ngược chiều lý tưởng.',
          ['Q = UA × F × LMTD tham chiếu', 'Hệ số F giảm chênh nhiệt hữu ích, nên cùng một tải đòi hỏi nhiều diện tích hơn.'],
          ['Q = UA × LMTD tham chiếu / F', 'Chia cho F nhỏ hơn 1 sẽ làm động lực tính được lớn hơn giá trị ngược chiều lý tưởng.'],
          ['Q = UA × F² × LMTD tham chiếu', 'Chỉ cần hiệu chỉnh một lần khi LMTD đầu vào là giá trị tham chiếu.']),
        num('Cần bao nhiêu m² diện tích truyền nhiệt?', 'Dùng U = 0,8 kW/(m²·K).',area,'m²',
          `ΔT hữu ích = ${fmt(f)} × 40 = ${fmt(f*dt)} K. A = ${q} / (0,8 × ${fmt(f*dt)}) ≈ ${fmt(area)} m². Nếu bỏ F, diện tích chỉ còn ${fmt(area*f)} m².`),
        num('Diện tích đúng lớn hơn bao nhiêu phần trăm so với diện tích tính khi bỏ F?', 'Chọn diện tích khi bỏ F làm mẫu số.',100*(1/f-1),'%',
          `Tỷ số Ađúng/Abỏ F bằng 1/F. Mức tăng là 100 × (1/${fmt(f)} − 1) ≈ ${fmt(100*(1/f-1))}%. Nếu lấy diện tích đúng làm mẫu thì đang trả lời một câu hỏi khác.`));
    }

    {
      const f=900+150*s, p=f/3, w=f-p, q=f*4*50+w*2300, m=q/(0.9*2200);
      add('N6-a', 1, 'Nồi cô đặc nhận dịch chưa sôi',
        `Cô đặc liên tục ${f} kg/h dịch từ 12% lên 36% chất khô theo khối lượng. Dịch vào ở 30 °C và sôi ở 80 °C. Hơi thứ chỉ chứa nước. Dùng cₚ = 4 kJ/(kg·K), nhiệt hóa hơi của nước 2300 kJ/kg. Hơi đốt ngưng nhả 2200 kJ/kg, 90% nhiệt nhả đến được dịch. Bỏ qua nhiệt cô đặc do thay đổi nồng độ.`,
        pick('Trong Q = FcₚΔT + Wr, phải gán F và W thế nào?', 'Tách phần được nâng đến nhiệt độ sôi khỏi phần thực sự chuyển thành hơi.',
          ['F là toàn bộ dịch cấp, W là nước bốc hơi', 'Mọi kg dịch đầu vào đều được gia nhiệt. Chỉ nước ra theo hơi thứ nhận thêm nhiệt hóa hơi.'],
          ['F và W đều là toàn bộ dịch cấp', 'Phần sản phẩm lỏng ra khỏi nồi không chuyển thành hơi.'],
          ['F là sản phẩm đặc, W là hơi đốt', 'Dùng lượng sản phẩm cho nhiệt hiện sẽ bỏ sót nước cần gia nhiệt. Hơi đốt nằm phía cấp nhiệt.']),
        num('Có bao nhiêu kg nước bốc hơi mỗi giờ?', 'Tìm sản phẩm qua cân bằng chất khô F × 0,12 = P × 0,36.',w,'kg/h',
          `Sản phẩm P = ${f} × 0,12 / 0,36 = ${p} kg/h. Hơi thứ W = ${f} − ${p} = ${w} kg/h. Hơi đốt đi trong khoang riêng, không cộng vào dòng cấp.`),
        num('Cần bao nhiêu kg hơi đốt mỗi giờ?', 'Mỗi kg hơi đốt cấp hữu ích 0,90 × 2200 kJ.',m,'kg/h',
          `Dịch nhận ${f} × 4 × (80 − 30) + ${w} × 2300 = ${q} kJ/h. Hơi đốt cần ${q} / (0,90 × 2200) ≈ ${fmt(m)} kg/h. Tổn thất làm lượng hơi cần tăng.`,0.05));
    }
    {
      const q=400+s*60, u1=2, u2=1+s*0.2, dt=48-s*2, t1=dt*u2/(u1+u2), area=q/(u1*t1);
      add('N6-b', 5, 'Chia chênh nhiệt giữa hai nồi có diện tích bằng nhau',
        `Một hệ cô đặc hai nồi có tổng chênh nhiệt hữu ích ${dt} K sau khi đã trừ các tổn thất về nhiệt độ. Mỗi nồi nhận tải ${q} kW và có cùng diện tích A. Lấy U₁ = 2 và U₂ = ${fmt(u2)} kW/(m²·K). Dùng mô hình Qᵢ = UᵢAΔTᵢ.`,
        pick('Nồi nào cần chênh nhiệt hữu ích lớn hơn?', 'So sánh tích UᵢΔTᵢ ở cùng tải và diện tích.',
          ['Nồi 2', 'U₂ nhỏ hơn nên nồi 2 phải có ΔT₂ lớn hơn để truyền cùng một tải trên cùng diện tích.'],
          ['Nồi 1', 'Khả năng truyền nhiệt của nồi 1 tốt hơn, nên cần ít chênh nhiệt hơn để truyền cùng tải.'],
          ['Hai nồi chia đều', 'Chỉ có thể chia đều trong trường hợp này khi hai hệ số U bằng nhau.']),
        num('Tính phần chênh nhiệt dành cho nồi 1.', 'Giải đồng thời U₁ΔT₁ = U₂ΔT₂ và ΔT₁ + ΔT₂ = ΔT tổng.', t1,'K',
          `ΔT₁ = ΔT tổng × U₂/(U₁ + U₂) = ${dt} × ${fmt(u2)}/(2 + ${fmt(u2)}) ≈ ${fmt(t1)} K. Phần dành cho nồi 2 là ${fmt(dt-t1)} K.`),
        num('Mỗi nồi cần diện tích truyền nhiệt bao nhiêu?', 'Dùng riêng tải và chênh nhiệt của một nồi, rồi kiểm tra với nồi kia.',area,'m²',
          `Từ nồi 1, A = ${q}/(2 × ${fmt(t1)}) ≈ ${fmt(area)} m². Nồi 2 cho A = ${q}/(${fmt(u2)} × ${fmt(dt-t1)}) ≈ ${fmt(area)} m². Diện tích toàn hệ là hai lần giá trị này.`));
    }
    {
      const f=1200+s*180, e=400+s*50, mid=f-e, dry=0.15*f, x=100*dry/mid, p=dry/0.45, w=mid-p;
      add('N6-c', 4, 'Theo riêng đường dịch và đường hơi qua hai nồi',
        `Hệ hai nồi xuôi chiều nhận ${f} kg/h dịch 15% chất khô, cho sản phẩm cuối 45% chất khô theo khối lượng. Nồi 1 tách ${e} kg/h hơi nước. Hơi này ngưng trong buồng đốt nồi 2, nước ngưng tháo riêng. Chất khô không bay hơi, không cuốn giọt. Bỏ qua tích lũy.`,
        pick('Dòng nào mang chất khô từ nồi 1 sang nồi 2?', 'Tách khoang dịch và buồng đốt bằng một vách truyền nhiệt.',
          ['Dịch trung gian rời đáy nồi 1', 'Hơi thứ chỉ gồm nước. Toàn bộ chất khô phải đi cùng dòng lỏng sang nồi tiếp theo.'],
          ['Hơi thứ nồi 1', 'Hơi thứ cấp nhiệt ở nồi 2. Theo giả thiết, hơi này không mang chất khô.'],
          ['Nước ngưng trong buồng đốt nồi 2', 'Nước ngưng được tháo riêng khỏi khoang dịch. Nếu tính vào đó sẽ làm sai cân bằng vật chất.']),
        num('Nồng độ phần trăm chất khô của dịch trung gian là bao nhiêu?', 'Chia lượng chất khô đầu vào cho khối lượng dịch còn sau nồi 1.',x,'%',
          `Dịch trung gian có lưu lượng ${f} − ${e} = ${mid} kg/h, chứa ${f} × 0,15 = ${fmt(dry)} kg/h chất khô. Nồng độ bằng 100 × ${fmt(dry)}/${mid} ≈ ${fmt(x)}%.`),
        num('Riêng nồi 2 phải tách bao nhiêu kg nước mỗi giờ để đạt nồng độ cuối?', 'Tính sản phẩm cuối từ 45% chất khô, sau đó lấy dịch trung gian trừ sản phẩm.',w,'kg/h',
          `Sản phẩm cuối P = ${fmt(dry)}/0,45 = ${fmt(p)} kg/h. Nồi 2 tách W₂ = ${mid} − ${fmt(p)} = ${fmt(w)} kg/h. Kiểm tra toàn hệ có ${fmt(e)} + ${fmt(w)} + ${fmt(p)} = ${f} kg/h.`));
    }
    {
      const m=200+s*40, e=10+s*4, dry=m*0.35, x=(dry-0.2*(m-e))/(0.6-0.2), r=100*0.6*x/dry;
      add('N7-a', 2, 'Tinh thể kéo theo cả nước kết tinh',
        `Mẻ ${m} kg dung dịch chứa 35% muối khan theo khối lượng. Sau khi bốc hơi ${e} kg nước và làm nguội, thu tinh thể ngậm nước chứa 60% muối khan. Dịch mẹ bão hòa có độ tan 25 kg muối khan trên 100 kg nước. Không mất muối, tinh thể không dính dịch mẹ.`,
        pick('Phân số khối lượng muối khan trong dịch mẹ bằng bao nhiêu?', 'Đổi mẫu số từ khối lượng nước sang khối lượng dung dịch.',
          ['0,20', 'Một phần dịch mẹ gồm 25 kg muối và 100 kg nước, nên muối chiếm 25/125 = 0,20.'],
          ['0,25', '25/100 là tỷ số muối trên nước. Khi cân bằng theo khối lượng toàn dịch mẹ, cần tính cả khối lượng muối trong mẫu số.'],
          ['0,60', 'Đây là thành phần muối khan trong tinh thể. Dịch mẹ có thành phần khác.']),
        num('Khối lượng tinh thể ngậm nước thu được là bao nhiêu?', 'Gọi X là khối lượng tinh thể. Dịch mẹ còn M − E − X kg. Cân bằng phần muối khan.',x,'kg',
          `Muối ban đầu là ${m} × 0,35 = ${fmt(dry)} kg. Cân bằng muối cho ${fmt(dry)} = 0,60X + 0,20(${m-e} − X). Suy ra X = (${fmt(dry)} − 0,20 × ${m-e})/0,40 = ${fmt(x)} kg.`),
        num('Bao nhiêu phần trăm muối khan ban đầu được thu hồi trong tinh thể?', 'Tử số chỉ lấy phần muối trong tinh thể, loại nước mạng tinh thể.',r,'%',
          `Muối thu được bằng 0,60 × ${fmt(x)} = ${fmt(0.6*x)} kg. Hiệu suất thu hồi muối là 100 × ${fmt(0.6*x)}/${fmt(dry)} ≈ ${fmt(r)}%. Nếu lấy cả khối lượng tinh thể, bạn đã tính cả nước.`));
    }
    {
      const mass=48+12*s, d=mass*0.25, left=d/0.95, lost=mass-left, cop=1.2+s*0.1, energy=lost*2800/3600/cop;
      add('N7-b', 5, 'Từ ẩm độ sản phẩm đến điện năng bẫy lạnh',
        `Một mẻ sấy thăng hoa ban đầu nặng ${mass} kg, độ ẩm 75% theo cơ sở ướt. Sau sấy còn 5% ẩm cũng theo cơ sở ướt. Chất khô giữ nguyên, toàn bộ nước tách ra được bẫy lạnh thu dưới dạng băng. Lấy tải bẫy quy ước 2800 kJ cho mỗi kg nước thu được, COP lạnh = ${fmt(cop)}. Bỏ qua các tải phụ.`,
        pick('Khối lượng sau sấy phải tính bằng cách nào?', 'Sản phẩm cuối có 95% chất khô theo khối lượng.',
          ['Chia lượng chất khô ban đầu cho 0,95', 'Chất khô cuối bằng 0,95 lần khối lượng cuối và cũng bằng 0,25 lần khối lượng đầu.'],
          ['Nhân khối lượng đầu với 0,05', 'Mốc 5% gắn với khối lượng sản phẩm cuối.'],
          ['Lấy khối lượng đầu trừ 70% khối lượng đầu', 'Hai độ ẩm tính trên hai khối lượng khác nhau. Không thể lấy trực tiếp hiệu hai phần trăm để suy khối lượng nước mất.']),
        num('Bẫy lạnh thu bao nhiêu kg nước trong cả mẻ?', 'Lấy khối lượng mẻ ban đầu trừ khối lượng mẻ sau sấy.',lost,'kg',
          `Chất khô có ${mass} × 0,25 = ${fmt(d)} kg. Sản phẩm cuối còn ${fmt(d)}/0,95 ≈ ${fmt(left)} kg. Nước tách ra là ${mass} − ${fmt(left)} ≈ ${fmt(lost)} kg.`),
        num('Máy lạnh cần bao nhiêu kWh điện để xử lý riêng tải ở bẫy?', 'Đổi tải lạnh từ kJ sang kWh rồi chia cho COP.',energy,'kWh',
          `Nhiệt bẫy lấy đi bằng ${fmt(lost,5)} × 2800 ≈ ${fmt(lost*2800)} kJ. Điện năng tương ứng bằng ${fmt(lost*2800)}/(3600 × ${fmt(cop)}) ≈ ${fmt(energy)} kWh. Đây là năng lượng của cả mẻ, không phải công suất tức thời.`));
    }

    {
      const h1=400, h2s=430+2*s, h3=240+s*5, eta=0.75+s*0.03, w=(h2s-h1)/eta, load=24+4*s, m=load/(h1-h3), power=m*w;
      add('N8-a', 2, 'Từ nén lý tưởng đến công suất máy nén thực',
        `Chu trình lạnh nén hơi ổn định cần lấy ${load} kW từ kho. Entanpi riêng (kJ/kg) ở cửa hút máy nén h₁ = 400, sau nén đoạn nhiệt thuận nghịch h₂ₛ = ${h2s}, sau bình ngưng h₃ = ${h3}. Hiệu suất đẳng entropy của máy nén là ${fmt(100*eta)}%. Van tiết lưu đẳng entanpi, máy nén đoạn nhiệt. Bỏ qua biến thiên cơ năng và tổn thất đường ống.`,
        pick('Suất lạnh riêng tính theo cặp entanpi nào?', 'Dàn bay hơi nằm giữa van tiết lưu và cửa hút máy nén.',
          ['h₁ − h₃ vì h₄ = h₃', 'Môi chất nhận nhiệt từ h₄ đến h₁. Tiết lưu giữ entanpi nên thay h₄ bằng h₃ được.'],
          ['h₂ₛ − h₁', 'Đây là công nén riêng lý tưởng. Dàn bay hơi nằm trước máy nén.'],
          ['h₂ − h₃', 'Đây là nhiệt thải riêng của bình ngưng, gồm cả phần năng lượng đã cấp cho máy nén.']),
        num('Tính entanpi riêng thực h₂ ở cửa đẩy máy nén.', 'η = (h₂ₛ − h₁)/(h₂ − h₁). Công nén thực lớn hơn công lý tưởng.',h1+w,'kJ/kg',
          `Công nén riêng thực bằng (${h2s} − 400)/${fmt(eta)} ≈ ${fmt(w)} kJ/kg. Do đó h₂ = 400 + ${fmt(w)} ≈ ${fmt(h1+w)} kJ/kg, cao hơn h₂ₛ.`),
        num('Tính công suất cơ cần cấp cho trục máy nén.', 'Tìm ṁ từ tải lạnh chia cho suất lạnh riêng rồi nhân công nén riêng thực.',power,'kW',
          `Suất lạnh riêng là 400 − ${h3} = ${400-h3} kJ/kg. Lưu lượng bằng ${load}/${400-h3} ≈ ${fmt(m,6)} kg/s. Công suất trục = ${fmt(m,6)} × ${fmt(w)} ≈ ${fmt(power)} kW. Bình ngưng phải thải ${fmt(load+power)} kW.`));
    }
    {
      const low=5+2*s, high=55+s, flow=0.5+0.1*s, q=flow*4.2*15, cop=3.5+0.1*s, aux=0.5, total=q/cop+aux, limit=(high+273.15)/(high-low);
      add('N8-b', 5, 'Bơm nhiệt cấp nước nóng và điện phụ trợ',
        `Bơm nhiệt làm nóng ${fmt(flow)} kg/s nước từ 30 lên 45 °C, cₚ = 4,2 kJ/(kg·K). COP sưởi chỉ tính điện máy nén là ${fmt(cop)}. Bơm tuần hoàn dùng thêm 0,50 kW và không đóng góp nhiệt hữu ích cho nước. Nguồn lạnh và nguồn nóng lý tưởng hóa có nhiệt độ lần lượt ${low} °C và ${high} °C. Bỏ qua thất thoát từ bình ngưng đến nước.`,
        pick('Muốn tính COP sưởi của toàn hệ, phải chia đại lượng nào cho đại lượng nào?', 'Đặt ranh giới bao cả máy nén và bơm tuần hoàn.',
          ['Nhiệt cấp cho nước chia tổng điện máy nén và bơm', 'Nước nóng là sản phẩm cần lấy. Hai thiết bị đều tiêu thụ điện trong ranh giới đã chọn.'],
          ['Nhiệt lấy từ nguồn lạnh chia tổng điện', 'Đó là cách đánh giá tác dụng làm lạnh, còn mục tiêu ở đây là nước nóng.'],
          ['Nhiệt cấp cho nước chia riêng điện máy nén', 'Tỷ số này chính là COP sưởi ban đầu trong đề. Muốn tính cho cả hệ cần kể đến điện phụ.']),
        num('Tính COP sưởi thực của toàn hệ khi kể cả bơm tuần hoàn.', 'Từ tải nước suy ra công suất điện máy nén, cộng 0,50 kW rồi mới tính tỷ số.',q/total,'không thứ nguyên',
          `Nước nhận ${fmt(flow)} × 4,2 × (45 − 30) = ${fmt(q)} kW. Tổng điện vào = ${fmt(q)}/${fmt(cop)} + 0,50 ≈ ${fmt(total,5)} kW. COP toàn hệ ≈ ${fmt(q)}/${fmt(total,5)} = ${fmt(q/total)}. Tải hữu ích giữ nguyên trong khi điện tăng nên COP giảm.`),
        num('Nếu xét riêng một bơm nhiệt thuận nghịch giữa hai nguồn đã cho, giới hạn COP sưởi bằng bao nhiêu?', 'Tử số dùng nhiệt độ tuyệt đối của nguồn nóng. Mẫu số dùng hiệu nhiệt độ hai nguồn.',limit,'không thứ nguyên',
          `COP sưởi Carnot = Tnóng/(Tnóng − Tlạnh) = (${high} + 273,15)/(${high} − ${low}) ≈ ${fmt(limit)}. Dùng nguồn lạnh ở tử số sẽ cho COP lạnh Carnot, nhỏ hơn đúng 1.`));
    }

    return result;
  };
})();

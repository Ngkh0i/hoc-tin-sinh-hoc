// QTSH 3 — Mỗi bộ giữ cùng mô hình, thay dữ kiện và tính lại lời giải.
(() => {
  window.makeCases.K = (seed = 0) => {
    const cases = [], i = (Math.trunc(seed) % 4 + 4) % 4;
    const v = (...xs) => xs[i];
    const f = (x, n = 5) => String(+x.toFixed(n)).replace('.', ',');
    const add = (id, part, title, context, ...steps) =>
      cases.push({id, chapter: id.split('-')[0], part, title, context, steps});
    const calc = (prompt, hint, answer, unit, solution, tolerance = 0.01) =>
      ({prompt, hint, answer, tolerance, unit, solution});
    // First pair is the correct claim and its proof. Vary placement across cases and versions.
    let position = i;
    const pick = (prompt, hint, ...pairs) => {
      const correct = (position++ + Math.floor(position / 3)) % pairs.length;
      pairs.splice(correct, 0, pairs.shift());
      return {prompt, hint, options:pairs.map(p=>p[0]), correct, why:pairs.map(p=>p[1])};
    };

    {
      const y=v(.25,.35,.45,.55), len=v(2,2.5,3,4), r=Math.log(.95/(1-y));
      const flux=2e-5*40/(len/100)*r*1000, gain=100*(1-(y-.05)/r);
      add('K1-a',2,'Vì sao cột khí không cho dòng tuyến tính?',
        `Hơi A đi từ bề mặt lỏng (y₁ = ${f(y)}) qua lớp khí B dày ${f(len)} cm đến miệng ống (y₂ = 0,05). B không tan, có dòng mol ròng bằng 0. Trạng thái ổn định, C = 40 mol/m³, D = 2 × 10⁻⁵ m²/s. Lấy chiều dương hướng lên.`,
        pick('Dòng mol tổng qua một mặt cắt bằng bao nhiêu?', 'Cộng các dòng trong hệ quy chiếu đứng yên.',
          ['Nₐ','Nᵦ = 0 nên N = Nₐ + Nᵦ = Nₐ. Khí hỗn hợp có vận tốc trung bình mol khác 0.'],
          ['0','Chỉ bằng 0 khi A và B đi ngược chiều với dòng mol bằng nhau.'],
          ['2Nₐ','Để có 2Nₐ, B cũng phải đi lên với cùng mật độ dòng như A.']),
        calc('Tính mật độ dòng A hướng lên. Làm tròn đến 0,01.', 'Dùng Nₐ = (DC/L) ln[(1 − y₂)/(1 − y₁)].', flux,'mmol/(m²·s)',
          `L = ${f(len/100)} m. Từ Nₐ(1 − y) = −DC dy/dz, tích phân cho ln[0,95/${f(1-y)}] = ${f(r)}. Nhân với 2 × 10⁻⁵ × 40 / ${f(len/100)} rồi đổi mol sang mmol được ${f(flux,3)} mmol/(m²·s).`),
        calc('Nếu nhầm sang khuếch tán đối mol, kết quả thấp hơn bao nhiêu phần trăm so với dòng đúng?', 'Hai công thức có cùng DC/L. Lấy dòng đúng làm mẫu số.', gain,'%',
          `Mô hình đối mol thay logarit bằng y₁ − y₂ = ${f(y-.05)}. Sai lệch = 100 × (1 − ${f(y-.05)}/${f(r,7)}) ≈ ${f(gain,2)}%.`),
        pick('Giữ hai thành phần biên, tăng gấp đôi chiều dày. Đại lượng nào giảm một nửa?', 'Xét riêng chiều dài trong biểu thức tích phân.',
          ['Mật độ dòng A','Hai thành phần biên cố định nên logarit giữ nguyên. Đi gấp đôi quãng đường làm dòng còn một nửa.'],
          ['Hệ số khuếch tán D','Trong mô hình này D do cặp chất và trạng thái khí quyết định.'],
          ['Tỷ số (1 − y₂)/(1 − y₁)','Tỷ số này chỉ phụ thuộc hai giá trị ở biên, đều đã cố định.']));
    }
    {
      const y=v(.2,.25,.35,.4), j=v(3,4,5,6), n=v(-20,-20,-16,-18), a=j+y*n;
      add('K1-b',1,'Trôi sang trái dù khuếch tán sang phải',
        `Tại một tiết diện của ống chứa hai khí A và B, lấy chiều dương sang phải. Phần mol A là ${f(y)}. Dòng khuếch tán Jₐ = +${j} theo vận tốc trung bình mol. Dòng tổng N = ${n} theo ống. Mọi mật độ dòng có đơn vị mmol/(m²·s).`,
        pick('Muốn tìm dòng A qua một vạch cố định trên ống, cần cộng gì vào Jₐ?', 'Dòng chuyển động chung mang từng cấu tử theo phần mol.',
          ['yₐN','N là dòng của cả hỗn hợp. A chiếm phần yₐ của đóng góp này.'],
          ['N','Cách cộng này gán toàn bộ chuyển động của hỗn hợp cho riêng A.'],
          ['(1 − yₐ)N','Đó là phần đối lưu của B.']),
        calc('Tính Nₐ có dấu.', 'Giữ dấu âm của N.',a,'mmol/(m²·s)',
          `Nₐ = Jₐ + yₐN = ${j} + ${f(y)} × (${n}) = ${f(a)} mmol/(m²·s). Đóng góp đối lưu sang trái có độ lớn vượt dòng khuếch tán sang phải.`),
        calc('Phải điều chỉnh N đến giá trị nào để A đứng yên so với ống nếu Jₐ và yₐ không đổi?', 'Giải 0 = Jₐ + yₐN.',-j/y,'mmol/(m²·s)',
          `N = −Jₐ/yₐ = −${j}/${f(y)} ≈ ${f(-j/y,3)} mmol/(m²·s). N vẫn âm khi hai đóng góp của A triệt tiêu.`),
        pick('Ở trạng thái ban đầu, Jᵦ theo vận tốc trung bình mol bằng bao nhiêu?', 'Phân biệt Jₐ + Jᵦ và Nₐ + Nᵦ.',
          [`${-j} mmol/(m²·s)`,'Trong hệ quy chiếu trung bình mol, tổng các dòng khuếch tán mol bằng 0.'],
          [`${f(n-a)} mmol/(m²·s)`,'Lấy N − Nₐ cho dòng Nᵦ đo theo ống.'],
          ['0','B phải bù lại Jₐ trong hệ quy chiếu trung bình mol.']));
    }
    {
      const m=v(2,2.5,3,4), x=.01,y=.1,ky=.04,kx=.08, xi=(ky*y+kx*x)/(kx+ky*m), j=1000*ky*(y-m*xi);
      add('K2-a',2,'Nối hai phía của mặt phân pha',
        `Khí có y = 0,10 tiếp xúc với lỏng có x = 0,01. Tại mặt tiếp xúc, yᵢ = ${f(m)}xᵢ. Hệ số riêng kᵧ = 0,04 và kₓ = 0,08 mol/(m²·s) trên cơ sở phần mol. Hai màng ổn định, không có phản ứng hay tích lũy. Chiều dương từ khí vào lỏng.`,
        pick('Đẳng thức nào khép kín bài toán?', 'Viết cùng một dòng qua hai màng, giữ chiều dương thống nhất.',
          ['kᵧ(y − yᵢ) = kₓ(xᵢ − x)','A đi từ khí khối tới mặt, sau đó từ mặt vào lỏng khối. Hai độ chênh cùng dấu.'],
          ['kᵧ(yᵢ − y) = kₓ(xᵢ − x)','Đã đảo chiều ở màng khí nhưng giữ nguyên chiều ở màng lỏng.'],
          ['yᵢ = y và xᵢ = x','Hai màng cùng mất động lực, trái với y > mx.']),
        calc('Tìm xᵢ dưới dạng phân số thập phân, giữ ít nhất 4 chữ số sau dấu phẩy.', 'Thay yᵢ = mxᵢ rồi gom các hạng chứa xᵢ.',xi,'phần mol',
          `xᵢ = (kᵧy + kₓx)/(kₓ + mkᵧ) = (0,04 × 0,10 + 0,08 × 0,01)/(0,08 + ${f(m)} × 0,04) ≈ ${f(xi,6)}. Kiểm tra 0,01 < xᵢ < ${f(y/m,6)}.`,.00006),
        calc('Tính mật độ dòng A qua hai màng.', 'Dùng phía lỏng để kiểm lại phía khí. Giữ số chưa làm tròn.',j,'mmol/(m²·s)',
          `Nₐ = 1000kₓ(xᵢ − x) = 80 × (${f(xi,7)} − 0,01) ≈ ${f(j,4)} mmol/(m²·s). Dùng 40 × (0,10 − ${f(m)}xᵢ) cũng cho kết quả này.`),
        pick('Khi kₓ rất lớn còn kᵧ giữ nguyên, xᵢ tiến tới đâu?', 'Dòng hữu hạn qua màng có hệ số ngày càng lớn.',
          ['x = 0,01','Vì xᵢ − x = Nₐ/kₓ nên chênh lệch phía lỏng tiến về 0.'],
          ['y/m','Giá trị này đòi hỏi yᵢ tiến đến y, ứng với trở lực màng khí rất nhỏ.'],
          ['0','Lỏng khối vẫn chứa A và dòng đi vào lỏng nên xᵢ không thể nhỏ hơn x.']));
    }
    {
      const h=v(2,3,4,5), c=v(.6,.5,.45,.4), p=v(.8,.9,1,1.1), rg=2, rl=h/.5, a=1000*(p-h*c)/(rg+rl);
      add('K2-b',4,'Đọc hằng số Henry khi nhả khí',
        `Pha lỏng chứa C = ${f(c)} mol/m³. Áp suất riêng phần trong khí là p = ${f(p)} kPa. Cân bằng p* = HC với H = ${h} kPa·m³/mol. Cho kₚ = 0,50 mol/(m²·s·kPa) và kₗ = 0,50 m/s, hai màng ổn định. Lấy chiều từ khí vào lỏng là dương.`,
        pick('Động lực tổng trên cơ sở áp suất là biểu thức nào?', 'Đưa nồng độ lỏng về áp suất khí cân bằng.',
          ['p − HC',`HC = ${f(h*c)} kPa lớn hơn p. Dòng âm thể hiện A thoát khỏi lỏng.`],
          ['p − C/H','Quy ước của đề là p* = HC. C/H không có đơn vị áp suất.'],
          ['p − C','Không thể trừ trực tiếp kPa cho mol/m³.']),
        calc('Tính phần trăm tổng trở lực nằm ở màng lỏng.', 'Quy về áp suất, 1/Kₚ = 1/kₚ + H/kₗ.',100*rl/(rg+rl),'%',
          `Trở lực khí bằng 1/0,50 = 2, trở lực lỏng quy đổi bằng ${h}/0,50 = ${rl}, cùng đơn vị m²·s·kPa/mol. Tỷ lệ = 100 × ${rl}/${rg+rl} ≈ ${f(100*rl/(rg+rl),2)}%.`),
        calc('Tìm mật độ dòng có dấu.', 'Chia p − HC cho tổng trở rồi nhân 1000 để ra mmol.',a,'mmol/(m²·s)',
          `Nₐ = 1000 × (${f(p)} − ${h} × ${f(c)}) / ${rg+rl} ≈ ${f(a,3)} mmol/(m²·s). Dấu âm không phải lỗi tính toán.`),
        pick('Chỉ tăng kₗ gấp đôi, giữ nguyên các nồng độ khối. Dòng thay đổi thế nào?', 'H và độ chênh áp suất cân bằng có thay đổi không?',
          ['Vẫn nhả khí, độ lớn dòng tăng dưới hai lần','Trở lực lỏng giảm một nửa nhưng trở lực khí vẫn còn, nên tổng trở giảm chưa đến một nửa.'],
          ['Đổi chiều sang hấp thu','Chiều do dấu của p − HC quyết định, biểu thức này giữ nguyên.'],
          ['Độ lớn tăng đúng hai lần','Điều này chỉ chính xác khi không còn trở lực khí.']));
    }

    {
      const q=v(3600,5040,6480,7920), u=v(2,2.2,2.4,2.6),d=Math.sqrt(4*q/3600/(.7*u*Math.PI)),selected=Math.ceil(d*10)/10;
      const load=100*1.15*q/3600/(Math.PI*selected**2/4)/u;
      add('K3-a',0,'Đường kính tháp và một đợt tăng tải',
        `Khí ở điều kiện thực đi qua tháp tròn với lưu lượng ${q} m³/h. Vận tốc ngập ước tính ${f(u)} m/s. Chọn vận tốc bề mặt tối đa khi chạy bình thường bằng 70% vận tốc ngập. Các đường kính chế tạo cách nhau 0,10 m. Coi vận tốc ngập không đổi trong khoảng khảo sát.`,
        pick('Tiết diện nào làm mẫu số khi tính vận tốc bề mặt?', 'Hình dung tháp rỗng có cùng đường kính trong.',
          ['Toàn tiết diện ngang πD²/4','Vận tốc bề mặt được quy về toàn tiết diện ngang của thân tháp.'],
          ['Tiết diện ngang nhân độ rỗng','Cách này ước tính vận tốc trong khoảng trống giữa các hạt đệm.'],
          ['Diện tích bề mặt đệm','Đó là diện tích liên quan tới tiếp xúc pha, không phải mặt cắt dòng qua tháp.']),
        calc('Đường kính trong tối thiểu theo tính toán, trước khi chọn cỡ chế tạo, bằng bao nhiêu?', 'Đổi m³/h sang m³/s trước, sau đó D = √[4Q/(πu)].',d,'m',
          `Q = ${q}/3600 = ${f(q/3600)} m³/s. Vận tốc cho phép bằng 0,70 × ${f(u)} = ${f(.7*u)} m/s. D = √[4 × ${f(q/3600)}/(π × ${f(.7*u)})] ≈ ${f(d,4)} m. Chọn cỡ trên là ${f(selected)} m.`,.005),
        calc('Với cỡ chế tạo nhỏ nhất đạt yêu cầu ban đầu, nếu Q tăng 15% thì vận tốc khí bằng bao nhiêu phần trăm vận tốc ngập?', 'Làm tròn đường kính lên theo bước 0,10 m, rồi dùng tiết diện mới.', load,'%',
          `D chọn = ${f(selected)} m. Tỷ lệ = 100 × 1,15 × ${f(q/3600)}/[(π × ${f(selected)}²/4) × ${f(u)}] ≈ ${f(load,2)}%. Dùng D tính chưa làm tròn sẽ luôn cho 80,5%.`,.03),
        pick('Nếu tăng gấp đôi Q ở cùng giới hạn vận tốc, đường kính tối thiểu theo tính toán tăng mấy lần?', 'Diện tích tỉ lệ với bình phương đường kính.',
          ['√2 lần','Tiết diện phải gấp đôi. Lấy căn bậc hai để quy đổi sang đường kính.'],
          ['2 lần','Gấp đôi đường kính sẽ tạo tiết diện gấp bốn lần.'],
          ['Không đổi','Cùng tiết diện mà Q tăng gấp đôi thì vận tốc cũng gấp đôi.']));
    }
    {
      const yin=v(.04,.05,.06,.07), eq=v(.16,.19,.21,.23), e=v(.5,.6,.7,.75),out=yin+e*(eq-yin),goal=yin+.8*(eq-yin);
      add('K3-b',5,'Đọc hiệu suất của một mâm',
        `Trên một mâm chưng luyện, hơi vào có yᵥ = ${f(yin)}, hơi ra có yᵣ = ${f(out)}. Hơi cân bằng với lỏng rời chính mâm này có y* = ${f(eq)}. Các thành phần là phần mol cấu tử dễ bay hơi.`,
        pick('Mẫu số của hiệu suất Murphree phía hơi là gì?', 'Đo mức thay đổi tối đa tính từ trạng thái đi vào.',
          ['y* − yᵥ','Hơi lý tưởng rời mâm cân bằng với lỏng rời mâm, nên mức thay đổi cực đại là y* − yᵥ.'],
          ['y* − yᵣ','Đây là khoảng cách còn thiếu tới cân bằng.'],
          ['yᵣ − yᵥ','Đây là mức thay đổi thực tế, nằm ở tử số.']),
        calc('Tính hiệu suất Murphree của mâm theo pha hơi.', 'Chia mức thay đổi thực tế cho mức thay đổi lý tưởng.',e*100,'%',
          `E = 100 × (${f(out)} − ${f(yin)})/(${f(eq)} − ${f(yin)}) = ${f(e*100)}%. Hai hiệu thành phần phải cùng lấy mốc hơi vào.`),
        calc('Nếu hiệu suất đạt 80% trong khi yᵥ và y* giữ nguyên, phần mol trong hơi ra là bao nhiêu?', 'Dựng lại yᵣ từ mốc yᵥ. Nhập số thập phân.',goal,'phần mol',
          `yᵣ mới = ${f(yin)} + 0,80 × (${f(eq)} − ${f(yin)}) = ${f(goal)}. Giá trị này nằm giữa hơi vào và trạng thái cân bằng.`,.0001),
        pick('Có thể lấy ngay hiệu suất vừa tính để chia số mâm lý thuyết của toàn tháp không?', 'Xét xem phép đo đại diện cho một mâm hay toàn thiết bị.',
          ['Cần thêm hiệu suất toàn tháp hoặc mô hình từng mâm','Hiệu suất Murphree đánh giá thay đổi thành phần trên một mâm. Hiệu suất toàn tháp liên hệ hai số mâm.'],
          ['Có, vì cùng là tỷ lệ phần trăm','Cùng cách ghi phần trăm chưa đủ để hai tỷ số có chung ý nghĩa vật lý.'],
          ['Có, miễn là đường kính không đổi','Điều kiện cân bằng và dòng pha vẫn có thể thay đổi dọc chiều cao.']));
    }
    {
      const g=v(80,100,120,150),a=v(.07,.08,.09,.1),b=.01,m=v(1.5,2,2.5,3),l=g*(a-b)*m/a,actual=l*1.4;
      add('K4-a',1,'Dung môi vừa đủ và giới hạn ở đáy',
        `Tháp hấp thu ngược chiều dùng dung môi sạch. Khí trơ Gₛ = ${g} kmol/h. Tỷ số mol chất tan trên khí trơ giảm từ Yᵥ = ${f(a)} ở đáy xuống Yᵣ = 0,01 ở đỉnh. Cân bằng Y* = ${f(m)}X với X tính trên dung môi sạch. Hai chất mang không chuyển pha, các đường thẳng, điểm nghẽn giới hạn ở đáy.`,
        pick('Ở lưu lượng dung môi cực tiểu, X của lỏng rời đáy đạt mức nào?', 'Ghép hai pha ở cùng đầu tháp.',
          [`Yᵥ/${f(m)}`,'Tại đáy, lỏng ra tiến tới cân bằng với khí vào, nên Yᵥ = mXđáy,max.'],
          [`Yᵣ/${f(m)}`,'Khí ra ở đỉnh, cùng phía với dung môi sạch.'],
          ['0','Đây là thành phần dung môi đi vào đỉnh. Lỏng ra đã nhận chất tan.']),
        calc('Tìm lưu lượng mol dung môi sạch cực tiểu.', 'Chia lượng chất tan khí mất đi cho mức tăng X lớn nhất.',l,'kmol/h',
          `Khí mất ${g} × (${f(a)} − 0,01) = ${f(g*(a-b))} kmol/h. Xđáy,max = ${f(a)}/${f(m)}. Lₛ,min = ${f(g*(a-b))} / (${f(a)}/${f(m)}) ≈ ${f(l,3)} kmol/h.`),
        calc('Nếu Lₛ bằng 1,40 lần giá trị cực tiểu, tính động lực Y − Y* ở đáy. Giữ 4 chữ số sau dấu phẩy.', 'Từ cân bằng toàn tháp, Xđáy giảm theo tỷ lệ nghịch với Lₛ.',a*(1-1/1.4),'mol/mol khí trơ',
          `Lₛ ≈ ${f(actual,4)} kmol/h. Xđáy = (${f(a)}/${f(m)})/1,40. Động lực ở đáy = ${f(a)} − ${f(a)}/1,40 ≈ ${f(a*(1-1/1.4),6)} mol/mol khí trơ.`,.00006),
        pick('Nếu chạy đúng tại giới hạn cực tiểu để vẫn đạt Yᵣ yêu cầu, mô hình dự báo gì?', 'Ở một đầu tháp, tốc độ truyền chất tiến về 0.',
          ['Chiều cao đệm cần thiết tiến tới vô hạn','Động lực triệt tiêu tại điểm nghẽn, khiến tích phân số đơn vị truyền khối phân kỳ.'],
          ['Chỉ cần một bậc cân bằng','Một bậc ghép hai dòng ra cân bằng. Điểm nghẽn đáy ghép khí vào với lỏng ra.'],
          ['Toàn tháp nhả khí','Động lực ở đỉnh vẫn dương do khí rời tháp còn chất tan và dung môi vào sạch.']));
    }
    {
      const y=v(.05,.055,.06,.065), x=v(.012,.014,.016,.018),dy=y-2*x,dt=.01,avg=(dy-dt)/Math.log(dy/dt),htu=v(.5,.6,.7,.8),ntu=(y-.01)/avg;
      add('K4-b',3,'Chiều cao đệm từ bốn cửa dòng',
        `Tháp hấp thu loãng ngược chiều có khí vào đáy y = ${f(y)}, khí ra đỉnh y = 0,010. Lỏng sạch vào đỉnh x = 0, lỏng ra đáy x = ${f(x)}. Cân bằng y* = 2x, đường làm việc thẳng, lưu lượng hai pha coi như không đổi. HOG = ${f(htu)} m không đổi.`,
        pick('Cặp động lực ở đỉnh và ở đáy lần lượt là gì?', 'Tại mỗi đầu, lấy y trừ đi 2x tại chính đầu đó.',
          [`0,010 và ${f(dy)}`,`Đỉnh có lỏng sạch nên y* = 0. Đáy có y* = 2 × ${f(x)} = ${f(2*x)}.`],
          [`${f(.01-2*x)} và ${f(y)}`,'Đã ghép khí và lỏng ở hai đầu đối diện, tạo ra một động lực âm giả.'],
          [`0,010 và ${f(y)}`,'Chỉ lỏng ở đỉnh có x = 0. Lỏng đáy đã nhận chất tan.']),
        calc('Tính số đơn vị truyền khối tổng phía khí NOG.', 'Động lực trung bình logarit Δlm = (Δđáy − Δđỉnh)/ln(Δđáy/Δđỉnh).',ntu,'đơn vị truyền khối',
          `Δlm = (${f(dy)} − 0,010)/ln(${f(dy)}/0,010) ≈ ${f(avg,7)}. NOG = (${f(y)} − 0,010)/Δlm ≈ ${f(ntu,4)}. Tử số là mức giảm y của khí qua tháp.`),
        calc('Nếu loại đệm mới giảm HOG 20% và các thành phần ở cửa giữ nguyên, lớp đệm mới cao bao nhiêu?', 'NOG phụ thuộc hai đường và các điểm đầu cuối. Chỉ HOG thay đổi.',ntu*htu*.8,'m',
          `HOG mới = 0,80 × ${f(htu)} = ${f(.8*htu)} m. Z = HOG mới × NOG ≈ ${f(htu*.8)} × ${f(ntu,5)} = ${f(ntu*htu*.8,3)} m. Chưa tính khoảng trống hai đầu.`),
        pick('Nếu hai động lực đầu cuối trùng nhau và đều bằng 0,012 thì Δlm bằng bao nhiêu?', 'Xét giới hạn khi hai giá trị tiến gần nhau.',
          ['0,012','Trên hai đường thẳng song song, động lực không đổi. Giới hạn của trung bình logarit bằng giá trị chung.'],
          ['0','Tử số và mẫu số cùng về 0, do đó không thể chỉ thay tử số.'],
          ['Vô hạn','Động lực vẫn dương và hữu hạn ở mọi lát cắt.']));
    }

    {
      const p=v(90,100,120,140),b=v(30,40,50,60),z=v(.2,.35,.5,.65);
      const bubble=z*p+(1-z)*b, dew=1/(z/p+(1-z)/b);
      add('K5-a',0,'Cùng một thành phần, hai áp suất chuyển pha',
        `Một hỗn hợp nhị phân lý tưởng có phần mol chung zₐ = ${f(z)} ở nhiệt độ cố định. Áp suất hơi bão hòa của A và B lần lượt là ${p} và ${b} kPa. Xét riêng hai quá trình, giảm áp từ lỏng hoàn toàn và tăng áp từ hơi hoàn toàn. Áp dụng định luật Raoult và khí lý tưởng.`,
        pick('Ngay khi bọt hơi đầu tiên xuất hiện, thành phần zₐ thuộc pha nào?', 'Pha vừa xuất hiện có lượng rất nhỏ.',
          ['Lỏng, xₐ = zₐ','Gần như toàn bộ vật chất đang là lỏng, nên thành phần lỏng bằng thành phần chung tại điểm bọt.'],
          ['Hơi, yₐ = zₐ','Điều này đúng tại điểm sương khi hỗn hợp gần như toàn hơi.'],
          ['Cả hai pha','Với hai áp suất bão hòa khác nhau và 0 < zₐ < 1, hơi giàu A hơn lỏng.']),
        calc('Tìm áp suất điểm bọt.', 'Cộng hai áp suất riêng phần xᵢPᵢ bão hòa.',bubble,'kPa',
          `Pbọt = ${f(z)} × ${p} + ${f(1-z)} × ${b} = ${f(bubble)} kPa. Kết quả nằm giữa hai áp suất bão hòa.`),
        calc('Tìm áp suất điểm sương khi bắt đầu từ pha hơi cùng thành phần zₐ.', 'Đặt yₐ = zₐ. Từ xᵢ = yᵢP/Pᵢ bão hòa, cộng các xᵢ bằng 1.',dew,'kPa',
          `Psương = 1/(${f(z)}/${p} + ${f(1-z)}/${b}) ≈ ${f(dew,3)} kPa. Phải lấy nghịch đảo sau khi cộng các số hạng có đơn vị 1/kPa.`),
        pick('Lấy áp suất nằm hẳn giữa hai giá trị vừa tìm, hệ cân bằng có mấy pha?', 'Ở cùng nhiệt độ, giảm áp giúp pha hơi hình thành.',
          ['Cả lỏng và hơi','Bắt đầu từ áp cao, hệ đã qua điểm bọt nhưng chưa đến điểm sương.'],
          ['Chỉ lỏng','Muốn ở vùng chỉ lỏng, áp suất phải cao hơn áp suất điểm bọt.'],
          ['Chỉ hơi','Muốn ở vùng chỉ hơi, áp suất phải thấp hơn áp suất điểm sương.']));
    }
    {
      const feed=v(90,120,150,180),z=v(.32,.44,.5,.62),vapor=feed*(z-.2)/.6;
      const heat=(vapor*39+(feed-vapor)*9-feed*12)/3.6;
      add('K5-b',5,'Bình flash có cần cấp nhiệt?',
        `Bình flash ổn định nhận ${feed} kmol/h, phần mol A trong dòng cấp z = ${f(z)}. Lỏng và hơi ra cân bằng với x = 0,20 và y = 0,80. Entanpi mol của dòng cấp, lỏng ra, hơi ra lần lượt là 12, 9, 39 kJ/mol, dùng chung mốc. Bỏ qua công trục, động năng, thế năng.`,
        pick('Dòng nào được nhân với y khi cân bằng cấu tử A?', 'Ghép thành phần với đúng pha.',
          ['Hơi ra V','Cân bằng A là Fz = Vy + Lx. Dòng V có thành phần y.'],
          ['Lỏng ra L','Lỏng có thành phần x = 0,20.'],
          ['Dòng cấp F','Dòng cấp mang thành phần chung z, có thể nằm giữa x và y.']),
        calc('Tìm lưu lượng hơi đi ra.', 'Thế L = F − V vào cân bằng A.',vapor,'kmol/h',
          `V = F(z − x)/(y − x) = ${feed} × (${f(z)} − 0,20)/(0,80 − 0,20) = ${f(vapor)} kmol/h. Còn lại ${f(feed-vapor)} kmol/h lỏng.`),
        calc('Nhiệt cấp vào bình bằng bao nhiêu kW? Dùng dấu dương cho nhiệt đi vào.', 'Q bằng tổng entanpi ra trừ entanpi vào. 1 kmol/h × 1 kJ/mol tương ứng 1/3,6 kW.',heat,'kW',
          `Q = (${f(vapor)} × 39 + ${f(feed-vapor)} × 9 − ${feed} × 12)/3,6 = ${f(heat,3)} kW. Hệ số đổi đơn vị bằng 1000 mol/kmol chia 3600 s/h.`),
        pick('Giữ nguyên lưu lượng và trạng thái hai dòng ra, nếu entanpi dòng cấp cao hơn 1 kJ/mol thì sao?', 'Xét dấu của số hạng Fh trong phương trình nhiệt.',
          [`Cần cấp ít hơn ${f(feed/3.6,3)} kW`,'Năng lượng đi vào cùng dòng cấp tăng, bù một phần nhiệt bên ngoài.'],
          [`Cần cấp thêm ${f(feed/3.6,3)} kW`,'Đã cộng entanpi dòng cấp vào tổng dòng ra.'],
          ['Không đổi vì lượng hơi không đổi','Giữ nguyên lượng hơi mới chỉ cố định một phần của cân bằng năng lượng.']));
    }
    {
      const flow=v(3,4,5,6),density=v(920,950,970,980),feed=flow*density,top=feed*.4/.55,rec=100*.95*top/(.8*feed),loss=.4*(feed-top);
      add('K6-a',0,'Từ lưu lượng thể tích tới lượng cấu tử thất thoát',
        `Tháp chưng nhị phân nhận ${flow} m³/h hỗn hợp, khối lượng riêng dòng cấp ${density} kg/m³. Phần khối lượng cấu tử dễ bay hơi A lần lượt bằng 80% ở dòng cấp, 95% ở đỉnh, 40% ở đáy. Tháp ổn định, chỉ có hai dòng sản phẩm.`,
        pick('Có thể thay trực tiếp lưu lượng m³/h vào cân bằng khối lượng không?', 'Xem phần trăm được cho theo mol, thể tích hay khối lượng.',
          ['Đổi riêng dòng cấp sang kg/h rồi giải theo khối lượng','F = Qρ. Có đủ dữ kiện để tính khối lượng hai sản phẩm dù chưa biết khối lượng riêng từng sản phẩm.'],
          ['Có, thể tích luôn bảo toàn trong tháp','Hai pha có khối lượng riêng khác nhau. Thể tích tổng không có định luật bảo toàn tương tự khối lượng.'],
          ['Cần biết khối lượng mol của từng cấu tử','Chỉ cần đổi sang mol nếu bài yêu cầu cân bằng trên cơ sở mol.']),
        calc('Tính khối lượng sản phẩm đỉnh mỗi giờ.', 'Cân bằng F = D + B và 0,80F = 0,95D + 0,40B.',top,'kg/h',
          `F = ${flow} × ${density} = ${feed} kg/h. D = ${feed} × (0,80 − 0,40)/(0,95 − 0,40) ≈ ${f(top,3)} kg/h. B ≈ ${f(feed-top,3)} kg/h.`),
        calc('Có bao nhiêu kg A mỗi giờ còn đi ra theo đáy?', 'Nhân khối lượng đáy với phần khối lượng A ở đáy.',loss,'kg A/h',
          `B × 0,40 = (${feed} − ${f(top,5)}) × 0,40 ≈ ${f(loss,3)} kg A/h. Kiểm tra bằng 0,80F − 0,95D.`),
        pick('Tỷ lệ A trong nguyên liệu thu được ở đỉnh gần nhất với giá trị nào?', 'Mẫu số phải là toàn bộ A trong dòng cấp.',
          [`${f(rec,2)}%`,`Thu hồi = 100 × 0,95D/(0,80F) ≈ ${f(rec,2)}%. Phần còn lại là A theo đáy.`],
          ['95%','Đây là độ tinh khiết của sản phẩm đỉnh, mẫu số là D.'],
          [`${f(100*top/feed,2)}%`,'D/F là tỷ lệ toàn bộ dòng cấp đi ra ở đỉnh, tính cả lượng cấu tử khó bay hơi đi theo đỉnh.']));
    }
    {
      const d=v(12,15,18,20),r=v(1.5,2,2.5,3),l=v(30,32,34,36),vtop=(1+r)*d,q=vtop*l/3.6;
      add('K6-b',5,'Tải bình ngưng khi tăng hồi lưu',
        `Bình ngưng toàn phần nhận hơi bão hòa và cho lỏng bão hòa, bỏ qua nhiệt hiện. Sản phẩm đỉnh D = ${d} kmol/h. Hồi lưu R = L/D = ${f(r)}. Nhiệt hóa hơi trung bình ${l} kJ/mol. Nước làm mát có cₚ = 4,2 kJ/(kg·K), nóng lên 8 °C. Bỏ qua thất thoát.`,
        pick('Bình ngưng phải hóa lỏng dòng hơi nào?', 'Vẽ đường bao quanh riêng bình ngưng và bộ chia dòng.',
          ['V = (1 + R)D','Dòng ngưng chia thành L hồi lưu và D sản phẩm. Do đó V = L + D.'],
          ['V = D','Đã bỏ quên phần lỏng quay lại tháp.'],
          ['V = RD','Đây là lượng hồi lưu, còn thiếu sản phẩm ra ngoài.']),
        calc('Tính độ lớn công suất cần lấy đi ở bình ngưng.', 'Nhân lưu lượng hơi với nhiệt hóa hơi, đổi kmol/h sang mol/s.',q,'kW',
          `V = (1 + ${f(r)}) × ${d} = ${f(vtop)} kmol/h. Q = ${f(vtop)} × ${l} × 1000/3600 ≈ ${f(q,3)} kW. Dùng độ lớn vì đề hỏi công suất làm mát.`),
        calc('Cần bao nhiêu kg nước làm mát mỗi giây?', 'Cân bằng nhiệt phía nước theo Q = ṁcₚΔT.',q/33.6,'kg/s',
          `Nước nhận 4,2 × 8 = 33,6 kJ/kg. ṁ = ${f(q,4)}/33,6 ≈ ${f(q/33.6,3)} kg/s. Công suất kW đã là kJ/s.`),
        calc('Nếu tăng R thêm 0,50, giữ D, nhiệt hóa hơi và mức tăng nhiệt của nước, lưu lượng nước phải tăng bao nhiêu phần trăm?', 'Tải nhiệt tỉ lệ với 1 + R.',50/(1+r),'%',
          `Dòng hơi tăng 0,50D trên nền (1 + ${f(r)})D. Mức tăng = 100 × 0,50/(1 + ${f(r)}) ≈ ${f(50/(1+r),3)}%. Chia cho R sẽ cho mức tăng của riêng dòng hồi lưu.`));
    }
    {
      const a=v(9,10,12,15),s=v(50,60,80,100),m=v(2,2.5,3,3.5),one=a/(1+m*s/100),two=a/(1+m*s/200)**2;
      add('K7-a',2,'Chia đôi dung môi có lợi đến đâu?',
        `Pha đầu gồm 100 kg chất mang và ${a} kg A. Có ${s} kg dung môi sạch. Hai chất mang không tan lẫn nhau. Mỗi lần tiếp xúc đạt cân bằng Y = ${f(m)}X. X và Y là kg A trên một kg chất mang ban đầu và trên một kg dung môi tương ứng. Sau mỗi lần chiết, tách toàn bộ pha trích.`,
        pick('Khi dùng S kg dung môi mới, phần A còn trong pha ban đầu sau một bậc là bao nhiêu?', 'Viết lượng A đầu bằng 100X + SY.',
          [`100/(100 + ${f(m)}S)`,'Lượng còn bằng 100X, lượng đầu bằng (100 + mS)X. Lấy tỷ số để khử X.'],
          [`${f(m)}S/(100 + ${f(m)}S)`,'Đây là phần đã chuyển vào pha trích.'],
          ['100/(100 + S)','Cách này ngầm cho rằng hệ số phân bố bằng 1.']),
        calc('Dùng hết dung môi trong một lần, còn lại bao nhiêu kg A trong pha ban đầu?', 'Thế tổng lượng dung môi vào công thức một bậc.',one,'kg A',
          `A còn = ${a} × 100/(100 + ${f(m)} × ${s}) ≈ ${f(one,4)} kg.`),
        calc('Chia dung môi thành hai phần bằng nhau để chiết giao chiều hai lần, còn lại bao nhiêu kg A?', 'Mỗi lần dùng một nửa dung môi. Lượng A vào lần hai chính là lượng còn sau lần một.',two,'kg A',
          `Mỗi lần dùng ${s/2} kg. A còn = ${a} × [100/(100 + ${f(m)} × ${s/2})]² ≈ ${f(two,4)} kg. Tỷ lệ còn lại được nhân qua hai lần.`),
        calc('Nhờ chia dung môi, tỷ lệ thu hồi tăng bao nhiêu điểm phần trăm?', 'Lấy hiệu hai lượng còn lại chia cho cùng lượng A ban đầu.',100*(one-two)/a,'điểm phần trăm',
          `Hiệu suất tăng = 100 × (${f(one,6)} − ${f(two,6)})/${a} ≈ ${f(100*(one-two)/a,3)} điểm phần trăm. Cần so sánh trên cùng cơ sở ban đầu.`));
    }
    {
      const total=v(250,300,350,400), z=v(.08,.1,.12,.14),e=total*(z-.04)/.2, recover=100*.24*e/(z*total);
      add('K7-b',1,'Đọc đường liên hợp qua lượng chất tan',
        `Điểm trộn M nằm trên đường liên hợp giữa pha trích E và pha còn lại R của một hệ ba cấu tử. Tổng khối lượng ${total} kg. Phần khối lượng A tại R, M, E lần lượt là 0,04, ${f(z)} và 0,24. Không mất vật chất khi phân pha.`,
        pick('Trên giản đồ khối lượng, tỷ lệ E/(E + R) bằng tỷ số đoạn nào?', 'Pha có lượng càng lớn thì điểm trộn càng gần đầu pha đó.',
          ['MR/ER','Dùng đoạn đối diện E. Khi M tiến tới E thì MR tiến tới ER và phần E tiến tới 1.'],
          ['ME/ER','Đây là tỷ lệ của R trong toàn hỗn hợp.'],
          ['MR/ME','Đây là E/R, có thể lớn hơn 1.']),
        calc('Tìm khối lượng pha trích E.', 'Cân bằng A bằng cách chiếu ba điểm lên trục thành phần của A.',e,'kg',
          `E = ${total} × (${f(z)} − 0,04)/(0,24 − 0,04) = ${f(e)} kg. Có thể dùng một cấu tử vì đã biết hai đầu của đúng đường liên hợp đi qua M.`),
        calc('Tính phần trăm lượng A trong hỗn hợp đi vào pha trích.', 'Tử số là khối lượng A ở E, mẫu số là khối lượng A ở M.',recover,'%',
          `E chứa ${f(e)} × 0,24 = ${f(e*.24)} kg A. M chứa ${total} × ${f(z)} = ${f(total*z)} kg A. Thu hồi ≈ ${f(recover,3)}%.`),
        pick('Nếu di chuyển M dọc đường liên hợp này về phía E, cái gì tăng?', 'Hai đầu E và R của đường liên hợp không đổi.',
          ['Tỷ phần khối lượng pha trích','MR tăng, trong khi ER cố định nên MR/ER tăng.'],
          ['Phần khối lượng A trong pha trích','Thành phần pha trích vẫn là 0,24 vì E vẫn là cùng một điểm.'],
          ['Phần khối lượng A trong pha R','Tại đầu R, phần khối lượng A vẫn bằng 0,04.']));
    }
    {
      const wet=v(180,240,320,400),w=v(.55,.6,.65,.7),out=.1,dy=v(.012,.014,.016,.018),solid=wet*(1-w),water=wet-solid/(1-out);
      add('K8-a',2,'Nối cân bằng ẩm của vật liệu với dòng khí',
        `Máy sấy liên tục nhận ${wet} kg/h vật liệu có ${f(100*w)}% ẩm và cho sản phẩm 10% ẩm, cả hai trên cơ sở ướt. Hàm ẩm khí vào và ra lần lượt là 0,008 và ${f(.008+dy)} kg nước/kg khí khô. Không mất chất khô, nước rời vật liệu chỉ đi vào khí, không tuần hoàn.`,
        pick('Đại lượng nào giữ nguyên qua máy sấy ở phía vật liệu?', 'Xét thành phần không bay hơi.',
          [`${f(solid)} kg chất khô/h`,`Phần chất khô của nguyên liệu là 1 − ${f(w)} = ${f(1-w)}. Nhân với ${wet} kg/h để có lưu lượng chất khô.`],
          [`${f(wet*w)} kg nước/h`,'Đây là lưu lượng nước vào theo vật liệu. Nước bị tách nên giá trị này sẽ giảm.'],
          [`${wet} kg vật liệu/h`,'Dòng vật liệu mất nước nên lưu lượng khối lượng của nó giảm.']),
        calc('Khối lượng nước bốc hơi mỗi giờ bằng bao nhiêu?', 'Chất khô chiếm 90% sản phẩm. Tìm khối lượng sản phẩm trước khi lấy hiệu.',water,'kg nước/h',
          `Sản phẩm = ${f(solid)}/0,90 ≈ ${f(solid/.9,4)} kg/h. Nước tách = ${wet} − ${f(solid/.9,4)} ≈ ${f(water,4)} kg/h. Hai tỷ lệ ẩm ban đầu có mẫu số khác nhau.`),
        calc('Tính lưu lượng khí khô cần thiết. Nhập kết quả đến hàng đơn vị.', 'Một kg khí khô nhận thêm Yra − Yvào kg nước. Giữ số chưa làm tròn của bước trước.',water/dy,'kg khí khô/h',
          `ΔY = ${f(.008+dy)} − 0,008 = ${f(dy)}. Gkhô = (${wet} − ${f(solid)}/0,90)/${f(dy)} ≈ ${f(water/dy,2)} kg khí khô/h.`,.51),
        pick('Nếu đặt bộ gia nhiệt trước máy sấy, không thêm nước và không ngưng tụ, ở áp suất không đổi thì khí qua bộ gia nhiệt thay đổi thế nào?', 'Đếm khối lượng hơi nước và khí khô trước khi xét áp suất bão hòa.',
          ['Hàm ẩm Y giữ nguyên, độ ẩm tương đối giảm','Lượng hơi và khí khô giữ nguyên. Nhiệt độ tăng làm áp suất bão hòa tăng, trong khi áp suất riêng phần hơi nước giữ nguyên.'],
          ['Cả Y và độ ẩm tương đối đều tăng','Gia nhiệt riêng không bổ sung hơi nước cho dòng khí.'],
          ['Cả hai đều giữ nguyên','Tỷ số khối lượng giữ nguyên nhưng độ ẩm tương đối còn phụ thuộc nhiệt độ.']));
    }
    {
      const mass=v(30,36,42,48),area=v(5,6,6,8),rate=v(1.2,1.5,1.8,2),end=v(.25,.2,.15,.1),k=mass/(area*rate),t=k*.45*Math.log(.45/(end-.05));
      add('K8-b',4,'Vì sao phần nước cuối mất nhiều thời gian?',
        `Một mẻ có ${mass} kg chất khô, diện tích sấy ${area} m². X tính theo kg nước/kg chất khô, giảm từ 1,10 qua Xc = 0,50 xuống X₂ = ${f(end)}. Ẩm cân bằng X* = 0,05. Trên Xc, tốc độ Rc = ${f(rate)} kg nước/(m²·h). Dưới Xc, R giảm tuyến tính theo X − X* và bằng 0 tại X*. Bỏ qua giai đoạn gia nhiệt.`,
        pick('Trong đoạn giảm tốc, biểu thức nào đúng ở cả hai đầu?', 'Thử thế X = Xc và X = X*.',
          ['R = Rc(X − X*)/(Xc − X*)','Tại Xc thu được Rc, tại X* thu được 0. Đây là nội suy tuyến tính qua hai đầu đã cho.'],
          ['R = Rc X/Xc','Khi X = X* > 0, công thức vẫn dự báo có sấy.'],
          ['R = Rc(Xc − X)/(Xc − X*)','Biểu thức này cho 0 tại Xc và Rc tại X*, đảo ngược chiều biến thiên.']),
        calc('Tính thời gian sấy đẳng tốc từ 1,10 đến 0,50.', 'Chia lượng nước tách ở đoạn đầu cho diện tích nhân Rc.',.6*k,'h',
          `t₁ = ${mass} × (1,10 − 0,50)/(${area} × ${f(rate)}) = ${f(.6*k,4)} h. Chỉ dùng Rc không đổi đến Xc.`),
        calc('Tính riêng thời gian đoạn giảm tốc.', 'Tích phân cho t₂ = M(Xc − X*)/(A Rc) × ln[(Xc − X*)/(X₂ − X*)].',t,'h',
          `Hai độ ẩm tự do ở đầu và cuối đoạn là 0,45 và ${f(end-.05)}. t₂ = ${mass} × 0,45/(${area} × ${f(rate)}) × ln(0,45/${f(end-.05)}) ≈ ${f(t,4)} h. Tổng thời gian hai đoạn xấp xỉ ${f(.6*k+t,3)} h.`),
        pick('Nếu đặt mục tiêu X₂ = 0,05 mà không thay đổi khí sấy, mô hình dự báo điều gì?', 'Khi X₂ tiến về X*, xét mẫu số bên trong logarit.',
          ['Thời gian cần thiết tăng không giới hạn','Tốc độ tiến dần về 0 khi vật liệu đạt cân bằng với không khí. Muốn sấy sâu hơn cần thay điều kiện cân bằng.'],
          ['Thời gian chỉ gấp đôi','Mức giảm ẩm tiếp theo diễn ra với tốc độ nhỏ dần nên thời gian không tỉ lệ tuyến tính với lượng nước.'],
          ['Đoạn giảm tốc biến mất','Đoạn giảm tốc bắt đầu từ Xc = 0,50, trước khi tiến tới X*.']));
    }
    {
      const vol=v(100,120,150,200),ci=v(36,40,45,50),q0=v(4,6,8,10),qe=30,mass=vol*(ci-5)/(qe-q0);
      add('K9-a',1,'Hạt hấp phụ đã mang sẵn chất tan',
        `Một mẻ ${vol} L nước có nồng độ đầu ${ci} mg/L. Cần đạt cân bằng ở Cₑ = 5 mg/L. Hạt khô ban đầu đã giữ q₀ = ${q0} mg/g. Đẳng nhiệt q = 60bC/(1 + bC), b = 0,20 L/mg, q tính bằng mg/g. Coi thể tích lỏng không đổi và không có cơ chế mất chất tan khác.`,
        pick('Tại sao phải thay 5 mg/L vào đẳng nhiệt?', 'Đẳng nhiệt liên hệ hai pha ở cùng trạng thái cuối.',
          ['Vì tải cuối trên hạt cân bằng với nước sau xử lý','Cₑ cho qₑ, còn q₀ mô tả hạt trước khi tiếp xúc với mẻ nước này.'],
          [`Phải thay ${ci} mg/L vì nước này đi vào trước`,'Đó là nồng độ trước tiếp xúc, chưa phải trạng thái kết thúc mong muốn.'],
          ['Phải thay hiệu nồng độ đầu và cuối','Hiệu nồng độ dùng cho cân bằng vật chất, không phải một nồng độ cân bằng.']),
        calc('Mỗi gam hạt nhận thêm bao nhiêu mg chất tan từ mẻ này?', 'Tính qₑ rồi trừ tải ban đầu.',qe-q0,'mg/g',
          `bCₑ = 0,20 × 5 = 1 nên qₑ = 60 × 1/(1 + 1) = 30 mg/g. Phần nhận thêm bằng 30 − ${q0} = ${qe-q0} mg/g.`),
        calc('Cần bao nhiêu gam hạt khô để đạt nồng độ cuối đã nêu?', 'Lượng mất khỏi nước bằng khối lượng hạt nhân mức tăng tải.',mass,'g',
          `Nước mất ${vol} × (${ci} − 5) = ${vol*(ci-5)} mg. Khối lượng hạt = ${vol*(ci-5)}/${qe-q0} ≈ ${f(mass,3)} g. Dùng qₑ thay cho qₑ − q₀ sẽ tính thiếu hạt.`),
        pick('Thay bằng hạt đã có q₀ = 30 mg/g cùng đẳng nhiệt, mục tiêu 5 mg/L có đạt được với lượng hạt hữu hạn không?', 'Xét lượng hạt có thể nhận thêm nếu kết thúc ở 5 mg/L.',
          ['Không, vì độ tăng tải tại mục tiêu bằng 0','Ở 5 mg/L mỗi gam hạt vẫn giữ đúng 30 mg. Cân bằng không thể giải thích lượng chất tan mất khỏi nước.'],
          ['Có, chỉ cần gấp đôi lượng hạt','Gấp đôi khối lượng không làm thay đổi mức tăng tải bằng 0 tại mục tiêu.'],
          ['Có, vì tải cực đại là 60 mg/g','60 mg/g là giới hạn khi nồng độ rất cao. Tại 5 mg/L, tải cân bằng chỉ là 30 mg/g.']));
    }
    {
      const t=v(10,12,15,20),flow=v(2,2.5,3,4),cin=v(40,45,50,60),r=v(.4,.5,.6,.7),area=t*(1+.95+(.9+1-r)/2),mass=flow*cin*area;
      add('K9-b',2,'Đọc đường thoát trước khi cột đầy',
        `Cột có lưu lượng ${f(flow)} L/phút và nồng độ vào ${cin} mg/L không đổi. Ở các phút 0, ${t}, ${2*t}, ${3*t}, tỷ số C ra/C vào lần lượt là 0, 0, 0,10 và ${f(r)}. Nội suy thẳng giữa các mốc. Bỏ qua thay đổi lượng chất tan trong dịch lưu ở cột. Ngưỡng đột phá quy định bằng 0,05.`,
        pick('Diện tích nào nhân với lưu lượng và nồng độ vào để được lượng chất đã giữ?', 'Dùng lượng chất vào trừ lượng chất ra theo từng khoảng.',
          ['Diện tích dưới đường 1 − C ra/C vào theo thời gian','Tại mỗi thời điểm, Q(C vào − C ra) là tốc độ giữ chất. Tách QC vào ra ngoài tích phân sẽ còn phần tỷ lệ bị giữ.'],
          ['Diện tích dưới đường C ra/C vào theo thời gian','Đó là phần đã đi khỏi cột.'],
          ['Toàn bộ thời gian vận hành','Cách này giả sử chất tan chưa hề đi ra, dù tỷ số đã dương.']),
        calc('Cột chạm ngưỡng đột phá ở phút thứ bao nhiêu?', 'Tỷ số 0,05 nằm chính giữa hai điểm đo 0 và 0,10.',1.5*t,'phút',
          `Đoạn tăng đầu tiên bắt đầu ở phút ${t}. Nội suy t = ${t} + (0,05/0,10) × ${t} = ${f(1.5*t)} phút. Chưa cần chờ tới lần đo vượt ngưỡng.`),
        calc(`Tổng lượng chất cột giữ đến hết phút ${3*t} là bao nhiêu mg?`, 'Cộng diện tích ba hình thang của phần bị giữ. Mỗi khoảng có cùng thời lượng.',mass,'mg',
          `Các tỷ lệ bị giữ là 1, 1, 0,90 và ${f(1-r)}. Diện tích = ${t} × [1 + 0,95 + (0,90 + ${f(1-r)})/2] = ${f(area)} phút. Lượng đã giữ = ${f(flow)} × ${cin} × ${f(area)} = ${f(mass)} mg.`),
        pick('Tại mốc đo cuối, có thể kết luận điều gì?', 'So tỷ số cuối lần lượt với ngưỡng đột phá và 1.',
          [`Đã vượt ngưỡng, vẫn giữ ${f(100*(1-r))}% lượng chất đi vào tại thời điểm đó`,'Một cột có thể tiếp tục hấp phụ dù nước ra đã vượt giới hạn yêu cầu. Đây là tỷ lệ tức thời, không phải dung lượng còn lại.'],
          ['Cột đã ngừng giữ chất hoàn toàn','Ngừng giữ chất ở trạng thái này đòi hỏi C ra bằng C vào.'],
          [`Cột đã dùng hết ${f(100*r)}% dung lượng`,'Tỷ số nồng độ tại một thời điểm không cho biết phần dung lượng đã dùng. Cần tích phân và biết dung lượng toàn cột.']));
    }
    return cases;
  };
})();

;
// Short cases for reasoning with quantities. Counts are hypothetical.
(()=>{
 const more=[];
 const add=(c,part,title,context,...steps)=>more.push({id:'D'+c+'-c',chapter:'D'+c,part,title,context,steps});
 const num=(prompt,hint,answer,unit,solution,tolerance=0.001)=>({prompt,hint,answer,unit,solution,tolerance});
 const check=(prompt,hint,a,yes,b,no,c,also)=>({prompt,hint,options:[b,a,c],correct:1,why:[no,yes,also]});
 add(1,0,'Hai mạch, hai mẫu số','Một phân tử DNA mạch kép có 600 cặp base, chỉ gồm các cặp A–T và G–C. Trên toàn phân tử, A chiếm 30% số nucleotide.',
 num('Có bao nhiêu nucleotide loại A trên cả hai mạch?','Một cặp có hai nucleotide.',360,'nucleotide','Cả phân tử có 2 × 600 = 1 200 nucleotide. Số A là 0,30 × 1 200 = 360.'),
 num('Phân tử có bao nhiêu cặp G–C?','Mỗi cặp A–T chỉ có một A.',240,'cặp','Tổng cộng 360 cặp A–T. Còn lại 600 − 360 = 240 cặp G–C.'),
 check('Có thể kết luận riêng mạch thứ nhất có 180 A không?','Đề cho thành phần trên cả hai mạch.','Chưa thể','Số A ở mạch 1 bằng số T ở mạch 2, chưa biết số T ở mạch 2.','Có, chia đôi tổng số A','Hai mạch bổ sung nhau, tỷ lệ A trên hai mạch có thể khác nhau.','Không, mỗi mạch bắt buộc có 360 A','Như vậy toàn phân tử sẽ có tới 720 A.'));
 add(2,1,'Đánh dấu mạch cũ qua ba lần nhân đôi','Xét một phân tử DNA gồm hai mạch được đánh dấu. Mỗi vòng, mọi phân tử đều nhân đôi đúng một lần theo cơ chế bán bảo tồn. Các mạch tổng hợp sau đó không mang dấu, không có tái tổ hợp.',
 num('Sau ba vòng có bao nhiêu phân tử DNA?','Tổng số phân tử tăng gấp đôi mỗi vòng.',8,'phân tử','Từ một phân tử có 2³ = 8 phân tử sau ba vòng.'),
 num('Bao nhiêu phân tử còn chứa ít nhất một mạch ban đầu?','Theo dõi hai mạch gốc riêng biệt.',2,'phân tử','Sau lần đầu, hai mạch gốc nằm ở hai phân tử khác nhau. Mỗi mạch chỉ xuất hiện trong một phân tử ở vòng sau.'),
 num('Trong toàn bộ các mạch đơn sau ba vòng, bao nhiêu phần trăm còn mang dấu?','Đổi mẫu số từ phân tử sang số mạch.',12.5,'%','Có 8 × 2 = 16 mạch, trong đó 2 mạch cũ mang dấu. Tỷ lệ là 2/16 = 12,5%. Tỷ lệ phân tử có dấu lại là 2/8 = 25%.'));
 add(3,4,'Một tiền mRNA, hai chiều dài','Ba exon của một tiền mRNA dài lần lượt 120, 90 và 150 nucleotide. Hai intron dài 60 và 80 nucleotide. Dạng A giữ đủ ba exon, dạng B bỏ exon giữa. Bỏ qua mũ và đuôi poly(A).',
 num('Trước cắt nối, phân tử dài bao nhiêu?','Cộng cả intron lẫn exon.',500,'nt','120 + 90 + 150 + 60 + 80 = 500 nt.'),
 num('Dạng B sau cắt nối dài bao nhiêu?','Chỉ giữ exon thứ nhất và thứ ba.',270,'nt','120 + 150 = 270 nt. Dạng A dài 360 nt.'),
 check('Có thể kết luận protein B chắc chắn ngắn hơn A đúng 30 amino acid không?','Không phải mọi exon đều được dịch mã.','Chưa đủ thông tin về vùng mã hóa','Chỉ chia 90 cho 3 nếu đoạn bị bỏ nằm trong vùng mã hóa, khung đọc và điểm đầu, cuối phù hợp.','Chắc chắn vì 90 chia hết cho 3','Một phần exon có thể thuộc vùng không dịch mã.','Chắc chắn ngắn hơn 90 amino acid','Một amino acid thường ứng với một bộ ba, không phải một nucleotide.'));
 add(4,1,'Đếm dấu methyl trên hai mạch','Một đoạn DNA có 40 vị trí CpG đối xứng, mỗi vị trí được methyl hóa ở cả hai mạch. DNA vừa sao chép một lần. Xét một phân tử con, trước khi methyl hóa duy trì diễn ra.',
 num('Trên mỗi phân tử con có bao nhiêu cytosine còn mang dấu ở các vị trí đã nêu?','Một mạch cũ đi cùng một mạch mới.',40,'cytosine','Mạch cũ giữ 40 dấu. Mạch mới ban đầu chưa có dấu.'),
 num('Nếu 30 vị trí trên mạch mới được methyl hóa, tỷ lệ cytosine mang dấu trên tổng 80 vị trí mục tiêu là bao nhiêu?','Cộng cả phần từ mạch cũ.',87.5,'%','(40 + 30)/80 = 0,875. Đổi ra phần trăm được 87,5%.'),
 num('Lúc này bao nhiêu phần trăm cặp vị trí đã được methyl hóa đủ cả hai mạch?','Mẫu số lần này là 40 cặp.',75,'%','Chỉ 30 cặp có hai dấu. Tỷ lệ là 30/40 = 75%. Hai tỷ lệ khác nhau vì đơn vị đếm thay đổi.'));
 add(5,3,'Khung đọc và codon kết thúc','Một khung đọc liên tục gồm 303 nucleotide, tính cả codon khởi đầu và đúng một codon kết thúc ở cuối. Không có đọc xuyên hoặc cắt protein sau dịch mã.',
 num('Khung đọc chứa bao nhiêu bộ ba?','Ba nucleotide cho mỗi bộ ba.',101,'bộ ba','303/3 = 101 bộ ba, trong đó có một bộ ba kết thúc.'),
 num('Chuỗi mới tổng hợp có bao nhiêu amino acid?','Codon đầu mã hóa amino acid, codon kết thúc không mã hóa amino acid.',100,'amino acid','101 − 1 = 100. Không trừ thêm codon khởi đầu.'),
 num('Có bao nhiêu liên kết peptide nối các amino acid của chuỗi thẳng?','Liên kết nối hai đơn vị kề nhau.',99,'liên kết','Một chuỗi thẳng n đơn vị có n − 1 liên kết giữa các đơn vị. 100 − 1 = 99.'));
 add(6,3,'Hai protein có tốc độ thay mới khác nhau','Mỗi loại protein P và Q ban đầu có 800 phân tử. Trong mô hình phân hủy theo hàm mũ, P có thời gian bán hủy 2 giờ, Q có thời gian bán hủy 4 giờ. Không có tổng hợp mới.',
 num('Sau 4 giờ còn bao nhiêu phân tử P theo mô hình?','Bốn giờ gồm hai chu kỳ bán hủy của P.',200,'phân tử','800 × (1/2)² = 200.'),
 num('Sau 4 giờ, tỷ lệ số phân tử Q trên số phân tử P bằng bao nhiêu?','Q mới qua một chu kỳ bán hủy.',2,'lần','Q còn 400, P còn 200. Q/P = 400/200 = 2.'),
 check('Q nhiều hơn P sau bốn giờ có chứng minh Q được tổng hợp nhanh hơn?','Đọc kỹ giả thiết về nguồn bổ sung.','Không, Q phân hủy chậm hơn','Mô hình đã loại tổng hợp mới. Khác biệt xuất hiện do tốc độ mất đi.','Có, nồng độ cao luôn do tổng hợp nhanh','Tổng lượng phụ thuộc cả tổng hợp lẫn phân hủy.','Có, mỗi chu kỳ làm Q tăng gấp đôi','Bán hủy làm lượng còn lại giảm một nửa.'));
 add(7,3,'Biết kiểu hình làm thay đổi xác suất','Từ phép lai Aa × Aa, A trội hoàn toàn. Chọn ngẫu nhiên, độc lập hai cá thể trong nhóm có kiểu hình trội của một quần thể con rất lớn. Sức sống các kiểu gene như nhau.',
 num('Trong nhóm trội, xác suất một cá thể là Aa bằng bao nhiêu phần trăm?','Loại aa trước khi chuẩn hóa.',200/3,'%','Trong 1 AA : 2 Aa : 1 aa, nhóm trội gồm 1 AA và 2 Aa. P(Aa | trội) = 2/3 ≈ 66,67%.',0.01),
 num('Xác suất cả hai cá thể được chọn đều là Aa bằng bao nhiêu phần trăm?','Nhân xác suất của hai lần chọn độc lập.',400/9,'%','(2/3)² = 4/9 ≈ 44,44%.',0.01),
 num('Nếu cho hai cá thể đã chọn giao phối, xác suất con đầu tiên có kiểu hình lặn là bao nhiêu phần trăm?','Phải có hai bố mẹ dị hợp rồi cả hai cùng truyền a.',100/9,'%','(4/9) × (1/4) = 1/9 ≈ 11,11%. Đây là xác suất trước khi biết kiểu gene cụ thể của bố mẹ.',0.01));
 add(8,1,'Đổi mẫu số khi một kiểu gene không sống','Trong 360 hợp tử kỳ vọng từ phép lai Aa × Aa, kiểu AA không sống đến lúc ghi nhận. Hai kiểu còn lại có sức sống như nhau và đều sống đến lúc ghi nhận.',
 num('Kỳ vọng có bao nhiêu hợp tử AA lúc thụ tinh?','Tính trước khi loại lớp không sống.',90,'hợp tử','AA chiếm 1/4, tức 360/4 = 90.'),
 num('Kỳ vọng có bao nhiêu cá thể còn sống?','Loại đúng một lớp 1/4.',270,'cá thể','360 − 90 = 270, gồm 180 Aa và 90 aa.'),
 num('Trong nhóm sống, tần số allele A là bao nhiêu phần trăm?','Mỗi Aa chỉ đóng góp một bản sao A trên tổng hai bản sao của locus.',100/3,'%','Có 180 bản sao A trong 540 bản sao allele. 180/540 = 1/3 ≈ 33,33%.',0.01));
 add(9,1,'Biết giới tính trước hay sau?','Ở một loài có hệ XX/XY, một locus nằm trên phần riêng của X. Mẹ XᴬXᵃ, bố XᴬY. Kiểu hình lặn biểu hiện hoàn toàn. Xác suất con đực và cái đều bằng 1/2.',
 num('Trong số con đực, tỷ lệ kỳ vọng mang kiểu hình lặn là bao nhiêu?','Đã biết con đực nên chỉ xét X nhận từ mẹ.',50,'%','Con đực nhận Y từ bố và một trong hai X của mẹ. Một nửa nhận Xᵃ.'),
 num('Trong toàn bộ đàn con, bao nhiêu phần trăm vừa là đực vừa có kiểu hình lặn?','Lần này còn phải nhân xác suất con đực.',25,'%','P(đực) × P(lặn | đực) = 1/2 × 1/2 = 1/4.'),
 num('Trong số con cái, tỷ lệ dị hợp là bao nhiêu?','Mọi con cái đều nhận Xᴬ từ bố.',50,'%','Một nửa con cái nhận Xᵃ từ mẹ và là XᴬXᵃ. Số còn lại nhận Xᴬ.'));
 add(10,3,'Trao đổi chéo kép ít hơn dự kiến','Ở 2 000 cá thể con của phép lai phân tích ba điểm, tần số tái tổ hợp ở hai khoảng kề nhau lần lượt là 10% và 20%, đã tính cả lớp kép. Quan sát được 24 cá thể thuộc lớp kép.',
 num('Nếu hai biến cố độc lập, kỳ vọng bao nhiêu cá thể tái tổ hợp kép?','Nhân hai xác suất rồi nhân quy mô mẫu.',40,'cá thể','2 000 × 0,10 × 0,20 = 40.'),
 num('Hệ số trùng hợp bằng bao nhiêu?','Lấy số quan sát chia số kỳ vọng, nhập dưới dạng thập phân.',0.6,'lần','24/40 = 0,60, tức chỉ ghi nhận 60% số kép kỳ vọng theo mô hình độc lập.'),
 num('Độ cản trở biểu diễn theo phần trăm là bao nhiêu?','I = 1 − hệ số trùng hợp.',40,'%','I = 1 − 0,60 = 0,40. Ít lớp kép hơn kỳ vọng nên I dương.'));
 add(11,0,'Nhân đôi DNA có làm đổi bội thể?','Một tế bào lưỡng bội có 2n = 12. Theo dõi một lần nguyên phân bình thường, đếm nhiễm sắc thể theo tâm động chưa tách và xét DNA nhân.',
 num('Ngay cuối pha S, tế bào có bao nhiêu nhiễm sắc thể?','Hai chromatid chị em chưa tách vẫn thuộc một nhiễm sắc thể kép.',12,'NST','Sao chép làm tăng lượng DNA. Bộ nhiễm sắc thể vẫn là 2n = 12.'),
 num('Tại kỳ giữa có bao nhiêu phân tử DNA mạch kép trong bộ nhiễm sắc thể?','Một chromatid có một phân tử DNA dài mạch kép.',24,'phân tử','12 nhiễm sắc thể kép × 2 chromatid = 24 phân tử DNA.'),
 num('Tại kỳ sau, khi các tâm động đã phân chia, cả tế bào chưa phân chia tế bào chất có bao nhiêu nhiễm sắc thể đơn?','Đếm cả hai cực khi chúng còn trong cùng tế bào.',24,'NST','Hai nhóm 12 nhiễm sắc thể đơn đang phân ly. Sau phân chia, mỗi tế bào con có 12.'));
 add(12,0,'Số phân tử DNA và số loại gene','Xét một sơ đồ lý thuyết có một nhiễm sắc thể vòng và bốn bản sao giống nhau của một plasmid vòng. Một gene H chỉ hiện diện một lần trên mỗi plasmid, gene R chỉ có một bản trên nhiễm sắc thể. Các phân tử đều ở trạng thái chưa nhân đôi.',
 num('Sơ đồ có tổng cộng bao nhiêu phân tử DNA mạch kép?','Đếm từng vòng, không cộng riêng hai mạch.',5,'phân tử','Một nhiễm sắc thể và bốn plasmid tạo thành năm phân tử DNA mạch kép.'),
 num('Tỷ số số bản sao H/R bằng bao nhiêu?','Nhân số bản trên mỗi vòng với số vòng tương ứng.',4,'lần','Có 4 bản H và 1 bản R. Bốn bản H không tạo thành bốn loại gene khác nhau.'),
 check('Từ đó suy ra lượng protein H bằng bốn lần protein R được không?','Phân biệt bản sao DNA với mức biểu hiện.','Chưa đủ dữ kiện','Cần biết thêm mức phiên mã, dịch mã và độ bền sản phẩm.','Có, vì tỷ lệ DNA là 4','Các bản sao DNA có thể có mức biểu hiện rất khác nhau.','Không có protein H vì gene ở ngoài nhiễm sắc thể','Vị trí ngoài nhiễm sắc thể không tự loại trừ khả năng biểu hiện.'));
 const other=window.makeCases.D;
 window.makeCases.D=seed=>[...(other?.(seed)||[]),...more].sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}));
})();

;
// Compare two explanations of the same observations.
(()=>{
 const cases=[];
 const row=(chapter,part,title,context,...items)=>{
  const steps=items.map(([prompt,hint,right,a,other,b])=>{
   const correct=cases.length%2;
   return {prompt,hint,correct,options:correct?[other,right]:[right,other],why:correct?[b,a]:[a,b]};
  });
  cases.push({id:chapter+'-r',chapter,part,title,context,steps});
 };
 row('D1',0,'Tại sao hai đoạn có cùng tỷ lệ GC vẫn khác nhau?','Hai đoạn DNA bằng nhau về chiều dài và tỷ lệ GC. Khi đối chiếu với một mạch tham chiếu theo chiều ngược song song, đoạn P bổ sung hoàn toàn còn Q có hai vị trí không khớp.',
 ['Thông tin nào phân biệt được P với Q?','Tỷ lệ mô tả thành phần, không mô tả thứ tự.','Trật tự base ở từng vị trí','A cần đối diện T, G cần đối diện C trong kiểu bắt cặp chuẩn.','Chỉ phần trăm GC','Có nhiều cách sắp xếp cùng số lượng G và C.'],
 ['Nếu hai đoạn đều có thể liên kết một phần, điều đó có mâu thuẫn với tính đặc hiệu không?','Đặc hiệu mô tả tính ưu tiên.','Không, Q vẫn có nhiều vị trí bổ sung','Tính đặc hiệu không đồng nghĩa mọi tương tác chưa hoàn hảo đều biến mất.','Có, chỉ cần một vị trí sai là không thể liên kết','Phần còn khớp vẫn đóng góp vào độ bền tổng thể.'],
 ['Có suy ra chính xác chênh lệch nhiệt độ nóng chảy từ số vị trí sai không?','Hãy xét cả vị trí và môi trường.','Chưa đủ thông tin','Loại cặp sai, các base lân cận, vị trí và môi trường đều có ảnh hưởng.','Có, mỗi vị trí sai luôn trừ cùng số độ','Không có mức giảm cố định áp dụng cho mọi bối cảnh.']);
 row('D2',3,'Cùng là hư hại DNA, khác bước nhận diện','Sơ đồ A mô tả một base biến đổi hóa học làm xoắn kép ít biến dạng. Sơ đồ B biểu diễn một tổn thương cồng kềnh làm méo xoắn kép. So sánh hai mô hình sửa chữa cắt bỏ kinh điển.',
 ['Trong sửa chữa cắt bỏ base (BER), phần nào được lấy ra trước?','Phân biệt base với nucleotide.','Base hỏng','DNA glycosylase cắt liên kết giữa đường và base, để lại vị trí mất base.','Luôn cắt cả đoạn dài ở hai phía','Đặc điểm này gần với cơ chế cắt bỏ nucleotide (NER).'],
 ['Mô hình nào phù hợp hơn với tổn thương B?','Chú ý biến dạng của chuỗi xoắn.','NER','Một đoạn oligonucleotide bao quanh tổn thương có thể được loại đi, sau đó khoảng trống được điền lại.','Chỉ sửa bắt cặp sai sau sao chép','Sửa bắt cặp sai chủ yếu xử lý sai lệch khi sao chép, đề đang mô tả vật cản cồng kềnh.'],
 ['DNA đã tổn thương có đồng nghĩa trình tự đã đổi vĩnh viễn?','Phân biệt tổn thương với đột biến được cố định.','Chưa chắc','Sửa chữa chính xác dựa trên mạch còn nguyên có thể phục hồi thông tin ban đầu.','Luôn đồng nghĩa','Biến đổi hóa học có thể được sửa trước khi sai khác trình tự được duy trì.']);
 row('D3',2,'Tháo ức chế có đủ để phiên mã mạnh?','Xét mô hình lac kinh điển. Ở cả trạng thái I và II đều có đủ chất cảm ứng để LacI giảm gắn vào operator. Phức CAP–cAMP gắn hiệu quả ở trạng thái II và không gắn ở trạng thái I.',
 ['LacI giải thích được khác biệt chính giữa I và II không?','Đối chiếu yếu tố giữ nguyên.','Không, mức tháo ức chế tương tự nhau','Cả hai trạng thái đều giảm tác động của LacI. Yếu tố thay đổi là hoạt hóa bởi CAP.','Có, LacI phải tăng ở II','Đề bài giữ nguyên điều kiện cảm ứng ở cả hai trạng thái.'],
 ['Trạng thái nào dự kiến phiên mã mạnh hơn?','CAP–cAMP hỗ trợ hoạt động ở promoter.','Trạng thái II','Đồng thời giảm ức chế và có hoạt hóa nên mức khởi đầu phiên mã dự kiến cao hơn.','Hai trạng thái chắc chắn bằng nhau','Được tháo ức chế và được hoạt hóa là hai sự kiện tách biệt.'],
 ['Đối chiếu với trp, tryptophan có vai trò gì ở bước điều hòa qua repressor?','Xét riêng sự gắn operator, chưa xét suy giảm phiên mã.','Đồng ức chế','Tryptophan giúp repressor ở dạng có thể gắn operator, làm giảm khởi đầu phiên mã.','Chất cảm ứng làm repressor rời operator','Đây là suy luận theo mô hình lac, không phù hợp với trp.']);
 row('D4',2,'Cùng bộ gene nhưng biểu hiện khác nhau','Hai loại tế bào biệt hóa trong cùng một cơ thể có cùng trình tự gene G. Ở loại I, vùng điều hòa G dễ tiếp cận hơn và lượng mRNA G cao hơn.',
 ['Quan sát này phù hợp nhất với cách giải thích nào?','Trình tự gene đã được giữ giống nhau.','Khả năng tiếp cận vùng điều hòa khác nhau','Trạng thái chromatin có thể ảnh hưởng khả năng gắn của các yếu tố phiên mã.','Bắt buộc một loại đã mất gene G','Cả hai loại đều có cùng trình tự gene G.'],
 ['Chỉ từ hai quan sát có kết luận chromatin là nguyên nhân duy nhất không?','Tương quan chưa cho biết hướng tác động.','Không','Yếu tố phiên mã, tốc độ phân hủy RNA hoặc các biến khác cũng có thể góp phần.','Có, vì hai đại lượng thay đổi cùng chiều','Cùng chiều chỉ mô tả liên hệ trong số liệu.'],
 ['Một protein điều hòa có mặt ở cả hai loại có bắt buộc gắn G như nhau?','Có mặt khác với tiếp cận và gắn được.','Không','Vùng DNA có thể bị che khuất hoặc thiếu yếu tố phối hợp ở một loại tế bào.','Có, chỉ cần cùng trình tự','Bối cảnh chromatin của cùng trình tự có thể khác.']);
 row('D5',0,'Cùng RNA, khác cách khởi đầu dịch mã','Trong một mô hình lý thuyết, mRNA P phụ thuộc nhận diện mũ 5′. mRNA Q có vùng IRES hoạt động, giúp ribosome được huy động ở vị trí bên trong. Số bản sao hai RNA không đổi.',
 ['Khi khâu nhận diện mũ kém hiệu quả, bước nào ở P chịu tác động trực tiếp?','Mũ 5′ liên quan đến huy động bộ máy dịch mã.','Khởi đầu dịch mã','Đây là bước thiết lập phức hợp để bắt đầu đọc thông điệp.','Kết thúc phiên mã','Đề đã có mRNA và đang thay đổi cách nhận diện mũ.'],
 ['Q có thể tiếp tục dịch mã trong mô hình vì lý do gì?','Xét vị trí huy động ribosome.','Có lối khởi đầu bên trong','IRES hoạt động có thể hỗ trợ khởi đầu mà không phải nhận diện mũ theo con đường thông thường.','Không cần ribosome','IRES thay đổi cách huy động bộ máy, quá trình dịch mã vẫn cần ribosome.'],
 ['Có thể kết luận mọi IRES đều độc lập với mọi yếu tố khởi đầu?','Phân biệt độc lập với mũ và độc lập với protein hỗ trợ.','Không','Các loại IRES có nhu cầu khác nhau về protein hỗ trợ.','Có','Độc lập với mũ không đủ để suy ra không cần bất cứ yếu tố nào khác.']);
 row('D6',4,'Tổng lượng bình thường, chức năng lại giảm','Hai tế bào có cùng tổng lượng enzyme E. Ở tế bào thứ hai, lượng E trong bào quan đích thấp hơn, còn hoạt tính riêng của E trong cùng điều kiện so sánh vẫn như nhau.',
 ['Dữ kiện nào liên quan trực tiếp nhất đến lượng E gặp cơ chất trong bào quan?','Tìm thông tin có vị trí.','Lượng E ở bào quan đích','Muốn tiếp xúc cơ chất tại chỗ, enzyme phải hiện diện đúng khoang.','Tổng lượng E toàn tế bào','Tổng lượng có thể bao gồm phần nằm sai vị trí.'],
 ['Có đủ bằng chứng kết luận trung tâm hoạt động của E bị hỏng?','Đối chiếu hoạt tính riêng.','Chưa đủ','Hoạt tính trên cùng lượng E vẫn tương đương trong điều kiện so sánh.','Có, vì chức năng tại chỗ giảm','Lượng E tại chỗ thấp cũng giải thích được quan sát này.'],
 ['Nếu cơ chất tiếp tục đi vào nhanh hơn tốc độ bị phân giải, điều gì xảy ra?','So sánh dòng vào và dòng ra khi không có lối thoát khác.','Cơ chất tích lũy','Chênh lệch dương làm lượng cơ chất trong khoang tăng theo thời gian.','Cơ chất tự động giảm','Muốn giảm phải có tốc độ loại bỏ lớn hơn dòng vào.']);
 row('D7',4,'Mức lệch nào đáng chú ý?','Một phép lai giả định cho 160 cá thể. Theo mô hình 3 : 1, hai nhóm kỳ vọng 120 và 40, thực tế có 116 và 44. Xét kiểm định Pearson χ² không hiệu chỉnh.',
 ['Nhóm nào đóng góp nhiều hơn vào χ²?','Độ lệch tuyệt đối bằng nhau nhưng mẫu số khác.','Nhóm kỳ vọng 40','16/40 lớn hơn 16/120. Mỗi độ lệch bình phương được chia cho tần số kỳ vọng của chính nhóm.','Hai nhóm đóng góp bằng nhau','Độ lệch cùng bằng 4 chưa đủ để hai đóng góp bằng nhau.'],
 ['Tổng χ² gần giá trị nào?','Cộng hai đóng góp.','0,533','16/120 + 16/40 ≈ 0,133 + 0,400.','32','Đây mới là tổng bình phương độ lệch chưa chuẩn hóa.'],
 ['Với ngưỡng 3,84 đã cho, kết luận nào vừa đủ?','Thống kê thấp hơn ngưỡng bác bỏ.','Chưa đủ bằng chứng bác bỏ mô hình','Kết quả tương thích với mô hình trong phép kiểm này.','Đã chứng minh duy nhất mô hình 3 : 1 là đúng','Nhiều cơ chế có thể cho cùng tỷ lệ hoặc số liệu gần nhau.']);
 row('D8',0,'Độ thấm hay độ biểu hiện?','Trong nhóm 100 cá thể mang cùng kiểu gene, 80 cá thể biểu hiện tính trạng. Trong số đó, mức độ biểu hiện trải từ nhẹ đến mạnh.',
 ['Độ thấm quan sát được là bao nhiêu?','Mẫu số gồm tất cả cá thể có kiểu gene.','80%','80/100 có biểu hiện.','100%','100 là số cá thể mang kiểu gene, không phải số biểu hiện.'],
 ['Sự khác biệt nhẹ và mạnh mô tả yếu tố nào?','Xét mức độ ở những cá thể đã biểu hiện.','Độ biểu hiện','Khái niệm này mô tả cường độ hoặc phạm vi của kiểu hình.','Tần số allele','Đề đang nói về cường độ tính trạng của cùng kiểu gene.'],
 ['Nếu tất cả đều biểu hiện nhưng vẫn có mức độ khác nhau?','Xét độc lập tỷ lệ có và mức độ.','Độ thấm 100%, độ biểu hiện vẫn biến thiên','Mọi cá thể đều có tính trạng nhưng mức độ không nhất thiết giống nhau.','Độ thấm chắc chắn dưới 100%','Mức độ nhẹ vẫn được tính là biểu hiện theo tiêu chí đã nêu.']);
 row('D9',0,'Đổi từ hệ XY sang hệ ZW','Trong hệ ZZ/ZW giả định, con đực ZZ, con cái ZW. Locus đang xét ở phần riêng của Z. Bố có hai allele khác nhau, mẹ có một allele tại locus này.',
 ['Ai quyết định con nhận W hay không?','Chỉ một giới có W.','Mẹ','Mẹ cho Z hoặc W, bố luôn cho Z.','Bố','Bố ZZ không có W.'],
 ['Con cái lấy allele nằm trên Z từ đâu?','Con cái đã nhận W từ mẹ.','Từ bố','Z của con cái đến từ bố, W đến từ mẹ.','Từ mẹ','Mẹ truyền W cho con cái và locus không nằm trên W.'],
 ['Khả năng một con cái nhận allele Z thứ nhất của bố là bao nhiêu khi phân ly đều?','Đã biết con là cái.','1/2','Hai Z của bố phân ly đều, độc lập với việc mẹ cho W.','1/4','Đó là xác suất đồng thời con là cái và nhận allele đó nếu tỷ lệ giới tính 1 : 1.']);
 row('D10',1,'Tần số 50% chưa nói hết vị trí','Hai marker cho tỷ lệ tái tổ hợp xấp xỉ 50% trong một mẫu lớn. Xét mô hình phân ly thông thường.',
 ['Chỉ dữ kiện này có buộc hai marker ở hai nhiễm sắc thể khác nhau không?','Nhiều trao đổi chéo có thể che tín hiệu liên kết.','Không','Hai locus rất xa nhau trên cùng nhiễm sắc thể cũng có thể cho tỷ lệ gần 50%.','Có','Phân ly như độc lập không xác định duy nhất vị trí vật lý.'],
 ['Điều gì xảy ra khi có số chẵn lần đổi nguồn gốc trên cùng chromatid giữa hai marker?','Theo vết hai đầu đoạn.','Hai đầu có thể trở về tổ hợp ban đầu','Mỗi lần đổi nguồn gốc đảo trạng thái. Số chẵn lần có thể khôi phục quan hệ giữa hai đầu.','Hai đầu luôn tái tổ hợp','Số lần trao đổi không đồng nhất với số giao tử quan sát được là tái tổ hợp.'],
 ['Marker giữa hữu ích vì sao?','Xét mỗi khoảng kề nhau.','Có thể phát hiện lớp bị bỏ sót khi chỉ nhìn hai đầu','Một marker giữa khác nguồn gốc giúp nhận ra một số trường hợp kép.','Vì 50% luôn bằng đúng 50 cM','Ước lượng trực tiếp bằng phần trăm tái tổ hợp chỉ phù hợp gần đúng cho khoảng ngắn.']);
 row('D11',1,'Đủ lượng nhưng đổi thứ tự','Một nhiễm sắc thể ban đầu có thứ tự A–B–C–D–E–F. Bản quan sát là A–B–E–D–C–F. Mỗi ký hiệu chỉ một đoạn, không có đoạn nào mất hoặc lặp.',
 ['Dạng thay đổi đơn giản nhất phù hợp?','Đọc đoạn C–D–E theo chiều ngược.','Đảo đoạn','Ba đoạn liên tiếp xuất hiện theo thứ tự ngược.','Mất đoạn','Mọi ký hiệu gốc đều còn đúng một lần.'],
 ['Tổng lượng DNA có bắt buộc đổi không?','Phân biệt số bản sao với thứ tự.','Không','Trong mô hình cân bằng này, các đoạn được sắp lại mà không thêm bớt.','Có, vì E đã di chuyển','Thay đổi vị trí không nhất thiết thay đổi chiều dài phân tử.'],
 ['Có thể nói chắc mọi gene vẫn hoạt động bình thường?','Xét điểm gãy và môi trường điều hòa.','Không','Một điểm gãy có thể cắt qua gene hoặc thay đổi quan hệ với vùng điều hòa.','Có, vì không mất DNA','Bảo toàn số lượng không bảo đảm giữ nguyên bối cảnh gene.']);
 row('D12',0,'Cây của một gene khác cây của nhóm loài','Cây suy ra từ nhiều gene lõi ghép A gần B. Một cây dựng riêng từ gene G lại ghép A gần C. Cả hai là sơ đồ giả định, chưa có số đo hỗ trợ từng nhánh.',
 ['Kết luận nào sát dữ kiện nhất?','Phân biệt quan sát với nguyên nhân.','Hai cây không nhất quán ở vị trí A','Đây là điều đọc trực tiếp được từ hai sơ đồ.','Đã biết hướng truyền của gene G','Hai cấu trúc cây không đủ để gán chiều truyền.'],
 ['Giả thuyết nào có thể giải thích sự khác biệt?','Một gene có thể có lịch sử khác các gene lõi.','Chuyển gene ngang là một khả năng','Đây là một trong nhiều giải thích, bên cạnh sai số suy cây hoặc chọn nhầm bản sao tương đồng.','Bắt buộc mọi gene phải có lịch sử giống nhau','Các gene có thể có lịch sử tiến hóa khác nhau.'],
 ['Nếu nhánh riêng của G có độ hỗ trợ rất thấp, nên diễn đạt thế nào?','Độ chắc chắn của kết luận phụ thuộc dữ kiện đầu vào.','Mâu thuẫn còn chưa chắc chắn','Cần thận trọng khi dùng một nhánh kém ổn định để suy ra sự kiện tiến hóa.','Có bằng chứng quyết định cho một lần truyền','Độ hỗ trợ thấp không đủ để chốt sự kiện cụ thể.']);
 const prior=window.makeCases.D;
 window.makeCases.D=seed=>[...prior(seed),...cases].sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}));
})();

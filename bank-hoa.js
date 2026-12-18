// Ngân hàng câu hỏi ôn thi tốt nghiệp THPT môn Hóa học (GDPT 2018, trọng tâm lớp 12 KNTT) — edulabvn
// Cấu trúc: mcq [chủ đề, mức độ, câu hỏi, [A,B,C,D], chỉ số đáp án đúng (0-3), giải thích]
//           tf  [chủ đề, câu dẫn, [[ý, đúng/sai, giải thích] x4]]
//           short [chủ đề, mức độ, câu hỏi, đáp án (chuỗi), giải thích]
// Thể tích khí ở điều kiện chuẩn (đkc): 24,79 L/mol. Hằng số Faraday F = 96500 C/mol.
window.BANK_HOA = {
mcq: [
// ===== Este – Lipit (6) =====
["Este – Lipit","NB","Este etyl axetat có công thức cấu tạo là",["CH₃COOC₂H₅","C₂H₅COOCH₃","CH₃COOCH₃","HCOOC₂H₅"],0,"Etyl axetat là este của axit axetic CH₃COOH với etanol C₂H₅OH nên có công thức CH₃COOC₂H₅."],
["Este – Lipit","NB","Chất béo là trieste của glixerol với",["axit axetic","axit béo","axit clohidric","axit aminoaxetic"],1,"Chất béo (triglixerit) là trieste của glixerol với các axit béo (axit monocacboxylic mạch dài, thường có số C chẵn)."],
["Este – Lipit","TH","Thủy phân vinyl axetat CH₃COOCH=CH₂ trong dung dịch NaOH, đun nóng thu được sản phẩm hữu cơ gồm",["CH₃COONa và CH₃CH₂OH","CH₃COOH và CH₃CHO","CH₃COONa và CH₃CHO","CH₃COONa và CH₂=CHOH"],2,"Thủy phân cho CH₃COONa và CH₂=CHOH; enol CH₂=CHOH không bền, chuyển hóa thành anđehit axetic CH₃CHO."],
["Este – Lipit","TH","Số đồng phân este ứng với công thức phân tử C₄H₈O₂ là",["2","3","5","4"],3,"Bốn este: HCOOCH₂CH₂CH₃, HCOOCH(CH₃)₂, CH₃COOC₂H₅ và C₂H₅COOCH₃."],
["Este – Lipit","VD","Xà phòng hóa hoàn toàn 7,4 gam metyl axetat bằng dung dịch NaOH vừa đủ. Khối lượng NaOH đã phản ứng là",["2,0 gam","4,0 gam","8,0 gam","0,4 gam"],1,"Metyl axetat CH₃COOCH₃ có M = 74 g/mol nên 7,4 gam là 0,1 mol; phản ứng với 0,1 mol NaOH, tức 0,1 × 40 = 4,0 gam."],
["Este – Lipit","VD","Xà phòng hóa hoàn toàn 884 gam triolein (C₅₇H₁₀₄O₆, M = 884 g/mol) cần vừa đủ số mol NaOH là",["1 mol","2 mol","3 mol","6 mol"],2,"884 gam triolein là 1 mol; mỗi phân tử triglixerit phản ứng với 3 phân tử NaOH nên cần 3 mol NaOH."],

// ===== Carbohydrate (6) =====
["Carbohydrate","NB","Glucozơ có công thức phân tử là",["C₆H₁₂O₆","C₁₂H₂₂O₁₁","(C₆H₁₀O₅)ₙ","C₆H₁₀O₅"],0,"Glucozơ là monosaccarit C₆H₁₂O₆; C₁₂H₂₂O₁₁ là saccarozơ, (C₆H₁₀O₅)ₙ là tinh bột/xenlulozơ."],
["Carbohydrate","NB","Chất nào sau đây là polisaccarit?",["Glucozơ","Saccarozơ","Fructozơ","Tinh bột"],3,"Tinh bột là polisaccarit gồm nhiều gốc α-glucozơ; glucozơ, fructozơ là monosaccarit, saccarozơ là đisaccarit."],
["Carbohydrate","TH","Thuốc thử nào sau đây dùng để phân biệt glucozơ với fructozơ?",["Nước brom","Dung dịch AgNO₃ trong NH₃","Dung dịch NaOH","Quỳ tím"],0,"Glucozơ có nhóm anđehit nên làm mất màu nước brom; fructozơ (xeton) không làm mất màu nước brom. Cả hai đều tráng bạc trong môi trường kiềm."],
["Carbohydrate","TH","Phát biểu nào sau đây về saccarozơ là đúng?",["Saccarozơ tráng bạc được ngay","Saccarozơ làm mất màu nước brom","Saccarozơ là monosaccarit","Thủy phân saccarozơ thu được glucozơ và fructozơ"],3,"Saccarozơ là đisaccarit, không có nhóm anđehit tự do nên không tráng bạc, không làm mất màu nước brom; thủy phân cho glucozơ và fructozơ."],
["Carbohydrate","VD","Cho 36 gam glucozơ phản ứng hoàn toàn với lượng dư dung dịch AgNO₃ trong NH₃, đun nóng. Khối lượng Ag thu được là",["21,6 gam","10,8 gam","43,2 gam","86,4 gam"],2,"36 gam glucozơ là 0,2 mol; 1 mol glucozơ tạo 2 mol Ag nên thu 0,4 mol Ag, tức 0,4 × 108 = 43,2 gam."],
["Carbohydrate","VD","Thủy phân hoàn toàn 16,2 gam tinh bột (coi như (C₆H₁₀O₅)ₙ) với hiệu suất 100%, khối lượng glucozơ thu được là",["16,2 gam","18,0 gam","32,4 gam","9,0 gam"],1,"Mỗi mắt xích C₆H₁₀O₅ (162 g/mol) thủy phân cho 1 phân tử glucozơ (180 g/mol): 16,2 gam tinh bột cho 16,2/162 × 180 = 18,0 gam glucozơ."],

// ===== Amine – Amino acid – Protein (6) =====
["Amine – Amino acid – Protein","NB","Anilin có công thức cấu tạo là",["C₆H₅NH₂","C₆H₅OH","C₆H₅CH₃","CH₃NH₂"],0,"Anilin là amin thơm bậc một C₆H₅NH₂ (nhóm –NH₂ gắn trực tiếp vào vòng benzen)."],
["Amine – Amino acid – Protein","NB","Phân tử amino acid chứa đồng thời các nhóm chức",["–NH₂ và –COOH","–OH và –CHO","–NH₂ và –CHO","–COOH và –COO–"],0,"Amino acid là hợp chất hữu cơ tạp chức chứa nhóm amino –NH₂ và nhóm cacboxyl –COOH."],
["Amine – Amino acid – Protein","TH","Thứ tự tăng dần tính bazơ của các chất trong dung dịch nước là",["anilin < amoniac < metylamin < đimetylamin","đimetylamin < metylamin < amoniac < anilin","amoniac < anilin < metylamin < đimetylamin","anilin < metylamin < amoniac < đimetylamin"],0,"Nhóm ankyl đẩy electron làm tăng tính bazơ, vòng phenyl hút electron làm anilin yếu nhất: anilin < NH₃ < CH₃NH₂ < (CH₃)₂NH."],
["Amine – Amino acid – Protein","TH","Phản ứng màu biuret (dung dịch CuSO₄ trong môi trường kiềm cho màu tím) dùng để nhận biết",["glucozơ","protein","anilin","glixerol"],1,"Protein (có từ hai liên kết peptit trở lên) phản ứng với Cu(OH)₂ trong môi trường kiềm cho màu tím đặc trưng (phản ứng biuret)."],
["Amine – Amino acid – Protein","VD","Cho 18,6 gam anilin phản ứng với lượng dư nước brom, thu được kết tủa trắng 2,4,6-tribromanilin. Khối lượng kết tủa là",["33 gam","49,5 gam","99 gam","66 gam"],3,"18,6 gam anilin (M = 93) là 0,2 mol, tạo 0,2 mol C₆H₂Br₃NH₂ (M = 330), tức 0,2 × 330 = 66 gam."],
["Amine – Amino acid – Protein","VD","Đipeptit Gly–Ala (tạo từ glyxin M = 75 g/mol và alanin M = 89 g/mol) có phân tử khối là",["164","146","132","155"],1,"Ngưng tụ hai amino acid giải phóng một phân tử nước: M = 75 + 89 − 18 = 146 g/mol."],

// ===== Polime (4) =====
["Polime","NB","Polietilen (PE) được điều chế bằng phản ứng trùng hợp chất nào sau đây?",["CH₂=CH₂","CH₂=CHCl","CH₂=CH–CH₃","C₆H₅CH=CH₂"],0,"PE là sản phẩm trùng hợp etilen CH₂=CH₂; các chất còn lại lần lượt cho PVC, PP và PS."],
["Polime","NB","Polime nào sau đây được điều chế bằng phản ứng trùng ngưng?",["Polietilen","Poli(vinyl clorua)","Nilon-6,6","Polistiren"],2,"Nilon-6,6 tạo thành do trùng ngưng hexametylenđiamin với axit ađipic (giải phóng nước); PE, PVC, PS đều do trùng hợp."],
["Polime","TH","Chất nào sau đây là polime tổng hợp?",["Xenlulozơ","Protein","Cao su thiên nhiên","Poli(vinyl clorua)"],3,"PVC là polime tổng hợp; xenlulozơ, protein và cao su thiên nhiên là polime thiên nhiên."],
["Polime","VD","Một mẫu polietilen có phân tử khối trung bình 28 000. Hệ số trùng hợp trung bình của mẫu này là",["500","1000","2000","280"],1,"Mắt xích –CH₂–CH₂– có khối lượng 28 nên hệ số trùng hợp n = 28 000/28 = 1000."],

// ===== Pin điện – Điện phân (5) =====
["Pin điện – Điện phân","NB","Trong pin điện hóa và trong bình điện phân, quá trình oxi hóa luôn xảy ra ở",["catot","cầu muối","cả hai điện cực","anot"],3,"Anot là cực xảy ra quá trình oxi hóa (chất nhường electron), catot là cực xảy ra quá trình khử."],
["Pin điện – Điện phân","NB","Trong pin điện hóa Zn–Cu (pin Đanien), điện cực Zn đóng vai trò",["catot, nơi Zn²⁺ bị khử","anot, nơi Zn bị oxi hóa","catot, nơi Cu bị oxi hóa","anot, nơi Cu²⁺ bị khử"],1,"Zn có thế điện cực chuẩn nhỏ hơn Cu nên Zn là anot, bị oxi hóa: Zn → Zn²⁺ + 2e⁻; Cu là catot, Cu²⁺ bị khử thành Cu."],
["Pin điện – Điện phân","TH","Điện phân dung dịch CuSO₄ với điện cực trơ. Nhận xét nào sau đây đúng?",["Ở catot thu được khí O₂","Dung dịch sau điện phân có pH tăng","Ở anot thu được khí O₂ và dung dịch tạo thành chứa H₂SO₄","Ở anot Cu bị hòa tan"],2,"Catot: Cu²⁺ + 2e⁻ → Cu. Anot: 2H₂O → O₂ + 4H⁺ + 4e⁻ nên dung dịch chứa H₂SO₄, pH giảm."],
["Pin điện – Điện phân","TH","Điện phân dung dịch NaCl bão hòa có màng ngăn xốp, điện cực trơ, thu được các sản phẩm",["Na, Cl₂ và H₂","NaClO và H₂","NaOH và O₂","NaOH, Cl₂ và H₂"],3,"Catot: nước bị khử cho H₂ và OH⁻ (tạo NaOH); anot: Cl⁻ bị oxi hóa cho Cl₂. Màng ngăn tránh Cl₂ phản ứng với NaOH."],
["Pin điện – Điện phân","VD","Điện phân dung dịch CuSO₄ (điện cực trơ) với cường độ dòng điện 2 A trong 9650 giây. Khối lượng Cu bám ở catot là (F = 96500 C/mol)",["3,2 gam","12,8 gam","6,4 gam","0,64 gam"],2,"Số mol electron = I.t/F = 2 × 9650/96500 = 0,2 mol; Cu²⁺ + 2e⁻ → Cu nên n(Cu) = 0,1 mol, khối lượng 0,1 × 64 = 6,4 gam."],

// ===== Kim loại (5) =====
["Kim loại","NB","Kim loại nào sau đây không phản ứng với dung dịch HCl loãng giải phóng khí H₂?",["Zn","Fe","Cu","Mg"],2,"Cu đứng sau hiđro trong dãy hoạt động hóa học nên không khử được H⁺ thành H₂; Zn, Fe, Mg đều phản ứng."],
["Kim loại","NB","Nhôm phản ứng được với dung dịch NaOH vì",["nhôm là kim loại kiềm","oxit và hiđroxit của nhôm có tính lưỡng tính","nhôm tan trong nước","nhôm có tính oxi hóa mạnh"],1,"Al₂O₃ và Al(OH)₃ lưỡng tính, tan trong kiềm; Al khử nước trong môi trường kiềm tạo Na[Al(OH)₄] và H₂."],
["Kim loại","TH","Nước cứng tạm thời chứa các ion Ca²⁺, Mg²⁺ và HCO₃⁻. Cách nào sau đây làm mềm được nước cứng tạm thời?",["Đun sôi nước","Thêm dung dịch HCl","Thêm dung dịch NaCl","Lọc qua cát"],0,"Đun sôi phân hủy muối hiđrocacbonat: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O, loại bỏ Ca²⁺ khỏi nước."],
["Kim loại","TH","Để bảo vệ vỏ tàu biển bằng thép khỏi ăn mòn điện hóa, người ta gắn vào vỏ tàu các khối kim loại nào sau đây?",["Cu","Ag","Zn","Sn"],2,"Zn hoạt động mạnh hơn Fe nên bị ăn mòn trước (anot hi sinh), bảo vệ thép; Cu, Ag, Sn yếu hơn Fe nên không dùng được."],
["Kim loại","VD","Hòa tan hoàn toàn 5,4 gam Al trong dung dịch HCl dư. Thể tích khí H₂ thu được ở điều kiện chuẩn (24,79 L/mol) là",["4,958 lít","7,437 lít","2,479 lít","9,916 lít"],1,"5,4 gam Al là 0,2 mol; 2Al + 6HCl → 2AlCl₃ + 3H₂ nên n(H₂) = 0,3 mol, thể tích 0,3 × 24,79 = 7,437 lít."],

// ===== Hóa học môi trường (4) =====
["Hóa học môi trường","NB","Mưa axit chủ yếu do các khí nào sau đây gây ra?",["SO₂ và các oxit của nitơ (NOₓ)","CO₂ và CH₄","O₂ và N₂","H₂ và He"],0,"SO₂ và NOₓ hòa tan trong nước mưa tạo axit sunfuric, axit nitric làm pH nước mưa giảm xuống dưới 5,6."],
["Hóa học môi trường","NB","Khí nào sau đây là khí nhà kính?",["N₂","O₂","CH₄","Ar"],2,"CH₄ (cùng CO₂, N₂O...) hấp thụ bức xạ hồng ngoại, gây hiệu ứng nhà kính; N₂, O₂, Ar không phải khí nhà kính."],
["Hóa học môi trường","TH","Hiện tượng phú dưỡng (tảo phát triển mạnh, cá chết do thiếu oxi) ở ao hồ chủ yếu do dư thừa các nguyên tố",["Ca và Mg","Na và K","Fe và Cu","N và P"],3,"Phân bón chứa nitơ và photpho rửa trôi xuống ao hồ làm tảo bùng phát; khi tảo chết, phân hủy tiêu thụ oxi hòa tan gây chết cá."],
["Hóa học môi trường","TH","Khí thải chứa SO₂ được xử lí bằng cách cho qua dung dịch nước vôi trong vì",["SO₂ tan tốt trong nước","Ca(OH)₂ oxi hóa SO₂ thành SO₃","SO₂ phản ứng với Ca(OH)₂ tạo muối sunfit kết tủa","SO₂ bị Ca(OH)₂ khử thành S"],2,"SO₂ là oxit axit, phản ứng với bazơ Ca(OH)₂: SO₂ + Ca(OH)₂ → CaSO₃↓ + H₂O, qua đó loại bỏ SO₂ khỏi khí thải."]
],

tf: [
["Este – Lipit","Xét các phát biểu sau về este và chất béo:",[
["Thủy phân etyl axetat trong môi trường axit là phản ứng thuận nghịch.",true,"Thủy phân este trong axit là phản ứng thuận nghịch; trong kiềm (xà phòng hóa) là phản ứng một chiều."],
["Xà phòng là muối natri hoặc kali của axit béo.",true,"Xà phòng hóa chất béo bằng NaOH/KOH thu được glixerol và muối của axit béo, chính là xà phòng."],
["Triolein không làm mất màu nước brom.",false,"Triolein chứa gốc axit oleic có liên kết đôi C=C nên làm mất màu nước brom."],
["Este thường nhẹ hơn nước và ít tan trong nước.",true,"Este có khối lượng riêng nhỏ hơn nước và ít tan trong nước do không tạo liên kết hiđro với nước như ancol/axit."]]],

["Carbohydrate","Xét các phát biểu sau về carbohydrate:",[
["Glucozơ có nhóm anđehit trong dạng mạch hở nên có phản ứng tráng bạc.",true,"Dạng mạch hở của glucozơ chứa nhóm –CHO, bị oxi hóa bởi thuốc thử Tollens tạo Ag."],
["Saccarozơ có phản ứng tráng bạc.",false,"Saccarozơ không có nhóm anđehit tự do nên không tráng bạc; chỉ sản phẩm thủy phân của nó mới tráng bạc."],
["Tinh bột tạo màu xanh tím với dung dịch iot.",true,"Amilozơ xoắn giữ phân tử iot bên trong tạo phức màu xanh tím, dùng nhận biết tinh bột."],
["Thủy phân hoàn toàn xenlulozơ thu được fructozơ.",false,"Xenlulozơ gồm các gốc β-glucozơ nên thủy phân cho glucozơ, không phải fructozơ."]]],

["Amine – Amino acid – Protein","Xét các phát biểu sau về amin, amino acid và protein:",[
["Anilin là bazơ yếu, không làm đổi màu quỳ tím.",true,"Tính bazơ của anilin rất yếu do ảnh hưởng của vòng benzen, dung dịch không làm quỳ tím hóa xanh."],
["Anilin tan tốt trong nước.",false,"Anilin ít tan trong nước lạnh; nó tan tốt trong dung dịch axit do tạo muối anilinium."],
["Glyxin có tính lưỡng tính, phản ứng được cả với HCl và NaOH.",true,"Glyxin chứa nhóm –NH₂ (tính bazơ) và –COOH (tính axit) nên phản ứng được với cả axit và bazơ."],
["Protein bị đông tụ khi đun nóng hoặc gặp axit, bazơ, muối kim loại nặng.",true,"Đó là hiện tượng biến tính protein: cấu trúc không gian bị phá vỡ, protein mất hoạt tính sinh học."]]],

["Polime","Xét các phát biểu sau về polime:",[
["Polietilen được điều chế bằng phản ứng trùng hợp etilen.",true,"nCH₂=CH₂ → (–CH₂–CH₂–)ₙ, phản ứng trùng hợp mở liên kết đôi."],
["Nilon-6,6 thuộc loại polime trùng hợp.",false,"Nilon-6,6 là polime trùng ngưng từ hexametylenđiamin và axit ađipic, có giải phóng nước."],
["Poli(vinyl clorua) chứa nguyên tố clo trong phân tử.",true,"Mắt xích PVC là –CH₂–CHCl–, chứa clo (khoảng 56,8% khối lượng)."],
["Cao su lưu hóa có tính đàn hồi và độ bền cao hơn cao su thường nhờ các cầu nối đisunfua giữa các mạch.",true,"Lưu huỳnh tạo cầu nối –S–S– giữa các mạch poliisopren, giúp cao su bền và đàn hồi hơn."]]],

["Pin điện – Điện phân","Xét pin điện hóa Zn–Cu với E°(Zn²⁺/Zn) = −0,76 V và E°(Cu²⁺/Cu) = +0,34 V:",[
["Suất điện động chuẩn của pin là 1,10 V.",true,"E°pin = E°catot − E°anot = 0,34 − (−0,76) = 1,10 V."],
["Ở anot xảy ra quá trình oxi hóa Zn thành Zn²⁺.",true,"Zn là anot: Zn → Zn²⁺ + 2e⁻."],
["Electron di chuyển qua dây dẫn từ cực Cu sang cực Zn.",false,"Electron đi từ cực âm (Zn, anot) sang cực dương (Cu, catot) qua mạch ngoài."],
["Khối lượng điện cực Zn giảm dần, khối lượng điện cực Cu tăng dần khi pin hoạt động.",true,"Zn tan ra thành Zn²⁺ còn Cu²⁺ kết tủa thành Cu bám lên điện cực Cu."]]],

["Kim loại – Môi trường","Xét các phát biểu sau về kim loại và hóa học môi trường:",[
["Nhôm bị thụ động hóa trong dung dịch HNO₃ đặc, nguội.",true,"HNO₃ đặc nguội tạo màng oxit bền vững trên bề mặt Al (và Fe, Cr), ngăn phản ứng tiếp diễn."],
["Sắt bị ăn mòn nhanh hơn trong không khí ẩm có chứa muối ăn.",true,"Hơi nước và chất điện li (NaCl) tạo điều kiện cho ăn mòn điện hóa, làm sắt gỉ nhanh hơn."],
["Nước mưa có pH nhỏ hơn 5,6 được coi là mưa axit.",true,"Nước mưa tự nhiên có pH khoảng 5,6 do hòa tan CO₂; pH thấp hơn là mưa axit do SO₂, NOₓ."],
["Đốt cháy hoàn toàn nhiên liệu hóa thạch không phát thải khí nhà kính.",false,"Đốt nhiên liệu hóa thạch tạo CO₂, là khí nhà kính chính gây biến đổi khí hậu."]]]
],

short: [
["Este – Lipit","VD","Xà phòng hóa hoàn toàn 89 gam tristearin (C₅₇H₁₁₀O₆, M = 890 g/mol) cần vừa đủ bao nhiêu mol NaOH? (Đáp án ghi số mol, dùng dấu phẩy thập phân)","0,3","89 gam tristearin là 0,1 mol; mỗi phân tử triglixerit cần 3 mol NaOH nên cần 0,3 mol NaOH."],
["Este – Lipit","TH","Thủy phân hoàn toàn 8,8 gam etyl axetat (M = 88 g/mol) trong môi trường axit, thu được bao nhiêu gam axit axetic? (hiệu suất 100%)","6,0","8,8 gam etyl axetat là 0,1 mol, thủy phân cho 0,1 mol CH₃COOH, tức 0,1 × 60 = 6,0 gam."],
["Carbohydrate","VD","Lên men hoàn toàn 90 gam glucozơ (hiệu suất 100%) thu được bao nhiêu gam etanol?","46","90 gam glucozơ là 0,5 mol; C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ nên thu 1,0 mol etanol, tức 46 gam."],
["Carbohydrate","TH","Thủy phân hoàn toàn 81 gam tinh bột (coi như (C₆H₁₀O₅)ₙ, hiệu suất 100%) thu được tối đa bao nhiêu gam glucozơ?","90","81 gam tinh bột tương ứng 0,5 mol mắt xích C₆H₁₀O₅, cho 0,5 mol glucozơ, tức 0,5 × 180 = 90 gam."],
["Amine – Amino acid – Protein","VD","Cho 9,3 gam anilin phản ứng với lượng dư nước brom. Số mol Br₂ đã phản ứng là bao nhiêu? (dùng dấu phẩy thập phân)","0,3","9,3 gam anilin là 0,1 mol; mỗi phân tử anilin thế 3 nguyên tử H bằng 3 nguyên tử Br nên cần 0,3 mol Br₂."],
["Amine – Amino acid – Protein","TH","Đipeptit Gly–Gly (từ hai phân tử glyxin, M = 75 g/mol) có phân tử khối bằng bao nhiêu?","132","Ngưng tụ hai glyxin giải phóng một phân tử nước: M = 75 × 2 − 18 = 132 g/mol."],
["Polime","TH","Một mẫu polietilen có phân tử khối trung bình 56 000. Hệ số trùng hợp trung bình của mẫu là bao nhiêu?","2000","Mắt xích –CH₂–CH₂– có khối lượng 28 nên n = 56 000/28 = 2000."],
["Pin điện – Điện phân","VD","Điện phân dung dịch CuSO₄ (điện cực trơ) với dòng điện 5 A trong 3860 giây. Khối lượng Cu thu được ở catot là bao nhiêu gam? (F = 96500 C/mol, dùng dấu phẩy thập phân)","6,4","Số mol electron = 5 × 3860/96500 = 0,2 mol; n(Cu) = 0,1 mol nên khối lượng Cu là 0,1 × 64 = 6,4 gam."],
["Pin điện – Điện phân","TH","Điện phân hoàn toàn dung dịch chứa 11,7 gam NaCl có màng ngăn (điện cực trơ). Khối lượng NaOH tạo thành là bao nhiêu gam? (dùng dấu phẩy thập phân)","8,0","11,7 gam NaCl là 0,2 mol; 2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂ nên tạo 0,2 mol NaOH, tức 0,2 × 40 = 8,0 gam."],
["Kim loại","VD","Điện phân nóng chảy hoàn toàn 20,4 gam Al₂O₃ thu được bao nhiêu gam Al? (hiệu suất 100%, dùng dấu phẩy thập phân)","10,8","20,4 gam Al₂O₃ là 0,2 mol, tạo 0,4 mol Al, tức 0,4 × 27 = 10,8 gam."],
["Kim loại","TH","Khử hoàn toàn 32 gam Fe₂O₃ bằng CO dư ở nhiệt độ cao thu được bao nhiêu gam Fe? (dùng dấu phẩy thập phân)","22,4","32 gam Fe₂O₃ là 0,2 mol, tạo 0,4 mol Fe, tức 0,4 × 56 = 22,4 gam."],
["Hóa học môi trường","TH","Nung hoàn toàn 25 gam CaCO₃ thu được bao nhiêu gam khí CO₂? (dùng dấu phẩy thập phân)","11,0","25 gam CaCO₃ là 0,25 mol; CaCO₃ → CaO + CO₂ nên thu 0,25 mol CO₂, tức 0,25 × 44 = 11,0 gam."]
]
};

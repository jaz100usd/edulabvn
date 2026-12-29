# KE-HOACH — Bộ Bài Giảng Tương Tác (Toán / Lý / Hóa / Tin)

Dự án tự dựng lấy cảm hứng EduLab (KHÔNG dùng code EduLab — repo bị gắn cờ rủi ro, user lệnh bỏ 12/12/2026).
Lịch tự động hoàn thiện: cron hằng ngày ~20:00 (tracked item goal_75504891a116) đọc file này mỗi lượt,
làm module chưa xong tiếp theo theo thứ tự, kiểm chứng đáp số độc lập, cập nhật trạng thái tại đây,
đẩy bản mới lên Vercel và báo user. Mỗi module: tiếng Việt, nền sáng xanh dương/teal, thuật ngữ SGK KNTT,
đáp số kiểm chứng SymPy/script riêng, kiểm tra không lỗi JS + chụp màn hình + tương tác chạy thật.

Trạng thái: [x] xong · [ ] chưa làm · [~] đang làm

## Toán
- [x] Hình học không gian 3D (hình chóp, góc SC với đáy) — hinh-khong-gian.html (đợt đầu 12/12/2026)
- [x] Hình học giải tích: elip + đường thẳng, thanh trượt tham số — elip.html (đợt đầu)
- [x] Hàm số & đồ thị: khảo sát hàm bậc ba/bậc bốn, thanh trượt hệ số, tiếp tuyến — ham-so.html (16/12/2026, cực trị/khoảng đơn điệu/tiếp tuyến tự tính, kiểm chứng SymPy, kiểm tra nhanh 2 câu)
- [x] Lượng giác: đường tròn lượng giác tương tác — luong-giac.html (16/12/2026, sin/cos/tan + đồ thị đồng bộ, giá trị góc đặc biệt đúng, kiểm chứng SymPy)
- [x] Xác suất – thống kê: mô phỏng gieo xúc xắc/đồng xu, biểu đồ tần suất — xac-suat.html (17/12/2026, gieo tới 1 000 lần/lượt bấm, tần suất vs lí thuyết 1/6–1/2, kì vọng/phương sai kiểm chứng Python phân số, kiểm tra nhanh 2 câu)
- [ ] Video bài giảng Toán (lời giảng CIT Ngọc Huyền + phụ đề)

## Vật lí
- [x] Video bài giảng ném ngang (Canvas + lời giảng CIT + phụ đề) — video-nem-ngang.html (đợt đầu)
- [x] Dao động điều hòa & con lắc đơn tương tác (thanh trượt biên độ/chu kì) — dao-dong.html (17/12/2026, thanh trượt l/θ₀/g gồm Mặt Trăng–sao Mộc, đồ thị s–t/v–t đồng bộ, T/ω/vmax kiểm chứng SymPy, kiểm tra nhanh 2 câu)
- [x] Mạch điện một chiều: định luật Ôm, ghép điện trở, đo hiệu điện thế/cường độ — mach-dien.html (18/12/2026, nối tiếp/song song, thanh trượt U/R₁/R₂, dòng điện chạy theo I, ampe kế/vôn kế, kiểm chứng SymPy, kiểm tra nhanh 2 câu)
- [x] Quang học: thấu kính hội tụ/phân kì, dựng ảnh tương tác — quang-hoc.html (18/12/2026, 3 tia đặc biệt, ảnh thật/ảo/vô cực, d′/k kiểm chứng SymPy, kiểm tra nhanh 2 câu)
- [ ] Định luật II Newton: lực – khối lượng – gia tốc mô phỏng

## Hóa học
- [x] Điện phân nước cấp độ phân tử 3D — dien-phan.html (đợt đầu)
- [ ] Đốt cháy metan / phản ứng oxi hóa – khử cấp độ phân tử
- [ ] Bảng tuần hoàn tương tác (tính chất, cấu hình electron)
- [ ] Cân bằng phương trình hóa học: luyện tập có chấm đúng/sai
- [ ] Dung dịch & pH: mô phỏng pha loãng axit/bazơ, giấy quỳ đổi màu

## Tin học
- [x] SQL truy vấn chạy thật trên dữ liệu mẫu (SQLite trong trình duyệt) — sql.html (đợt đầu)
- [x] Phần cứng máy tính tương tác: sơ đồ khối CPU/RAM/ổ cứng, bấm xem chức năng từng linh kiện — phan-cung.html (13/12/2026, kèm so sánh SSD/HDD + kiểm tra nhanh)
- [x] Thuật toán sắp xếp (nổi bọt/chọn/chèn) chạy từng bước có hình minh họa — sap-xep.html (13/12/2026, đếm so sánh/hoán đổi, kiểm chứng Python + fuzz 200×3)
- [x] Thuật toán tìm kiếm (tuần tự/nhị phân) tương tác — tim-kiem.html (14/12/2026, đếm so sánh, fuzz Python 500)
- [x] Mạng máy tính: mô hình client–server, gói tin đi qua router — mang-may-tinh.html (14/12/2026, mô phỏng DNS→HTTP 8 bước, kiểm tra nhanh 2 câu)
- [x] HTML/CSS: sân chơi viết code xem kết quả trực tiếp — html-css.html (15/12/2026, 3 ví dụ mẫu + 3 bài tập chấm tự động kiểm tra DOM/CSS)
- [x] Python cơ bản: chạy code Python trong trình duyệt (Pyodide CDN), bài tập có chấm — python-co-ban.html (15/12/2026, 4 ví dụ + 3 bài tập chấm stdout, chặn in thẳng đáp số; đáp án đối chiếu Python local)

## Hạ tầng / chung
- [x] Trang chủ trưng bày 4 môn — index.html (đợt đầu)
- [ ] Khuôn sinh bài mới từ đề bài thật của user (nhận đề → trang bài giảng theo mẫu)
- [x] Xuất MP4 video ném ngang (ffmpeg, khung hình theo đoạn + lời giảng) — video-nem-ngang.mp4; bản hoạt hình chuyển động đầy đủ để lịch tối nâng cấp
- [x] Nội bộ hóa thư viện (Three.js/KaTeX/sql.js trong lib/, kèm LICENSE) — chạy offline

## Sách giáo khoa thành khóa học hoạt hình (kiểu Papermorph — tự dựng lại nếu rà soát an toàn không sạch)
- [x] Mẫu đợt đầu (TỰ DỰNG LẠI — Papermorph bị gắn cờ rủi ro thực thi khi rà soát 12/12, không dùng code của họ): 1 bài SGK thành bài học hoạt hình thuyết minh CIT + hình động + câu hỏi kiểm tra nhanh trong bài (trình phát: phát/tạm dừng, tua, phụ đề, tốc độ, lưu tiến độ)
- [ ] Sách tranh truyện cổ tích rối giấy lồng tiếng
- [ ] Phim tài liệu thuyết minh từ sách/ý tưởng
- [ ] Video dọc ngắn (9:16) từ bài học
- [ ] Bản đồ tương tác (địa lí/lịch sử)
- [ ] Xuất MP4 1080p + phụ đề rời (.srt)
- [ ] Đóng gói SCORM cho LMS nếu khả thi

## Hai dạng sản phẩm chuẩn cho MỌI môn (user chốt 12/12/2026)
1. **Video khởi động 2–4 phút**: tình huống hoạt hình mở đầu bài + câu hỏi nhanh trong video (dừng hỏi, học sinh trả lời rồi xem tiếp).
2. **Đoạn thao tác/mô phỏng từng bước có thuyết minh**: Tin (truy vấn SQL, lắp phần cứng, viết HTML), Toán (dựng hình), Vật lí (lắp mạch/thí nghiệm), Hóa (thao tác thí nghiệm an toàn).
- Giới hạn ghi rõ: thao tác phần mềm thật cần quay màn hình thật kết hợp lồng tiếng/phụ đề, mô phỏng không thay thế hoàn toàn.

## Bổ sung dần khối 10–11–12 (user chốt 18/12/2026)
Trang chủ lọc hai chiều môn × khối (hash #toan-10, #ly-12, #hoa, #tin...), đếm tự động.
Đợt 1 (18/12/2026, bài trọng tâm, chạy thật trên điện thoại, không thư viện ngoài):
- [x] Toán 10: Hàm số bậc hai & parabol — parabol.html
- [x] Toán 12: Nguyên hàm & tích phân (tổng hình chữ nhật) — tich-phan.html
- [x] Vật lí 10: Định luật II Newton + ma sát — newton.html
- [x] Vật lí 12: Khí lí tưởng, đẳng nhiệt/đẳng áp/đẳng tích — khi-li-tuong.html
- [x] Hóa 10: Bảng tuần hoàn 36 nguyên tố + cấu hình electron — bang-tuan-hoan.html
- [x] Hóa 11: Cân bằng hóa học N₂+3H₂⇌2NH₃, Le Chatelier — can-bang-hoa.html
- [x] Hóa 12: pH axit/bazơ mạnh–yếu, giấy quỳ — ph.html
- [x] Tin 10: Hệ nhị phân 8 bit → thập phân/hex/ASCII — nhi-phan.html
- [x] Tin 12: AI phân loại k-NN — ai-knn.html
Đợt tiếp theo (ưu tiên theo SGK KNTT, mỗi đợt vài bài trọng tâm/môn/khối):
- [ ] Toán 10: vectơ, hệ thức lượng tam giác, bất phương trình bậc hai; Toán 11: dãy số/cấp số, giới hạn, đạo hàm; Toán 12: ứng dụng đạo hàm, hình học Oxyz, xác suất có điều kiện
- [ ] Lý 10: chuyển động thẳng biến đổi đều, mômen lực; Lý 11: sóng, điện trường, dòng điện không đổi; Lý 12: vật lí nhiệt, từ trường, hạt nhân
- [ ] Hóa 10: liên kết hóa học, phản ứng oxi hóa–khử; Hóa 11: pH/axit–bazơ (đã có bản 12), hiđrocacbon; Hóa 12: este–lipit, amin–amino acid, polime, điện phân/pin
- [ ] Tin 10: thuật toán & Python nâng cao; Tin 11: MySQL (đã xong 14 bài), thuật toán; Tin 12: mạng & thiết bị mạng, thiết kế web nâng cao, AI/học máy tiếp
- [x] Ôn thi tốt nghiệp 4 môn Toán/Lý/Hóa/Tin — on-thi.html + bank-*.js (18/12/2026, mỗi môn 36 MCQ + 6 đúng/sai + 12 trả lời ngắn, ma trận chủ đề×NB/TH/VD, thi thử cấu trúc 2025 tính giờ chấm kèm giải thích, live edulabvn.vercel.app/on-thi.html)
- Gói bàn giao Claude: ~/workspace/your_files/EDULABVN-ma-nguon-gui-Claude-18-12.zip + PROMPT-CLAUDE-EDULABVN-4-MON-10-12.md (tranh thủ trước hạn gói 22/12/2026; chưa lái Claude trên laptop vì chưa có xác nhận thầy nhường màn hình)

Đợt nhanh phân công 18/12/2026 tối (Claude giao diện, ChatGPT Toán–Lý, Gemini Hóa–Tin, Muse kiểm chứng/đẩy live; chi tiết PHAN-CONG-4-MON-3-KHOI.md):
- [x] Toán 11: Cấp số cộng & cấp số nhân — cap-so.html
- [x] Vật lí 11: Sóng cơ — song-co.html
- [x] Hóa 10: Phản ứng oxi hóa–khử & cân bằng — oxi-hoa-khu.html
- [x] Tin 12: Mạng & thiết bị mạng — mang-thiet-bi.html

Đợt 19/12/2026 tối (lịch tự động):
- [x] Toán 10: Vectơ & tích vô hướng — vec-to.html (kéo a/b, hình bình hành tổng/hiệu, độ dài/tích vô hướng/góc, kiểm chứng SymPy: a=(3;1), b=(1;3) → tổng (4;4), hiệu (2;−2), a·b=6, cos=0,6; kiểm tra nhanh 2 câu)
- [x] Vật lí 10: Chuyển động thẳng biến đổi đều — chuyen-dong-thang.html (kéo v₀/a/t + nút Chạy, xe chạy, đồ thị v–t diện tích = s, kiểm chứng SymPy: v₀=2, a=1,5, t=4 → v=8 m/s, s=20 m; hãm phanh 20 m/s, a=−4 → dừng sau 5 s, 50 m; kiểm tra nhanh 2 câu)
- Trang chủ: 35 thẻ bài giảng.

Đợt 20/12/2026 tối (lịch tự động):
- [x] Tin 11: Thuật toán đệ quy — de-quy.html (Tháp Hà Nội 1–7 đĩa chạy từng bước/tự chạy, số bước 2^n−1; Fibonacci đệ quy đếm số lần gọi hàm vs vòng lặp; kiểm chứng Python: n=4→15 bước, fib(10)=55 gọi 177 lần, fib(15)=610 gọi 1 973 lần; kiểm tra nhanh 2 câu)
- [x] Hóa 10: Liên kết hóa học — lien-ket-hoa-hoc.html (12 nguyên tố, hiệu độ âm điện Pauling phân loại ion ≥1,7 / cộng hóa trị phân cực 0,4–1,7 / không phân cực <0,4, vẽ electron lớp ngoài + δ+/δ−; kiểm chứng Python: Na–Cl Δχ=2,23 ion, H–Cl 0,96 phân cực, Al–Cl 1,55 phân cực mạnh; kiểm tra nhanh 2 câu)
- Trang chủ: 37 thẻ bài giảng.

Đợt 21/12/2026 tối (lịch tự động):
- [x] Tin 11: Ngăn xếp & hàng đợi — ngan-xep-hang-doi.html (push/pop LIFO vs enqueue/dequeue FIFO trên cùng dãy, kiểm tra dấu ngoặc bằng ngăn xếp từng bước; kiểm chứng Python: push 5,8,3 pop ra 3, enqueue 5,8,3 dequeue ra 5, ((2+3)*[4-1]) khớp, ([)] không khớp; kiểm tra nhanh 2 câu)
- [x] Toán 11: Đạo hàm & tiếp tuyến — dao-ham.html (3 hàm x², x³−3x, √x; kéo x₀ và h từ 1 xuống 0,001, cát tuyến tiến về tiếp tuyến, phương trình tiếp tuyến; kiểm chứng SymPy: f=x² tại 1 tỉ số h=0,1 bằng 2,1, f′(1)=2; g=x³−3x g′(2)=9; kiểm tra nhanh 2 câu)
- Trang chủ: 39 thẻ bài giảng.

Đợt 22/12/2026 tối (lịch tự động):
- [x] Vật lí 11: Điện trường & cường độ điện trường — dien-truong.html (kéo Q/r/q, đường sức ra/vào, vectơ E/F, E=k|Q|/r²; kiểm chứng Python: Q=4 µC, r=0,3 m → E=4,0×10⁵ V/m, F(q=1 µC)=0,40 N, r gấp đôi E giảm 4 lần còn 1,0×10⁵; kiểm tra nhanh 2 câu)
- [x] Hóa 11: Hiđrocacbon ankan–anken–ankin — hidrocacbon.html (chọn dãy + n=1–6, cấu tạo mạch thẳng liên kết đơn/đôi/ba, thế/cộng, nước brom, đốt cháy; kiểm chứng Python: propan C₃H₈ M=44 cần 5 mol O₂, etin C₂H₂ M=26 %C=92,31% cần 2,5 mol O₂; kiểm tra nhanh 2 câu)
- Trang chủ: 41 thẻ bài giảng.

Đợt 23/12/2026 tối (lịch tự động):
- [x] Toán 11: Giới hạn hàm số — gioi-han.html (3 hàm: (x²−1)/(x−1)→2 điểm khuyết, (√(x+3)−2)/(x−1)→1/4 nhân liên hợp, (2x+1)/(x−3)→2 tiệm cận ngang; kéo x tiến sát, bảng giá trị hai phía; kiểm chứng SymPy cả 3 giới hạn; kiểm tra nhanh 2 câu)
- [x] Vật lí 10: Mômen lực & cân bằng vật rắn — momen-luc.html (bập bênh, kéo F₁/d₁/F₂/d₂/góc θ, M=F·d·sinθ, gợi ý F₂ cân bằng; kiểm chứng Python: 20 N×0,4 m=8 N·m, 30 N×0,5 m×sin30°=7,5 N·m, cân bằng 20×0,3=12×0,5=6 N·m; kiểm tra nhanh 2 câu)
- Trang chủ: 43 thẻ bài giảng.

Đợt 24/12/2026 tối (lịch tự động):
- [x] Tin 12: Học máy — hồi quy tuyến tính — hoi-quy-tuyen-tinh.html (kéo a/b khớp ŷ=ax+b vào 6 điểm giờ ôn–điểm số, SSE/MSE trực tiếp, nút máy học tìm đường tốt nhất, dự đoán + cảnh báo ngoại suy; kiểm chứng Python phân số: a=6/5=1,2, b=14/5=2,8, SSE=4/5=0,80, dự đoán x=5 → 8,8; kiểm tra nhanh 2 câu)
- [x] Hóa 12: Este – lipit — este-lipit.html (5 este gồm tristearin, nhóm chức –COO–, M/%O, kéo khối lượng mẫu tính thủy phân axit + xà phòng hóa; kiểm chứng Python: etyl axetat M=88, 8,8 g → 6,0 g CH₃COOH + 4,6 g C₂H₅OH; tristearin M=890, 890 g + 120 g NaOH → 918 g xà phòng + 92 g glixerol; kiểm tra nhanh 2 câu)
- Trang chủ: 45 thẻ bài giảng.

Đợt 25/12/2026 tối (lịch tự động):
- [x] Toán 12: Xác suất có điều kiện & Bayes — xac-suat-co-dieu-kien.html (kéo P(B)/độ nhạy/dương tính giả, cây 10 000 người, xác suất toàn phần + Bayes; kiểm chứng Python phân số: bệnh 1%, nhạy 95%, giả 5% → P(B|+)=19/118≈16,1%, 95 +thật/495 +giả; máy A|lỗi=1/2; kiểm tra nhanh 2 câu)
- [x] Vật lí 11: Dòng điện không đổi — định luật Ôm toàn mạch — dong-dien-khong-doi.html (kéo ℰ/r/R, I=ℰ/(R+r), U=ℰ−Ir, P/H, đoản mạch R=0; kiểm chứng Python: ℰ=12, r=1, R=5 → I=2 A, U=10 V, P=20 W; R=0 → I=12 A; R=11 → I=1 A, U=11 V; kiểm tra nhanh 2 câu)
- Trang chủ: 47 thẻ bài giảng.

Đợt 26/12/2026 tối (lịch tự động):
- [x] Tin 10: Danh sách (list) trong Python — danh-sach-python.html (append/insert/pop/remove/sort/reverse trên [5, 2, 8, 2], chỉ số 0/âm, lát cắt a[1:3], len/sum/max; kiểm chứng Python thật: sum=17, append 7 rồi sort → [2, 2, 5, 7, 8], pop trả 8, remove không có phần tử báo ValueError; kiểm tra nhanh 2 câu)
- [x] Hóa 12: Amin – amino acid – peptide — amin-amino-acid.html (6 chất metylamin/anilin/glyxin/alanin/lysin/axit glutamic, nhóm –NH₂/–COOH, quỳ tím, kéo pH xem glyxin cation/lưỡng cực/anion; kiểm chứng Python: M lần lượt 31/93/75/89/146/147, %N glyxin 18,67%, Gly–Ala M=75+89−18=146; kiểm tra nhanh 2 câu)
- Trang chủ: 49 thẻ bài giảng.

Đợt 27/12/2026 tối (lịch tự động):
- [x] Toán 10: Bất phương trình bậc hai — bat-phuong-trinh-bac-hai.html (kéo a/b/c + chọn dấu, parabol + đoạn nghiệm trên trục Ox, Δ>0/=0/<0; kiểm chứng SymPy: x²−5x+6>0 ⇔ x<2 hoặc x>3, <0 ⇔ (2;3), −x²+4x−3≥0 ⇔ [1;3], x²+1>0 mọi x, x²−2x+1≤0 ⇔ x=1; kiểm tra nhanh 2 câu)
- [x] Vật lí 12: Từ trường của dòng điện — tu-truong.html (dây thẳng B=2×10⁻⁷I/r + ống dây B=4π×10⁻⁷nI, đảo chiều dòng điện, quy tắc nắm bàn tay phải; kiểm chứng Python: I=10 A r=5 cm → 4,0×10⁻⁵ T, n=1000 I=2 → 2,51×10⁻³ T, F=BIl sinθ 0,4 N/0,2 N; kiểm tra nhanh 2 câu)
- Trang chủ: 51 thẻ bài giảng.

Đợt 28/12/2026 tối (lịch tự động):
- [x] Tin 10: Xâu kí tự (string) trong Python — xau-python.html (sửa s trực tiếp, len/s[0]/s[-1]/lát cắt s[4:7]/upper/replace/split/find/s[::-1], ô kí tự kèm chỉ số dương/âm; kiểm chứng Python thật: len=10, s[4:7]="hoc", find=4, đảo "01 coh niT"; kiểm tra nhanh 2 câu)
- [x] Hóa 12: Polime — polime.html (6 polime PE/PVC/PP/PS/nilon-6,6/cao su buna, kéo n tính M=n×M mắt xích, trùng hợp vs trùng ngưng; kiểm chứng Python: PE 28×1000=28 000, PVC 62,5×800=50 000 %Cl=56,8%, nilon-6,6 226×200=45 200; kiểm tra nhanh 2 câu)
- Trang chủ: 53 thẻ bài giảng.

Đợt 29/12/2026 tối (lịch tự động):
- [x] Toán 10: Hệ thức lượng trong tam giác — he-thuc-luong-tam-giac.html (kéo b/c/góc A, định lí côsin/sin, S/R/r/trung tuyến, đường trung tuyến đứt nét; kiểm chứng Python: b=5, c=7, A=60° → a²=39, a≈6,24, S≈15,16, R≈3,61, r≈1,66, mₐ²=27,25, B≈43,9°, C≈76,1°; tam giác 3–4–5 S=6, R=2,5, r=1; kiểm tra nhanh 2 câu)
- [x] Vật lí 12: Phóng xạ & chu kì bán rã — phong-xa.html (I-131/C-14/Co-60/Rn-222, kéo t theo T, đường cong N/N₀ + 100 hạt nhân tượng trưng, λ=ln2/T; kiểm chứng Python: N₀=800, T=5 ngày → 400/200/100/50 sau 5/10/15/20 ngày, C-14 sau 11 460 năm còn 25%, I-131 sau 24 ngày còn 12,5%; kiểm tra nhanh 2 câu)
- Trang chủ: 55 thẻ bài giảng.

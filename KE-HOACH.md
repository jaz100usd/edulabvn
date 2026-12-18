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

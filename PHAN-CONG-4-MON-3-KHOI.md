# Phân công tổng hợp edulabvn — 4 môn × 3 khối (18/12/2026)

Thầy chốt: tận dụng Claude + ChatGPT + Gemini cho nhanh, Muse phân công & tổng hợp.

| Vai | Việc | Đầu ra |
|---|---|---|
| Claude (Pro, hạn ~22/12/2026) | Giao diện & code: rà hệ thiết kế, module sinh động tương tác thật | Prompt: `~/workspace/your_files/PROMPT-CLAUDE-TOI-UU-GIAO-DIEN-EDULABVN.md` + `PROMPT-CLAUDE-EDULABVN-4-MON-10-12.md`, zip mã nguồn kèm theo |
| ChatGPT Plus | Nội dung Toán + Vật lí: bài trọng tâm SGK KNTT, đáp số, câu hỏi NB/TH/VD | Module HTML theo khuôn chung (đợt nhanh: Toán 11 cấp số, Lý 11 sóng cơ) |
| Gemini | Nội dung Hóa + Tin: phương trình/số liệu, thuật toán/mạng, câu hỏi | Module HTML theo khuôn chung (đợt nhanh: Hóa 10 oxi hóa–khử, Tin 12 mạng & thiết bị) |
| Muse (CHÍNH) | Kiểm chứng độc lập đáp số/phương trình, gắn thẻ trang chủ lọc môn×khối, test headless điện thoại, đẩy live, báo thầy | Live edulabvn.vercel.app, commit GitHub jaz100usd/edulabvn |

## Khuôn chung mọi module (không đổi)
Tiếng Việt, thuật ngữ SGK Kết nối tri thức; nền sáng xanh dương/teal, `style.css` chung;
`<script src="auth-gate.js">` (đăng nhập Google, thầy duyệt, dùng thử full 7 ngày);
responsive điện thoại nút chạm ≥44px; không thư viện ngoài; tương tác chạy thật
(slider/bấm/animation); kiểm tra nhanh 2 câu chấm ngay; `window.__state` + `#test` tự kiểm;
đáp số kiểm chứng độc lập (SymPy/script) trước khi đẩy live.

## Hiện trạng sau đợt nhanh 18/12/2026 (33 thẻ)
Toán 7 (10:2, 11:3, 12:2) · Vật lí 6 (10:2, 11:3, 12:1) · Hóa 4 (10:1, 11:1, 12:2) ·
Tin 11 (10:3, 11:5, 12:2, dùng chung 1) · Ôn thi tốt nghiệp 4 môn 216 câu + ma trận Tin 13 biểu.
Lỗ hổng lớn nhất: Hóa (mới 4) và Lý 12 (mới 1).

## Đợt nhanh đang làm (18/12/2026 tối)
- [x] Toán 11: Dãy số, cấp số cộng & cấp số nhân — cap-so.html (nhánh ChatGPT)
- [x] Vật lí 11: Sóng cơ — song-co.html (nhánh ChatGPT)
- [x] Hóa 10: Phản ứng oxi hóa–khử & cân bằng — oxi-hoa-khu.html (nhánh Gemini)
- [x] Tin 12: Mạng & thiết bị mạng — mang-thiet-bi.html (nhánh Gemini)

## Đợt tiếp theo (ưu tiên lấp lỗ hổng)
Hóa 10 liên kết hóa học · Hóa 11 hiđrocacbon · Hóa 12 este–lipit, amin–amino acid ·
Lý 12 từ trường, hạt nhân · Lý 10 mômen lực · Toán 12 Oxyz, xác suất có điều kiện ·
Toán 10 vectơ · Tin 10 Python nâng cao. Mỗi đợt 4 module (1/môn), Muse kiểm chứng + đẩy live.

Giới hạn: nội dung AI biên soạn theo chương trình, chưa qua thẩm định giáo viên bộ môn;
Claude rà giao diện đợt 2 khi thầy nhường màn hình laptop hoặc tự dán prompt.

# Đăng nhập Google + thầy duyệt + gói miễn phí/trả phí (edulabvn)

## Phương án đã chọn: Firebase (Google) — miễn phí, tiện nhất cho thầy
- **Đăng nhập**: học sinh bấm "Đăng nhập bằng Google" (không cần tạo mật khẩu).
- **Duyệt**: tài khoản mới tự vào danh sách **Chờ duyệt**; thầy mở `edulabvn.vercel.app/quan-tri.html`
  trên điện thoại/máy tính, bấm **✓ Duyệt** 1 chạm (hoặc Từ chối). Danh sách cập nhật trực tiếp.
- **Dùng thử**: thầy duyệt xong học sinh được **full chức năng 7 ngày** (đổi số ngày ở `trialDays` trong `auth-config.js`); hết thử tự khóa phần trả phí.
- **Gói cước** (để sau này thu phí):
  - *Miễn phí*: học mọi bài giảng tương tác.
  - *Trả phí*: thêm Ôn thi tốt nghiệp, Ma trận đề Tin, MySQL từng bài.
  - Thầy kích hoạt bằng nút **+1 / +3 / +12 tháng** ở trang quản trị; **hết hạn hệ thống tự khóa**
    phần trả phí (học sinh vẫn học bài giảng miễn phí, thấy thông báo gia hạn).
  - Thu tiền giai đoạn đầu: chuyển khoản/VietQR thủ công, thầy bấm kích hoạt. Sau này nối cổng
    thanh toán tự động (webhook cập nhật `planExpiry`) không phải làm lại.
- **Bảo mật**: Firestore Rules chỉ cho thầy sửa trạng thái/gói; học sinh không tự duyệt được.
  Giới hạn thật: trang tĩnh nên người rành kỹ thuật vẫn xem được mã nguồn trang bài giảng;
  muốn khóa chặt tuyệt đối cần chuyển nội dung trả phí lên máy chủ riêng — làm khi bắt đầu thu phí thật.

## Thầy làm 1 lần (~10 phút): tạo Firebase và bật cổng
1. Vào https://console.firebase.google.com → **Add project** → đặt tên `edulabvn` → tắt Analytics cũng được → Create.
2. Menu trái **Build → Authentication → Get started → Sign-in method → Google → Enable** → chọn email hỗ trợ (email thầy) → Save.
3. Authentication → **Settings → Authorized domains → Add domain**: `edulabvn.vercel.app`.
4. Menu trái **Build → Firestore Database → Create database** → chọn vùng `asia-southeast1` (Singapore) → **Production mode**.
5. Firestore → thẻ **Rules**: xóa hết, dán toàn bộ nội dung file `firestore.rules` → **Publish**.
6. Bánh răng ⚙ **Project settings → Your apps → Web (</>)** → đặt tên `edulabvn` → Register →
   copy đoạn `firebaseConfig` hiện ra, gửi cho Muse (hoặc tự dán vào `auth-config.js`).
7. Muse dán cấu hình + đổi `enabled: true` + đẩy live. Thầy đăng nhập Google bằng
   `cod4chil@gmail.com` tại `edulabvn.vercel.app/dang-nhap.html` (tự nhận quyền quản trị),
   rồi mở `quan-tri.html` duyệt học sinh.

> Trước bước 7, cổng **chưa bật**: trang học mở như cũ, trang đăng nhập báo "chưa bật".
> Bật xong, mọi trang bài giảng đều qua cổng: chưa đăng nhập/chờ duyệt → về trang đăng nhập.

## Vận hành hằng ngày
- Học sinh mới đăng nhập → thầy thấy số **Chờ duyệt** tăng ở trang quản trị → bấm Duyệt.
- Học sinh đóng phí → bấm **+1/+3/+12 tháng** (gia hạn cộng dồn từ hạn cũ nếu còn hạn).
- Muốn khóa hẳn một tài khoản: bấm **Từ chối**. Muốn hạ gói: **Về miễn phí**.

## File đã triển khai
- `dang-nhap.html` — đăng nhập Google, hiện trạng thái chờ duyệt/đã duyệt/hết hạn.
- `quan-tri.html` — trang duyệt + kích hoạt gói của thầy (chỉ email quản trị vào được).
- `auth-gate.js` — cổng chặn gắn vào 30 trang bài giảng; `auth-logic.js` — logic quyền (test 9/9).
- `auth-config.js` — nơi dán cấu hình Firebase + công tắc bật; `firestore.rules` — luật bảo mật.

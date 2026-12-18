// ===== CẤU HÌNH ĐĂNG NHẬP edulabvn =====
// Thầy tạo project Firebase (xem HUONG-DAN-DANG-NHAP-DUYET.md), dán firebaseConfig
// vào dưới đây rồi đổi enabled: true là cổng đăng nhập + duyệt bắt đầu hoạt động.
// Trước khi bật, trang vẫn mở như cũ để thầy kiểm tra.
window.AUTH_CONFIG = {
  enabled: false,
  trialDays: 7, // dùng thử full chức năng 7 ngày từ lúc thầy duyệt
  adminEmails: ['cod4chil@gmail.com'],
  firebaseConfig: {
    apiKey: 'DAN_API_KEY_VAO_DAY',
    authDomain: 'TEN-PROJECT.firebaseapp.com',
    projectId: 'TEN-PROJECT',
    storageBucket: 'TEN-PROJECT.appspot.com',
    messagingSenderId: '000000000000',
    appId: '1:000000000000:web:0000000000000000000000'
  }
};

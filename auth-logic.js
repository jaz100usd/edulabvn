// Logic quyết định quyền truy cập edulabvn — dùng chung cho cổng chặn và test.
// Trạng thái: pending (chờ thầy duyệt) | approved | rejected
// Gói: free | paid (kèm planExpiry dạng mili-giây; hết hạn -> hạ về free)
(function (root) {
  var PREMIUM = ['on-thi.html', 'ma-tran-tin.html', 'sql.html'];
  function isPremiumPage(page) {
    page = String(page || '').split('/').pop().split('?')[0].split('#')[0];
    return PREMIUM.indexOf(page) >= 0;
  }
  // user: {status, plan, planExpiry, role} | null ; now: mili-giây
  // Trả về {allow, reason, effectivePlan}
  function decideAccess(user, page, now) {
    now = now || Date.now();
    if (!user) return { allow: false, reason: 'chua-dang-nhap', effectivePlan: null };
    if (user.role === 'admin') return { allow: true, reason: 'admin', effectivePlan: 'paid' };
    if (user.status === 'pending') return { allow: false, reason: 'cho-duyet', effectivePlan: null };
    if (user.status === 'rejected') return { allow: false, reason: 'bi-tu-choi', effectivePlan: null };
    if (user.status !== 'approved') return { allow: false, reason: 'cho-duyet', effectivePlan: null };
    var paid = user.plan === 'paid' && user.planExpiry && Number(user.planExpiry) > now;
    var trial = !paid && user.trialExpiry && Number(user.trialExpiry) > now;
    var eff = paid ? 'paid' : (trial ? 'trial' : 'free');
    if (isPremiumPage(page) && eff === 'free') {
      return { allow: false, reason: (user.plan === 'paid' || user.trialExpiry) ? 'het-han' : 'can-nang-cap', effectivePlan: eff };
    }
    return { allow: true, reason: 'ok', effectivePlan: eff };
  }
  var api = { PREMIUM: PREMIUM, isPremiumPage: isPremiumPage, decideAccess: decideAccess };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.AUTH_LOGIC = api;
})(typeof window !== 'undefined' ? window : globalThis);

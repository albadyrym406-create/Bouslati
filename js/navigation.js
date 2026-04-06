// ================== التنقل والقائمة ==================

// فتح/إغلاق قائمة الموبايل
const menuBtn = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) mobileMenu.querySelector('a')?.focus();
  });
}

// تحديد الصفحة الحالية في القائمة
(function() {
  const cur = (location.pathname.split('/').pop() || 'home.html').toLowerCase();
  document.querySelectorAll('.links a').forEach(a => {
    a.classList.toggle('current', a.getAttribute('href').toLowerCase() === cur);
  });
})();

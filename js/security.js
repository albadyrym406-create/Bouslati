// ================== وظائف الأمان ==================

// التحقق من تسجيل الدخول
function checkAuth() {
  const user = sessionStorage.getItem("sessionUser");
  if (!user) {
    window.location.href = "login.html";
    return null;
  }
  return JSON.parse(user);
}

// التحقق من الصلاحيات
function checkRole(requiredRole) {
  const user = checkAuth();
  if (!user) return false;
  
  if (user.role !== requiredRole) {
    alert("ليس لديك صلاحية للوصول إلى هذه الصفحة");
    window.location.href = user.role === "student" ? "index.html" : "teach.html";
    return false;
  }
  return true;
}

// تسجيل الخروج بشكل آمن
function logout() {
  // حذف جميع البيانات
  sessionStorage.clear();
  localStorage.clear();
  
  // إعادة التوجيه لصفحة تسجيل الدخول
  window.location.href = "login.html";
}

// حماية من XSS
function sanitizeInput(input) {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

// التحقق من صحة البريد الإلكتروني
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// التحقق من قوة كلمة المرور
function validatePassword(password) {
  if (password.length < 8) {
    return { valid: false, message: "كلمة المرور يجب أن تكون 8 أحرف على الأقل" };
  }
  return { valid: true };
}

// طلب API آمن
async function secureApiRequest(endpoint, options = {}) {
  const token = sessionStorage.getItem("authToken");
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    }
  };

  try {
    const response = await fetch(`http://localhost:3000/api${endpoint}`, config);
    
    // إذا كان التوكن منتهي الصلاحية
    if (response.status === 401) {
      logout();
      return null;
    }
    
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.message || 'حدث خطأ');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// منع الوصول المباشر للصفحات المحمية
function protectPage(requiredRole = null) {
  const user = checkAuth();
  if (!user) return;
  
  if (requiredRole && user.role !== requiredRole) {
    window.location.href = user.role === "student" ? "index.html" : "teach.html";
  }
}

// حماية الروابط - التحقق من تسجيل الدخول قبل الانتقال
function protectLinks() {
  const protectedPages = ['ask.html', 'booking.html', 'test.html', 'library.html', 'library2.html', 'guide.html', 'home.html'];
  
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (!link) return;
    
    const href = link.getAttribute('href');
    if (!href) return;
    
    // إذا كان الرابط يؤدي إلى صفحة محمية
    const isProtected = protectedPages.some(page => href.includes(page));
    
    if (isProtected) {
      e.preventDefault();
      
      // التحقق من تسجيل الدخول
      const user = sessionStorage.getItem("sessionUser");
      if (!user) {
        // إعادة التوجيه لتسجيل الدخول مع حفظ الوجهة المطلوبة
        sessionStorage.setItem('redirectAfterLogin', href);
        window.location.href = "index.html";
        return;
      }
      
      // إذا كان مسجل دخول، انتقل للصفحة
      window.location.href = href;
    }
  });
}

// تشغيل حماية الروابط عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', protectLinks);

// تشفير بسيط للبيانات المحلية (للتطوير فقط)
function encodeData(data) {
  return btoa(encodeURIComponent(JSON.stringify(data)));
}

function decodeData(encoded) {
  try {
    return JSON.parse(decodeURIComponent(atob(encoded)));
  } catch {
    return null;
  }
}

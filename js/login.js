// ================== صفحة تسجيل الدخول ==================

// ملاحظة: هذا للتطوير فقط. في الإنتاج، استخدم Backend API
const users = [
  { email: "student@bouslati.com", pass: "12345678", role: "student" },
  { email: "naeem@bouslati.com", pass: "teacher2025", role: "specialist" }
];

document.getElementById("loginForm").addEventListener("submit", async e => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim().toLowerCase();
  const pass = document.getElementById("password").value.trim();
  const err = document.getElementById("errBox");

  err.style.display = "none";

  // محاولة الاتصال بـ Backend API أولاً
  try {
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password: pass })
    });

    if (response.ok) {
      const data = await response.json();
      
      // حفظ التوكن بشكل آمن
      sessionStorage.setItem("authToken", data.token);
      sessionStorage.setItem("sessionUser", JSON.stringify({
        email: data.user.email,
        name: data.user.name,
        role: data.user.role
      }));

      // التحقق من إعادة التوجيه
      const redirectTo = sessionStorage.getItem('redirectAfterLogin');
      if (redirectTo) {
        sessionStorage.removeItem('redirectAfterLogin');
        location.href = redirectTo;
      } else {
        location.href = data.user.role === "student" ? "home.html" : "teach.html";
      }
      return;
    }
  } catch (error) {
    console.log('Backend غير متصل، استخدام الوضع المحلي');
  }

  // Fallback: التحقق المحلي (للتطوير فقط)
  const user = users.find(u => u.email === email && u.pass === pass);

  if (!user) {
    err.style.display = "block";
    return;
  }

  // لا تحفظ كلمة المرور في sessionStorage
  sessionStorage.setItem("sessionUser", JSON.stringify({
    email: user.email,
    role: user.role
  }));

  // التحقق من إعادة التوجيه
  const redirectTo = sessionStorage.getItem('redirectAfterLogin');
  if (redirectTo) {
    sessionStorage.removeItem('redirectAfterLogin');
    location.href = redirectTo;
  } else {
    location.href = user.role === "student" ? "home.html" : "teach.html";
  }
});

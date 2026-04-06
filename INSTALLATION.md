# 📦 دليل التثبيت والتشغيل - مشروع بوصلتي

## 🎯 نظرة عامة

مشروع بوصلتي يتكون من جزئين:
1. **Frontend** - واجهة المستخدم (HTML, CSS, JavaScript)
2. **Backend** - خادم API (Node.js, Express, SQLite)

---

## 🖥️ Frontend - الواجهة الأمامية

### المتطلبات
- متصفح ويب حديث (Chrome, Firefox, Edge, Safari)
- خادم محلي (Live Server, http-server, أو أي خادم آخر)

### طريقة التشغيل

#### الطريقة 1: باستخدام VS Code Live Server
1. افتح المشروع في VS Code
2. انقر بزر الماوس الأيمن على `index.html`
3. اختر "Open with Live Server"

#### الطريقة 2: باستخدام http-server
```bash
# تثبيت http-server عالمياً
npm install -g http-server

# تشغيل الخادم
http-server -p 5500
```

#### الطريقة 3: باستخدام Python
```bash
# Python 3
python -m http.server 5500

# Python 2
python -m SimpleHTTPServer 5500
```

ثم افتح المتصفح على: `http://localhost:5500`

---

## 🔧 Backend - الخادم الخلفي

### المتطلبات
- Node.js (الإصدار 14 أو أحدث)
- npm (يأتي مع Node.js)

### خطوات التثبيت

#### 1. تثبيت Node.js
قم بتحميل وتثبيت Node.js من: https://nodejs.org/

للتحقق من التثبيت:
```bash
node --version
npm --version
```

#### 2. تثبيت مكتبات Backend
```bash
cd backend
npm install
```

#### 3. إعداد ملف البيئة
```bash
# نسخ ملف المثال
cp .env.example .env

# أو في Windows
copy .env.example .env
```

افتح ملف `.env` وعدّل القيم حسب الحاجة:
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-key-change-this
DB_PATH=./database/bouslati.db
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

#### 4. تشغيل الخادم

**وضع التطوير (مع إعادة التحميل التلقائي):**
```bash
npm run dev
```

**وضع الإنتاج:**
```bash
npm start
```

الخادم سيعمل على: `http://localhost:3000`

---

## 🔗 ربط Frontend مع Backend

### 1. إنشاء ملف API Config

أنشئ ملف `js/config.js`:

```javascript
const API_CONFIG = {
  baseURL: 'http://localhost:3000/api',
  timeout: 10000
};

// دالة مساعدة للطلبات
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('authToken');
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers
    }
  };

  try {
    const response = await fetch(`${API_CONFIG.baseURL}${endpoint}`, config);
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
```

### 2. تحديث ملف login.js

```javascript
// استبدل الكود القديم بهذا:
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const err = document.getElementById("errBox");

  err.style.display = "none";

  try {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    // حفظ التوكن
    localStorage.setItem('authToken', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // التوجيه حسب نوع المستخدم
    location.href = data.user.role === 'student' ? 'index.html' : 'teach.html';
  } catch (error) {
    err.textContent = error.message;
    err.style.display = "block";
  }
});
```

---

## 🧪 اختبار النظام

### 1. اختبار Backend

```bash
# في مجلد backend
npm start
```

افتح المتصفح على: `http://localhost:3000`

يجب أن ترى:
```json
{
  "message": "Bouslati Career Guidance API",
  "version": "1.0.0",
  "endpoints": {...}
}
```

### 2. اختبار تسجيل الدخول

استخدم أحد الحسابات الافتراضية:

**طالب:**
- Email: `student@bouslati.com`
- Password: `12345678`

**أخصائي:**
- Email: `naeem@bouslati.com`
- Password: `teacher2025`

---

## 🐛 حل المشاكل الشائعة

### المشكلة: "Cannot find module"
```bash
cd backend
npm install
```

### المشكلة: "Port already in use"
غيّر المنفذ في ملف `.env`:
```env
PORT=3001
```

### المشكلة: CORS Error
تأكد من إضافة عنوان Frontend في `.env`:
```env
ALLOWED_ORIGINS=http://localhost:5500
```

### المشكلة: قاعدة البيانات لا تعمل
احذف ملف قاعدة البيانات وأعد تشغيل الخادم:
```bash
rm backend/database/bouslati.db
npm start
```

---

## 📱 التشغيل على الشبكة المحلية

### 1. معرفة عنوان IP الخاص بك

**Windows:**
```bash
ipconfig
```

**Mac/Linux:**
```bash
ifconfig
```

ابحث عن عنوان IPv4 (مثل: 192.168.1.100)

### 2. تحديث إعدادات CORS

في ملف `.env`:
```env
ALLOWED_ORIGINS=http://localhost:5500,http://192.168.1.100:5500
```

### 3. الوصول من أجهزة أخرى

افتح المتصفح على:
```
http://192.168.1.100:5500
```

---

## 🚀 النشر على الإنتاج

### Frontend
يمكن نشره على:
- GitHub Pages
- Netlify
- Vercel
- أي خادم ويب

### Backend
يمكن نشره على:
- Heroku
- Railway
- Render
- DigitalOcean
- AWS

**ملاحظة مهمة:** لا تنسَ تغيير `JWT_SECRET` في الإنتاج!

---

## 📞 الدعم

إذا واجهت أي مشاكل:
1. تحقق من ملف `backend/README.md`
2. راجع سجلات الأخطاء في Console
3. تأكد من تشغيل Backend قبل استخدام Frontend

---

© 2025 بوصلتي - جميع الحقوق محفوظة

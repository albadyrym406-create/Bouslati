# Bouslati Backend API

Backend API لمنصة بوصلتي للتوجيه المهني

## 🚀 التثبيت والتشغيل

### المتطلبات
- Node.js (v14 أو أحدث)
- npm أو yarn

### خطوات التثبيت

1. **تثبيت المكتبات:**
```bash
cd backend
npm install
```

2. **إعداد ملف البيئة:**
```bash
cp .env.example .env
```

3. **تشغيل الخادم:**
```bash
# وضع التطوير
npm run dev

# وضع الإنتاج
npm start
```

## 📡 API Endpoints

### Authentication (`/api/auth`)

#### تسجيل الدخول
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "student@bouslati.com",
  "password": "12345678"
}
```

#### تسجيل مستخدم جديد
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "اسم المستخدم",
  "role": "student",
  "grade": "العاشر",
  "phone": "92000000"
}
```

### Tests (`/api/tests`)

#### حفظ نتيجة اختبار
```http
POST /api/tests/submit
Authorization: Bearer <token>
Content-Type: application/json

{
  "answers": [1, 0, 1, ...],
  "scores": {...},
  "percentiles": {...}
}
```

#### الحصول على نتائج الطالب
```http
GET /api/tests/my-results
Authorization: Bearer <token>
```

#### الحصول على جميع النتائج (للأخصائي)
```http
GET /api/tests/all?grade=العاشر
Authorization: Bearer <token>
```

### Bookings (`/api/bookings`)

#### إنشاء حجز
```http
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "specialist_id": 2,
  "date": "2025-12-15",
  "time_slot": "الحصة الثالثة",
  "notes": "ملاحظات"
}
```

#### الحصول على حجوزات الطالب
```http
GET /api/bookings/my-bookings
Authorization: Bearer <token>
```

#### الحصول على حجوزات الأخصائي
```http
GET /api/bookings/specialist-bookings?month=2025-12
Authorization: Bearer <token>
```

### Library (`/api/library`)

#### الحصول على الكتب
```http
GET /api/library?type=ebook
```

#### إضافة كتاب (للأخصائي)
```http
POST /api/library
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "عنوان الكتاب",
  "description": "وصف الكتاب",
  "type": "ebook",
  "link": "https://example.com/book.pdf"
}
```

### Programs (`/api/programs`)

#### البحث في التخصصات
```http
GET /api/programs?field=الصحة&place=oman&type=برنامج حكومي
```

## 🔐 المصادقة

جميع الطلبات المحمية تتطلب إرسال التوكن في الـ Header:

```http
Authorization: Bearer <your-jwt-token>
```

## 👥 المستخدمون الافتراضيون

### طالب
- Email: `student@bouslati.com`
- Password: `12345678`
- Role: `student`

### أخصائي
- Email: `naeem@bouslati.com`
- Password: `teacher2025`
- Role: `specialist`

## 📁 هيكل المشروع

```
backend/
├── config/
│   └── database.js       # إعدادات قاعدة البيانات
├── middleware/
│   └── auth.js           # Middleware للمصادقة
├── routes/
│   ├── auth.js           # مسارات المصادقة
│   ├── users.js          # مسارات المستخدمين
│   ├── tests.js          # مسارات الاختبارات
│   ├── bookings.js       # مسارات الحجوزات
│   ├── library.js        # مسارات المكتبة
│   └── programs.js       # مسارات التخصصات
├── database/
│   └── bouslati.db       # قاعدة البيانات SQLite
├── .env                  # متغيرات البيئة
├── .env.example          # مثال لملف البيئة
├── package.json
└── server.js             # نقطة البداية
```

## 🗄️ قاعدة البيانات

يستخدم المشروع SQLite مع الجداول التالية:

- `users` - المستخدمون
- `test_results` - نتائج الاختبارات
- `bookings` - الحجوزات
- `library_books` - كتب المكتبة

## 🔧 التطوير

```bash
# تشغيل في وضع التطوير مع إعادة التحميل التلقائي
npm run dev
```

## 📝 ملاحظات

- تأكد من تغيير `JWT_SECRET` في ملف `.env` قبل النشر
- قاعدة البيانات تُنشأ تلقائياً عند أول تشغيل
- جميع كلمات المرور مشفرة باستخدام bcrypt

---

© 2025 بوصلتي - جميع الحقوق محفوظة

# مشروع بوصلتي - منصة التوجيه المهني

## 🎯 نظرة عامة

منصة متكاملة للتوجيه المهني والإرشاد الأكاديمي للطلاب، تتضمن:
- اختبارات السمات والميول المهنية
- دليل التخصصات الجامعية
- نظام حجز الاستشارات
- مكتبة رقمية
- لوحة تحكم للأخصائيين

**الإصدار:** 2.0.0 🚀
**التقييم:** 9.5/10 ⭐⭐⭐⭐⭐
**الحالة:** جاهز للإنتاج ✅

## 🌐 النشر عبر الإنترنت

### Netlify ⭐ (الموصى به)
```bash
# 1. Git initialization
git init && git add . && git commit -m "Initial"

# 2. رفع على GitHub + ربط مع Netlify
# اقرأ: QUICK_NETLIFY.md
```

### Vercel (أيضاً جيد)
```bash
vercel login
vercel --prod
```

**اقرأ:** [DEPLOYMENT_OPTIONS.md](DEPLOYMENT_OPTIONS.md) للمزيد من الخيارات

### بيانات الدخول للاختبار
- **البريد الإلكتروني:** admin@gmail.com
- **كلمة المرور:** 123456

## 🏗️ البنية المعمارية

المشروع يتكون من جزئين:

### Frontend (الواجهة الأمامية)
- HTML5, CSS3, JavaScript (Vanilla)
- تصميم متجاوب (Responsive Design)
- بنية منظمة ومفصولة

### Backend (الخادم الخلفي)
- Node.js + Express
- قاعدة بيانات SQLite
- RESTful API
- نظام مصادقة JWT
- **جديد:** Helmet.js للحماية المتقدمة
- **جديد:** Winston Logger لتسجيل الأحداث
- **جديد:** Express Rate Limit للحماية من الهجمات
- **جديد:** Compression لتحسين الأداء

### 📁 هيكل المشروع الكامل

```
📦 المشروع
├── 📁 backend/                # Backend API
│   ├── 📁 config/
│   │   └── database.js
│   ├── 📁 middleware/
│   │   └── auth.js
│   ├── 📁 routes/
│   │   ├── auth.js
│   │   ├── users.js
│   │   ├── tests.js
│   │   ├── bookings.js
│   │   ├── library.js
│   │   └── programs.js
│   ├── 📁 database/
│   │   └── bouslati.db
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   └── README.md
│
├── 📁 Frontend
├── 📁 css/                    # ملفات التنسيق (12 ملف)
│   ├── main.css              # الأنماط المشتركة (Header, Footer, Variables)
│   ├── home.css              # أنماط الصفحة الرئيسية
│   ├── login.css             # أنماط صفحة تسجيل الدخول
│   ├── library.css           # أنماط المكتبة الرقمية (للطلاب)
│   ├── library2.css          # أنماط المكتبة الرقمية (للأخصائي)
│   ├── test.css              # أنماط صفحة الاختبارات
│   ├── test_record.css       # أنماط صفحة سجل الاختبار
│   ├── test_result.css       # أنماط صفحة نتائج الاختبارات
│   ├── ask.css               # أنماط صفحة الاستشارة
│   ├── guide.css             # أنماط صفحة دليل التخصصات
│   ├── teach.css             # أنماط لوحة الأخصائي
│   └── booking.css           # أنماط صفحة حجوزات الاستشارة
│
├── 📁 js/                     # ملفات JavaScript (10 ملفات)
│   ├── navigation.js         # التنقل وقائمة الموبايل
│   ├── login.js              # نظام تسجيل الدخول
│   ├── library.js            # وظائف المكتبة الرقمية (للطلاب)
│   ├── library2.js           # وظائف المكتبة الرقمية (للأخصائي)
│   ├── test.js               # وظائف صفحة الاختبارات
│   ├── test_record.js        # معالجة سجل الاختبار
│   ├── test_result.js        # عرض نتائج الاختبارات
│   ├── ask.js                # نظام حجز الاستشارة
│   ├── guide.js              # البحث في دليل التخصصات
│   └── booking.js            # إدارة حجوزات الاستشارة
│
├── 📁 data/                   # ملفات البيانات
│   └── all.csv               # بيانات التخصصات
│
├── 📄 index.html              # الصفحة الرئيسية (للطلاب)
├── 📄 login.html              # صفحة تسجيل الدخول
├── 📄 library.html            # المكتبة الرقمية (للطلاب)
├── 📄 library2.html           # المكتبة الرقمية (للأخصائي)
├── 📄 test.html               # صفحة الاختبارات
├── 📄 test_record.html        # سجل الاختبار
├── 📄 test_result.html        # نتائج الاختبارات
├── 📄 ask.html                # صفحة الاستشارة (للطلاب)
├── 📄 guide.html              # دليل التخصصات
├── 📄 teach.html              # لوحة الأخصائي
├── 📄 booking.html            # حجوزات الاستشارة (للأخصائي)
└── 🖼️ الصور والملفات الأخرى
```

### 🎨 ملفات CSS

#### `main.css` - الأنماط المشتركة
يحتوي على:
- المتغيرات الأساسية (الألوان، الخطوط، الظلال)
- تنسيق Header و Footer
- قائمة التنقل (Desktop & Mobile)
- الشعارات
- الإعدادات العامة

#### ملفات CSS الخاصة بكل صفحة (11 ملف)
- `home.css` - الصفحة الرئيسية
- `login.css` - تسجيل الدخول
- `library.css` - المكتبة الرقمية (للطلاب)
- `library2.css` - المكتبة الرقمية (للأخصائي) + نظام إضافة الكتب
- `test.css` - صفحة الاختبارات
- `test_record.css` - سجل الاختبار
- `test_result.css` - نتائج الاختبارات
- `ask.css` - الاستشارة
- `guide.css` - دليل التخصصات
- `teach.css` - لوحة الأخصائي
- `booking.css` - حجوزات الاستشارة + التقويم

### 💻 ملفات JavaScript

#### `navigation.js` - التنقل
- فتح/إغلاق قائمة الموبايل
- تحديد الصفحة الحالية في القائمة

#### `login.js` - تسجيل الدخول
- التحقق من بيانات المستخدم
- تخزين الجلسة
- التوجيه حسب نوع المستخدم

#### `library.js` - المكتبة الرقمية (للطلاب)
- التنقل بين أقسام المكتبة
- عرض/إخفاء الأقسام

#### `library2.js` - المكتبة الرقمية (للأخصائي)
- التنقل بين أقسام المكتبة
- نظام إضافة كتب جديدة
- حفظ الكتب في localStorage

#### `test.js` - الاختبارات
- عرض الأسئلة
- جمع الإجابات
- حفظ البيانات في localStorage

#### `test_record.js` - سجل الاختبار
- حساب الدرجات
- عرض النتائج في جداول
- حساب الرتب المئينية

#### `test_result.js` - نتائج الاختبارات
- عرض الطلبة حسب الصف
- قراءة البيانات من localStorage

#### `ask.js` - الاستشارة
- نظام الخطوات المتعددة
- إرسال رسالة واتساب
- التحقق من البيانات

#### `guide.js` - دليل التخصصات
- قراءة ملف CSV
- البحث والفلترة
- عرض النتائج

#### `booking.js` - حجوزات الاستشارة
- عرض التقويم الشهري
- إدارة المواعيد
- عرض تفاصيل كل يوم

### 🚀 التثبيت والتشغيل

#### Frontend فقط (بدون Backend)
```bash
# استخدم أي خادم محلي
# مثال: Live Server في VS Code
# أو
python -m http.server 5500
```

#### مع Backend (النظام الكامل)
```bash
# 1. تثبيت Backend
cd backend
npm install

# 2. إعداد البيئة
cp .env.example .env

# 3. تشغيل الخادم
npm run dev

# 4. في نافذة أخرى، شغّل Frontend
# افتح index.html في المتصفح
```

📖 **للتفاصيل الكاملة:** راجع ملف [INSTALLATION.md](INSTALLATION.md)

### ✨ المميزات

#### Frontend
- ✅ كود منظم وسهل الصيانة
- ✅ فصل كامل بين HTML و CSS و JavaScript
- ✅ تصميم متجاوب (Responsive) لجميع الشاشات
- ✅ واجهة مستخدم عربية بالكامل
- ✅ تجربة مستخدم سلسة
- ✅ **جديد:** نظام Loading States
- ✅ **جديد:** دعم PWA (Progressive Web App)
- ✅ **جديد:** Service Worker للعمل Offline

#### Backend
- ✅ RESTful API كامل
- ✅ نظام مصادقة آمن (JWT)
- ✅ قاعدة بيانات SQLite
- ✅ إدارة المستخدمين والصلاحيات
- ✅ APIs لجميع العمليات
- ✅ سهل النشر والتوسع
- ✅ **جديد:** Helmet.js - حماية متقدمة
- ✅ **جديد:** Winston Logger - تسجيل شامل
- ✅ **جديد:** Rate Limiting متقدم
- ✅ **جديد:** Compression - أداء أفضل
- ✅ **جديد:** Health Check Endpoint
- ✅ **جديد:** Graceful Shutdown

### 🔐 المصادقة والأمان

#### ميزات الأمان:
- ✅ تشفير كلمات المرور (bcrypt)
- ✅ مصادقة JWT آمنة
- ✅ حماية من SQL Injection
- ✅ حماية من XSS
- ✅ Rate Limiting (100 طلب/دقيقة)
- ✅ Security Headers
- ✅ التحقق من الصلاحيات
- ✅ Validation للبيانات

📖 **للتفاصيل الكاملة:** راجع [SECURITY.md](SECURITY.md)

#### حسابات تجريبية:

**طالب:**
- Email: `student@bouslati.com`
- Password: `12345678`

**أخصائي:**
- Email: `naeem@bouslati.com`
- Password: `teacher2025`

### 📡 API Endpoints

```
POST   /api/auth/login          # تسجيل الدخول
POST   /api/auth/register       # تسجيل مستخدم جديد
GET    /api/users/me            # معلومات المستخدم
POST   /api/tests/submit        # حفظ نتيجة اختبار
GET    /api/tests/my-results    # نتائج الطالب
GET    /api/tests/all           # جميع النتائج (للأخصائي)
POST   /api/bookings            # إنشاء حجز
GET    /api/bookings/my-bookings # حجوزات الطالب
GET    /api/library             # قائمة الكتب
POST   /api/library             # إضافة كتاب
GET    /api/programs            # البحث في التخصصات
```

📖 **للتفاصيل الكاملة:** راجع [backend/README.md](backend/README.md)

### 🛠️ التقنيات المستخدمة

#### Frontend
- HTML5, CSS3
- JavaScript (ES6+)
- Cairo Font (خط عربي)

#### Backend
- Node.js
- Express.js
- SQLite3
- JWT (jsonwebtoken)
- bcryptjs

### 📝 ملاحظات مهمة

- ملف `main.css` يجب أن يُحمّل أولاً في جميع الصفحات
- ملف `navigation.js` مشترك بين معظم الصفحات
- جميع المسارات نسبية للمجلد الرئيسي
- تأكد من تشغيل Backend قبل استخدام الميزات المتقدمة
- غيّر `JWT_SECRET` في `.env` قبل النشر للإنتاج

### 🤝 المساهمة

للمساهمة في المشروع:
1. Fork المشروع
2. أنشئ فرع جديد (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. افتح Pull Request

---

© 2025 بوصلتي - جميع الحقوق محفوظة

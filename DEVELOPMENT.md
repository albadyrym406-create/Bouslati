# 🛠️ دليل التطوير - مشروع بوصلتي

## 📋 المتطلبات

### البرامج المطلوبة
- Node.js v14+ (يفضل v18+)
- npm v6+ أو yarn
- Git
- محرر نصوص (VS Code موصى به)

### المكتبات الأساسية
```json
{
  "express": "^4.18.2",
  "helmet": "^7.1.0",
  "winston": "^3.11.0",
  "express-rate-limit": "^7.1.5",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2"
}
```

---

## 🚀 البدء السريع

### 1. استنساخ المشروع
```bash
git clone <repository-url>
cd bouslati-project
```

### 2. تثبيت Backend
```bash
cd backend
npm install
cp .env.example .env
```

### 3. تعديل ملف .env
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=your-super-secret-key-here
DB_PATH=./database/bouslati.db
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
LOG_LEVEL=debug
```

### 4. تشغيل Backend
```bash
npm run dev
```

### 5. تشغيل Frontend
افتح `index.html` باستخدام Live Server أو أي خادم محلي.

---

## 📁 هيكل المشروع

```
📦 bouslati-project/
├── 📁 backend/
│   ├── 📁 config/
│   │   ├── database.js      # إعدادات قاعدة البيانات
│   │   └── logger.js        # نظام Logging
│   ├── 📁 middleware/
│   │   └── auth.js          # المصادقة والصلاحيات
│   ├── 📁 routes/
│   │   ├── auth.js          # تسجيل الدخول/التسجيل
│   │   ├── users.js         # إدارة المستخدمين
│   │   ├── tests.js         # الاختبارات
│   │   ├── bookings.js      # الحجوزات
│   │   ├── library.js       # المكتبة
│   │   └── programs.js      # التخصصات
│   ├── 📁 logs/             # سجلات النظام
│   ├── 📁 database/         # قاعدة البيانات
│   ├── .env                 # المتغيرات البيئية
│   ├── package.json
│   └── server.js            # نقطة البداية
│
├── 📁 css/                  # ملفات التنسيق
├── 📁 js/                   # ملفات JavaScript
│   ├── security.js          # دوال الأمان
│   ├── loading.js           # Loading States
│   └── ...
├── 📁 data/                 # ملفات البيانات
├── manifest.json            # PWA Manifest
├── service-worker.js        # Service Worker
└── *.html                   # صفحات HTML
```

---

## 🔧 أوامر مفيدة

### Backend

```bash
# تشغيل في وضع التطوير
npm run dev

# تشغيل في وضع الإنتاج
npm start

# فحص الثغرات الأمنية
npm audit

# إصلاح الثغرات
npm audit fix

# تحديث المكتبات
npm update

# تشغيل الاختبارات (عند إضافتها)
npm test
```

### Git

```bash
# إنشاء فرع جديد
git checkout -b feature/new-feature

# حفظ التغييرات
git add .
git commit -m "Add new feature"

# رفع التغييرات
git push origin feature/new-feature
```

---

## 📝 معايير الكود

### JavaScript

```javascript
// ✅ جيد
async function getUserData(userId) {
  try {
    const user = await db.get('SELECT * FROM users WHERE id = ?', [userId]);
    return user;
  } catch (error) {
    logger.error('Error fetching user', { userId, error: error.message });
    throw error;
  }
}

// ❌ سيء
function getUserData(userId) {
  return db.get('SELECT * FROM users WHERE id = ' + userId);
}
```

### التعليقات

```javascript
// ✅ جيد - تعليق واضح ومفيد
// التحقق من صلاحية التوكن وإرجاع بيانات المستخدم
const decoded = jwt.verify(token, process.env.JWT_SECRET);

// ❌ سيء - تعليق غير مفيد
// verify token
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

### معالجة الأخطاء

```javascript
// ✅ جيد
try {
  const result = await someAsyncOperation();
  logger.info('Operation successful', { result });
  return result;
} catch (error) {
  logger.error('Operation failed', { error: error.message });
  throw new Error('فشلت العملية');
}

// ❌ سيء
try {
  return await someAsyncOperation();
} catch (error) {
  console.log(error);
}
```

---

## 🔐 الأمان

### قواعد مهمة

1. **لا تحفظ كلمات المرور بنص واضح**
```javascript
// ✅ جيد
const hashedPassword = await bcrypt.hash(password, 10);

// ❌ سيء
const password = req.body.password;
db.run('INSERT INTO users (password) VALUES (?)', [password]);
```

2. **استخدم Parameterized Queries**
```javascript
// ✅ جيد
db.get('SELECT * FROM users WHERE email = ?', [email]);

// ❌ سيء
db.get(`SELECT * FROM users WHERE email = '${email}'`);
```

3. **تحقق من المدخلات**
```javascript
// ✅ جيد
body('email').isEmail().withMessage('البريد الإلكتروني غير صالح')

// ❌ سيء
const email = req.body.email; // بدون تحقق
```

---

## 📊 Logging

### استخدام Logger

```javascript
const logger = require('./config/logger');

// معلومات عامة
logger.info('User logged in', { userId: 123, email: 'user@example.com' });

// تحذير
logger.warn('Unusual activity detected', { userId: 123 });

// خطأ
logger.error('Database connection failed', { error: error.message });

// تسجيل الدخول
logger.logAuth('login_success', 'user@example.com', true, req.ip);

// طلب HTTP
logger.logRequest(req, res, duration);
```

---

## 🧪 الاختبار

### إضافة اختبارات (مستقبلاً)

```javascript
// tests/auth.test.js
const request = require('supertest');
const app = require('../server');

describe('POST /api/auth/login', () => {
  it('should login successfully', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'student@bouslati.com',
        password: '12345678'
      });
    
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
  });
});
```

---

## 🐛 حل المشاكل

### المشكلة: "Cannot find module"
```bash
cd backend
rm -rf node_modules
npm install
```

### المشكلة: "Port already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### المشكلة: قاعدة البيانات تالفة
```bash
rm backend/database/bouslati.db
npm start  # ستُنشأ قاعدة جديدة
```

---

## 📚 مراجع مفيدة

### التوثيق
- [Express.js](https://expressjs.com/)
- [Helmet.js](https://helmetjs.github.io/)
- [Winston](https://github.com/winstonjs/winston)
- [JWT](https://jwt.io/)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js)

### الأمان
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)

---

## 🤝 المساهمة

### خطوات المساهمة

1. Fork المشروع
2. أنشئ فرع للميزة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. افتح Pull Request

### معايير Pull Request

- ✅ كود نظيف ومنظم
- ✅ تعليقات واضحة
- ✅ اختبارات (إن وجدت)
- ✅ توثيق للميزات الجديدة
- ✅ لا توجد أخطاء في Console

---

## 📞 الدعم

للحصول على المساعدة:
1. راجع ملف `README.md`
2. راجع ملف `INSTALLATION.md`
3. راجع ملف `SECURITY.md`
4. افتح Issue في GitHub

---

© 2025 بوصلتي - دليل التطوير

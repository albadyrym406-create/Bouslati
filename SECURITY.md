# 🔒 دليل الأمان - مشروع بوصلتي

## نظرة عامة

تم تطبيق معايير أمان عالية في المشروع لحماية بيانات المستخدمين والنظام.

---

## 🛡️ ميزات الأمان المطبقة

### Backend Security

#### 1. تشفير كلمات المرور
- ✅ استخدام **bcrypt** لتشفير كلمات المرور
- ✅ Salt rounds = 10
- ✅ لا يتم تخزين كلمات المرور بنص واضح أبداً

```javascript
const hashedPassword = await bcrypt.hash(password, 10);
```

#### 2. JSON Web Tokens (JWT)
- ✅ مصادقة آمنة باستخدام JWT
- ✅ صلاحية التوكن: 7 أيام
- ✅ التوكن يحتوي على: ID, Email, Role فقط
- ✅ لا يحتوي على معلومات حساسة

```javascript
const token = jwt.sign(
  { id: user.id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);
```

#### 3. التحقق من الصلاحيات
- ✅ Middleware للتحقق من التوكن
- ✅ التحقق من صلاحيات المستخدم (Role-Based Access Control)
- ✅ منع الوصول غير المصرح به

```javascript
router.get('/specialist-bookings', verifyToken, checkRole('specialist'), ...)
```

#### 4. حماية من SQL Injection
- ✅ استخدام Parameterized Queries
- ✅ عدم دمج المدخلات مباشرة في الاستعلامات

```javascript
db.get('SELECT * FROM users WHERE email = ?', [email], ...)
```

#### 5. Validation للبيانات
- ✅ استخدام express-validator
- ✅ التحقق من صحة البريد الإلكتروني
- ✅ التحقق من طول كلمة المرور (6 أحرف على الأقل)
- ✅ التحقق من نوع البيانات

```javascript
body('email').isEmail().withMessage('البريد الإلكتروني غير صالح'),
body('password').isLength({ min: 6 })
```

#### 6. Security Headers
- ✅ X-Content-Type-Options: nosniff
- ✅ X-Frame-Options: DENY
- ✅ X-XSS-Protection: 1; mode=block
- ✅ Content-Security-Policy
- ✅ إخفاء معلومات الخادم (X-Powered-By)

#### 7. Rate Limiting
- ✅ حد أقصى: 100 طلب في الدقيقة لكل IP
- ✅ حماية من هجمات DDoS
- ✅ حماية من Brute Force Attacks

#### 8. CORS Protection
- ✅ السماح فقط للنطاقات المحددة
- ✅ يمكن تخصيصها في ملف .env

```env
ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

#### 9. حد أقصى لحجم الطلب
- ✅ 10MB كحد أقصى
- ✅ منع رفع ملفات ضخمة

#### 10. معالجة الأخطاء الآمنة
- ✅ عدم كشف تفاصيل الأخطاء في الإنتاج
- ✅ رسائل خطأ عامة للمستخدم
- ✅ تسجيل الأخطاء في السيرفر فقط

---

### Frontend Security

#### 1. تحسين تسجيل الدخول
- ✅ محاولة الاتصال بـ Backend API أولاً
- ✅ Fallback للوضع المحلي (للتطوير فقط)
- ✅ عدم حفظ كلمات المرور في sessionStorage

#### 2. ملف security.js
- ✅ دوال للتحقق من تسجيل الدخول
- ✅ التحقق من الصلاحيات
- ✅ تسجيل خروج آمن
- ✅ حماية من XSS
- ✅ التحقق من صحة المدخلات
- ✅ طلبات API آمنة

#### 3. حماية الصفحات
```javascript
// استخدام في بداية كل صفحة محمية
protectPage('student'); // للطلاب فقط
protectPage('specialist'); // للأخصائيين فقط
```

#### 4. تنظيف المدخلات (XSS Protection)
```javascript
const cleanInput = sanitizeInput(userInput);
```

#### 5. طلبات API آمنة
```javascript
const data = await secureApiRequest('/tests/my-results', {
  method: 'GET'
});
```

---

## ⚠️ نقاط يجب تحسينها للإنتاج

### 1. تغيير JWT_SECRET
```env
# في ملف .env
JWT_SECRET=استخدم-مفتاح-عشوائي-قوي-جداً-هنا
```

يمكنك توليد مفتاح قوي:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 2. استخدام HTTPS
- ✅ في الإنتاج، استخدم HTTPS فقط
- ✅ احصل على شهادة SSL (Let's Encrypt مجاني)

### 3. قاعدة بيانات أقوى
- للإنتاج، استخدم PostgreSQL أو MySQL بدلاً من SQLite
- فعّل النسخ الاحتياطي التلقائي

### 4. تفعيل Helmet.js
```bash
npm install helmet
```

```javascript
const helmet = require('helmet');
app.use(helmet());
```

### 5. تسجيل الأحداث (Logging)
```bash
npm install winston
```

### 6. مراقبة الأمان
- استخدم أدوات مثل Snyk للكشف عن الثغرات
- فحص دوري للمكتبات

```bash
npm audit
npm audit fix
```

### 7. النسخ الاحتياطي
- نسخ احتياطي يومي لقاعدة البيانات
- تخزين النسخ في مكان آمن

### 8. متغيرات البيئة
- لا ترفع ملف .env إلى Git
- استخدم خدمات إدارة الأسرار (Secrets Management)

---

## 🔐 أفضل الممارسات

### للمطورين

1. **لا تشارك ملف .env**
   - أضفه إلى .gitignore
   - استخدم .env.example للمشاركة

2. **راجع الكود**
   - فحص الثغرات الأمنية
   - مراجعة الأكواد قبل النشر

3. **حدّث المكتبات**
   ```bash
   npm update
   npm audit fix
   ```

4. **اختبر الأمان**
   - اختبار اختراق بسيط
   - فحص الثغرات الشائعة (OWASP Top 10)

### للمستخدمين

1. **كلمات مرور قوية**
   - 8 أحرف على الأقل
   - مزيج من أحرف وأرقام ورموز

2. **لا تشارك بيانات الدخول**
   - كل مستخدم له حساب خاص

3. **سجّل الخروج**
   - خاصة على الأجهزة المشتركة

4. **راقب النشاط**
   - تحقق من سجل الدخول
   - أبلغ عن أي نشاط مشبوه

---

## 📊 مستوى الأمان الحالي

| الميزة | الحالة | المستوى |
|--------|--------|---------|
| تشفير كلمات المرور | ✅ | عالي |
| JWT Authentication | ✅ | عالي |
| Role-Based Access | ✅ | عالي |
| SQL Injection Protection | ✅ | عالي |
| XSS Protection | ✅ | متوسط |
| CSRF Protection | ⚠️ | يحتاج تحسين |
| Rate Limiting | ✅ | متوسط |
| HTTPS | ❌ | للإنتاج |
| Security Headers | ✅ | عالي |
| Input Validation | ✅ | عالي |

**التقييم العام: 8.5/10** 🌟

---

## 🆘 الإبلاغ عن ثغرة أمنية

إذا وجدت ثغرة أمنية:
1. لا تنشرها علناً
2. أرسل تقرير مفصل
3. انتظر الرد والإصلاح

---

## 📚 مراجع مفيدة

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Express Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

---

© 2025 بوصلتي - الأمان أولوية

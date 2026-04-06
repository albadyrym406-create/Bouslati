# 🚀 نشر مشروع بوصلتي على Netlify

## المتطلبات المسبقة

1. **حساب Netlify**: [سجل مجاناً](https://netlify.com)
2. **Node.js**: الإصدار 18 أو أحدث
3. **Git**: للتحكم في الإصدارات

## خطوات النشر

### 1. إعداد Git Repository

```bash
# في مجلد المشروع
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### 2. رفع المشروع إلى GitHub

```bash
# إنشاء repository جديد على GitHub
git remote add origin https://github.com/YOUR_USERNAME/bouslati.git
git push -u origin main
```

### 3. ربط Netlify مع GitHub

1. اذهب إلى [Netlify](https://netlify.com)
2. اختر **Add new site** → **Import an existing project**
3. اختر GitHub
4. اختر repository المشروع
5. اضغط **Deploy site**

### 4. إعداد متغيرات البيئة

في لوحة تحكم Netlify:
1. **Site settings** → **Build & deploy** → **Environment**
2. أضف المتغيرات التالية:

```env
JWT_SECRET=bouslati-secret-key-2025-change-in-production
SUPABASE_URL=https://sjsgldmsdtgqelbwvsgl.supabase.co
SUPABASE_ANON_KEY=sb_publishable_aa5lDh2273Y7slV0ROXzkA_O0xzgbxn
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqc2dsZG1zZHRncWVsYnd2c2dsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTQ0NzA5MiwiZXhwIjoyMDkxMDIzMDkyfQ.gvi935G13tgVMHYRgBisK9Y9wHt5nmEYa_ad687MWTk
NODE_ENV=production
```

### 5. التكوين التلقائي

يستخدم `netlify.toml` الموجود في المشروع:
- **Build command**: ``
- **Publish directory**: `z`
- **Functions**: `netlify/functions`
- **Redirects**: معالجة جميع الطلبات بشكل صحيح

### 6. البناء والنشر

بعد رفع أي تحديث إلى GitHub:
```bash
git add .
git commit -m "Update"
git push origin main
```

سيتم البناء والنشر تلقائياً! ✅

## 🔧 استكشاف الأخطاء

### خطأ: "Build failed"
1. تحقق من logs في Netlify Dashboard
2. تأكد من أن جميع dependencies مثبتة

### خطأ: "Function returns undefined"
تأكد من أن `backend/server.js` يُصدِّر Express app بشكل صحيح

### خطأ: "Cannot find module"
```bash
# تحديث dependencies
cd backend
npm install
git add package-lock.json
git commit -m "Update dependencies"
git push
```

## 📊 مراقبة الموقع

- **Deployments**: علامة تبويب Deployments في Netlify
- **Functions**: علامة تبويب Functions للـ logs
- **Analytics**: Netlify Analytics (مجاني)
- **Performance**: Netlify Analytics + Speed

## 💡 نصائح الأداء

1. **استخدام CDN**: Netlify يوفر CDN عالمي تلقائياً
2. **Caching**: تم تفعيل الـ caching للملفات الثابتة
3. **Compression**: يتم ضغط الملفات تلقائياً
4. **Serverless Functions**: توسيع تلقائي للـ API

## 🌐 الرابط النهائي

بعد النشر، ستحصل على رابط مثل:
```
https://bouslati-career-guidance.netlify.app
```

أو استخدم domain مخصص:
1. اذهب إلى **Site settings** → **Domain management**
2. أضف domain خاص بك

## 📞 الدعم

إذا واجهت مشاكل:
1. تحقق من [Netlify Docs](https://docs.netlify.com)
2. راجع [Netlify Community](https://community.netlify.com)
3. تحقق من logs في Netlify Dashboard

---

**✅ نصيحة**: احتفظ بنسخة احتياطية من ملف `.env` محلياً ولا ترسله إلى Git!
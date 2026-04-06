# 🚀 نشر مشروع بوصلتي على Vercel

## المتطلبات المسبقة

1. **حساب Vercel**: [سجل مجاناً](https://vercel.com)
2. **Node.js**: الإصدار 18 أو أحدث
3. **Git**: للتحكم في الإصدارات

## خطوات النشر

### 1. تثبيت Vercel CLI
```bash
npm install -g vercel
```

### 2. تسجيل الدخول
```bash
vercel login
```

### 3. النشر لأول مرة
```bash
vercel
```
سيطلب منك:
- تأكيد المشروع: اضغط `Y`
- ربط المشروع: اختر حساب Vercel الخاص بك
- اسم المشروع: اتركه كما هو أو غيّره
- مسار المشروع: اضغط `Enter`

### 4. إعداد متغيرات البيئة

في لوحة تحكم Vercel:
1. اذهب إلى: **Project Settings** → **Environment Variables**
2. أضف المتغيرات التالية:

```env
JWT_SECRET=bouslati-secret-key-2025-change-in-production
SUPABASE_URL=https://sjsgldmsdtgqelbwvsgl.supabase.co
SUPABASE_ANON_KEY=sb_publishable_aa5lDh2273Y7slV0ROXzkA_O0xzgbxn
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqc2dsZG1zZHRncWVsYnd2c2dsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTQ0NzA5MiwiZXhwIjoyMDkxMDIzMDkyfQ.gvi935G13tgVMHYRgBisK9Y9wHt5nmEYa_ad687MWTk
NODE_ENV=production
```

### 5. النشر النهائي
```bash
vercel --prod
```

## 🔧 استكشاف الأخطاء

### خطأ: "Cannot find module"
تأكد من أن جميع dependencies مثبتة:
```bash
cd backend
npm install
```

### خطأ: "Environment variable not found"
تأكد من إضافة جميع متغيرات البيئة في Vercel Dashboard.

### خطأ: "Build failed"
تحقق من logs البناء في Vercel Dashboard.

## 📊 مراقبة الموقع

- **Analytics**: Vercel Analytics
- **Logs**: Vercel Functions Logs
- **Performance**: Vercel Speed Insights

## 🔄 تحديث المشروع

لتحديث المشروع بعد التعديلات:
```bash
vercel --prod
```

## 🌐 الرابط النهائي

بعد النشر، ستحصل على رابط مثل:
```
https://bouslati-career-guidance.vercel.app
```

## 📞 الدعم

إذا واجهت مشاكل:
1. تحقق من [Vercel Documentation](https://vercel.com/docs)
2. راجع [Vercel Community](https://vercel.com/community)
3. تحقق من logs في Vercel Dashboard

---

**✅ نصيحة**: احتفظ بنسخة احتياطية من ملف `.env` محلياً ولا ترسله إلى Git!
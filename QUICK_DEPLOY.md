# 🎯 دليل النشر السريع - مشروع بوصلتي

## ⚡ النشر في 5 دقائق فقط!

### الخطوة 1: إعداد Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل حساب مجاني
3. قم بتثبيت Vercel CLI:
   ```bash
   npm install -g vercel
   ```

### الخطوة 2: النشر
1. افتح Command Prompt أو PowerShell
2. انتقل إلى مجلد المشروع:
   ```bash
   cd "مسار المشروع"
   ```
3. قم بتسجيل الدخول:
   ```bash
   vercel login
   ```
4. انشر المشروع:
   ```bash
   vercel
   ```

### الخطوة 3: إعداد متغيرات البيئة
في لوحة تحكم Vercel:
1. **Project Settings** → **Environment Variables**
2. أضف هذه المتغيرات:

| Variable | Value |
|----------|--------|
| `JWT_SECRET` | `bouslati-secret-key-2025-change-in-production` |
| `SUPABASE_URL` | `https://sjsgldmsdtgqelbwvsgl.supabase.co` |
| `SUPABASE_ANON_KEY` | `sb_publishable_aa5lDh2273Y7slV0ROXzkA_O0xzgbxn` |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqc2dsZG1zZHRncWVsYnd2c2dsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTQ0NzA5MiwiZXhwIjoyMDkxMDIzMDkyfQ.gvi935G13tgVMHYRgBisK9Y9wHt5nmEYa_ad687MWTk` |
| `NODE_ENV` | `production` |

### الخطوة 4: النشر النهائي
```bash
vercel --prod
```

## ✅ تم! موقعك جاهز!

ستحصل على رابط مثل:
```
https://bouslati-career-guidance.vercel.app
```

## 🔐 بيانات الدخول
- **البريد:** admin@gmail.com
- **كلمة المرور:** 123456

## 🆘 مشاكل شائعة

### "vercel command not found"
```bash
npm install -g vercel
```

### "Build failed"
تحقق من logs في Vercel Dashboard

### "Environment variables missing"
تأكد من إضافتها في Project Settings

## 📞 تحتاج مساعدة؟
- 📧 البريد: support@bouslati.com
- 📱 واتساب: +968 92549426
- 🌐 الموقع: bouslati-career-guidance.vercel.app

---

**🚀 استمتع بموقعك الجديد!**
# 🎯 دليل النشر السريع - Netlify

## ⚡ النشر في 10 دقائق فقط!

### الخطوة 1: إعداد Git
```bash
cd "مسار المشروع"
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### الخطوة 2: رفع على GitHub
1. اذهب إلى [github.com](https://github.com) وأنشئ repository جديد
2. سمّه `bouslati-career-guidance`
3. ثم:
```bash
git remote add origin https://github.com/YOUR_USERNAME/bouslati-career-guidance.git
git push -u origin main
```

### الخطوة 3: ربط مع Netlify
1. اذهب إلى [netlify.com](https://netlify.com)
2. سجل بـ GitHub
3. اختر **Add new site** → **Import an existing project**
4. اختر GitHub وحدد الـ repository
5. اختر **Deploy site** ✨

### الخطوة 4: إضافة متغيرات البيئة
في Netlify Dashboard:
1. **Site settings** → **Build & deploy** → **Environment**
2. أضف هذه المتغيرات:

| Variable | Value |
|----------|--------|
| `JWT_SECRET` | `bouslati-secret-key-2025-change-in-production` |
| `SUPABASE_URL` | `https://sjsgldmsdtgqelbwvsgl.supabase.co` |
| `SUPABASE_ANON_KEY` | `sb_publishable_aa5lDh2273Y7slV0ROXzkA_O0xzgbxn` |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqc2dsZG1zZHRncWVsYnd2c2dsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTQ0NzA5MiwiZXhwIjoyMDkxMDIzMDkyfQ.gvi935G13tgVMHYRgBisK9Y9wHt5nmEYa_ad687MWTk` |
| `NODE_ENV` | `production` |

### الخطوة 5: تحديث النشر
```bash
# بعد أي تعديل
git add .
git commit -m "Your message"
git push origin main
```

يتم البناء والنشر تلقائياً! ✅

## ✅ تم! موقعك جاهز!

ستحصل على رابط مثل:
```
https://bouslati-career-guidance.netlify.app
```

## 🔐 بيانات الدخول
- **البريد:** admin@gmail.com
- **كلمة المرور:** 123456

## 📌 ملفات التكوين المستخدمة
- `netlify.toml` - تكوين البناء والنشر
- `.netlifyignore` - الملفات المستثناة
- `netlify/functions/server.js` - الـ API

## 🆘 مشاكل شائعة

### موقعي يظهر 404
تأكد من أن جميع الملفات الثابتة في المجلد الجذر

### API لا يعمل
تحقق من متغيرات البيئة في Netlify Dashboard

### Build failed
افتح logs في Netlify Dashboard وابحث عن الخطأ

## 🌟 مميزات Netlify
- ✅ **مجاني** (مع حد 300 دقيقة build شهرياً)
- ✅ **CD/CI تلقائي** (مع كل push إلى GitHub)
- ✅ **SSL مجاني** (HTTPS)
- ✅ **Serverless Functions** (مجاني 125,000 طلب/شهر)
- ✅ **CDN عالمي**
- ✅ **Preview deployments** (لكل Pull Request)

## 📞 تحتاج مساعدة؟
- 🌐 [Netlify Docs](https://docs.netlify.com)
- 💬 [Netlify Community](https://community.netlify.com)
- 📧 [Netlify Support](https://support.netlify.com)

---

**🚀 علامة النجاح = موقعك يعمل بدون خوادم مملة!**
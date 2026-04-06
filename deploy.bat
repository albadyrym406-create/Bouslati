@echo off
echo 🚀 بدء نشر مشروع بوصلتي على Vercel...
echo.

echo 🔐 التحقق من تسجيل الدخول...
vercel login

echo.
echo 📦 نشر المشروع...
vercel --prod

echo.
echo ✅ تم النشر بنجاح!
echo 🌐 يمكنك الآن زيارة موقعك على الرابط الذي ظهر أعلاه
pause
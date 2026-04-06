#!/bin/bash

echo "🚀 بدء نشر مشروع بوصلتي على Vercel..."

# التحقق من وجود Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI غير مثبت. قم بتثبيته أولاً:"
    echo "npm install -g vercel"
    exit 1
fi

# تسجيل الدخول إلى Vercel (إذا لم يكن مسجل دخول)
echo "🔐 التحقق من تسجيل الدخول..."
vercel login

# نشر المشروع
echo "📦 نشر المشروع..."
vercel --prod

echo "✅ تم النشر بنجاح!"
echo "🌐 يمكنك الآن زيارة موقعك على الرابط الذي ظهر أعلاه"
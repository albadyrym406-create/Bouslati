#!/usr/bin/env node

/**
 * 🚀 نشر مشروع بوصلتي على Netlify
 * 
 * هذا السكريبت يساعدك على النشر بسهولة
 * 
 * الاستخدام:
 *   node deploy-netlify.js
 */

const { exec } = require('child_process');
const path = require('path');

console.log('\n========================================');
console.log('🚀 نشر مشروع بوصلتي على Netlify');
console.log('========================================\n');

// الخطوة 1: التحقق من git
console.log('📋 الخطوة 1: التحقق من Git...');
exec('git status', (error) => {
  if (error) {
    console.log('❌ Git غير مهيأ. تشغيل: git init');
    exec('git init', () => {
      console.log('✅ Git تم تهيئته');
      continueDeployment();
    });
  } else {
    console.log('✅ Git مهيأ بالفعل');
    continueDeployment();
  }
});

function continueDeployment() {
  console.log('\n📋 الخطوة 2: التحقق من ملفات التكوين...');
  
  const fs = require('fs');
  
  const requiredFiles = [
    'netlify.toml',
    '.netlifyignore',
    'netlify/functions/server.js',
    'backend/package.json'
  ];
  
  let allFilesExist = true;
  
  requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`✅ ${file}`);
    } else {
      console.log(`❌ ${file} - في انتظار الإنشاء`);
      allFilesExist = false;
    }
  });
  
  if (!allFilesExist) {
    console.log('\n⚠️ بعض الملفات مفقودة. تأكد من تشغيل النشر من المجلد الجذر.');
    process.exit(1);
  }
  
  console.log('\n📋 الخطوة 3: التحقق من dependencies...');
  
  exec('cd backend && npm list serverless-http', (error) => {
    if (error) {
      console.log('⚠️ serverless-http غير مثبت. التثبيت...');
      exec('cd backend && npm install serverless-http', () => {
        console.log('✅ serverless-http تم تثبيته');
        showNextSteps();
      });
    } else {
      console.log('✅ serverless-http مثبت بالفعل');
      showNextSteps();
    }
  });
}

function showNextSteps() {
  console.log('\n========================================');
  console.log('✅ تم التحضير بنجاح!');
  console.log('========================================\n');
  
  console.log('📖 الخطوات التالية:\n');
  
  console.log('1️⃣  أضف مشروعك إلى Git:');
  console.log('    git add .');
  console.log('    git commit -m "Initial commit"\n');
  
  console.log('2️⃣  رفع على GitHub:');
  console.log('    git remote add origin https://github.com/YOUR_USERNAME/repo.git');
  console.log('    git push -u origin main\n');
  
  console.log('3️⃣  في Netlify Dashboard:');
  console.log('    • Add new site');
  console.log('    • Import an existing project');
  console.log('    • اختر GitHub');
  console.log('    • اختر المشروع');
  console.log('    • Deploy site\n');
  
  console.log('4️⃣  أضف متغيرات البيئة:');
  console.log('    Site settings → Build & deploy → Environment');
  console.log('    • JWT_SECRET');
  console.log('    • SUPABASE_URL');
  console.log('    • SUPABASE_ANON_KEY');
  console.log('    • SUPABASE_SERVICE_ROLE_KEY');
  console.log('    • NODE_ENV=production\n');
  
  console.log('📖 اقرأ QUICK_NETLIFY.md للمزيد من التفاصيل\n');
  
  console.log('========================================');
  console.log('🚀 استمتع بموقعك المنشور!');
  console.log('========================================\n');
}

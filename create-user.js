const bcrypt = require('bcrypt');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function createUser() {
  const username = 'admin';
  const password = '123456';
  const email = 'admin@gmail.com';

  try {
    // تشفير كلمة المرور
    const passwordHash = await bcrypt.hash(password, 10);

    // إدراج المستخدم في قاعدة البيانات
    const { data, error } = await supabase
      .from('users')
      .insert({
        username: username,
        email: email,
        password_hash: passwordHash,
        role: 'admin'
      })
      .select();

    if (error) {
      console.error('❌ خطأ في إنشاء المستخدم:', error.message);
      return;
    }

    console.log('✅ تم إنشاء المستخدم بنجاح!');
    console.log('📋 البيانات:');
    console.log(`   اسم المستخدم: ${username}`);
    console.log(`   البريد الإلكتروني: ${email}`);
    console.log(`   كلمة المرور: ${password}`);
    console.log(`   الدور: admin`);
    console.log(`   ID: ${data[0].id}`);
  } catch (err) {
    console.error('❌ خطأ:', err.message);
  }
}

createUser();

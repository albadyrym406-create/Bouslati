require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ متغيرات البيئة SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY مطلوبة');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// دالة للتحقق من الاتصال
const testConnection = async () => {
  try {
    const { data, error } = await supabase.from('users').select('count').limit(1);
    if (error) throw error;
    console.log('✅ تم الاتصال بقاعدة البيانات Supabase بنجاح');
  } catch (err) {
    console.error('❌ خطأ في الاتصال بقاعدة البيانات:', err.message);
  }
};

// تهيئة الجداول (إذا لم تكن موجودة)
const initialize = async () => {
  try {
    // إنشاء جدول المستخدمين
    const { error: usersError } = await supabase.rpc('create_users_table_if_not_exists');
    if (usersError) console.log('جدول المستخدمين موجود بالفعل أو تم إنشاؤه');

    // إنشاء جدول نتائج الاختبارات
    const { error: testsError } = await supabase.rpc('create_test_results_table_if_not_exists');
    if (testsError) console.log('جدول نتائج الاختبارات موجود بالفعل أو تم إنشاؤه');

    // إنشاء جدول الحجوزات
    const { error: bookingsError } = await supabase.rpc('create_bookings_table_if_not_exists');
    if (bookingsError) console.log('جدول الحجوزات موجود بالفعل أو تم إنشاؤه');

    // إنشاء جدول المكتبة
    const { error: libraryError } = await supabase.rpc('create_library_books_table_if_not_exists');
    if (libraryError) console.log('جدول المكتبة موجود بالفعل أو تم إنشاؤه');

    // إضافة مستخدمين افتراضيين
    const bcrypt = require('bcryptjs');
    const studentPass = bcrypt.hashSync('12345678', 10);
    const specialistPass = bcrypt.hashSync('teacher2025', 10);

    const { error: insertError } = await supabase
      .from('users')
      .upsert([
        {
          email: 'student@bouslati.com',
          password: studentPass,
          name: 'طالب تجريبي',
          role: 'student',
          grade: 'العاشر',
          phone: '92000000'
        },
        {
          email: 'naeem@bouslati.com',
          password: specialistPass,
          name: 'نعيم الدبدوب',
          role: 'specialist',
          phone: '92549426'
        }
      ], { onConflict: 'email' });

    if (insertError) {
      console.error('خطأ في إضافة المستخدمين الافتراضيين:', insertError.message);
    } else {
      console.log('✅ تم تهيئة قاعدة البيانات بنجاح');
    }
  } catch (err) {
    console.error('خطأ في تهيئة قاعدة البيانات:', err.message);
  }
};

module.exports = { supabase, initialize, testConnection };

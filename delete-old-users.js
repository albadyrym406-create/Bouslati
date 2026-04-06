const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function deleteOldUser() {
  try {
    // حذف المستخدم بدون email
    const { error } = await supabase
      .from('users')
      .delete()
      .is('email', null);

    if (error) {
      console.error('❌ خطأ في حذف:', error.message);
      return;
    }

    console.log('✅ تم حذف المستخدمين القدماء بدون email');
  } catch (err) {
    console.error('❌ خطأ:', err.message);
  }
}

deleteOldUser();

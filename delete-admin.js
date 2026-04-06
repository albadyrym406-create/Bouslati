const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function deleteAdminUser() {
  try {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('username', 'admin');

    if (error) {
      console.error('❌ خطأ في حذف:', error.message);
      return;
    }

    console.log('✅ تم حذف المستخدم admin');
  } catch (err) {
    console.error('❌ خطأ:', err.message);
  }
}

deleteAdminUser();

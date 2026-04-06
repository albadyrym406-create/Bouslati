const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function importPrograms() {
  const programs = [];
  const csvPath = path.join(__dirname, '../data/all.csv');

  fs.createReadStream(csvPath)
    .pipe(csv())
    .on('data', (data) => {
      // تجاهل الصفوف الفارغة
      if (!data.Program_Name || data.Program_Name.trim() === '') {
        return;
      }
      programs.push({
        program_name: data.Program_Name,
        program_code: data.Program_Code,
        institution: data.Institution,
        country: data.Country,
        admission_requirements: data.Admission_Requirements,
        program_type: data.Program_Type,
        field: data.Field
      });
    })
    .on('end', async () => {
      console.log(`استيراد ${programs.length} برنامج...`);

      const { error } = await supabase
        .from('programs')
        .insert(programs);

      if (error) {
        console.error('خطأ في الاستيراد:', error);
      } else {
        console.log('تم الاستيراد بنجاح!');
      }
    })
    .on('error', (err) => {
      console.error('خطأ في قراءة CSV:', err);
    });
}

importPrograms();
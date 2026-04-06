const express = require('express');
const router = express.Router();
const { supabase } = require('../config/database');

// قراءة البرامج من Supabase
router.get('/', async (req, res) => {
  try {
    const { field, place, type, code } = req.query;
    let query = supabase.from('programs').select('*');

    // تطبيق الفلاتر
    if (field && field !== 'all') {
      query = query.eq('field', field);
    }

    if (place && place !== 'any') {
      if (place === 'oman') {
        query = query.or('country.ilike.%oman%,country.ilike.%عمان%');
      } else if (place === 'abroad') {
        query = query.not('country', 'ilike', '%oman%').not('country', 'ilike', '%عمان%');
      }
    }

    if (type && type !== 'any') {
      query = query.ilike('program_type', `%${type}%`);
    }

    if (code) {
      query = query.ilike('program_code', `%${code}%`);
    }

    const { data: programs, error } = await query;

    if (error) throw error;

    res.json({
      success: true,
      count: programs.length,
      programs: programs
    });
  } catch (err) {
    console.error('خطأ في جلب البرامج:', err);
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم'
    });
  }
});

module.exports = router;

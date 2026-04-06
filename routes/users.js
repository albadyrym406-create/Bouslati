const express = require('express');
const router = express.Router();
const { supabase } = require('../config/database');
const { verifyToken, checkRole } = require('../middleware/auth');

// الحصول على معلومات المستخدم الحالي
router.get('/me', verifyToken, async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, name, role, grade, phone, created_at')
      .eq('id', req.user.id)
      .single();

    if (error) {
      return res.status(500).json({
        success: false,
        message: 'خطأ في جلب البيانات'
      });
    }

    res.json({
      success: true,
      user
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم'
    });
  }
});

// الحصول على قائمة الأخصائيين
router.get('/specialists', verifyToken, async (req, res) => {
  try {
    const { data: specialists, error } = await supabase
      .from('users')
      .select('id, name, email, phone')
      .eq('role', 'specialist');

    if (error) {
      return res.status(500).json({
        success: false,
        message: 'خطأ في جلب الأخصائيين'
      });
    }

    res.json({
      success: true,
      specialists
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'خطأ في الخادم'
    });
  }
});

module.exports = router;

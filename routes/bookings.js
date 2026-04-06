const express = require('express');
const router = express.Router();
const { db } = require('../config/database');
const { verifyToken, checkRole } = require('../middleware/auth');

// إنشاء حجز جديد
router.post('/', verifyToken, checkRole('student'), (req, res) => {
  const { specialist_id, date, time_slot, notes } = req.body;
  const student_id = req.user.id;

  // التحقق من عدم وجود حجز في نفس الوقت
  db.get(
    'SELECT id FROM bookings WHERE specialist_id = ? AND date = ? AND time_slot = ? AND status != "cancelled"',
    [specialist_id, date, time_slot],
    (err, existing) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في التحقق من الحجز'
        });
      }

      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'هذا الموعد محجوز بالفعل'
        });
      }

      db.run(
        'INSERT INTO bookings (student_id, specialist_id, date, time_slot, notes) VALUES (?, ?, ?, ?, ?)',
        [student_id, specialist_id, date, time_slot, notes],
        function(err) {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'خطأ في إنشاء الحجز'
            });
          }

          res.status(201).json({
            success: true,
            message: 'تم إنشاء الحجز بنجاح',
            bookingId: this.lastID
          });
        }
      );
    }
  );
});

// الحصول على حجوزات الطالب
router.get('/my-bookings', verifyToken, checkRole('student'), (req, res) => {
  db.all(
    `SELECT b.*, u.name as specialist_name, u.phone as specialist_phone
     FROM bookings b
     JOIN users u ON b.specialist_id = u.id
     WHERE b.student_id = ?
     ORDER BY b.date DESC, b.time_slot`,
    [req.user.id],
    (err, bookings) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في جلب الحجوزات'
        });
      }

      res.json({
        success: true,
        bookings
      });
    }
  );
});

// الحصول على حجوزات الأخصائي
router.get('/specialist-bookings', verifyToken, checkRole('specialist', 'admin'), (req, res) => {
  const { date, month } = req.query;
  let query = `
    SELECT b.*, 
           s.name as student_name, s.email as student_email, 
           s.phone as student_phone, s.grade as student_grade
    FROM bookings b
    JOIN users s ON b.student_id = s.id
    WHERE b.specialist_id = ?
  `;

  const params = [req.user.id];

  if (date) {
    query += ' AND b.date = ?';
    params.push(date);
  } else if (month) {
    query += ' AND strftime("%Y-%m", b.date) = ?';
    params.push(month);
  }

  query += ' ORDER BY b.date, b.time_slot';

  db.all(query, params, (err, bookings) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: 'خطأ في جلب الحجوزات'
      });
    }

    res.json({
      success: true,
      bookings
    });
  });
});

// تحديث حالة الحجز
router.patch('/:id/status', verifyToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
    return res.status(400).json({
      success: false,
      message: 'حالة غير صالحة'
    });
  }

  db.run(
    'UPDATE bookings SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [status, id],
    function(err) {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في تحديث الحجز'
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          success: false,
          message: 'الحجز غير موجود'
        });
      }

      res.json({
        success: true,
        message: 'تم تحديث حالة الحجز بنجاح'
      });
    }
  );
});

// حذف حجز
router.delete('/:id', verifyToken, (req, res) => {
  const { id } = req.params;

  db.run(
    'DELETE FROM bookings WHERE id = ? AND (student_id = ? OR specialist_id = ?)',
    [id, req.user.id, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في حذف الحجز'
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          success: false,
          message: 'الحجز غير موجود أو ليس لديك صلاحية لحذفه'
        });
      }

      res.json({
        success: true,
        message: 'تم حذف الحجز بنجاح'
      });
    }
  );
});

module.exports = router;

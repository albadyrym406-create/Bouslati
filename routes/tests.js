const express = require('express');
const router = express.Router();
const { db } = require('../config/database');
const { verifyToken, checkRole } = require('../middleware/auth');

// حفظ نتيجة اختبار
router.post('/submit', verifyToken, checkRole('student'), (req, res) => {
  const { answers, scores, percentiles } = req.body;
  const userId = req.user.id;

  db.run(
    'INSERT INTO test_results (user_id, answers, scores, percentiles) VALUES (?, ?, ?, ?)',
    [userId, JSON.stringify(answers), JSON.stringify(scores), JSON.stringify(percentiles)],
    function(err) {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في حفظ النتيجة'
        });
      }

      res.json({
        success: true,
        message: 'تم حفظ النتيجة بنجاح',
        resultId: this.lastID
      });
    }
  );
});

// الحصول على نتائج الطالب
router.get('/my-results', verifyToken, checkRole('student'), (req, res) => {
  db.all(
    'SELECT * FROM test_results WHERE user_id = ? ORDER BY completed_at DESC',
    [req.user.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في جلب النتائج'
        });
      }

      res.json({
        success: true,
        results: results.map(r => ({
          ...r,
          answers: JSON.parse(r.answers),
          scores: JSON.parse(r.scores),
          percentiles: JSON.parse(r.percentiles)
        }))
      });
    }
  );
});

// الحصول على جميع النتائج (للأخصائي)
router.get('/all', verifyToken, checkRole('specialist', 'admin'), (req, res) => {
  const { grade } = req.query;

  let query = `
    SELECT tr.*, u.name, u.email, u.grade, u.phone
    FROM test_results tr
    JOIN users u ON tr.user_id = u.id
    WHERE u.role = 'student'
  `;

  const params = [];
  if (grade) {
    query += ' AND u.grade = ?';
    params.push(grade);
  }

  query += ' ORDER BY tr.completed_at DESC';

  db.all(query, params, (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: 'خطأ في جلب النتائج'
      });
    }

    res.json({
      success: true,
      results: results.map(r => ({
        ...r,
        answers: JSON.parse(r.answers),
        scores: JSON.parse(r.scores),
        percentiles: JSON.parse(r.percentiles)
      }))
    });
  });
});

// الحصول على نتيجة محددة
router.get('/:id', verifyToken, (req, res) => {
  const { id } = req.params;

  db.get(
    `SELECT tr.*, u.name, u.email, u.grade, u.phone
     FROM test_results tr
     JOIN users u ON tr.user_id = u.id
     WHERE tr.id = ?`,
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في جلب النتيجة'
        });
      }

      if (!result) {
        return res.status(404).json({
          success: false,
          message: 'النتيجة غير موجودة'
        });
      }

      // التحقق من الصلاحيات
      if (req.user.role === 'student' && result.user_id !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'ليس لديك صلاحية لعرض هذه النتيجة'
        });
      }

      res.json({
        success: true,
        result: {
          ...result,
          answers: JSON.parse(result.answers),
          scores: JSON.parse(result.scores),
          percentiles: JSON.parse(result.percentiles)
        }
      });
    }
  );
});

module.exports = router;

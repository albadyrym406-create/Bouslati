const express = require('express');
const router = express.Router();
const { db } = require('../config/database');
const { verifyToken, checkRole } = require('../middleware/auth');

// الحصول على جميع الكتب
router.get('/', (req, res) => {
  const { type } = req.query;
  let query = 'SELECT * FROM library_books';
  const params = [];

  if (type) {
    query += ' WHERE type = ?';
    params.push(type);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, books) => {
    if (err) {
      return res.status(500).json({
        success: false,
        message: 'خطأ في جلب الكتب'
      });
    }

    res.json({
      success: true,
      books
    });
  });
});

// إضافة كتاب جديد (للأخصائي فقط)
router.post('/', verifyToken, checkRole('specialist', 'admin'), (req, res) => {
  const { title, description, type, link } = req.body;
  const added_by = req.user.id;

  if (!['ebook', 'audio', 'guidance'].includes(type)) {
    return res.status(400).json({
      success: false,
      message: 'نوع الكتاب غير صالح'
    });
  }

  db.run(
    'INSERT INTO library_books (title, description, type, link, added_by) VALUES (?, ?, ?, ?, ?)',
    [title, description, type, link, added_by],
    function(err) {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في إضافة الكتاب'
        });
      }

      res.status(201).json({
        success: true,
        message: 'تم إضافة الكتاب بنجاح',
        bookId: this.lastID
      });
    }
  );
});

// تحديث كتاب
router.put('/:id', verifyToken, checkRole('specialist', 'admin'), (req, res) => {
  const { id } = req.params;
  const { title, description, type, link } = req.body;

  db.run(
    'UPDATE library_books SET title = ?, description = ?, type = ?, link = ? WHERE id = ?',
    [title, description, type, link, id],
    function(err) {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'خطأ في تحديث الكتاب'
        });
      }

      if (this.changes === 0) {
        return res.status(404).json({
          success: false,
          message: 'الكتاب غير موجود'
        });
      }

      res.json({
        success: true,
        message: 'تم تحديث الكتاب بنجاح'
      });
    }
  );
});

// حذف كتاب
router.delete('/:id', verifyToken, checkRole('specialist', 'admin'), (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM library_books WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({
        success: false,
        message: 'خطأ في حذف الكتاب'
      });
    }

    if (this.changes === 0) {
      return res.status(404).json({
        success: false,
        message: 'الكتاب غير موجود'
      });
    }

    res.json({
      success: true,
      message: 'تم حذف الكتاب بنجاح'
    });
  });
});

module.exports = router;

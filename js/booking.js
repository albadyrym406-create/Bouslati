// ================== صفحة حجوزات الاستشارة ==================

import { supabase } from './supabaseClient.js';

let bookings = [];
let bookingsByDate = {};

async function loadBookings() {
  const user = JSON.parse(sessionStorage.getItem('sessionUser'));
  if (!user) {
    alert('يجب تسجيل الدخول أولاً');
    location.href = 'login.html';
    return;
  }

  try {
    // جلب id المستخدم
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('email', user.email)
      .single();

    if (userError) throw userError;

    const userId = userData.id;

    let query = supabase.from('bookings').select(`
      *,
      users!student_id(name, email, phone, grade),
      users!specialist_id(name, email)
    `);

    if (user.role === 'student') {
      // جلب حجوزات الطالب الحالي
      query = query.eq('student_id', userId);
    } else if (user.role === 'specialist') {
      // جلب جميع الحجوزات للأخصائي
      query = query.eq('specialist_id', userId);
    }

    const { data, error } = await query;

    if (error) throw error;

    bookings = data.map(b => ({
      date: b.date,
      name: b.users_student ? b.users_student.name : b.users_specialist.name,
      phone: b.users_student ? b.users_student.phone : b.users_specialist.phone,
      grade: b.users_student ? b.users_student.grade : '',
      slot: b.time_slot,
      details: b.notes || '',
      status: b.status,
      id: b.id
    }));

    bookingsByDate = {};
    bookings.forEach(b => {
      if (!bookingsByDate[b.date]) bookingsByDate[b.date] = [];
      bookingsByDate[b.date].push(b);
    });

    renderCalendar();
  } catch (err) {
    console.error('خطأ في جلب الحجوزات:', err);
    alert('خطأ في جلب البيانات');
  }
}

const menuBtn = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

let current = new Date();
current.setDate(1);

const monthLabel = document.getElementById('monthLabel');
const grid = document.getElementById('calendarGrid');

function renderCalendar() {
  const year = current.getFullYear();
  const month = current.getMonth();

  monthLabel.textContent = current.toLocaleDateString('ar-OM', {
    month: 'long', year: 'numeric'
  });

  grid.innerHTML = "";

  const firstDay = new Date(year, month, 1);
  const startIndex = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < startIndex; i++) {
    const cell = document.createElement('div');
    cell.className = "day empty";
    grid.appendChild(cell);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const weekday = dateObj.getDay();
    const dateStr = dateObj.toISOString().slice(0, 10);

    const cell = document.createElement('div');
    cell.classList.add('day');

    if (weekday >= 0 && weekday <= 4) cell.classList.add('workday');
    else cell.classList.add('offday');

    const has = bookingsByDate[dateStr];
    if (has && has.length) {
      cell.classList.add('has-booking');
    }

    cell.innerHTML = `
      <span class="day-number">${d}</span>
      ${has && has.length ? `<span class="badge">${has.length} موعد</span>` : ``}
    `;

    cell.addEventListener('click', () => {
      showDayDetails(dateObj, has || []);
    });

    grid.appendChild(cell);
  }

  resetDayDetails();
}

function resetDayDetails() {
  document.getElementById('dayTitle').textContent =
    "اختر يومًا من التقويم لعرض مواعيد الاستشارة.";
  document.getElementById('appointmentsList').innerHTML = "";
}

function showDayDetails(dateObj, list) {
  const title = document.getElementById('dayTitle');
  const box = document.getElementById('appointmentsList');
  const niceDate = dateObj.toLocaleDateString('ar-OM', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  if (!list.length) {
    title.textContent = `لا توجد مواعيد في يوم ${niceDate}.`;
    box.innerHTML = "";
    return;
  }

  title.textContent = `مواعيد يوم ${niceDate}`;
  box.innerHTML = "";

  list.forEach(appt => {
    const div = document.createElement('div');
    div.className = "record";
    div.innerHTML = `
      <h4>${appt.name}</h4>
      <p><b>الهاتف:</b> ${appt.phone}</p>
      <p><b>الصف:</b> ${appt.grade}</p>
      <p><b>الحصة / الفترة:</b> ${appt.slot}</p>
      <p><b>تفاصيل الاستشارة:</b> ${appt.details}</p>
    `;
    box.appendChild(div);
  });
}

document.getElementById('prevMonth').addEventListener('click', () => {
  current.setMonth(current.getMonth() - 1);
  renderCalendar();
});

document.getElementById('nextMonth').addEventListener('click', () => {
  current.setMonth(current.getMonth() + 1);
  renderCalendar();
});

loadBookings();

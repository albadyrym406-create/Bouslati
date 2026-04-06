// ================== صفحة الاستشارة ==================

// حماية الصفحة - يجب تسجيل الدخول
protectPage();

const st1 = document.getElementById('st1'), st2 = document.getElementById('st2'), st3 = document.getElementById('st3');
const step1 = document.getElementById('step1'), step2 = document.getElementById('step2'), step3 = document.getElementById('step3');
const toStep2 = document.getElementById('toStep2'), toStep3 = document.getElementById('toStep3');
const back1 = document.getElementById('back1'), back2 = document.getElementById('back2');
const errExpert = document.getElementById('errExpert'), errType = document.getElementById('errType'), errPhone = document.getElementById('errPhone');
const toast = document.getElementById('toast');
const nameEl = document.getElementById('studentName'), gradeEl = document.getElementById('grade'), phoneEl = document.getElementById('phone'), detailsEl = document.getElementById('details');
const experts = document.querySelectorAll('.option');
const dayEl = document.getElementById('day'), timeEl = document.getElementById('time');

const TEACHER_WA = { 'نعيم الدبدوب': '96892549426', 'محمد السريحي': '96899214366', 'محمود الدباني': '96899432553' };
const state = { step: 1, teacher: '', day: '', time: '', name: '', grade: '', phone: '', details: '' };

experts.forEach(btn => {
  btn.addEventListener('click', () => {
    experts.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.teacher = btn.dataset.name;
    toStep2.disabled = false;
    errExpert.classList.remove('show');
  });
});

toStep2.onclick = () => { if (!state.teacher) { errExpert.classList.add('show'); return; } step1.style.display = 'none'; step2.style.display = 'block'; st1.classList.remove('active'); st2.classList.add('active'); };
back1.onclick = () => { step1.style.display = 'block'; step2.style.display = 'none'; st2.classList.remove('active'); st1.classList.add('active'); };
toStep3.onclick = () => {
  state.day = dayEl.value; state.time = timeEl.value;
  if (!state.day || !state.time) { errType.classList.add('show'); return; }
  errType.classList.remove('show');
  step2.style.display = 'none'; step3.style.display = 'block'; st2.classList.remove('active'); st3.classList.add('active');
};
back2.onclick = () => { step3.style.display = 'none'; step2.style.display = 'block'; st3.classList.remove('active'); st2.classList.add('active'); };

function openWhatsApp(phone, msg) {
  const t = encodeURIComponent(msg);
  window.open(`https://wa.me/${phone}?text=${t}`, '_blank');
}

function buildMsg(s) {
  return `السلام عليكم ورحمة الله وبركاته
الأستاذ ${s.teacher}

أرغب في حجز استشارة حضورية يوم ${s.day} (${s.time}).
الاسم: ${s.name}
الصف: ${s.grade}
الهاتف: ${s.phone}
تفاصيل: ${s.details || '—'}

شكرًا لتعاونكم.`;
}

document.getElementById('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  state.name = nameEl.value.trim();
  state.grade = gradeEl.value;
  state.phone = phoneEl.value.trim();
  state.details = detailsEl.value.trim();
  if (!phoneEl.checkValidity()) { errPhone.classList.add('show'); return; }
  errPhone.classList.remove('show');
  openWhatsApp(TEACHER_WA[state.teacher], buildMsg(state));
  toast.style.display = 'block';
  setTimeout(() => toast.style.display = 'none', 2000);
});

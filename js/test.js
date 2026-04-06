// ================== صفحة الاختبارات ==================

import { supabase } from './supabaseClient.js';

const continueBtn = document.getElementById('continueBtn');
const form = document.getElementById('infoForm');
const startBtn = document.getElementById('startBtn');
const intro = document.getElementById('intro');
const questions = document.getElementById('questions');
const qContainer = document.getElementById('qContainer');

continueBtn.onclick = () => {
  continueBtn.style.display = 'none';
  form.style.display = 'block';
};

startBtn.onclick = () => {
  if (!form.reportValidity()) return;
  intro.style.display = 'none';
  questions.style.display = 'block';
  renderQuestions();
};

const qList = [
  "أحب تركيب الأجهزة وإصلاحها", "أستمتع بالتفكير في الحلول المنطقية", "أفضل مساعدة الآخرين على النجاح",
  "أحب الرسم والتصميم", "أفضل التخطيط للمشاريع وتنظيمها", "أحب العمل في الطبيعة والميدان",
  "أميل إلى التجارب العلمية والبحثية", "أحب التحدث أمام الجمهور", "أفضل قيادة الفريق على تنفيذ المهام فقط",
  "أستمتع باستخدام الحاسوب والتقنيات الحديثة", "أميل للأعمال الفنية والإبداعية", "أفضل الأعمال التي تتطلب الدقة والتركيز",
  "أحب التجريب واكتشاف الأشياء الجديدة", "أفضل العمل مع الأطفال والطلاب", "أميل إلى حل المسائل الرياضية",
  "أفضل الأعمال اليدوية", "أحب الأنشطة الاجتماعية ومساعدة الآخرين", "أفضل الوظائف التي تتطلب قيادة وتنظيم",
  "أميل إلى التحليل المنطقي للمشكلات", "أستمتع بالتصميم الجرافيكي والفنون البصرية", "أفضل العمل الميداني أكثر من المكتبي",
  "أحب العمل الجماعي أكثر من الفردي", "أفضل العمل التطوعي وخدمة المجتمع", "أميل إلى تعلم مهارات تقنية جديدة",
  "أفضل الوظائف التي تتطلب تفكير إبداعي", "أحب المشاريع البيئية والزراعية", "أفضل دراسة الأنظمة والتفاصيل",
  "أحب النقاشات والتفاعل مع الآخرين", "أميل إلى التجارب الفيزيائية والكيميائية", "أفضل التنسيق والإشراف في الأعمال",
  "أميل إلى التعامل مع البيانات والأرقام", "أحب المشاركة في الأنشطة الثقافية", "أفضل مساعدة الناس في حل مشاكلهم",
  "أميل إلى تصميم المواقع أو التطبيقات", "أفضل التفكير العميق قبل اتخاذ القرار", "أحب الأعمال الفنية كالتمثيل والرسم",
  "أفضل المشاركة في الأعمال التطوعية", "أميل إلى العمل المستقل", "أحب التفاعل مع المواقف الاجتماعية",
  "أفضل الأعمال الإدارية والتنظيمية", "أميل إلى تعلم البرمجة والتقنيات", "أحب العمل على المشاريع الجماعية",
  "أفضل العمل في المختبرات العلمية", "أميل إلى إعداد الخطط والإستراتيجيات", "أحب مساعدة الآخرين على التعلم",
  "أفضل العمل في الهواء الطلق", "أميل إلى التفكير في الحلول الهندسية", "أحب تنظيم الأنشطة المدرسية",
  "أفضل العمل مع الأطفال والمراهقين", "أميل إلى دراسة الطبيعة والبيئة"
];

function renderQuestions() {
  qContainer.innerHTML = '';
  qList.forEach((q, i) => {
    const groupNum = Math.floor(i / 10) + 1;
    if (i % 10 === 0 && i !== 0) {
      qContainer.innerHTML += `<h2 class="group-title">القسم ${groupNum}</h2>`;
    }
    qContainer.innerHTML += `
      <div class="question">
        <p>${i + 1}. ${q}</p>
        <div class="options">
          <input type="checkbox" name="q${i}" value="1">
        </div>
      </div>`;
  });
}

document.getElementById('submitBtn').onclick = async () => {
  const user = JSON.parse(sessionStorage.getItem('sessionUser'));
  if (!user) {
    alert('يجب تسجيل الدخول أولاً');
    location.href = 'login.html';
    return;
  }

  const student = {
    name: document.getElementById('name').value.trim(),
    grade: document.getElementById('grade').value,
    phone: document.getElementById('phone').value.trim(),
    answers: []
  };

  const checkboxes = document.querySelectorAll('#qContainer input[type="checkbox"]');
  checkboxes.forEach((cb) => {
    student.answers.push(cb.checked ? 1 : 0);
  });

  try {
    // جلب user id
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id')
      .eq('email', user.email)
      .single();

    if (userError) throw userError;

    // حفظ الإجابات في Supabase
    const { error: insertError } = await supabase
      .from('test_results')
      .insert({
        user_id: userData.id,
        answers: JSON.stringify(student.answers),
        scores: JSON.stringify({}), // سيحسب لاحقاً
        percentiles: JSON.stringify({})
      });

    if (insertError) throw insertError;

    alert("تم إرسال إجاباتك بنجاح، شكرًا لمشاركتك!");
    setTimeout(() => {
      window.location.href = "test_record.html";
    }, 800);
  } catch (err) {
    console.error('خطأ في حفظ النتائج:', err);
    alert('خطأ في حفظ البيانات');
  }
};

// ================== صفحة نتائج الاختبارات ==================

const menuBtn = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

let allRecords = [];
try {
  const raw = localStorage.getItem('test_record');
  if (raw) {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) allRecords = parsed;
  }
} catch (e) {
  console.warn('خطأ في قراءة test_record من localStorage', e);
}

const groupedByGrade = { "10": [], "11": [], "12": [] };

function normalizeGrade(g) {
  if (!g) return "";
  g = String(g).trim();
  if (g === "10" || g.includes("عاشر")) return "10";
  if (g === "11" || g.includes("حادي") || g.includes("الحادي")) return "11";
  if (g === "12" || g.includes("ثاني عشر") || g.includes("الثاني عشر")) return "12";
  return g;
}

allRecords.forEach(rec => {
  const key = normalizeGrade(rec.grade);
  if (groupedByGrade[key]) {
    groupedByGrade[key].push(rec);
  }
});

const namesMap = { "10": "العاشر", "11": "الحادي عشر", "12": "الثاني عشر" };

function showStudents(gradeKey) {
  document.getElementById("gradesView").style.display = "none";
  const view = document.getElementById("studentsView");
  view.style.display = "block";

  const title = document.getElementById("gradeTitle");
  const list = document.getElementById("studentsList");
  const empty = document.getElementById("emptyMsg");

  title.textContent = "قائمة طلبة الصف " + (namesMap[gradeKey] || "");
  list.innerHTML = "";

  const students = groupedByGrade[gradeKey] || [];

  if (!students.length) {
    empty.style.display = "block";
    return;
  } else {
    empty.style.display = "none";
  }

  students.forEach(st => {
    const div = document.createElement("div");
    div.className = "student";
    div.innerHTML = `
      <h4>${st.name || "طالب بدون اسم"}</h4>
      <p>${st.email || ""}</p>
    `;
    div.onclick = () => {
      localStorage.setItem("studentRecord", JSON.stringify(st));
      location.href = "result.html";
    };
    list.appendChild(div);
  });
}

function goBack() {
  document.getElementById("studentsView").style.display = "none";
  document.getElementById("gradesView").style.display = "block";
}

// ================== صفحة سجل الاختبار ==================

import { supabase } from './supabaseClient.js';

const infoBox = document.getElementById("studentInfo");
const container = document.getElementById("tablesContainer");

async function loadTestRecord() {
  const user = JSON.parse(sessionStorage.getItem('sessionUser'));
  if (!user) {
    infoBox.innerHTML = "<p>يجب تسجيل الدخول أولاً.</p>";
    return;
  }

  try {
    // جلب user id
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id, name, grade, phone')
      .eq('email', user.email)
      .single();

    if (userError) throw userError;

    // جلب آخر نتيجة اختبار
    const { data: testData, error: testError } = await supabase
      .from('test_results')
      .select('*')
      .eq('user_id', userData.id)
      .order('completed_at', { ascending: false })
      .limit(1)
      .single();

    if (testError || !testData) {
      infoBox.innerHTML = "<p>لم يتم العثور على نتائج اختبار.</p>";
      return;
    }

    const data = {
      name: userData.name,
      grade: userData.grade,
      phone: userData.phone,
      answers: JSON.parse(testData.answers)
    };

    displayResults(data);
  } catch (err) {
    console.error('خطأ في جلب النتائج:', err);
    infoBox.innerHTML = "<p>خطأ في جلب البيانات.</p>";
  }
}

function displayResults(data) {
  infoBox.innerHTML = `
    <div><span>الاسم:</span> ${data.name}</div>
    <div><span>الصف:</span> ${data.grade}</div>
    <div><span>الهاتف:</span> ${data.phone}</div>
  `;

  const answers = data.answers;
  const totalQuestions = 54;
  while (answers.length < totalQuestions) answers.push(0);

  const groups = [
    [1, 2, 3, 19, 20, 21, 37, 38, 39],      // البيئة
    [4, 5, 6, 22, 23, 24, 40, 41, 42],      // الواقعية
    [7, 8, 9, 25, 26, 27, 43, 44, 45],      // الاستكشافية
    [10, 11, 12, 28, 29, 30, 46, 47, 48],   // الفنية
    [13, 14, 15, 31, 32, 33, 49, 50, 51],   // الاجتماعية
    [16, 17, 18, 34, 35, 36, 52, 53, 54]    // المغامرة
  ];

  const labels = ["الواقعية", "الاستكشافية", "الفنية", "الاجتماعية", "المغامرة", "التقليدية"];
  const totals = [];

  groups.forEach((groupSet, index) => {
    const groupDiv = document.createElement("div");
    groupDiv.classList.add("table-group");

    const title = document.createElement("h3");
    title.textContent = `فئة ${labels[index]}`;
    title.style.color = "#154734";
    title.style.margin = "10px 0";
    groupDiv.appendChild(title);

    const table = document.createElement("table");
    const thead = document.createElement("thead");
    thead.innerHTML = `
      <tr>
        <th>رقم العبارة</th><th>الإجابة</th>
        <th>رقم العبارة</th><th>الإجابة</th>
        <th>رقم العبارة</th><th>الإجابة</th>
        <th>المجموع</th>
      </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    let total = 0;
    groupSet.forEach(num => {
      if (answers[num - 1] === 1) total++;
    });

    const col1 = groupSet.slice(0, 3);
    const col2 = groupSet.slice(3, 6);
    const col3 = groupSet.slice(6, 9);

    for (let i = 0; i < 3; i++) {
      const row = document.createElement("tr");
      [col1[i], col2[i], col3[i]].forEach(num => {
        const numCell = document.createElement("td");
        const ansCell = document.createElement("td");
        numCell.textContent = num;
        const ansVal = answers[num - 1];
        ansCell.textContent = ansVal === 1 ? "✔️" : "";
        row.appendChild(numCell);
        row.appendChild(ansCell);
      });

      if (i === 0) {
        const totalCell = document.createElement("td");
        totalCell.setAttribute("rowspan", "3");
        totalCell.textContent = total;
        totalCell.classList.add("total");
        row.appendChild(totalCell);
      }

      tbody.appendChild(row);
    }

    table.appendChild(tbody);
    groupDiv.appendChild(table);
    container.appendChild(groupDiv);
    totals.push(total);
  });

  document.getElementById("bScore").textContent = totals[0];
  document.getElementById("wScore").textContent = totals[1];
  document.getElementById("sScore").textContent = totals[2];
  document.getElementById("fScore").textContent = totals[3];
  document.getElementById("aScore").textContent = totals[4];
  document.getElementById("mScore").textContent = totals[5];

  const percentiles10 = {
    env: [2, 5, 14, 27, 46, 68, 84, 94, 98, 99],
    realistic: [2, 6, 11, 23, 38, 54, 71, 87, 95, 99],
    explore: [2, 8, 20, 37, 55, 71, 85, 94, 98, 99],
    artistic: [1, 2, 5, 9, 16, 29, 47, 68, 88, 99],
    social: [1, 3, 8, 17, 32, 50, 70, 88, 97, 99],
    adventure: [1, 1, 3, 8, 18, 33, 54, 77, 95, 99]
  };

  const percentiles11 = {
    env: [2, 5, 14, 27, 46, 68, 84, 94, 98, 99],
    realistic: [1, 4, 10, 20, 33, 50, 68, 83, 94, 99],
    explore: [3, 10, 25, 40, 58, 74, 86, 94, 98, 99],
    artistic: [1, 1, 3, 7, 16, 30, 46, 68, 85, 99],
    social: [1, 2, 7, 16, 29, 48, 69, 86, 95, 99],
    adventure: [1, 2, 4, 8, 17, 31, 51, 75, 93, 99]
  };

  const percentiles12 = {
    env: [2, 5, 14, 27, 46, 68, 84, 94, 98, 99],
    realistic: [1, 4, 9, 18, 32, 50, 66, 82, 93, 99],
    explore: [2, 8, 21, 39, 58, 75, 87, 94, 98, 99],
    artistic: [1, 1, 3, 5, 12, 34, 40, 61, 81, 99],
    social: [1, 2, 6, 13, 25, 43, 63, 82, 94, 99],
    adventure: [1, 1, 3, 5, 11, 32, 44, 67, 91, 99]
  };

  const gradeStr = (data.grade || "").toString();
  let percentiles = percentiles10;

  if (gradeStr.includes("10") || gradeStr.includes("العاشر")) {
    percentiles = percentiles10;
  } else if (gradeStr.includes("11") || gradeStr.includes("الحادي عشر") || gradeStr.includes("الحادى عشر")) {
    percentiles = percentiles11;
  } else if (gradeStr.includes("12") || gradeStr.includes("الثاني عشر")) {
    percentiles = percentiles12;
  }

  const clamp0to9 = v => Math.max(0, Math.min(9, v || 0));

  document.getElementById("bPercent").textContent = percentiles.env[clamp0to9(totals[0])] + "٪";
  document.getElementById("wPercent").textContent = percentiles.realistic[clamp0to9(totals[1])] + "٪";
  document.getElementById("sPercent").textContent = percentiles.explore[clamp0to9(totals[2])] + "٪";
  document.getElementById("fPercent").textContent = percentiles.artistic[clamp0to9(totals[3])] + "٪";
  document.getElementById("aPercent").textContent = percentiles.social[clamp0to9(totals[4])] + "٪";
  document.getElementById("mPercent").textContent = percentiles.adventure[clamp0to9(totals[5])] + "٪";
}

loadTestRecord();

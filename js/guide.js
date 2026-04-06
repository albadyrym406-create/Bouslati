// ================== صفحة دليل التخصصات ==================

const fieldEl = document.getElementById("field");
const placeEl = document.getElementById("place");
const ptypeEl = document.getElementById("ptype");
const codeEl = document.getElementById("code");
const btnFilter = document.getElementById("btnSearch");
const btnCodeSearch = document.getElementById("btnCodeSearch");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");
const box = document.getElementById("resultsBox");
const countEl = document.getElementById("countBadge");
const curField = document.getElementById("currentField");

let allRows = [];
let loaded = false;

const CSV_FILE = "data/all.csv";

function esc(s) { return (s || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[m])); }

btnFilter.addEventListener("click", () => runSearch(false));
btnCodeSearch.addEventListener("click", () => runSearch(true));

async function ensureData() {
  if (loaded) return;
  const text = await fetch(CSV_FILE, { cache: "no-store" }).then(r => r.text());
  allRows = parseCSV(text);
  loaded = true;
}

async function runSearch(includeCode) {
  await ensureData();

  let items = allRows.slice();

  const field = fieldEl.value;
  if (field !== "all") {
    items = items.filter(x => (x.Field || "") === field);
  }

  if (placeEl.value !== "any") {
    items = items.filter(x => wherePlace(x) === placeEl.value);
  }

  if (ptypeEl.value !== "any") {
    const n = normalize(ptypeEl.value);
    items = items.filter(x => normalize(x.Program_Type).includes(n));
  }

  if (includeCode && codeEl.value.trim()) {
    const c = codeEl.value.trim().toLowerCase();
    items = items.filter(x => (x.Program_Code || "").toLowerCase().includes(c));
  }

  render(items);
}

function wherePlace(row) {
  const c = normalize(row.Country);
  if (c.includes("oman") || c.includes("عمان")) return "oman";
  return "abroad";
}

function normalize(v) {
  return (v || "").toString().toLowerCase().trim();
}

function getBadgeClass(type) {
  const t = normalize(type);
  if (t.includes("برنامج حكومي")) return "badge-gov";
  if (t.includes("بعثة خارجية")) return "badge-ext-sch";
  if (t.includes("بعثة داخلية")) return "badge-int-sch";
  if (t.includes("منحة خارجية")) return "badge-ext-grant";
  if (t.includes("منحة داخلية")) return "badge-int-grant";
  if (t.includes("برنامج استثناء")) return "badge-exception";
  return "badge-gov";
}

function render(items) {
  box.style.display = "block";
  curField.textContent = fieldEl.value;
  countEl.textContent = `عدد النتائج: ${items.length}`;
  resultsEl.innerHTML = items.map((x, i) => `
    <div class="card">
    <h3>
${esc(x.Program_Name)}
<span class="badge">#${i + 1}</span>
<span class="badge-type ${getBadgeClass(x.Program_Type)}">
  ${esc(x.Program_Type)}
</span>
</h3>

      <div class="meta-row">
        <b>الرمز:</b> ${esc(x.Program_Code)}
        <span>•</span>
        <b>الدولة:</b> ${esc(x.Country)}
        <span>•</span>
        <b>المؤسسة:</b> ${esc(x.Institution)}
      </div>

      ${x.Admission_Requirements ? `
        <div class="req">
          <b>شروط القبول:</b>
          <ul>${x.Admission_Requirements.split("|").map(s => `<li>${esc(s.trim())}</li>`).join("")}</ul>
        </div>
      ` : ""}
    </div>
  `).join("");
}

function parseCSV(text) {
  const rows = [];
  const lines = text.split(/\r?\n/).filter(l => l.trim().length);

  const headers = lines[0].match(/("([^"]|"")*"|[^,]+)/g);

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].match(/("([^"]|"")*"|[^,]+)/g);
    if (!cols) continue;

    let obj = {};

    headers.forEach((h, index) => {
      let val = cols[index] || "";

      if (val.startsWith('"') && val.endsWith('"')) {
        val = val.slice(1, -1).replace(/""/g, '"');
      }

      obj[h] = val;
    });

    rows.push(obj);
  }

  return rows;
}

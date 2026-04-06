// ================== المكتبة الرقمية (للأخصائي) ==================

function showSection(id) {
  document.getElementById('mainMenu').style.display = 'none';
  document.getElementById(id).style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  document.querySelectorAll('main section').forEach(s => s.style.display = 'none');
  document.getElementById('mainMenu').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============ إدارة إضافة الكتب =============

const LIB_KEY = "bouslatiLibraryBooks";

function loadBooks() {
  try {
    return JSON.parse(localStorage.getItem(LIB_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveBooks(list) {
  localStorage.setItem(LIB_KEY, JSON.stringify(list));
}

function createBookCard(book) {
  const card = document.createElement('div');
  card.className = 'card';
  const h3 = document.createElement('h3');
  h3.textContent = book.title;
  const p = document.createElement('p');
  p.textContent = book.desc;
  const a = document.createElement('a');
  a.href = book.link;
  a.target = "_blank";
  a.className = 'btn';
  a.textContent = (book.type === 'audio') ? 'استمع / تحميل' : 'تحميل';
  card.appendChild(h3);
  card.appendChild(p);
  card.appendChild(a);
  return card;
}

function renderDynamicBooks() {
  const books = loadBooks();
  const ebooksGrid = document.getElementById('ebooksGrid');
  const audioGrid = document.getElementById('audiobooksGrid');
  const guidanceGrid = document.getElementById('guidanceGrid');

  document.querySelectorAll('[data-dynamic="1"]').forEach(el => el.remove());

  books.forEach(book => {
    const card = createBookCard(book);
    card.setAttribute('data-dynamic', '1');
    if (book.type === 'ebook') {
      ebooksGrid.appendChild(card);
    } else if (book.type === 'audio') {
      audioGrid.appendChild(card);
    } else if (book.type === 'guidance') {
      guidanceGrid.appendChild(card);
    }
  });
}

const addForm = document.getElementById('addBookForm');
const msgEl = document.getElementById('formMsg');
const typeEl = document.getElementById('bookType');
const titleEl = document.getElementById('bookTitle');
const descEl = document.getElementById('bookDesc');
const linkEl = document.getElementById('bookLink');

addForm.addEventListener('submit', e => {
  e.preventDefault();
  msgEl.textContent = "";
  msgEl.className = "msg";

  const type = typeEl.value.trim();
  const title = titleEl.value.trim();
  const desc = descEl.value.trim();
  const link = linkEl.value.trim();

  if (!type || !title || !desc || !link) {
    msgEl.textContent = "يرجى تعبئة جميع الحقول.";
    msgEl.classList.add('error');
    return;
  }

  const books = loadBooks();
  books.push({ type, title, desc, link });
  saveBooks(books);
  renderDynamicBooks();

  msgEl.textContent = "تم إضافة الكتاب بنجاح إلى المكتبة.";
  addForm.reset();
});

document.getElementById('resetBookBtn').addEventListener('click', () => {
  addForm.reset();
  msgEl.textContent = "";
  msgEl.className = "msg";
});

renderDynamicBooks();

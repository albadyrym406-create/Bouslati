// ================== المكتبة الرقمية ==================

function showSection(id) {
  document.getElementById('mainMenu').style.display = 'none';
  document.getElementById(id).style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack() {
  document.querySelectorAll('section').forEach(s => s.style.display = 'none');
  document.getElementById('mainMenu').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

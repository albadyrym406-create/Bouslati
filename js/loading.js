// ================== نظام Loading States ==================

// إنشاء عنصر Loading
function createLoader() {
  const loader = document.createElement('div');
  loader.id = 'globalLoader';
  loader.innerHTML = `
    <div class="loader-overlay">
      <div class="loader-spinner">
        <div class="spinner"></div>
        <p class="loader-text">جاري التحميل...</p>
      </div>
    </div>
  `;
  
  // إضافة الأنماط
  const style = document.createElement('style');
  style.textContent = `
    .loader-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      backdrop-filter: blur(5px);
    }
    
    .loader-spinner {
      text-align: center;
    }
    
    .spinner {
      width: 60px;
      height: 60px;
      border: 5px solid rgba(255, 255, 255, 0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    .loader-text {
      color: white;
      font-size: 18px;
      font-weight: 600;
      margin: 0;
    }
    
    /* Button Loading State */
    .btn-loading {
      position: relative;
      pointer-events: none;
      opacity: 0.7;
    }
    
    .btn-loading::after {
      content: '';
      position: absolute;
      width: 16px;
      height: 16px;
      top: 50%;
      left: 50%;
      margin-left: -8px;
      margin-top: -8px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
    }
  `;
  
  document.head.appendChild(style);
  return loader;
}

// عرض Loading
function showLoading(text = 'جاري التحميل...') {
  let loader = document.getElementById('globalLoader');
  
  if (!loader) {
    loader = createLoader();
    document.body.appendChild(loader);
  }
  
  const loaderText = loader.querySelector('.loader-text');
  if (loaderText) {
    loaderText.textContent = text;
  }
  
  loader.style.display = 'block';
}

// إخفاء Loading
function hideLoading() {
  const loader = document.getElementById('globalLoader');
  if (loader) {
    loader.style.display = 'none';
  }
}

// Loading للأزرار
function setButtonLoading(button, loading = true) {
  if (loading) {
    button.classList.add('btn-loading');
    button.disabled = true;
    button.dataset.originalText = button.textContent;
    button.textContent = '';
  } else {
    button.classList.remove('btn-loading');
    button.disabled = false;
    if (button.dataset.originalText) {
      button.textContent = button.dataset.originalText;
    }
  }
}

// Fetch مع Loading تلقائي
async function fetchWithLoading(url, options = {}, loadingText = 'جاري التحميل...') {
  showLoading(loadingText);
  
  try {
    const response = await fetch(url, options);
    return response;
  } finally {
    hideLoading();
  }
}

// تصدير الدوال
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.setButtonLoading = setButtonLoading;
window.fetchWithLoading = fetchWithLoading;

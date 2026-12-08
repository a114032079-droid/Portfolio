/**
 * 全站共用原生互動腳本 (零框架、純 Vanilla JS)
 * 包含：
 * 1. 手機版頂部導覽列漢堡選單開合控制
 * 2. 預留後續各分頁微互動擴充空間（作品分類篩選、燈箱預覽、表單一鍵複製）
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initPortfolioFilter();
  initReservedMicroInteractions();
});

/**
 * 1. 手機版頂部導覽列漢堡選單開合功能
 */
function initMobileNav() {
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');

  if (!navToggle || !siteNav) {
    return;
  }

  const closeMenu = () => {
    navToggle.classList.remove('is-open');
    siteNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  const toggleMenu = () => {
    const isCurrentlyOpen = siteNav.classList.contains('is-open');
    if (isCurrentlyOpen) {
      closeMenu();
    } else {
      navToggle.classList.add('is-open');
      siteNav.classList.add('is-open');
      navToggle.setAttribute('aria-expanded', 'true');
    }
  };

  navToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  // 點擊選單內任一連結後自動收合選單
  const navLinks = siteNav.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // 點擊導覽列以外的區域自動收合選單
  document.addEventListener('click', (event) => {
    const isClickInsideNav = siteNav.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);

    if (!isClickInsideNav && !isClickOnToggle && siteNav.classList.contains('is-open')) {
      closeMenu();
    }
  });

  // 按下 Escape 鍵收合選單並還原焦點
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
      closeMenu();
      navToggle.focus();
    }
  });

  // 視窗放大至桌面版斷點時自動重設選單狀態
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && siteNav.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/**
 * 2. 首頁作品集分類篩選微互動（FPS / MOBA / 全部）
 */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  if (!filterButtons.length || !workCards.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      workCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === 'all' || cardCategory === selectedCategory;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
}

/**
 * 3. 後續微互動預留擴充區
 * 後續頁面開發完成後，可於此依序掛載：
 * - 作品影片燈箱預覽 (Video Lightbox Modal)
 * - 服務項目片長計價試算互動 (Pricing Calculator)
 * - 聯絡頁發案需求單一鍵複製明細 (Clipboard Copy & Toast 提示)
 */
function initReservedMicroInteractions() {
  const lightboxTrigger = document.querySelector('[data-lightbox-trigger]');
  const pricingCalculator = document.querySelector('[data-pricing-calculator]');
  const briefCopyForm = document.querySelector('[data-brief-form]');

  if (lightboxTrigger) {
    // 預留：作品點擊開啟燈箱預覽邏輯
  }

  if (pricingCalculator) {
    // 預留：services.html 計價試算與方案切換互動邏輯
  }

  if (briefCopyForm) {
    // 預留：contact.html 發案需求明細組裝與一鍵複製邏輯
  }
}
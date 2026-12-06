(async () => {
  const mount = document.getElementById('shared-site-header');
  if (!mount) return;
  const sharedCss = document.createElement('link'); sharedCss.rel = 'stylesheet'; sharedCss.href = '/assets/site-system.css'; document.head.appendChild(sharedCss);\n  let config;
  try {
    const response = await fetch('/menu.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('menu.json load failed');
    config = await response.json();
  } catch (error) {
    mount.innerHTML = '<header class="site-header"><div class="container header-inner"><a href="/" class="brand-logo"><span class="brand-text"><strong>미디어 리터러시 자료실</strong></span></a><nav class="main-nav"><a href="/">홈</a></nav></div></header>';
    return;
  }
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const menuHtml = (config.menus || []).map((menu, index) => {
    if (!menu.items?.length) return '<a href="' + esc(menu.href || '/') + '" class="nav-home">' + esc(menu.label) + '</a>';
    const id = 'menu-config-' + index;
    const items = menu.items.map(item => item.href
      ? '<a href="' + esc(item.href) + '">' + esc(item.label) + (item.description ? '<small>' + esc(item.description) + '</small>' : '') + '</a>'
      : '<span class="dropdown-pending">' + esc(item.label) + (item.description ? '<small>' + esc(item.description) + '</small>' : '') + '</span>').join('');
    return '<div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="' + id + '">' + esc(menu.label) + ' <span aria-hidden="true">▾</span></button><div class="dropdown-menu" id="' + id + '" hidden>' + items + '</div></div>';
  }).join('');
  mount.innerHTML = '<header class="site-header" id="top"><div class="container header-inner"><a href="/" class="brand-logo" aria-label="미디어 리터러시 자료실 홈"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36" width="32" height="32" fill="none"><rect width="36" height="36" rx="9" fill="#1d6fe8"/><path d="M10 12.5L18 9.5L26 12.5V23.5L18 26.5L10 23.5V12.5Z" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 15.2L21.2 18L16.5 20.8V15.2Z" fill="#fff"/></svg></span><span class="brand-text"><strong>' + esc(config.siteTitle || '미디어 리터러시 자료실') + '</strong><small>체계적인 미디어 교육 자료와 학습 콘텐츠</small></span></a><button class="mobile-menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation"><span class="menu-toggle-lines" aria-hidden="true">☰</span><span class="sr-only">전체 메뉴</span></button><nav class="main-nav" id="primary-navigation" aria-label="주요 메뉴">' + menuHtml + '</nav><form class="header-search" id="searchForm" role="search" aria-label="자료 검색"><input type="search" id="searchInput" placeholder="검색어를 입력하세요" aria-label="검색어 입력"/><button type="submit" aria-label="검색 실행"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20L16.65 16.65" stroke-linecap="round"/></svg></button></form></div></header>';
  const mobileToggle = mount.querySelector('.mobile-menu-toggle');
  const primaryNav = mount.querySelector('#primary-navigation');
  if (mobileToggle && primaryNav) mobileToggle.addEventListener('click', () => { const open = mobileToggle.getAttribute('aria-expanded') !== 'true'; mobileToggle.setAttribute('aria-expanded', String(open)); primaryNav.classList.toggle('is-open', open); });
  function closeMenus(except) {
    mount.querySelectorAll('.nav-trigger').forEach(trigger => {
      const menu = document.getElementById(trigger.getAttribute('aria-controls'));
      if (trigger !== except) { trigger.setAttribute('aria-expanded','false'); if(menu) menu.hidden=true; }
    });
  }
  mount.addEventListener('click', event => {
    const trigger = event.target.closest('.nav-trigger');
    if (trigger) {
      const menu = document.getElementById(trigger.getAttribute('aria-controls'));
      const open = trigger.getAttribute('aria-expanded') !== 'true';
      closeMenus(trigger); trigger.setAttribute('aria-expanded', String(open)); if(menu) menu.hidden=!open;
    } else if (event.target.closest('.dropdown-menu a')) { closeMenus(); if (primaryNav) primaryNav.classList.remove('is-open'); if (mobileToggle) mobileToggle.setAttribute('aria-expanded','false'); }
    else if (!event.target.closest('.nav-dropdown')) closeMenus();
  });
  document.addEventListener('click', event => { if (!mount.contains(event.target)) { closeMenus(); if(primaryNav) primaryNav.classList.remove('is-open'); if(mobileToggle) mobileToggle.setAttribute('aria-expanded','false'); } });
  document.addEventListener('keydown', event => { if(event.key === 'Escape') closeMenus(); });
  const search = mount.querySelector('#searchInput');
  const form = mount.querySelector('#searchForm');
  const filter = value => {
    const q = value.trim().toLowerCase();
    document.querySelectorAll('.resource-card').forEach(card => {
      const title = (card.querySelector('.card-title')?.textContent || '').toLowerCase();
      const extra = (card.dataset.keywords || '').toLowerCase();
      card.style.display = (!q || title.includes(q) || extra.includes(q)) ? '' : 'none';
    });
  };
  if (search) search.addEventListener('input', e => filter(e.target.value));

  if (form) form.addEventListener('submit', e => { e.preventDefault(); filter(search?.value || ''); });
  // Shared scroll behavior for every page using the global header.
  const revealTargets = document.querySelectorAll('.resource-card, .topic-course, .ref-item, .card, .panel, .resource-group, .notice, .docnav');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach(el => el.classList.add('site-reveal'));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('site-revealed'); revealObserver.unobserve(entry.target); }
      });
    }, {threshold:0.08, rootMargin:'0px 0px -24px 0px'});
    revealTargets.forEach(el => revealObserver.observe(el));
  }
  const headerElement = mount.querySelector('.site-header');
  const updateScrolledState = () => headerElement?.classList.toggle('is-scrolled', window.scrollY > 12);
  updateScrolledState();
  window.addEventListener('scroll', updateScrolledState, {passive:true});

})();

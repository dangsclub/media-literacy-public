(() => {
  const host = document.createElement('div');
  host.innerHTML = `
<header class="site-header" id="top">
  <div class="container header-inner">
    <a href="/" class="brand-logo" aria-label="미디어 리터러시 자료실 홈">
      <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36" width="32" height="32" fill="none"><rect width="36" height="36" rx="9" fill="#1d6fe8"/><path d="M10 12.5L18 9.5L26 12.5V23.5L18 26.5L10 23.5V12.5Z" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 15.2L21.2 18L16.5 20.8V15.2Z" fill="#fff"/></svg></span>
      <span class="brand-text"><strong>미디어 리터러시 자료실</strong><small>체계적인 미디어 교육 자료와 학습 콘텐츠</small></span>
    </a>
    <nav class="main-nav" aria-label="주요 메뉴">
      <a href="/" class="nav-home" title="홈">홈</a>
      <div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-project">프로젝트 안내 <span aria-hidden="true">▾</span></button><div class="dropdown-menu" id="menu-project" hidden>
        <a href="/document.html?file=project%2F%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%EC%86%8C%EA%B0%9C.md">프로젝트 소개</a><a href="/document.html?file=project%2F%EA%B0%9C%EB%B0%9C%EC%B2%B4%EA%B3%84%EC%99%80%EA%B8%B0%EC%A4%80.md">개발 체계와 기준</a><a href="/document.html?file=project%2F%EC%9E%90%EB%A3%8C%EC%9D%B4%EC%9A%A9%EC%95%88%EB%82%B4.md">자료 이용 안내</a>
      </div></div>
      <div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-library">자료실 <span aria-hidden="true">▾</span></button><div class="dropdown-menu" id="menu-library" hidden>
        <span class="dropdown-pending">연구문헌 <small>페이지 정리 예정</small></span><span class="dropdown-pending">기관 발행자료 <small>페이지 정리 예정</small></span><span class="dropdown-pending">최근 이슈 <small>페이지 정리 예정</small></span>
      </div></div>
      <div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-education">교육 분야 <span aria-hidden="true">▾</span></button><div class="dropdown-menu" id="menu-education" hidden>
        <a href="/categories/school.html">공교육 <small>초등교육 · 중학교육 · 고등학교육</small></a><a href="/categories/lifelong.html">평생교육 <small>성인 · 시민 · 도서관·문화기관 교육</small></a><span class="dropdown-pending">직업·산업교육 <small>직무 · 산업별 · 디지털 역량교육</small></span><span class="dropdown-pending">공공·지역사회교육 <small>공공기관 · 지역사회 · 복지기관 교육</small></span>
      </div></div>
      <div class="nav-dropdown"><button class="nav-trigger" type="button" aria-expanded="false" aria-controls="menu-topics">주제별 자료 <span aria-hidden="true">▾</span></button><div class="dropdown-menu" id="menu-topics" hidden>
        <a href="/categories/disability.html">장애인 미디어교육</a><a href="/categories/multicultural.html">다문화교육</a><span class="dropdown-pending">여성·성평등 <small>페이지 정리 예정</small></span><span class="dropdown-pending">민주주의·노동 등 주제 <small>페이지 정리 예정</small></span>
      </div></div>
    </nav>
    <form class="header-search" id="searchForm" role="search" aria-label="자료 검색"><input type="search" id="searchInput" placeholder="검색어를 입력하세요" aria-label="검색어 입력"/><button type="submit" aria-label="검색 실행"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20L16.65 16.65" stroke-linecap="round"/></svg></button></form>
  </div>
</header>`;
  const old = document.querySelector('.site-header');
  if (old) old.replaceWith(host.firstElementChild);
  else document.body.insertBefore(host.firstElementChild, document.body.firstChild);
  function closeMenus(except) {
    document.querySelectorAll('.nav-trigger').forEach((trigger) => {
      const menu = document.getElementById(trigger.getAttribute('aria-controls'));
      if (trigger !== except) { trigger.setAttribute('aria-expanded','false'); if(menu) menu.hidden=true; }
    });
  }
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('.nav-trigger');
    if (trigger) {
      const menu = document.getElementById(trigger.getAttribute('aria-controls'));
      const open = trigger.getAttribute('aria-expanded') !== 'true';
      closeMenus(trigger); trigger.setAttribute('aria-expanded', String(open)); if(menu) menu.hidden=!open;
      return;
    }
    if (!event.target.closest('.nav-dropdown')) closeMenus();
  });
  document.addEventListener('keydown', (event) => { if(event.key==='Escape') closeMenus(); });
  const search = document.getElementById('searchInput');
  const form = document.getElementById('searchForm');
  function filterCards(value) {
    const q=value.trim().toLowerCase();
    document.querySelectorAll('.resource-card').forEach(card => {
      const title=(card.querySelector('.card-title')?.textContent||'').toLowerCase();
      const extra=(card.dataset.keywords||'').toLowerCase();
      card.style.display=(!q||title.includes(q)||extra.includes(q))?'':'none';
    });
  }
  if(search) search.addEventListener('input', e=>filterCards(e.target.value));
  if(form) form.addEventListener('submit', e=>{e.preventDefault();filterCards(search?.value||'');});
})();
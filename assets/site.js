(async () => {
  const root = document.querySelector('[data-page="home"]');
  if (!root) return;
  try {
    const [config, data] = await Promise.all([
      fetch('/site-config.json', {cache:'no-cache'}).then(r => {if(!r.ok) throw new Error('site config'); return r.json();}),
      fetch('/page-data/home.json', {cache:'no-cache'}).then(r => {if(!r.ok) throw new Error('home data'); return r.json();})
    ]);
    if (!window.SiteTemplates?.home) throw new Error('home template');
    root.innerHTML = window.SiteTemplates.home(data, config);
    document.title = config.siteTitle || document.title;
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('reveal'));
    const targets = document.querySelectorAll('.reveal, .category-tile, .topic-feature');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
        });
      }, {threshold:0.12, rootMargin:'0px 0px -35px 0px'});
      targets.forEach((el,i) => { if(el.matches('.category-tile,.topic-feature')) el.style.setProperty('--reveal-delay', (i%4)*75+'ms'); observer.observe(el); });
    } else targets.forEach(el => el.classList.add('is-visible'));
    const header = document.querySelector('.site-header');
    const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
    updateHeader(); window.addEventListener('scroll', updateHeader, {passive:true});
    const top = document.querySelector('.back-to-top');
    if (top) top.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  } catch (error) {
    root.innerHTML = '<section class="home-error"><h1>자료실을 불러오지 못했습니다.</h1><p>잠시 후 다시 접속해 주세요.</p><a href="/">첫 화면 새로고침</a></section>';
  }
})();
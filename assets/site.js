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
    const weatherLabel = (code) => {
      if (code === 0) return '맑음';
      if ([1,2].includes(code)) return '구름 조금';
      if (code === 3) return '흐림';
      if ([45,48].includes(code)) return '안개';
      if ([51,53,55,56,57].includes(code)) return '이슬비';
      if ([61,63,65,66,67,80,81,82].includes(code)) return '비';
      if ([71,73,75,77,85,86].includes(code)) return '눈';
      if ([95,96,99].includes(code)) return '뇌우';
      return '날씨 확인';
    };
    const updateVisitorContext = () => {
      const now = new Date();
      const hour = now.getHours();
      const day = now.getDay();
      const greeting = hour < 6 ? '깊어가는 밤, 미디어를 차분히 살펴보세요'
        : hour < 11 ? '좋은 아침입니다. 오늘의 미디어를 살펴보세요'
        : hour < 17 ? '오늘도 미디어를 제대로 들여다보는 시간'
        : hour < 21 ? '편안한 저녁, 미디어를 함께 생각해 봅니다'
        : '하루를 마무리하며 미디어를 돌아봅니다';
      const dayNote = day === 0 ? '일요일' : day === 6 ? '토요일' : '평일';
      const greetingNode = document.getElementById('visitor-greeting');
      const dateNode = document.getElementById('visitor-date');
      if (greetingNode) greetingNode.textContent = greeting + ' · ' + dayNote;
      if (dateNode) dateNode.textContent = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric',
        weekday: 'long', hour: '2-digit', minute: '2-digit'
      }).format(now);
    };
    updateVisitorContext();
    window.setInterval(updateVisitorContext, 60000);
    const weatherNode = document.getElementById('visitor-weather');
    if (weatherNode && navigator.geolocation) {
      weatherNode.textContent = '현재 위치 날씨 확인 중…';
      navigator.geolocation.getCurrentPosition(async position => {
        try {
          const {latitude, longitude} = position.coords;
          const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + encodeURIComponent(latitude) +
            '&longitude=' + encodeURIComponent(longitude) + '&current=temperature_2m,apparent_temperature,weather_code&timezone=auto';
          const response = await fetch(url, {cache:'no-store'});
          if (!response.ok) throw new Error('weather request');
          const result = await response.json();
          const current = result.current;
          weatherNode.textContent = '내 위치 날씨 · ' + weatherLabel(current.weather_code) +
            ' · ' + Math.round(current.temperature_2m) + '°C (체감 ' +
            Math.round(current.apparent_temperature) + '°C)';
        } catch (_) {
          weatherNode.textContent = '현재 위치의 날씨를 불러오지 못했습니다';
        }
      }, () => {
        weatherNode.textContent = '위치 권한이 없어 날씨를 표시하지 않습니다';
      }, {enableHighAccuracy:false, timeout:8000, maximumAge:600000});
    } else if (weatherNode) {
      weatherNode.textContent = '이 브라우저에서는 위치 기반 날씨를 지원하지 않습니다';
    }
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
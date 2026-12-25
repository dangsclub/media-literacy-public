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
    const hero = document.querySelector('.home-hero');
    const seasonFor = (month) => month >= 2 && month <= 4 ? 'spring' : month >= 5 && month <= 7 ? 'summer' : month >= 8 && month <= 10 ? 'autumn' : 'winter';
    const specialDates = {
      '2-13': ['세계 라디오의 날', '방송과 소리 미디어를 새롭게 살펴보세요.', '/categories/topics.html'],
      '4-23': ['세계 책과 저작권의 날', '읽기와 저작권, 창작의 가치를 생각해 보세요.', '/library/research.html'],
      '5-3': ['세계 언론 자유의 날', '언론의 자유와 책임 있는 정보 이용을 살펴보세요.', '/library/collected.html'],
      '5-17': ['세계 정보통신의 날', '디지털 사회와 정보 접근의 의미를 살펴보세요.', '/categories/school.html'],
      '9-8': ['세계 문해의 날', '정보를 읽고 이해하고 판단하는 힘을 키워보세요.', '/categories/school.html'],
      '11-20': ['세계 어린이의 날', '어린이의 미디어 권리와 안전을 생각해 보세요.', '/categories/school.html'],
      '12-10': ['세계 인권의 날', '디지털 환경에서의 권리와 책임을 살펴보세요.', '/categories/disability.html']
    };
    const applyScene = (weather='unknown', city='') => {
      if (!hero) return;
      const now = new Date(), hour = now.getHours(), month = now.getMonth();
      const time = hour < 6 || hour >= 20 ? 'night' : hour < 11 ? 'morning' : hour < 17 ? 'day' : 'evening';
      const season = seasonFor(month), weekend = now.getDay() === 0 || now.getDay() === 6;
      hero.dataset.time = time; hero.dataset.season = season; hero.dataset.weather = weather;
      hero.dataset.daytype = weekend ? 'weekend' : 'weekday';
      hero.classList.toggle('is-special-day', !!specialDates[(month+1)+'-'+now.getDate()]);
      const key = (month+1)+'-'+now.getDate(), event = specialDates[key];
      let banner = document.getElementById('daily-feature');
      if (!banner) {
        banner = document.createElement('a'); banner.id = 'daily-feature'; banner.className = 'daily-feature';
        const context = document.querySelector('.home-hero-copy');
        if (context) context.insertBefore(banner, context.querySelector('.home-eyebrow'));
      }
      if (event) {
        banner.href = event[2]; banner.innerHTML = '<span class="daily-feature-kicker">TODAY · 특별한 미디어 기념일</span><strong>'+event[0]+'</strong><span>'+event[1]+'</span>';
        banner.hidden = false;
      } else {
        banner.href = weekend ? '/categories/topics.html' : '/categories/school.html';
        banner.innerHTML = '<span class="daily-feature-kicker">'+(weekend?'WEEKEND · 생활 속 미디어':'TODAY · 교육과 연구')+'</span><strong>'+(weekend?'주말에는 미디어를 직접 만들고 함께 이야기해 보세요':'오늘의 미디어 리터러시 교육자료')+'</strong><span>'+(weekend?'주제별 프로젝트와 실천 활동을 만나보세요':'학교·평생교육 자료와 연구 근거를 살펴보세요')+'</span>';
        banner.hidden = false;
      }
      hero.querySelectorAll('.scene-particle').forEach(el=>el.remove());
      const symbols = weather==='rain' ? ['│','│','│','│','│','│'] : weather==='snow' || season==='winter' ? ['❄','❅','❆','❄','❅','❆'] : season==='spring' ? ['✿','❀','✿','❀','✿'] : season==='autumn' ? ['🍂','🍁','🍂','🍁','🍂'] : season==='summer' ? ['✦','✧','✦','✧'] : ['✧','✦','✧'];
      const layer = document.createElement('div'); layer.className='scene-particles'; layer.setAttribute('aria-hidden','true');
      symbols.forEach((symbol,i)=>{const p=document.createElement('span');p.className='scene-particle particle-'+i;p.textContent=symbol;layer.appendChild(p);});
      hero.appendChild(layer);
      if (city) hero.dataset.city=city;
    };
    applyScene();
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
        year: 'numeric', month: 'long', day: 'numeric',
        weekday: 'long', hour: '2-digit', minute: '2-digit'
      }).format(now);
    };
    updateVisitorContext();
    window.setInterval(() => { updateVisitorContext(); applyScene(document.querySelector('.home-hero')?.dataset.weather || 'unknown'); }, 60000);
    const weatherNode = document.getElementById('visitor-weather');
    if (weatherNode && navigator.geolocation) {
      weatherNode.textContent = '현재 위치 날씨 확인 중…';
      navigator.geolocation.getCurrentPosition(async position => {
        try {
          const {latitude, longitude} = position.coords;
          let city = '';
          try { const geo = await fetch('https://geocoding-api.open-meteo.com/v1/reverse?latitude='+latitude+'&longitude='+longitude+'&language=ko&format=json'); const gd=await geo.json(); city=gd.results?.[0]?.city || gd.results?.[0]?.name || ''; } catch (_) {}
          const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + encodeURIComponent(latitude) +
            '&longitude=' + encodeURIComponent(longitude) + '&current=temperature_2m,apparent_temperature,weather_code&timezone=auto';
          const response = await fetch(url, {cache:'no-store'});
          if (!response.ok) throw new Error('weather request');
          const result = await response.json();
          const current = result.current;
          const code = current.weather_code; const weatherKey = [0,1].includes(code) ? 'clear' : [2,3,45,48].includes(code) ? 'cloudy' : [51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99].includes(code) ? 'rain' : [71,73,75,77,85,86].includes(code) ? 'snow' : 'unknown';
          applyScene(weatherKey, city);
          weatherNode.textContent = (city ? city + ' · ' : '내 위치 · ') + weatherLabel(current.weather_code) +
            ' · ' + Math.round(current.temperature_2m) + '°C (체감 ' +
            Math.round(current.apparent_temperature) + '°C)';
        } catch (_) {
          weatherNode.textContent = '현재 위치의 날씨를 불러오지 못했습니다';
        }
      }, () => {
        applyScene('unknown');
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
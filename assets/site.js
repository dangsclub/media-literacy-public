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
    const solarTerms = [
      ['소한',1,5,'cold','❄'],['대한',1,20,'cold','❄'],['입춘',2,4,'spring','🌱'],['우수',2,19,'spring','💧'],
      ['경칩',3,5,'spring','🐸'],['춘분',3,20,'spring','🌸'],['청명',4,5,'spring','🌿'],['곡우',4,20,'spring','🌧'],
      ['입하',5,5,'summer','🌿'],['소만',5,21,'summer','🌾'],['망종',6,6,'summer','🌾'],['하지',6,21,'summer','☀️'],
      ['소서',7,7,'summer','☀️'],['대서',7,23,'summer','🌞'],['입추',8,7,'autumn','🍃'],['처서',8,23,'autumn','🍃'],
      ['백로',9,7,'autumn','🌾'],['추분',9,23,'autumn','🍂'],['한로',10,8,'autumn','🍁'],['상강',10,23,'autumn','🍂'],
      ['입동',11,7,'winter','❄'],['소설',11,22,'winter','❄'],['대설',12,7,'winter','❄'],['동지',12,22,'winter','🕯']
    ];
    const fixedEvents = {
      '1-1':['신정','새해의 시작을 맞아 새로운 미디어 리터러시 목표를 세워보세요.','national-newyear','🎆','/'],
      '3-1':['삼일절','기억과 기록, 역사 속 정보의 의미를 생각해 봅니다.','national-history','🇰🇷','/library/collected.html'],
      '4-5':['식목일','지구와 환경을 생각하는 지속가능한 미디어 이용을 살펴봅니다.','environment','🌳','/categories/topics.html'],
      '5-1':['근로자의 날','일과 기술, 디지털 환경의 변화를 살펴봅니다.','national-civic','⚙️','/categories/school.html'],
      '5-5':['어린이날','어린이의 미디어 권리와 안전한 디지털 생활을 생각합니다.','national-child','🎈','/categories/school.html'],
      '5-18':['5·18 민주화운동 기념일','민주주의와 언론, 기록의 책임을 되새깁니다.','national-history','🕊️','/library/collected.html'],
      '6-6':['현충일','기억과 기록의 가치를 되새기는 날입니다.','national-history','🌼','/library/collected.html'],
      '6-25':['6·25 전쟁일','역사적 기록과 정보의 신뢰성을 살펴봅니다.','national-history','🕊️','/library/collected.html'],
      '7-17':['제헌절','민주주의와 헌법, 표현의 자유를 생각합니다.','national-civic','📜','/library/collected.html'],
      '8-15':['광복절','역사와 미디어 기록, 올바른 정보 전달의 의미를 되새깁니다.','national-history','🇰🇷','/library/collected.html'],
      '10-1':['국군의 날','안보 정보와 미디어의 책임 있는 이용을 살펴봅니다.','national-civic','🛡️','/library/collected.html'],
      '10-3':['개천절','우리의 역사와 문화유산을 미디어로 살펴봅니다.','national-history','🇰🇷','/library/collected.html'],
      '10-9':['한글날','한글과 바른 언어, 디지털 소통의 가치를 기념합니다.','national-language','가','/categories/topics.html'],
      '11-11':['농업인의 날','먹거리와 환경 정보, 미디어 속 사실을 확인합니다.','environment','🌾','/categories/topics.html'],
      '11-17':['순국선열의 날','역사적 사실을 기록하고 기억하는 의미를 되새깁니다.','national-history','🕯️','/library/collected.html'],
      '12-25':['성탄절','나눔과 공감의 메시지를 나누는 따뜻한 겨울 테마입니다.','winter-festival','✨','/']
    };
    const worldEvents = {
      '2-13':['세계 라디오의 날','방송과 소리 미디어의 다양성과 공공성을 살펴봅니다.','world-media','📻','/categories/topics.html'],
      '3-8':['세계 여성의 날','미디어 속 다양성과 공정한 재현을 생각합니다.','world-rights','🌷','/categories/topics.html'],
      '3-21':['세계 시의 날','언어와 창작, 디지털 콘텐츠 표현의 가치를 살펴봅니다.','world-culture','📖','/categories/topics.html'],
      '4-22':['세계 지구의 날','환경 정보와 기후 보도, 지속가능한 미디어를 생각합니다.','environment','🌍','/categories/topics.html'],
      '4-23':['세계 책과 저작권의 날','읽기와 저작권, 창작자의 권리를 기념합니다.','world-literacy','📚','/library/research.html'],
      '5-3':['세계 언론 자유의 날','언론의 자유와 책임 있는 정보 이용을 살펴봅니다.','world-media','📰','/library/collected.html'],
      '5-17':['세계 정보통신의 날','디지털 사회와 정보 접근의 의미를 살펴봅니다.','world-tech','📡','/categories/school.html'],
      '6-5':['세계 환경의 날','환경 정보를 비판적으로 읽고 지속가능성을 생각합니다.','environment','🌎','/categories/topics.html'],
      '9-8':['세계 문해의 날','정보를 읽고 이해하고 판단하는 힘을 키웁니다.','world-literacy','🔎','/categories/school.html'],
      '9-21':['세계 평화의 날','혐오와 갈등을 넘어 평화로운 디지털 소통을 생각합니다.','world-rights','🕊️','/categories/topics.html'],
      '10-24':['유엔의 날','국제사회와 세계 시민의 미디어 리터러시를 살펴봅니다.','world-culture','🌐','/categories/school.html'],
      '11-20':['세계 어린이의 날','어린이의 권리와 안전한 디지털 환경을 생각합니다.','world-rights','🧒','/categories/school.html'],
      '12-10':['세계 인권의 날','디지털 환경에서의 권리와 책임을 살펴봅니다.','world-rights','⚖️','/categories/disability.html']
    };
    const lunarEvents = {
      '2026':{'5-24':['부처님오신날','자비와 배려, 공존의 가치를 생각하는 날입니다.','national-festival','🪷','/'],'2-17':['설날','새해의 안녕과 가족·공동체의 소통을 기원합니다.','national-festival','🧧','/'],'9-25':['추석','풍요와 나눔을 상징하는 가을 명절 테마입니다.','national-festival','🌕','/']},
      '2027':{'5-13':['부처님오신날','자비와 배려, 공존의 가치를 생각하는 날입니다.','national-festival','🪷','/'],'2-7':['설날','새해의 안녕과 가족·공동체의 소통을 기원합니다.','national-festival','🧧','/'],'9-15':['추석','풍요와 나눔을 상징하는 가을 명절 테마입니다.','national-festival','🌕','/']},
      '2028':{'5-2':['부처님오신날','자비와 배려, 공존의 가치를 생각하는 날입니다.','national-festival','🪷','/'],'1-27':['설날','새해의 안녕과 가족·공동체의 소통을 기원합니다.','national-festival','🧧','/'],'10-3':['추석','풍요와 나눔을 상징하는 가을 명절 테마입니다.','national-festival','🌕','/']},
      '2029':{'5-20':['부처님오신날','자비와 배려, 공존의 가치를 생각하는 날입니다.','national-festival','🪷','/'],'2-13':['설날','새해의 안녕과 가족·공동체의 소통을 기원합니다.','national-festival','🧧','/'],'9-22':['추석','풍요와 나눔을 상징하는 가을 명절 테마입니다.','national-festival','🌕','/']},
      '2030':{'5-9':['부처님오신날','자비와 배려, 공존의 가치를 생각하는 날입니다.','national-festival','🪷','/'],'2-3':['설날','새해의 안녕과 가족·공동체의 소통을 기원합니다.','national-festival','🧧','/'],'9-12':['추석','풍요와 나눔을 상징하는 가을 명절 테마입니다.','national-festival','🌕','/']}
    };
    const findSolarTerm = (date) => {
      const y=date.getFullYear(), m=date.getMonth()+1, d=date.getDate();
      return solarTerms.find(([name,tm,td]) => {
        if (tm!==m) return false;
        const target=new Date(y,tm-1,td);
        return Math.abs(Math.round((date-target)/86400000))<=1;
      }) || null;
    };
    const findSpecialDay = (date) => {
      const key=(date.getMonth()+1)+'-'+date.getDate(), year=String(date.getFullYear());
      const national=lunarEvents[year]?.[key] || fixedEvents[key];
      if (national) return {kind:'national',title:national[0],desc:national[1],theme:national[2],symbol:national[3],href:national[4],label:'대한민국 기념일·명절'};
      const world=worldEvents[key];
      if (world) return {kind:'world',title:world[0],desc:world[1],theme:world[2],symbol:world[3],href:world[4],label:'세계·국제 기념일'};
      const term=findSolarTerm(date);
      if (term) return {kind:'solar',title:term[0],desc:term[0]+' 절기입니다. 계절의 변화와 자연의 흐름을 느껴보세요.',theme:'solar-'+term[3],symbol:term[4],href:'/categories/topics.html',label:'오늘의 24절기'};
      return null;
    };
    const applyScene = (weather='unknown', city='') => {
      if (!hero) return;
      const now = new Date(), hour = now.getHours(), month = now.getMonth();
      const time = hour < 6 || hour >= 20 ? 'night' : hour < 11 ? 'morning' : hour < 17 ? 'day' : 'evening';
      const season = seasonFor(month), weekend = now.getDay() === 0 || now.getDay() === 6;
      const special = findSpecialDay(now);
      hero.dataset.time = time; hero.dataset.season = season; hero.dataset.weather = weather;
      hero.dataset.daytype = weekend ? 'weekend' : 'weekday';
      hero.dataset.observance = special ? special.theme : 'none';
      hero.classList.toggle('is-special-day', !!special);
      let banner = document.getElementById('daily-feature');
      if (!banner) {
        banner = document.createElement('a'); banner.id = 'daily-feature'; banner.className = 'daily-feature';
        const context = document.querySelector('.home-hero-copy-content') || document.querySelector('.home-hero-copy');
        if (context) context.insertBefore(banner, context.querySelector('.home-eyebrow'));
      }
      if (special) {
        banner.href=special.href;
        banner.innerHTML='<span class="daily-feature-kicker">'+special.label+'</span><strong>'+special.symbol+' '+special.title+'</strong><span>'+special.desc+'</span>';
        banner.hidden=false;
      } else {
        banner.href=weekend?'/categories/topics.html':'/categories/school.html';
        banner.innerHTML='<span class="daily-feature-kicker">'+(weekend?'WEEKEND · 생활 속 미디어':'TODAY · 교육과 연구')+'</span><strong>'+(weekend?'주말에는 미디어를 직접 만들고 함께 이야기해 보세요':'오늘의 미디어 리터러시 교육자료')+'</strong><span>'+(weekend?'주제별 프로젝트와 실천 활동을 만나보세요':'학교·평생교육 자료와 연구 근거를 살펴보세요')+'</span>';
        banner.hidden=false;
      }
      hero.querySelectorAll('.scene-particle').forEach(el=>el.remove());
      
      const symbols = special ? [special.symbol,special.symbol,special.symbol,special.symbol,special.symbol] : weather==='rain' ? ['│','│','│','│','│','│'] : weather==='snow' || season==='winter' ? ['❄','❅','❆','❄','❅','❆'] : season==='spring' ? ['✿','❀','✿','❀','✿'] : season==='autumn' ? ['🍂','🍁','🍂','🍁','🍂'] : season==='summer' ? ['✦','✧','✦','✧'] : ['✧','✦','✧'];
      hero.querySelectorAll('.special-scene-art').forEach(el=>el.remove());
      if (special) {
        const art=document.createElement('div'); art.className='special-scene-art '+special.kind+'-scene-art'; art.setAttribute('aria-hidden','true');
        art.innerHTML='<span class="special-scene-symbol">'+special.symbol+'</span><span class="special-scene-orbit orbit-a"></span><span class="special-scene-orbit orbit-b"></span>';
        hero.appendChild(art);
      }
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
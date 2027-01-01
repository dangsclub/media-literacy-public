(() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const lines = (s) => esc(s).replace(/\n/g, '<br>');
  window.SiteTemplates = window.SiteTemplates || {};
  window.SiteTemplates.home = (data, config) => {
    const hero = data.hero || {};
    const footer = config.footer || {};
    const featuredVideo = data.featuredVideo || {};
    const playlistId = String(featuredVideo.playlistId || '').trim();
    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const prefersReducedMotion = Boolean(motionQuery && motionQuery.matches);
    const autoplay = prefersReducedMotion ? 0 : 1;
    const videoSection = playlistId ? `
      <section class="home-section home-video-section" aria-labelledby="home-video-title">
        <div class="home-video-content">
          <div class="home-video-copy">
            <p class="section-eyebrow">FEATURED PLAYLIST</p>
            <h2 id="home-video-title">추천 영상</h2>
            <p>${esc(featuredVideo.description || '')}</p>
            <p class="home-video-guidance">${prefersReducedMotion
              ? '기기의 동작 줄이기 설정을 존중해 자동 재생하지 않습니다. 플레이어의 재생 버튼으로 시작할 수 있습니다.'
              : '음소거 상태로 자동 재생을 시도합니다. 브라우저 정책에 따라 재생이 차단될 수 있습니다.'}</p>
            <p class="home-video-rights">재생·일시 정지와 소리 켜기는 YouTube 플레이어 조작 버튼을 이용하세요. 영상별 공개·임베드 설정과 이용조건이 적용됩니다.</p>
            <a class="home-video-link" href="${esc(featuredVideo.href || '/library/recommendations.html')}">추천 영상 목록 보기 <span aria-hidden="true">↗</span></a>
          </div>
          <div class="home-video-player">
            <iframe
              title="${esc(featuredVideo.title || '미디어 리터러시 추천 영상 재생목록')}"
              src="https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}&autoplay=${autoplay}&mute=1&controls=1&rel=0&playsinline=1"
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              loading="lazy"
              allowfullscreen></iframe>
          </div>
        </div>
      </section>` : '';
    return `
      ${videoSection}
      <section class="home-hero">
        <div class="home-hero-inner">
          <div class="home-hero-copy">
            <div class="visitor-context" id="visitor-context" aria-live="polite"><span id="visitor-greeting">오늘도 미디어를 제대로 들여다보는 하루</span><span class="visitor-context-divider">·</span><time id="visitor-date"></time><span class="visitor-context-divider">·</span><span id="visitor-weather">날씨 정보는 위치 권한을 허용하면 표시됩니다</span></div>
            <p class="home-eyebrow">${esc(hero.eyebrow)}</p>
            <h1>${lines(hero.title)}</h1>
            <p class="home-hero-description">${lines(hero.description)}</p>
            <div class="home-hero-actions">
              <a class="button button-primary" href="${esc(hero.primary.href)}">${esc(hero.primary.label)} <span aria-hidden="true">↗</span></a>
              <a class="button button-ghost" href="${esc(hero.secondary.href)}">${esc(hero.secondary.label)}</a>
            </div>
          </div>
          <div class="home-hero-art" aria-label="연구, 학습, 참여를 상징하는 그래픽">
            <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
            <div class="orbit-core"><span>ML</span><small>MEDIA<br> LITERACY</small></div>
            <span class="orbit-node node-one">01<br><b>READ</b></span>
            <span class="orbit-node node-two">02<br><b>THINK</b></span>
            <span class="orbit-node node-three">03<br><b>CREATE</b></span>
            <p class="art-caption">${esc(hero.visualLabel)}</p>
          </div>
        </div>
        <div class="hero-bottomline"><span>공통 프레임워크</span><strong>3영역 · 15개 요소</strong><span>수용하기　 생산하기　 살아가기</span></div>
      </section>
      <section class="home-section home-categories" data-reveal>
        <div class="section-intro"><div><p class="section-eyebrow">${esc(data.intro.eyebrow)}</p><h2>${esc(data.intro.title)}</h2></div><p>${esc(data.intro.description)}</p></div>
        <div class="category-grid">${(data.categories||[]).map((c)=>`
          <a class="category-tile tone-${esc(c.tone)}" href="${esc(c.href)}">
            <span class="tile-number">${esc(c.number)}</span><span class="tile-eyebrow">${esc(c.eyebrow)}</span>
            <strong>${esc(c.title)}</strong><span class="tile-description">${esc(c.description)}</span><span class="tile-arrow" aria-hidden="true">↗</span>
          </a>`).join('')}</div>
      </section>
      <section class="home-section home-topic-section" data-reveal>
        <div class="section-heading-row"><div><p class="section-eyebrow">FEATURED PROGRAMS</p><h2>주제별 교육과정</h2><p>토의와 협업을 중심으로 실제 콘텐츠를 기획하고 제작하는 프로젝트형 과정입니다.</p></div><a class="text-link" href="/categories/topics.html">전체 과정 보기 <span aria-hidden="true">→</span></a></div>
        <div class="topic-grid">${(data.topics||[]).map((t)=>`
          <a class="topic-feature" href="${esc(t.href)}"><span class="topic-feature-number">${esc(t.number)}</span><span class="topic-feature-meta">${esc(t.meta)}</span><strong>${esc(t.title)}</strong><span class="topic-feature-description">${esc(t.description)}</span><span class="topic-feature-arrow" aria-hidden="true">↗</span></a>`).join('')}</div>
      </section>
      <section class="home-pathway" data-reveal><div class="pathway-inner"><div class="pathway-heading"><p class="section-eyebrow">HOW TO USE</p><h2>자료를 활용하는 흐름</h2><p>연구 근거를 확인하고, 교육 분야와 목적에 맞는 자료를 찾아 활용할 수 있습니다.</p></div><div class="pathway-steps">${(data.pathway||[]).map((p)=>`<div class="pathway-step"><span>${esc(p.step)}</span><strong>${esc(p.title)}</strong><small>${esc(p.description)}</small></div>`).join('')}</div></div></section>
      <section class="home-bottom-cta" data-reveal><div><p class="section-eyebrow">START EXPLORING</p><h2>미디어 리터러시 교육자료를 찾아보세요</h2><p>공통 역량 프레임워크를 바탕으로 연구와 교육자료를 연결합니다.</p></div><a class="button button-primary" href="/library/research.html">자료실 둘러보기 ↗</a></section>
      <footer class="site-footer"><div class="site-footer-inner"><div><a class="footer-brand" href="/">미디어 리터러시 자료실</a><p>연구 근거를 바탕으로 교육과 실천을 연결합니다.</p><div class="footer-credits"><span>제안 ${esc(footer.proposer)}</span><span>${esc(footer.support)}</span></div></div><nav class="footer-nav">${(footer.links||[]).map(l=>`<a href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</nav></div><div class="footer-bottom">© dangsclub · Media Literacy Research & Education</div></footer>`;
  };
})();
(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.SiteTemplates = window.SiteTemplates || {};
  window.SiteTemplates.category = data => {
    const crumbs = (data.breadcrumb || []).map(item => item.href
      ? '<a href="' + esc(item.href) + '">' + esc(item.label) + '</a>'
      : '<span>' + esc(item.label) + '</span>').join('<span class="category-separator" aria-hidden="true">›</span>');
    const sections = (data.sections || []).map(section => {
      const cards = (section.cards || []).map(card => {
        const body = '<span class="category-card-tag">' + esc(card.tag || '') + '</span><h3>' + esc(card.title) + '</h3><p>' + esc(card.description || '') + '</p>' +
          (card.linkLabel ? '<span class="category-card-link">' + esc(card.linkLabel) + ' <span aria-hidden="true">↗</span></span>' : '');
        return card.href ? '<a class="category-card" href="' + esc(card.href) + '">' + body + '</a>' : '<article class="category-card">' + body + '</article>';
      }).join('');
      const links = (section.links || []).map(link => '<a class="category-chip" href="' + esc(link.href) + '">' + esc(link.label) + ' ↗</a>').join('');
      return '<section class="category-section"><div class="category-section-heading"><h2>' + esc(section.title) + '</h2>' +
        (section.description ? '<p>' + esc(section.description) + '</p>' : '') + '</div>' +
        (cards ? '<div class="category-card-grid">' + cards + '</div>' : '') +
        (section.note ? '<p class="category-note">' + esc(section.note) + '</p>' : '') +
        (links ? '<div class="category-link-row">' + links + '</div>' : '') + '</section>';
    }).join('');
    return '<div class="category-page"><div class="category-breadcrumb" aria-label="현재 위치">' + crumbs + '</div>' +
      '<section class="category-hero"><div class="category-hero-inner"><p class="category-eyebrow">' + esc(data.eyebrow) + '</p><h1>' + esc(data.title) + '</h1><p>' + esc(data.description) + '</p></div></section>' +
      '<main class="category-main" id="main-content"><div class="category-content">' +
      (data.intro ? '<div class="category-intro">' + esc(data.intro) + '</div>' : '') + sections +
      '<nav class="category-page-nav"><a href="/">← 자료실 첫 화면</a></nav></div></main>' +
      '<footer class="category-footer"><div><strong>' + esc(data.footerTitle || '미디어 리터러시 자료실') + '</strong><span>제안 dangsclub　|　기획·설계 및 구현 지원 ChatGPT (GPT-6)</span></div></footer></div>';
  };
})();
(async () => {
  const root = document.querySelector('[data-category-page]');
  if (!root) return;
  const page = root.dataset.categoryPage;
  try {
    const data = await fetch('/page-data/' + encodeURIComponent(page) + '.json', {cache:'no-cache'}).then(response => {
      if (!response.ok) throw new Error('category data unavailable');
      return response.json();
    });
    if (!window.SiteTemplates?.category) throw new Error('category template unavailable');
    root.innerHTML = window.SiteTemplates.category(data);
    document.title = data.title + ' | 미디어 리터러시 자료실';
  } catch (error) {
    root.innerHTML = '<main class="category-main"><div class="category-content"><h1>페이지를 불러오지 못했습니다.</h1><p>잠시 후 다시 접속해 주세요.</p><a href="/">자료실 첫 화면</a></div></main>';
  }
})();
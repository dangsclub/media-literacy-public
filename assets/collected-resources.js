(async()=>{
const root=document.getElementById('collection-results');if(!root)return;
const search=document.getElementById('collection-search'),category=document.getElementById('collection-category'),count=document.getElementById('collection-count');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels={문헌자료:'연구문헌',기관발표자료:'기관 발행자료',기사목록:'기사·최근 이슈'};
try{
const res=await fetch('/resources/collected-resources.json',{cache:'no-store'});if(!res.ok)throw new Error('자료 목록을 불러오지 못했습니다.');
const data=await res.json();document.getElementById('collection-updated').textContent='최근 자료 목록 갱신일: '+(data.updatedAt||'정보 없음')+' · 자동 수집 자료 '+(data.items||[]).length+'건';
function render(){
const q=(search.value||'').trim().toLocaleLowerCase(),cat=category.value;
const items=(data.items||[]).filter(x=>(!cat||x.category===cat)&&(!q||[x.title,x.publisher,x.author,x.type,x.areas].join(' ').toLocaleLowerCase().includes(q)));
count.textContent='검색 결과 '+items.length+'건';
if(!items.length){root.innerHTML='<p class="collection-empty">조건에 맞는 자료가 없습니다.</p>';return;}
root.innerHTML=Object.keys(labels).map(key=>{
const group=items.filter(x=>x.category===key);if(!group.length)return '';
return '<section class="collection-group"><h2><span>'+labels[key]+'</span><small>'+group.length+'건</small></h2><div class="collection-list">'+group.map(x=>'<article class="collection-card resource-card"><h3><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.title)+'</a></h3><p class="collection-meta">'+[x.author,x.publisher,x.date,x.type].filter(Boolean).map(esc).join(' · ')+'</p>'+(x.areas?'<p class="collection-area">관련 분야: '+esc(x.areas)+'</p>':'')+'<p><a class="collection-open" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">원문 출처 열기 ↗</a></p></article>').join('')+'</div></section>';
}).join('');
}
search.addEventListener('input',render);category.addEventListener('change',render);render();
}catch(e){root.innerHTML='<p class="collection-empty">자료 목록을 불러오지 못했습니다. 잠시 후 다시 이용해 주세요.</p>';}
})();
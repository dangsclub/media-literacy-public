(async()=>{
const category=document.body.dataset.integratedCategory;
const list=document.querySelector('.resource-group .resource-list');
if(!category||!list)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
try{
 const response=await fetch('/resources/collected-resources.json',{cache:'no-store'});
 if(!response.ok)throw new Error('자료 목록을 불러오지 못했습니다.');
 const data=await response.json();
 const norm=s=>String(s??'').trim().toLocaleLowerCase().replace(/\\s+/g,' ');
 const known=new Set([...document.querySelectorAll('.resource-card')].flatMap(card=>{
  const a=card.querySelector('h3 a');
  return a?[norm(a.textContent),norm(a.href)]:[norm(card.querySelector('h3')?.textContent)];
 }));
 const fresh=(data.items||[]).filter(item=>item.category===category&&!known.has(norm(item.title))&&!known.has(norm(item.url)));
 fresh.forEach(item=>{
  const article=document.createElement('article');
  article.className='resource-card';
  const meta=[item.author,item.publisher,item.date,item.type].filter(Boolean).map(esc).join(' · ');
  article.innerHTML='<h3><a href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">'+esc(item.title)+'</a></h3>'+
   '<p class="resource-meta">'+meta+'<br>관련 분야: '+esc(item.areas||'정보 없음')+'</p>'+
   '<span class="resource-status">정기수집자료 통합</span>'+
   '<a class="resource-link" href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">원문·기관 페이지 열기 ↗</a>';
  list.appendChild(article);
 });
 const intro=document.querySelector('.resource-intro');
 if(intro){
  const note=document.createElement('p');
  note.className='resource-note';
  note.textContent='정기수집자료의 신규 항목을 이 목록에 통합 표시합니다. 기존 등록 자료와 제목·원문 링크가 같은 항목은 중복 표시하지 않습니다. 목록 갱신일: '+(data.updatedAt||'정보 없음');
  intro.appendChild(note);
 }
}catch(error){console.error('정기수집자료 통합 목록 로드 실패',error);}
})();
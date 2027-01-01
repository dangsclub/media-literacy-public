(async()=>{
const category=document.body.dataset.integratedCategory;
if(!category)return;
const main=document.querySelector('main .wrap');
if(!main)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s??'').trim().toLocaleLowerCase().replace(/\s+/g,' ');
const existing=[...main.querySelectorAll('.resource-card')];
const seen=new Set();
const unique=[];
existing.forEach(card=>{
 const a=card.querySelector('h3 a');
 const title=norm(card.querySelector('h3')?.textContent);
 const url=norm(a?.href);
 if((title&&seen.has('t:'+title))||(url&&seen.has('u:'+url)))return;
 if(title)seen.add('t:'+title);
 if(url)seen.add('u:'+url);
 unique.push(card);
});
try{
 const response=await fetch('/resources/collected-resources.json',{cache:'no-store'});
 if(!response.ok)throw new Error('자료 목록을 불러오지 못했습니다.');
 const data=await response.json();
 (data.items||[]).filter(item=>item.category===category).forEach(item=>{
  const title=norm(item.title),url=norm(item.url);
  if((title&&seen.has('t:'+title))||(url&&seen.has('u:'+url)))return;
  if(title)seen.add('t:'+title);
  if(url)seen.add('u:'+url);
  const article=document.createElement('article');
  article.className='resource-card';
  article.innerHTML='<h3><a href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">'+esc(item.title)+'</a></h3>'+
   '<p class="resource-meta">'+[item.author,item.publisher,item.date,item.type].filter(Boolean).map(esc).join(' · ')+'<br>관련 분야: '+esc(item.areas||'정보 없음')+'</p>'+
   '<span class="resource-status">정기수집자료 통합</span>'+
   (item.note?'<p class="resource-note">'+esc(item.note)+'</p>':'')+
   '<a class="resource-link" href="'+esc(item.url)+'" target="_blank" rel="noopener noreferrer">원문·기관 페이지 열기 ↗</a>';
  unique.push(article);
 });
 const section=document.createElement('section');
 section.className='resource-group';
 const heading=category==='문헌자료'?'연구문헌 통합 목록':category==='기관발표자료'?'기관 발행자료 통합 목록':category==='추천영상'?'추천 영상':'기사 및 최근 이슈 통합 목록';
 section.innerHTML='<h2>'+heading+' <small>('+unique.length+')</small></h2><div class="resource-list"></div>';
 const list=section.querySelector('.resource-list');
 unique.forEach(card=>list.appendChild(card));
 main.querySelectorAll('.resource-group').forEach(group=>group.remove());
 const intro=main.querySelector('.resource-intro');
 if(intro)intro.insertAdjacentElement('afterend',section);else main.prepend(section);
 const note=document.createElement('p');
 note.className='resource-note';
 note.textContent='기존 등록 자료와 정기수집 신규 자료를 하나의 목록으로 통합했습니다. 제목 또는 원문 링크가 같은 자료는 중복 표시하지 않습니다. 목록 갱신일: '+(data.updatedAt||'정보 없음');
 section.appendChild(note);
}catch(error){console.error('정기수집자료 통합 목록 로드 실패',error);}
})();
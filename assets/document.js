const params = new URLSearchParams(location.search);
const file = params.get("file");
const highSchoolPattern = /^resources\/high-school\/high_school_(common|grade[123])_(course_plan|lesson_plans|worksheets|rubrics)\.md$/;
const topicPattern = /^resources\/topic-based-education\/(broadcast-program-production|video-content-production)\/(운영안_및_홍보기획|수업계획서|수업지도안|교수활동지|학생활동지|평가자료_교수자용|평가자료_학생용)\.md$/;
const projectPattern = /^project\/(프로젝트소개|개발체계와기준|자료이용안내)\.md$/;
const allowed = file && (highSchoolPattern.test(file) || topicPattern.test(file) || projectPattern.test(file));
const titleMap = {course_plan:"교육과정 및 운영안",lesson_plans:"차시별 수업지도안",worksheets:"학생 활동지",rubrics:"평가 루브릭"};
const levelMap = {common:"고등학교 공통 기본안",grade1:"고등학교 1학년 심화안",grade2:"고등학교 2학년 심화안",grade3:"고등학교 3학년 심화안"};
const topicTitleMap = {
 "운영안_및_홍보기획":"운영안 및 홍보기획","수업계획서":"수업계획서","수업지도안":"수업지도안",
 "교수활동지":"교수활동지","학생활동지":"학생활동지","평가자료_교수자용":"평가자료(교수자용)","평가자료_학생용":"평가자료(학생용)"
};
const topicCourseMap = {
 "broadcast-program-production":{title:"방송프로그램 제작",href:"/topic-based/broadcast-program-production/index.html"},
 "video-content-production":{title:"영상콘텐츠 기획·제작",href:"/topic-based/video-content-production/index.html"}
};
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function inline(s){
 return esc(s)
  .replace(/\x60([^\x60]+)\x60/g,"<code>$1</code>")
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(m,a,u)=>{
    const href=u.replace(/\.md$/,".html").replace(/"/g,"&quot;");
    const external=/^(https?:|\/)/.test(u);
    const label = a==="15개 요소별 교육과정 매핑표" ? "공통 프레임워크 안내" : a==="전체 개발 계획서" || a==="주제별 교육 개발계획서" ? "개발 체계와 기준" : a==="교수학습자료 배포 안내" || a==="주제별 교육 안내서" ? "주제별교육 전체 보기" : a;
    return '<a href="'+href+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+'</a>';
  })
  .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g,"<em>$1</em>");
}
function render(md){
 const lines=md.replace(/\r/g,"").split("\n"),out=[],heads=[];let i=0;
 while(i<lines.length){
  let t=lines[i].trim();
  if(!t){i++;continue}
  if(/^---+$/.test(t)){out.push("<hr>");i++;continue}
  if(/^#{1,6}\s/.test(t)){
   let n=t.match(/^#+/)[0].length,txt=t.slice(n).trim(),id="sec-"+(heads.length+1);
   heads.push({n,txt,id});out.push('<h'+n+' id="'+id+'">'+inline(txt)+'</h'+n+'>');i++;continue
  }
  if(t.startsWith("|")&&i+1<lines.length&&/^\s*\|?\s*:?-{2,}/.test(lines[i+1])){
   let row=s=>s.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(x=>x.trim()),h=row(lines[i]);i+=2;let rs=[];
   while(i<lines.length&&lines[i].trim().startsWith("|")){rs.push(row(lines[i]));i++}
   out.push('<div class="table-wrap"><table><thead><tr>'+h.map(x=>'<th scope="col">'+inline(x)+'</th>').join("")+'</tr></thead><tbody>'+rs.map(r=>'<tr>'+h.map((_,j)=>'<td>'+inline(r[j]||"")+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>');continue
  }
  if(/^>\s?/.test(t)){let q=[];while(i<lines.length&&/^>\s?/.test(lines[i].trim()))q.push(inline(lines[i++].trim().replace(/^>\s?/,"")));out.push("<blockquote>"+q.join("<br>")+"</blockquote>");continue}
  if(/^[-*]\s+/.test(t)||/^\d+\.\s+/.test(t)){
   let ol=/^\d+\./.test(t),tag=ol?"ol":"ul",items=[];
   while(i<lines.length&&(/^\s*[-*]\s+/.test(lines[i])||/^\s*\d+\.\s+/.test(lines[i]))){
    let v=lines[i++].trim().replace(/^([-*]|\d+\.)\s+/,"").replace(/^\[ \]\s*/,"☐ ").replace(/^\[x\]\s*/i,"☑ ");items.push("<li>"+inline(v)+"</li>");
   }
   out.push("<"+tag+">"+items.join("")+"</"+tag+">");continue
  }
  let p=[t];i++;
  while(i<lines.length&&lines[i].trim()&&!/^(#{1,6}\s|---+$|>\s?|\|.*\||[-*]\s+|\d+\.\s+)/.test(lines[i].trim()))p.push(lines[i++].trim());
  out.push("<p>"+p.map(inline).join("<br>")+"</p>");
 }
 return{html:out.join("\n"),heads};
}
async function init(){
 const main=document.getElementById("doc");
 if(!allowed){main.innerHTML='<div class="notice">요청한 문서 경로를 확인할 수 없습니다. 과정 자료 목록에서 다시 선택해 주세요.</div>';return}
 const projectDoc=projectPattern.test(file);
 const projectKey=projectDoc?file.split("/")[1].replace(".md",""):"";
 const projectTitles={"프로젝트소개":"프로젝트 소개","개발체계와기준":"개발 체계와 기준","자료이용안내":"자료 이용 안내"};
 const schoolBits=file.match(/high_school_(common|grade[123])_(course_plan|lesson_plans|worksheets|rubrics)/);
 const topicBits=file.match(/^resources\/topic-based-education\/(broadcast-program-production|video-content-production)\/([^/]+)\.md$/);
 const topicSlug=topicBits?topicBits[1]:null;
 const topicFile=topicBits?topicBits[2]:null;
 const course=topicSlug?topicCourseMap[topicSlug]:null;
 const level=schoolBits?schoolBits[1]:null,kind=schoolBits?schoolBits[2]:null;
 const pageTitle=projectDoc?projectTitles[projectKey]:topicBits?topicTitleMap[topicFile]:levelMap[level]+" · "+titleMap[kind];
 document.title=pageTitle;
 if(projectDoc){
  document.getElementById("crumb").innerHTML='<a href="/">홈</a>　›　프로젝트 안내　›　'+projectTitles[projectKey];
  document.getElementById("hero-kicker").textContent="프로젝트 안내";
 }else if(topicBits){
  document.getElementById("crumb").innerHTML='<a href="/">홈</a>　›　<a href="/categories/topics.html" target="_blank" rel="noopener noreferrer">주제별교육</a>　›　<a href="'+course.href+'" target="_blank" rel="noopener noreferrer">'+course.title+'</a>　›　'+topicTitleMap[topicFile];
  document.getElementById("hero-kicker").textContent=course.title+" / "+topicTitleMap[topicFile];
 }else{
  document.getElementById("crumb").innerHTML='<a href="/">홈</a>　›　<a href="/categories/school.html" target="_blank" rel="noopener noreferrer">학교교육</a>　›　<a href="/school/high-school/index.html" target="_blank" rel="noopener noreferrer">고등학교</a>　›　'+levelMap[level];
  document.getElementById("hero-kicker").textContent=levelMap[level]+" / "+titleMap[kind];
 }
 try{
  const res=await fetch("https://raw.githubusercontent.com/dangsclub/media-literacy-public/main/"+file);
  if(!res.ok)throw Error("문서 불러오기 실패");
  const md=await res.text(),parsed=render(md),first=md.match(/^#\s+(.+)$/m);
  document.getElementById("hero-title").textContent=first?first[1]:pageTitle;
  document.getElementById("toc").innerHTML="<h2>문서 목차</h2>"+parsed.heads.filter(h=>h.n<=3).map(h=>'<a class="'+(h.n===3?"sub":"")+'" href="#'+h.id+'">'+esc(h.txt)+'</a>').join("");
  const nav=projectDoc?'<a href="/" target="_blank" rel="noopener noreferrer">← 공개자료실 첫 화면</a>　<a href="/document.html?file=project%2F프로젝트소개.md" target="_blank" rel="noopener noreferrer">프로젝트 소개</a>':
   topicBits?'<a href="'+course.href+'" target="_blank" rel="noopener noreferrer">← 과정 자료 목록</a>　<a href="/categories/topics.html" target="_blank" rel="noopener noreferrer">주제별교육 전체</a>':
   '<a href="/school/high-school/index.html" target="_blank" rel="noopener noreferrer">← 고등학교 전체 과정</a>';
  main.innerHTML='<div class="doc-meta">'+(projectDoc?projectTitles[projectKey]:topicBits?course.title+"　·　"+topicTitleMap[topicFile]:levelMap[level]+'　·　'+titleMap[kind])+'　·　원본 Markdown 기반 HTML 표시</div>'+parsed.html+'<div class="docnav">'+nav+'</div>';
 }catch(e){main.innerHTML='<div class="notice">문서를 불러오지 못했습니다. 잠시 후 다시 시도하거나 과정 자료 목록으로 돌아가 주세요.</div>'}
}
init();

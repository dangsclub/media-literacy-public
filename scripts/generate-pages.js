const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'menu.json'), 'utf8'));
const template = fs.readFileSync(path.join(__dirname, 'page-template.html'), 'utf8');
const pages = [];
for (const menu of config.menus || []) for (const item of menu.items || []) if (item.page) pages.push(item.page);
let created = 0;
for (const page of pages) {
  const target = path.join(root, page.path);
  if (!target.startsWith(root + path.sep)) throw new Error('Invalid page path: ' + page.path);
  if (fs.existsSync(target)) continue; // 기존 페이지와 작성 내용은 덮어쓰지 않음
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const html = template
    .replaceAll('{{TITLE}}', escapeHtml(page.title))
    .replaceAll('{{DESCRIPTION}}', escapeHtml(page.description || ''))
    .replaceAll('{{CATEGORY}}', escapeHtml(page.category || '자료'));
  fs.writeFileSync(target, html, 'utf8');
  console.log('Created:', page.path);
  created++;
}
console.log('Page generation complete. Created:', created, 'Existing:', pages.length - created);
function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));
}

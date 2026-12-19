// Blog entries use {date: 'YYYY-MM-DD', title: '...', file: 'post.html'}.
const posts = [];
function visiblePosts(entries, latest, now = new Date()) {
  const today = new Date(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))
    .toISOString().slice(0,10);
  const published = entries.filter(post => post.date <= today)
    .sort((a,b) => b.date.localeCompare(a.date));
  // Both a busy six-month window and the older-post fallback yield the newest three.
  return latest ? published.slice(0,3) : published;
}
const latest = !!document.querySelector('.about');
const list = document.getElementById('posts');
const items = visiblePosts(latest ? [...posts,...publications] : posts, latest);
if (items.length) list.replaceChildren();
for (const post of items) {
  const row = document.createElement('article');
  const label = document.createElement(post.key ? 'div' : 'time');
  label.className = 'venue';
  if (post.key) label.textContent = post.venue;
  else {
    label.dateTime = post.date;
    label.textContent = new Date(post.date+'T00:00:00').toLocaleDateString('en-US',
      {month:'short', day:'numeric', year:'numeric'});
  }
  const link = document.createElement('a');
  link.href = post.key ? 'publications/index.html#'+post.key : (latest ? 'blog/' : '')+post.file;
  link.textContent = post.title;
  row.append(label,link);
  list.append(row);
}

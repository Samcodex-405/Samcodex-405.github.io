const $ = (s, r = document) => r.querySelector(s);
const root = document.documentElement;

// Theme toggle (saved in localStorage)
const tbtn = $('#theme');
function label() { tbtn.setAttribute('aria-label', 'Switch to ' + (root.dataset.theme === 'dark' ? 'light' : 'dark') + ' mode'); }
tbtn.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('yueren-theme', root.dataset.theme); } catch (e) {}
  label();
};
label();

// Scroll progress bar
addEventListener('scroll', () => {
  const h = root.scrollHeight - innerHeight;
  $('#bar').style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
}, { passive: true });

// Projects: cards + "Read more" pop-up
const grid = $('#grid'), dlg = $('#dlg'), body = $('#dlg-body');
const chips = a => a.map(t => '<span>' + t + '</span>').join('');
PROJECTS.forEach(p => {
  const c = document.createElement('article');
  c.className = 'card';
  c.innerHTML = '<div class="pimg" style="background-image:url(' + p.img + '),linear-gradient(135deg,#FF4D9D,#B794F6)"></div>' +
    '<div class="pbody"><span class="tag">' + p.tag + '</span><h3>' + p.title + '</h3><p>' + p.summary +
    '</p><p class="chips">' + chips(p.tech) + '</p><button class="btn primary" type="button">Read more →</button></div>';
  c.querySelector('button').onclick = () => {
    body.innerHTML = '<h3>' + p.title + '</h3>' + p.body.map(t => '<p>' + t + '</p>').join('') +
      '<h4>My role</h4><p>' + p.role + '</p><h4>Tech</h4><p class="chips">' + chips(p.tech) + '</p>' +
      '<div class="cta">' + p.links.map(l => '<a class="btn" target="_blank" rel="noopener" href="' + l[1] + '">' + l[0] + '</a>').join('') + '</div>';
    dlg.showModal();
  };
  grid.append(c);
});
$('.close').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
$('#yr').textContent = new Date().getFullYear();

// Contact form: sends through Formspree. Until a real form ID is set, it opens your email app instead.
const form = $('#cform'), fs = $('#fstatus');
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = new FormData(form);
  if (form.action.includes('YOUR_FORM_ID')) {
    location.href = 'mailto:shanizannmumbua@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + d.get('name')) +
      '&body=' + encodeURIComponent(d.get('message') + '\n\n' + d.get('name') + ' (' + d.get('email') + ')');
    fs.textContent = 'Opening your email app...';
    return;
  }
  fs.textContent = 'Sending...';
  try {
    const r = await fetch(form.action, { method: 'POST', body: d, headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error();
    form.reset();
    fs.textContent = 'Thank you! Your message was sent.';
  } catch (err) {
    fs.textContent = 'Sorry, that did not send. Please email me directly.';
  }
});
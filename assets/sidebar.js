// Shared site sidebar, injected into every page from this one file.
//
// Usage: put the placeholder and this script right after it, before theme.js:
//   <aside class="sidebar" data-active="studies"></aside>
//   <script src="assets/sidebar.js"></script>        (or ../assets/sidebar.js)
//
// data-active: home | about | projects | studies | agents
// Links are resolved against this script's own URL, so any page depth works.
// The script runs synchronously during parsing, so the menu is there before first paint.
(() => {
  const script = document.currentScript;
  const aside = script.previousElementSibling;
  if (!aside || !aside.matches('aside.sidebar')) return;

  const root = new URL('../', script.src); // assets/ -> site root
  const url = (path) => new URL(path, root).href;
  const active = aside.dataset.active || '';

  const items = [
    { key: 'about',    label: 'About me', href: url('about.html') },
    { key: 'velog',    label: 'velog',    href: 'https://velog.io/@jinbumlee95/posts', ext: true },
    { key: 'github',   label: 'GitHub',   href: 'https://github.com/jinbumlee95', ext: true },
    // On the home page, Projects is a section on the same page
    { key: 'projects', label: 'Projects', href: active === 'home' ? '#projects' : url('#projects') },
    { key: 'studies',  label: 'Studies',  href: url('studies.html') },
    { key: 'agents',   label: 'FOR AGENTS', href: url('agents.html'), caps: true },
  ];

  const links = items.map((it) => {
    const attrs = [
      `href="${it.href}"`,
      it.ext ? 'target="_blank" rel="noopener"' : '',
      it.key === active ? 'class="active" aria-current="page"' : '',
    ].filter(Boolean).join(' ');
    const ext = it.ext ? '<span class="ext" aria-hidden="true">↗</span>' : '';
    return `<a ${attrs}><span${it.caps ? ' class="caps"' : ''}>${it.label}</span>${ext}</a>`;
  }).join('');

  aside.innerHTML = `
    <a class="profile" href="${active === 'home' ? '#top' : url('./')}">
      <span class="name">이진범</span>
      <span class="handle">JB LEE</span>
    </a>
    <nav class="menu">${links}</nav>
    <button type="button" class="theme-toggle" aria-label="라이트/다크 모드 전환">
      <span class="theme-icon" aria-hidden="true"></span><span class="theme-label"></span>
    </button>`;
})();

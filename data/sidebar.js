// sidebar.js — injeta a navegação lateral em todas as páginas
function renderSidebar(activePage) {
  // Os links são declarados como se estivéssemos na raiz; o prefixo ajusta ao contexto:
  // dentro de pages/ a visão geral sobe um nível e as camadas ficam na mesma pasta.
  // pathname usa '/' também em file:///C:/... — funciona com servidor local e abrindo o arquivo direto
  const emPages = window.location.pathname.includes('/pages/');
  const resolve = href => emPages
    ? (href.startsWith('pages/') ? href.slice('pages/'.length) : '../' + href)
    : href;

  const links = [
    { href: 'index.html',                 label: 'Visão geral',        badge: '',        badgeClass: '' },
    { section: 'Camada 2 — Painéis' },
    { href: 'pages/camada2-humanos.html', label: 'Dados humanos',      badge: 'C2',      badgeClass: 'badge-blue'   },
    { href: 'pages/camada2-animais.html', label: 'Dados animais',      badge: 'C2',      badgeClass: 'badge-green'  },
    { href: 'pages/camada2-agentes.html', label: 'Agentes patogênicos',badge: 'C2',      badgeClass: 'badge-amber'  },
    { section: 'Camada 3 — Síntese' },
    { href: 'pages/camada3-grafo.html',   label: 'Grafo relacional',   badge: 'C3',      badgeClass: 'badge-purple' },
  ];

  let html = `
    <aside>
      <div class="brand">
        <h1>Zoonose TCC</h1>
        <p>Protótipo D3.js · Dados SINAN</p>
      </div>`;

  links.forEach(l => {
    if (l.section) {
      html += `<div class="nav-section">${l.section}</div>`;
    } else {
      const active = activePage === l.href.split('/').pop() ? 'active' : '';
      html += `
        <a class="nav-link ${active}" href="${resolve(l.href)}">
          ${l.label}
          ${l.badge ? `<span class="nav-badge ${l.badgeClass}">${l.badge}</span>` : ''}
        </a>`;
    }
  });

  html += `</aside>`;
  document.getElementById('sidebar-mount').innerHTML = html;
}

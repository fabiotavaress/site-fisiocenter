/* Fisiocenter · interações leves do site (sem dependências)
   Mesmos comportamentos dos sites da Longevi e do Recanto da Lagoa. */

/* ---------------------------------------------------------
   Ao atualizar a página: volta direto para onde estava, sem
   a pessoa perder o lugar da leitura.
   --------------------------------------------------------- */
(function () {
  var KEY = 'fisiocenter:scroll';
  function save() { try { sessionStorage.setItem(KEY, String(Math.round(window.scrollY))); } catch (e) {} }
  window.addEventListener('pagehide', save);
  window.addEventListener('beforeunload', save);
  /* guarda a posição também enquanto rola (no iPhone o aviso de saída nem sempre chega) */
  var t;
  window.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(save, 150); }, { passive: true });

  if (location.hash) return; /* veio de um link com #ancora: respeita a âncora */

  var y = 0;
  try { y = parseInt(sessionStorage.getItem(KEY) || '0', 10) || 0; } catch (e) {}
  if (y < 40) return;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  var moved = false;
  function jump() { window.scrollTo(0, y); }
  jump();

  /* se algo mudar de altura enquanto carrega (foto, fonte), corrige — mas só se a pessoa ainda não rolou */
  function onUser() { moved = true; }
  window.addEventListener('wheel', onUser, { passive: true, once: true });
  window.addEventListener('touchstart', onUser, { passive: true, once: true });
  window.addEventListener('keydown', onUser, { once: true });
  /* clicar num link do menu também conta: sem isto, quem clica em "Contato" no primeiro
     segundo e meio depois de abrir a página era puxado de volta pela correção abaixo */
  window.addEventListener('pointerdown', onUser, { passive: true, once: true });
  window.addEventListener('hashchange', onUser);
  function fix() { if (!moved && Math.abs(window.scrollY - y) > 2) jump(); }
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', function () { fix(); setTimeout(fix, 600); setTimeout(fix, 1500); });
})();

/* ---------------------------------------------------------
   Links do menu (#rpg etc.): rola até a seção, mas tira o
   "#..." do endereço, para o link ficar limpo ao compartilhar
   e para o F5 não grudar na âncora.
   --------------------------------------------------------- */
(function () {
  function clearHash() {
    if (!location.hash) return;
    history.replaceState(null, '', location.pathname + location.search);
  }
  window.addEventListener('hashchange', function () { setTimeout(clearHash, 50); });
  if (location.hash) window.addEventListener('load', function () { setTimeout(clearHash, 300); });
})();

/* ---------------------------------------------------------
   Cabeçalho, menu do celular, botão do WhatsApp e animação
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {

  var header = document.querySelector('.site-header');
  var nav = document.getElementById('menu');
  var toggle = document.getElementById('menu-toggle');
  var wa = document.getElementById('wa-float');

  /* ---- Sombra do cabeçalho + botão do WhatsApp ao rolar ---- */
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    /* o botão flutuante só aparece depois de rolar: na capa já tem o botão grande */
    if (wa) wa.classList.toggle('is-visible', y > 420);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- O botão some quando o rodapé entra na tela: ali o contato já está todo à mão ---- */
  var footer = document.querySelector('.site-footer');
  if (wa && footer && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      wa.classList.toggle('at-footer', entries[0].isIntersecting);
    }, { threshold: 0 }).observe(footer);
  }

  /* ---- Menu do celular ---- */
  if (nav && toggle) {
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    /* clicou num link: fecha e deixa a rolagem acontecer */
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    /* clique fora fecha */
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (!e.target.closest('#menu') && !e.target.closest('#menu-toggle')) setMenu(false);
    });
  }

  /* ---- Animação de entrada dos blocos ----
     O atraso em escadinha vem do --d escrito no HTML (style="--d:1"), não daqui. */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---- Ano do rodapé ---- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());
});

/* Fisiocenter · interações leves do site (sem dependências) */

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
  /* clicar num link do menu tambem conta: sem isto, quem clica em "Contato" no primeiro
     segundo e meio depois de abrir a pagina era puxado de volta pela correcao abaixo */
  window.addEventListener('pointerdown', onUser, { passive: true, once: true });
  window.addEventListener('hashchange', onUser);
  function fix() { if (!moved && Math.abs(window.scrollY - y) > 2) jump(); }
  document.addEventListener('DOMContentLoaded', fix);
  window.addEventListener('load', function () { fix(); setTimeout(fix, 600); setTimeout(fix, 1500); });
})();

/* ---------------------------------------------------------
   Links do menu (#tratamentos etc.): rola até a seção, mas
   tira o "#..." do endereço, para a pessoa poder compartilhar
   o link limpo e para o F5 não grudar na âncora.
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
   Cabeçalho, menu do celular, animação de entrada e carrossel
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {

  var header = document.querySelector('.site-header');
  var nav = document.getElementById('menu');
  var toggle = document.getElementById('menu-toggle');
  var floatBtn = document.getElementById('whats-float');

  /* ---- Sombra do cabeçalho + botão do WhatsApp ao rolar ---- */
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    /* o botão flutuante só aparece depois de rolar: na capa já tem o botão grande */
    if (floatBtn) floatBtn.classList.toggle('show', y > 420);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Menu do celular ---- */
  if (nav && toggle) {
    function setMenu(open) {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('menu-open', open);
    }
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

  /* ---- Animação de entrada dos blocos ---- */
  var reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    reveals.forEach(function (el, i) {
      /* escadinha leve entre os irmãos, para não subirem todos de uma vez */
      el.style.transitionDelay = (i % 4) * 70 + 'ms';
      io.observe(el);
    });
  }

  /* ---- Ano do rodapé ---- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ---- Carrossel de avaliações ----
     Passa sozinho a cada 5 segundos (data-autoplay). No começo só anda para a
     direita: a seta da esquerda aparece depois do primeiro avanço. */
  (function () {
    var rv = document.querySelector('.rv');
    if (!rv) return;
    var track = rv.querySelector('.rv-track');
    var prev = rv.querySelector('.rv-prev');
    var next = rv.querySelector('.rv-next');
    var cards = track ? Array.prototype.slice.call(track.children) : [];
    if (!track || cards.length < 2) { if (prev) prev.hidden = true; if (next) next.hidden = true; return; }

    /* Ordem aleatória: a cada visita as avaliações aparecem embaralhadas, para
       nenhuma ficar sempre em último */
    for (var i = cards.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      track.appendChild(cards[j]);
      cards.splice(j, 1);
    }

    function maxScroll() { return Math.max(0, track.scrollWidth - track.clientWidth); }
    function step() { return track.clientWidth / (window.matchMedia('(max-width: 1000px)').matches ? 1 : 3); }

    function update() {
      if (prev) prev.hidden = track.scrollLeft < 8;
      if (next) next.hidden = track.scrollLeft >= maxScroll() - 8;
    }
    function go(dir) {
      var to = track.scrollLeft + dir * step();
      if (dir > 0 && track.scrollLeft >= maxScroll() - 8) to = 0; /* chegou no fim: volta ao começo */
      track.scrollTo({ left: to, behavior: 'smooth' });
    }

    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', function () { clearTimeout(track._t); track._t = setTimeout(update, 90); }, { passive: true });
    window.addEventListener('resize', update);
    update();

    /* passa sozinho; para enquanto a aba está escondida, para não "pular" ao voltar */
    var ms = parseInt(rv.getAttribute('data-autoplay') || '0', 10);
    if (ms > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var timer = setInterval(function () {
        if (document.hidden) return;
        go(1);
      }, ms);
      /* se a pessoa mexeu, o automático para de atrapalhar */
      ['pointerdown', 'keydown'].forEach(function (ev) {
        track.addEventListener(ev, function () { clearInterval(timer); }, { once: true });
      });
    }
  })();
});

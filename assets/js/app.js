// Experiências Bahia — menu mobile e formulários que abrem o WhatsApp.
// Número comercial da plataforma (o mesmo publicado no site).
const WHATSAPP = '5571992535801';

(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
    nav?.classList.toggle('is-open', !open);
  });

  const openWhatsApp = (message) => {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  };
  const wire = (id, build) => {
    const form = document.querySelector(id);
    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      openWhatsApp(build(new FormData(form)));
      const status = form.querySelector('.form-status');
      if (status) status.textContent = 'Abrimos o WhatsApp com sua mensagem pronta. É só enviar por lá.';
    });
  };
  wire('#booking-form', (f) => {
    const parts = [`Olá! Quero consultar: ${f.get('experience')}.`];
    if (f.get('date')) {
      const [y, m, d] = String(f.get('date')).split('-');
      parts.push(`Data desejada: ${d}/${m}/${y}.`);
    }
    if (f.get('people')) parts.push(`Somos ${f.get('people')} pessoa(s).`);
    parts.push(`Meu nome é ${f.get('name')}.`);
    if (f.get('notes')) parts.push(String(f.get('notes')));
    return parts.join(' ');
  });
  wire('#host-form', (f) => {
    const parts = [
      `Olá! Sou ${f.get('name')}, de ${f.get('community')}, trabalho com ${String(f.get('service')).toLowerCase()} e quero apresentar minha proposta de experiência.`,
    ];
    if (f.get('description')) parts.push(String(f.get('description')));
    return parts.join(' ');
  });
})();

/* Botão flutuante de WhatsApp (v6, prévia).
   Critério: aparece só quando o CTA principal da primeira tela sai de
   vista — na home, o botão verde do hero; nas páginas internas, o
   cabeçalho da página (.page-hero ou .detail-cover). Some ao voltar
   ao topo, quando o rodapé entra em vista e enquanto um submit verde
   de formulário está visível (não duplicar nem cobrir a ação).
   É móvel: segura e arrasta, solta e gruda na lateral mais próxima,
   lembra lado+altura no localStorage; toque curto abre o WhatsApp.
   Sem JS ele nem existe no DOM, então nunca fica preso sobre o hero. */
(() => {
  const trigger = document.querySelector('.hero .btn-1')
    || document.querySelector('.page-hero, .detail-cover');
  if (!trigger) return;
  const footer = document.querySelector('.site-footer');
  const submits = [...document.querySelectorAll('button.btn-1[type="submit"]')];

  const btn = document.createElement('a');
  btn.className = 'wa-float';
  btn.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá! Quero consultar uma experiência. Pode me passar as opções e datas?')}`;
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.setAttribute('aria-label', 'Falar no WhatsApp');
  btn.draggable = false;
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  document.body.appendChild(btn);

  const SIZE = 56, EDGE = 16, KEY = 'eb-wa-float-pos';
  const clampY = (centerY) => Math.min(Math.max(centerY, SIZE / 2 + 12),
    window.innerHeight - SIZE / 2 - 12 - (window.visualViewport ? 0 : 0));
  let side = 'right', yFrac = 0.5;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && (saved.side === 'left' || saved.side === 'right')
        && Number.isFinite(saved.y)) { side = saved.side; yFrac = Math.min(Math.max(saved.y, 0.08), 0.92); }
  } catch (_) { /* localStorage indisponível: fica o padrão */ }

  const dock = () => {
    btn.style.left = side === 'left' ? `calc(${EDGE}px + env(safe-area-inset-left, 0px))` : 'auto';
    btn.style.right = side === 'right' ? `calc(${EDGE}px + env(safe-area-inset-right, 0px))` : 'auto';
    btn.style.marginTop = '0';
    btn.style.top = `${clampY(yFrac * window.innerHeight) - SIZE / 2}px`;
  };
  dock();

  /* aparecer/sumir com histerese (zona morta de 48px na fronteira) */
  let pastTrigger = false, footerNear = false, submitVisible = false, visible = false;
  const render = () => {
    const show = pastTrigger && !footerNear && !submitVisible;
    if (show === visible) return;
    visible = show;
    btn.classList.toggle('is-visible', show);
  };
  const update = () => {
    const t = trigger.getBoundingClientRect();
    if (t.bottom < -24) pastTrigger = true;
    else if (t.bottom > 24) pastTrigger = false;
    if (footer) {
      const f = footer.getBoundingClientRect();
      if (f.top < window.innerHeight - 72) footerNear = true;
      else if (f.top > window.innerHeight - 8) footerNear = false;
    }
    submitVisible = submits.some((s) => {
      const r = s.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    });
    render();
  };
  let ticking = false;
  const schedule = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; update(); });
  };
  const io = new IntersectionObserver(schedule, { threshold: [0, 0.5, 1] });
  io.observe(trigger);
  if (footer) io.observe(footer);
  submits.forEach((s) => io.observe(s));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => { dock(); schedule(); });
  update();

  /* arrastar (mouse e toque via Pointer Events) */
  let drag = null, suppressClickUntil = 0;
  btn.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const r = btn.getBoundingClientRect();
    drag = { id: e.pointerId, startX: e.clientX, startY: e.clientY,
             dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false };
    btn.setPointerCapture(e.pointerId);
  });
  btn.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 8) return;
    if (!drag.moved) {
      drag.moved = true;
      btn.classList.add('is-dragging');
      btn.style.right = 'auto';
      btn.style.marginTop = '0';
    }
    e.preventDefault();
    const x = Math.min(Math.max(e.clientX - drag.dx, 8), window.innerWidth - SIZE - 8);
    const y = Math.min(Math.max(e.clientY - drag.dy, 8), window.innerHeight - SIZE - 8);
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
  });
  const endDrag = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const wasDrag = drag.moved;
    drag = null;
    btn.classList.remove('is-dragging');
    if (!wasDrag) return; /* toque curto: o clique segue e abre o WhatsApp */
    suppressClickUntil = Date.now() + 400;
    const r = btn.getBoundingClientRect();
    side = (r.left + SIZE / 2) < window.innerWidth / 2 ? 'left' : 'right';
    yFrac = Math.min(Math.max((r.top + SIZE / 2) / window.innerHeight, 0.08), 0.92);
    btn.classList.add('is-snapping');
    dock();
    try { localStorage.setItem(KEY, JSON.stringify({ side, y: yFrac })); } catch (_) {}
    setTimeout(() => btn.classList.remove('is-snapping'), 360);
  };
  btn.addEventListener('pointerup', endDrag);
  btn.addEventListener('pointercancel', endDrag);
  btn.addEventListener('click', (e) => {
    if (Date.now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); }
  });
})();

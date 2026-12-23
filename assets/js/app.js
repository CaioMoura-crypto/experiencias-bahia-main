// Nautmar — menu mobile e formulário que abre o WhatsApp.
// Número comercial (o mesmo já publicado no site).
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

  const SIZE = 56, EDGE = 16, KEY = 'nautmar-wa-float-pos';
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
  /* Com o scroll empilhando (v7) o hero/cabeçalho gruda na tela, então
     o gatilho é a posição do CTA no documento, não o rect na tela:
     passou do ponto onde ele sairia de vista, o flutuante aparece. */
  const docBottom = (el) => {
    let y = el.offsetHeight;
    for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
    return y;
  };
  let triggerBottom = docBottom(trigger);
  const update = () => {
    if (window.scrollY > triggerBottom + 24) pastTrigger = true;
    else if (window.scrollY < triggerBottom - 24) pastTrigger = false;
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
  window.addEventListener('resize', () => { triggerBottom = docBottom(trigger); dock(); schedule(); });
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

/* Scroll empilhando (v7, prévia) — mesma mecânica da rota /simples da
   Loja de Celulares: cada seção de <main> é sticky com z-index crescente
   e a seguinte sobe por cima cobrindo a anterior, que esmaece.
   O top é calculado por seção: min(0, altura da tela − altura da seção),
   então seção mais alta que a tela rola inteira antes de grudar alinhada
   pela base — nada corta, nada prende. O rodapé entra por cima também.
   Reduced-motion: não liga, scroll normal. Sem JS: scroll normal. */
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sections = [...document.querySelectorAll('main > section')];
  if (sections.length < 2) return;
  const footer = document.querySelector('.site-footer');
  const layers = footer ? [...sections, footer] : sections;
  document.documentElement.classList.add('stack-on');
  /* folhas de 10 em 10; o espaçador de pausa (v8) fica logo ATRÁS da
     seção que ele prolonga (z dela − 1), acima das anteriores */
  sections.forEach((s, i) => { s.style.zIndex = String((i + 1) * 10); });
  if (footer) footer.style.zIndex = String((sections.length + 1) * 10);

  /* Pausa de scroll (v8, pedido do Caio no aparelho): espaçador de
     50svh atrás da seção grudada, com o fundo da mesma cor dela — a
     seção fica parada e visível por esse tanto de scroll antes de a
     próxima folha começar a cobrir. Sem espaço em branco: o que se vê
     durante a pausa é a própria seção (e a extensão da cor dela).
     SÓ depois da seção marcada com data-runway (roteiros da home).
     Sem pausa antes do footer em nenhuma página. */
  const addRunway = (after, z) => {
    const spacer = document.createElement('div');
    spacer.className = 'stack-runway';
    spacer.setAttribute('aria-hidden', 'true');
    spacer.style.position = 'relative';
    spacer.style.zIndex = String(z);
    spacer.style.background = getComputedStyle(after).backgroundColor;
    after.after(spacer);
  };
  const morroSection = document.querySelector('main > section[data-runway]');
  if (morroSection && sections.indexOf(morroSection) < sections.length - 1) {
    addRunway(morroSection, (sections.indexOf(morroSection) + 1) * 10 - 1);
  }

  /* v23 (prévia): o top grudado depende da altura ATUAL da tela e da
     altura ATUAL de cada seção. Se qualquer uma muda depois da
     medição — barra do navegador some/volta (Android/Safari), fonte
     troca, imagem lazy entra — o top velho faz a seção grudar cedo
     demais e a próxima folha cobre o final dela sem exibir (corte
     relatado pelo Caio no aparelho). Por isso remediar em toda
     mudança de altura da tela e de altura de seção, sem ignorar
     variação "pequena": era justamente a da barra (~56px). */
  let vh = window.innerHeight;
  const measure = () => {
    vh = window.innerHeight;
    for (const s of sections) {
      const top = Math.min(0, vh - s.offsetHeight);
      s.style.setProperty('--stack-top', `${top.toFixed(1)}px`);
    }
    sync();
  };
  let measureFrame = 0;
  const queueMeasure = () => {
    if (!measureFrame) {
      measureFrame = requestAnimationFrame(() => { measureFrame = 0; measure(); });
    }
  };
  let frame = 0;
  const sync = () => {
    frame = 0;
    layers.forEach((layer, i) => {
      const rect = layer.getBoundingClientRect();
      /* sombra da folha proporcional à entrada dela na tela */
      if (i > 0) {
        /* v20: sombra só depois que a folha entrou 56px — antes disso
           ela vazava sobre a pausa como faixa de outra cor (print do Caio) */
        const entry = Math.min(1, Math.max(0, (vh - rect.top - 56) / 64));
        layer.style.setProperty('--stack-shadow', (0.22 * entry).toFixed(3));
      }
      /* esmaece conforme a próxima folha cobre esta */
      const next = layers[i + 1];
      if (next) {
        const nextTop = next.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (vh - nextTop) / Math.max(1, vh)));
        layer.style.setProperty('--stack-opacity', (1 - 0.45 * progress).toFixed(3));
      }
    });
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(sync); };
  window.addEventListener('scroll', queue, { passive: true });
  /* Barra do navegador sumindo/voltando muda a altura da tela: o top
     acompanha na hora (rAF), senão a base da seção grudada fica fora
     da tela e a próxima folha cobre o final sem exibir. */
  window.addEventListener('resize', queueMeasure);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', queueMeasure);
  }
  window.addEventListener('orientationchange', queueMeasure);
  /* Seção que cresce depois da medição (fonte, imagem lazy) remede. */
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(queueMeasure);
    sections.forEach((s) => ro.observe(s));
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(queueMeasure);
  }
  window.addEventListener('load', measure);
  measure();
})();

/* Instagram colapsável do footer (v7, prévia): ícone abre painel com os
   dois perfis; fecha clicando fora, com Esc ou no ícone. */
(() => {
  const wrap = document.querySelector('.footer-ig');
  if (!wrap) return;
  const btn = wrap.querySelector('.footer-ig-btn');
  const panel = wrap.querySelector('.footer-ig-panel');
  const setOpen = (open) => {
    panel.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!panel.classList.contains('is-open'));
  });
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });
  panel.addEventListener('click', () => setOpen(false));
})();

/* v3 variante A: galeria "A bordo" — carrossel infinito arrastável
   (loop por clones + recentralização silenciosa), filtro por categoria
   reconstruindo o loop, toque abre lightbox em tela cheia com swipe.
   No desktop a galeria é grade: sem loop, mas o toque também expande. */
(() => {
  const bar = document.querySelector('.xp-filter');
  const gal = document.querySelector('.xp-gallery');
  if (!bar || !gal) return;
  const originals = [...gal.querySelectorAll('figure')].map(f => ({
    cat: f.dataset.cat,
    src: f.querySelector('img').getAttribute('src'),
    alt: f.querySelector('img').alt,
    pos: f.querySelector('img').style.objectPosition || ''
  }));
  const mobile = () => matchMedia('(max-width:680px)').matches;
  let current = originals;      // fotos da categoria ativa
  let setW = 0;                  // largura de um conjunto (p/ loop)
  let jumping = false;

  function figure(item, idx, clone) {
    const fig = document.createElement('figure');
    fig.dataset.cat = item.cat;
    fig.dataset.idx = idx;
    if (clone) fig.dataset.clone = '1';
    const img = document.createElement('img');
    img.src = item.src; img.alt = clone ? '' : item.alt;
    img.loading = 'lazy'; img.draggable = false;
    if (item.pos) img.style.objectPosition = item.pos;
    fig.appendChild(img);
    return fig;
  }

  function build(filter) {
    current = filter === 'todas' ? originals : originals.filter(o => o.cat === filter);
    gal.innerHTML = '';
    gal.classList.toggle('is-single', current.length === 1);
    if (mobile() && current.length > 1) {
      // três conjuntos: o do meio é o "real"; ao sair dele, volta sem animar
      for (let set = 0; set < 3; set++)
        current.forEach((item, i) => gal.appendChild(figure(item, i, set !== 1)));
    } else {
      current.forEach((item, i) => gal.appendChild(figure(item, i, false)));
    }
    requestAnimationFrame(() => {
      if (mobile() && current.length > 1) {
        setW = gal.scrollWidth / 3;
        jumping = true; gal.scrollLeft = setW; jumping = false;
      } else { setW = 0; gal.scrollLeft = 0; }
    });
  }

  gal.addEventListener('scroll', () => {
    if (jumping || !setW) return;
    if (gal.scrollLeft < setW * 0.5) { jumping = true; gal.scrollLeft += setW; jumping = false; }
    else if (gal.scrollLeft > setW * 1.5) { jumping = true; gal.scrollLeft -= setW; jumping = false; }
  }, { passive: true });

  // arrastar com mouse (dedo usa o scroll nativo); clique só conta sem arrasto
  let drag = null, moved = 0;
  gal.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, left: gal.scrollLeft }; moved = 0;
  });
  gal.addEventListener('pointermove', e => {
    if (!drag) return;
    moved = Math.max(moved, Math.abs(e.clientX - drag.x));
    gal.scrollLeft = drag.left - (e.clientX - drag.x);
  });
  addEventListener('pointerup', () => { drag = null; });

  bar.addEventListener('click', e => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    build(btn.dataset.filter);
  });

  /* ----- lightbox ----- */
  const box = document.createElement('div');
  box.className = 'xp-lightbox'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Foto expandida');
  box.innerHTML = '<button type="button" class="xp-lb-close" aria-label="Fechar foto">×</button>' +
    '<img alt=""><p class="xp-lb-count"></p>';
  document.body.appendChild(box);
  const lbImg = box.querySelector('img');
  const lbCount = box.querySelector('.xp-lb-count');
  let lbIdx = 0, lastFocus = null;

  function show(i) {
    lbIdx = (i + current.length) % current.length;
    lbImg.src = current[lbIdx].src;
    lbImg.alt = current[lbIdx].alt;
    lbCount.textContent = current.length > 1 ? (lbIdx + 1) + ' de ' + current.length : '';
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i); box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    box.querySelector('.xp-lb-close').focus();
  }
  function close() {
    box.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  gal.addEventListener('click', e => {
    const fig = e.target.closest('figure');
    if (!fig || moved > 8) return;
    open(Number(fig.dataset.idx));
  });
  box.querySelector('.xp-lb-close').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  addEventListener('keydown', e => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(lbIdx + 1);
    if (e.key === 'ArrowLeft') show(lbIdx - 1);
  });
  let touchX = null;
  box.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) show(lbIdx + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });


  /* ----- passagem automática: avança sozinho, pausa no toque ----- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoTimer = null, resumeTimer = null, galVisible = false;
  function slideW() {
    const fig = gal.querySelector('figure');
    if (!fig) return 0;
    const gap = parseFloat(getComputedStyle(gal).columnGap) || 0;
    return fig.getBoundingClientRect().width + gap;
  }
  function autoStep() {
    if (!mobile() || current.length < 2 || !galVisible || !box.hidden || document.hidden) return;
    gal.scrollBy({ left: slideW(), behavior: 'smooth' });
  }
  function startAuto() {
    if (reduced || autoTimer) return;
    autoTimer = setInterval(autoStep, 3000);
  }
  function pauseAuto() {
    clearInterval(autoTimer); autoTimer = null;
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(startAuto, 5000);
  }
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev =>
    gal.addEventListener(ev, pauseAuto, { passive: true }));
  new IntersectionObserver(es => { galVisible = es[0].isIntersecting; }, { threshold: 0.35 }).observe(gal);
  startAuto();

  let wasMobile = mobile();
  addEventListener('resize', () => {
    if (mobile() !== wasMobile) {
      wasMobile = mobile();
      const active = bar.querySelector('button[aria-pressed="true"]');
      build(active ? active.dataset.filter : 'todas');
    }
  });
  build('todas');
})();

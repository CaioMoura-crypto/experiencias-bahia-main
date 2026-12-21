(() => {
  const data = window.SITE_CONTENT;
  if (!data) return;
  const path = location.pathname;
  const page = document.body.dataset.page || 'home';
  const waBase = `https://wa.me/${data.contact.whatsapp}`;
  const waLink = (message = 'Olá! Gostaria de saber mais sobre as experiências na Bahia.') => `${waBase}?text=${encodeURIComponent(message)}`;
  const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const header = document.querySelector('#site-header');
  if (header) header.innerHTML = `<header class="site-header"><div class="container nav-wrap"><a class="brand" href="/" aria-label="${esc(data.brand)} — início"><span class="brand-mark" aria-hidden="true">E</span><span>${esc(data.brand)}<small>ILHA · MAR · BAHIA</small></span></a><button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="main-nav"><span></span><span></span></button><nav id="main-nav" class="main-nav" aria-label="Navegação principal"><a href="/experiencias/">Experiências</a><a href="/roteiros/">Roteiros</a><a href="/sobre/">Sobre</a><a href="/anfitrioes/">Seja um anfitrião</a><a class="nav-contact" href="/contato/">Contato <span aria-hidden="true">↗</span></a></nav></div></header>`;
  const footer = document.querySelector('#site-footer');
  if (footer) footer.innerHTML = `<footer class="site-footer"><div class="container footer-top"><div><a class="brand brand-footer" href="/"><span class="brand-mark" aria-hidden="true">E</span><span>${esc(data.brand)}<small>ILHA · MAR · BAHIA</small></span></a><p>${esc(data.tagline)}</p></div><div class="footer-links"><strong>Explore</strong><a href="/experiencias/">Experiências</a><a href="/roteiros/">Roteiros</a><a href="/sobre/">Sobre</a><a href="/anfitrioes/">Seja um anfitrião</a></div><div class="footer-links"><strong>Contato</strong><a href="${waLink()}" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="mailto:${esc(data.contact.email)}">${esc(data.contact.email)}</a>${data.social.map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ${esc(s.handle)}</a>` : `<span>${esc(s.name)} — link a inserir</span>`).join('')}</div></div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} ${esc(data.brand)} · Projeto independente.</span><span>Atividades sujeitas a confirmação, condições ambientais e regras aplicáveis.</span></div></footer>`;
  document.querySelectorAll('[data-whatsapp-link]').forEach(el => { el.href = waLink(); el.target = '_blank'; el.rel = 'noopener noreferrer'; });
  document.querySelectorAll('[data-contact="phone"]').forEach(el => el.textContent = data.contact.phoneDisplay);
  document.querySelectorAll('[data-contact="email"]').forEach(el => { el.textContent = data.contact.email; el.href = `mailto:${data.contact.email}`; });
  const menuToggle = document.querySelector('.menu-toggle');
  menuToggle?.addEventListener('click', () => { const opened = menuToggle.getAttribute('aria-expanded') === 'true'; menuToggle.setAttribute('aria-expanded', String(!opened)); document.querySelector('#main-nav')?.classList.toggle('is-open', !opened); });
  const imageSlot = (key, extra = '') => {
    const src = data.images[key];
    return src ? `style="background-image:linear-gradient(180deg,transparent 55%,rgba(3,28,37,.58)),url('${esc(src)}')"` : extra;
  };
  document.querySelectorAll('[data-image]').forEach(el => {
    const key = el.dataset.image;
    if (data.images[key]) { el.style.backgroundImage = `linear-gradient(180deg,transparent 55%,rgba(3,28,37,.45)),url('${data.images[key]}')`; el.classList.remove('image-placeholder'); const note = el.querySelector('.image-note'); if (note) note.remove(); }
  });
  const heroImage = document.querySelector('.hero-image');
  const heroSlides = Array.isArray(data.heroSlides) && data.heroSlides.length ? data.heroSlides : [data.images.home];
  if (heroImage && heroSlides[0]) {
    let slideIndex = 0;
    const setHeroSlide = (index, animate = true) => {
      const src = heroSlides[index];
      if (!src) return;
      const apply = () => {
        heroImage.style.backgroundImage = `url('${src}')`;
        heroImage.setAttribute('aria-label', `Fotografia da Bahia — cena ${index + 1} de ${heroSlides.length}`);
        heroImage.style.opacity = '1';
      };
      if (animate) {
        heroImage.style.opacity = '0';
        window.setTimeout(apply, 260);
      } else apply();
    };
    heroImage.style.transition = 'opacity .52s ease';
    setHeroSlide(slideIndex, false);
    if (heroSlides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.setInterval(() => { slideIndex = (slideIndex + 1) % heroSlides.length; setHeroSlide(slideIndex); }, 6500);
    }
  }
  const card = (item, index) => `<article class="experience-card"><a class="card-image image-placeholder" ${item.image ? `style="background-image:linear-gradient(180deg,transparent 45%,rgba(3,28,37,.45)),url('${esc(item.image)}')"` : ''} href="/experiencia/?slug=${encodeURIComponent(item.slug)}" aria-label="Ver ${esc(item.title)}"><span class="image-note">${item.image ? '' : `Foto de ${esc(item.title)} — aguardando foto`}</span><span class="card-index">0${index + 1}</span></a><div class="card-body"><p class="eyebrow">${esc(item.category)}</p><h3><a href="/experiencia/?slug=${encodeURIComponent(item.slug)}">${esc(item.title)}</a></h3><p>${esc(item.description)}</p><div class="card-meta"><span>${esc(item.status)}</span><a href="/experiencia/?slug=${encodeURIComponent(item.slug)}" aria-label="Ver detalhes de ${esc(item.title)}">↗</a></div></div></article>`;
  const homeCards = document.querySelector('#home-experiences');
  if (homeCards) homeCards.innerHTML = [data.experiences[0], data.experiences[1], data.experiences[5]].map((item, i) => card(item, i)).join('');
  const allCards = document.querySelector('#all-experiences');
  if (allCards) allCards.innerHTML = data.experiences.map(card).join('');
  const routesList = document.querySelector('#routes-list');
  if (routesList) routesList.innerHTML = data.routes.map((route, i) => `<article class="route-row"><div class="route-row-image image-placeholder" data-image="${esc(route.image)}"><span class="image-note">Foto da região — aguardando foto</span><span class="route-number">0${i + 1}</span></div><div class="route-row-copy"><p class="eyebrow">REGIÃO 0${i + 1}</p><h2>${esc(route.region)}</h2><p>${esc(route.description)}</p><ul class="place-list">${route.places.map(place => `<li>${esc(place)}</li>`).join('')}</ul><span class="availability-label">Destinos de referência · roteiros a confirmar</span></div></article>`).join('');
  const social = document.querySelector('#social-links');
  if (social) social.innerHTML = data.social.map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(s.name)}</span><strong>${esc(s.handle)} ↗</strong></a>` : `<div><span>${esc(s.name)}</span><strong>${esc(s.handle)}</strong></div>`).join('');
  const experienceSelect = document.querySelector('#booking-experience');
  if (experienceSelect) data.experiences.forEach(item => { const option = document.createElement('option'); option.value = item.title; option.textContent = item.title; experienceSelect.append(option); });
  const booking = document.querySelector('#booking-form');
  booking?.addEventListener('submit', event => { event.preventDefault(); const f = new FormData(booking); const message = [`Olá! Gostaria de consultar uma reserva.`,`Experiência: ${f.get('experience')}`,`Data desejada: ${f.get('date') || 'a combinar'}`,`Participantes: ${f.get('people')}`,`Nome: ${f.get('name')}`,`Perguntas/observações: ${f.get('notes') || 'Nenhuma'}`].join('\n'); window.open(waLink(message), '_blank', 'noopener,noreferrer'); booking.querySelector('.form-status').textContent = 'Abrimos o WhatsApp com sua solicitação. A reserva depende de confirmação da equipe.'; });
  const hostForm = document.querySelector('#host-form');
  hostForm?.addEventListener('submit', event => { event.preventDefault(); const f = new FormData(hostForm); const message = [`Olá! Quero apresentar minha proposta para ser anfitrião.`,`Nome: ${f.get('name')}`,`Telefone: ${f.get('phone')}`,`Cidade/comunidade: ${f.get('community')}`,`Serviço: ${f.get('service')}`,`Experiência: ${f.get('description')}`,`Estrutura, qualificações e disponibilidade: ${f.get('details') || 'Não informado'}`,`Parceria desejada: ${f.get('partnership') || 'A conversar'}`].join('\n'); window.open(waLink(message), '_blank', 'noopener,noreferrer'); hostForm.querySelector('.form-status').textContent = 'Abrimos o WhatsApp para você encaminhar a proposta. O cadastro será analisado e não será publicado automaticamente.'; });
  const detail = document.querySelector('#experience-detail');
  if (detail) {
    const slug = new URLSearchParams(location.search).get('slug');
    const item = data.experiences.find(experience => experience.slug === slug);
    if (!item) { detail.innerHTML = `<section class="page-hero"><div class="container"><p class="eyebrow">EXPERIÊNCIA</p><h1>Esta experiência ainda<br><em>não está disponível.</em></h1><a class="text-link" href="/experiencias/">Voltar às experiências →</a></div></section>`; }
    else {
      document.title = `${item.title} | ${data.brand}`;
      const message = `Olá! Gostaria de consultar a experiência: ${item.title}.`;
      detail.innerHTML = `<section class="detail-hero"><div class="detail-cover image-placeholder" ${item.image ? `style="background-image:linear-gradient(180deg,transparent 40%,rgba(3,28,37,.68)),url('${esc(item.image)}')"` : ''}><span class="image-note">Foto de ${esc(item.title)} — aguardando foto</span></div><div class="container detail-heading"><p class="eyebrow">${esc(item.category)}</p><h1>${esc(item.title)}</h1><p>${esc(item.description)}</p><span class="availability-label">${esc(item.status)}</span></div></section><section class="section"><div class="container detail-layout"><div class="detail-main"><p class="eyebrow">SOBRE A EXPERIÊNCIA</p><h2>Uma vivência para conhecer o lugar de perto.</h2><p>${esc(item.details)}</p>${item.steps ? `<h3>Programação proposta</h3><ol class="step-list">${item.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>` : `<h3>Como funciona</h3><p>A programação será informada após validação da operação e das condições do local.</p>`}<h3>Informações importantes</h3><p>${esc(item.important)}</p><div class="gallery-placeholder image-placeholder"><span class="image-note">Galeria oficial da experiência — fotos a enviar</span></div></div><aside class="booking-card"><p class="eyebrow">PLANEJE SUA VIVÊNCIA</p><h2>${esc(item.price)}</h2><dl><div><dt>Duração</dt><dd>${esc(item.duration)}</dd></div><div><dt>Localização</dt><dd>${esc(item.location)}</dd></div><div><dt>Participantes</dt><dd>${esc(item.capacity)}</dd></div><div><dt>Incluso</dt><dd>${esc(item.included)}</dd></div><div><dt>Levar</dt><dd>${esc(item.bring)}</dd></div></dl><a class="button button-dark button-full" href="${waLink(message)}" target="_blank" rel="noopener noreferrer">Consultar pelo WhatsApp ↗</a><p class="small-note">A consulta não confirma disponibilidade nem gera pagamento.</p></aside></div></section><section class="section section-sand"><div class="container"><p class="eyebrow">DÚVIDAS FREQUENTES</p><h2>Antes de reservar</h2><div class="faq-list"><details><summary>O roteiro já está confirmado?</summary><p>Não. A operação, disponibilidade, local, horários e detalhes são confirmados diretamente antes de qualquer reserva.</p></details><details><summary>Como funciona a segurança e o clima?</summary><p>A realização depende das condições climáticas e marítimas, dos equipamentos e das regras aplicáveis. A equipe poderá alterar ou cancelar a atividade quando necessário.</p></details><details><summary>Como são definidos os valores?</summary><p>O preço está sob consulta até que a operação e os itens incluídos sejam confirmados.</p></details></div></div></section>`;
    }
  }
  document.querySelectorAll('.main-nav a').forEach(link => { if (link.getAttribute('href') === path || (path === '/' && link.getAttribute('href') === '/')) link.setAttribute('aria-current', 'page'); });
})();

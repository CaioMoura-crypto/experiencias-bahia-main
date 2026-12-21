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

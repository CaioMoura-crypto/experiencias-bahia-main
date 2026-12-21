const SITE_CONTENT = {
  brand: 'Experiências Bahia', // Nome provisório, editável.
  tagline: 'Mais do que conhecer a Bahia, viver a Bahia.',
  contact: { phoneDisplay: '+55 71 99253-5801', whatsapp: '5571992535801', email: 'oficialcleitonreis@gmail.com' },
  social: [
    { name: 'Instagram', handle: '@oficial.cleitonn', url: 'https://www.instagram.com/oficial.cleitonn/' },
    { name: 'TikTok', handle: '@cleiton_reiss', url: 'https://www.tiktok.com/@cleiton_reiss' },
    { name: 'YouTube', handle: 'Endereço oficial a inserir', url: '' }
  ],
  // Espaços de imagem só serão ativados quando os arquivos originais forem adicionados ao repositório.
  images: {
    home: '/assets/images/07-mar-pesca-frutos-do-mar.PNG',
    featured: '/assets/images/04-vivencia-no-mar.PNG',
    itaparica: '/assets/images/04-vivencia-no-mar.PNG',
    baia: '/assets/images/07-mar-pesca-frutos-do-mar.PNG',
    salvador: '/assets/images/08-preparo-culinario-beira-mar.PNG',
    about: '/assets/images/05-gastronomia-polvo.PNG'
  },
  heroSlides: [
    '/assets/images/04-vivencia-no-mar.PNG',
    '/assets/images/01-gastronomia-prato-frutos-do-mar.PNG'
  ],
  // Mapa editorial das fotos recebidas na conversa. Ver assets/images/photo-map.json.
  photoPlan: {
    '01': 'gastronomia regional: prato de frutos do mar à beira-mar',
    '02': 'mergulho e pesca: anfitrião com máscara e polvo',
    '03': 'pesca artesanal: anfitrião com lagostas na costa',
    '04': 'vivência no mar: anfitrião na água com captura; uso sujeito a validação das regras locais',
    '05': 'gastronomia regional: preparo de polvo à beira-mar',
    '06': 'pesca artesanal: anfitrião com peixe junto às pedras',
    '07': 'mar, pesca e gastronomia: pescado e lagostas na embarcação',
    '08': 'preparo culinário: ingredientes frescos preparados à beira-mar'
  },
  experiences: [
    { slug: 'mergulho-exploracao-marinha', title: 'Mergulho & exploração marinha', category: 'MAR', description: 'Observe o ambiente marinho e viva o encontro com a água, sempre conforme as condições do local e os requisitos de segurança.', image: '/assets/images/02-mergulho-polvo.jpg', status: 'Proposta em desenvolvimento', details: 'Atividade recreativa sujeita à confirmação do local, condições, equipamentos e responsáveis habilitados quando exigido. Não inclui curso ou instrução profissional de mergulho.', duration: 'A confirmar', location: 'A confirmar', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar com a operação', bring: 'A confirmar antes da reserva', important: 'Realização sujeita a clima, condições marítimas, requisitos de segurança e validação operacional.' },
    { slug: 'pesca-artesanal', title: 'Pesca artesanal', category: 'SABERES LOCAIS', description: 'Conheça práticas tradicionais, espécies locais e os saberes de quem constrói sua relação com o mar.', image: '/assets/images/03-pesca-lagostas.jpg', status: 'Proposta em desenvolvimento', details: 'Experiência de pesca com linha ou demonstração artesanal, conforme disponibilidade e regras locais. A integração com gastronomia depende de confirmação.', duration: 'A confirmar', location: 'A confirmar', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar com a operação', bring: 'A confirmar antes da reserva', important: 'Atividade condicionada às regras locais de pesca, clima, disponibilidade e autorizações aplicáveis.' },
    { slug: 'mar-pesca-gastronomia', title: 'Mar, pesca & gastronomia', category: 'EXPERIÊNCIA EM DESTAQUE', description: 'Uma proposta de vivência que aproxima navegação, exploração do mar, pesca artesanal e sabores regionais — uma etapa de cada vez, sem perder o vínculo com o lugar.', image: '/assets/images/07-mar-pesca-frutos-do-mar.PNG', status: 'Roteiro em construção', details: 'A programação é uma proposta inicial e depende da definição dos anfitriões, locais, estrutura gastronômica e operação. Nenhum parceiro ou espaço está confirmado.', duration: 'A confirmar', location: 'Ilha de Itaparica / região — a confirmar', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar', bring: 'A confirmar', important: 'Local de preparo, disponibilidade, atividades e logística serão confirmados antes de qualquer oferta comercial.', steps: ['Recepção e embarque — a confirmar', 'Navegação — percurso a confirmar', 'Mergulho e exploração — sujeito à operação', 'Pesca — de acordo com condições e regras locais', 'Registro fotográfico — a confirmar', 'Gastronomia — espaço e preparo a definir'] },
    { slug: 'passeios-de-barco', title: 'Passeios de barco', category: 'NAVEGAÇÃO', description: 'Navegação contemplativa por paisagens costeiras e entre praias e ilhas, com paradas apenas quando permitidas e confirmadas.', image: '/assets/images/04-vivencia-no-mar.PNG', status: 'Disponibilidade a confirmar', details: 'Possibilidades de passeio privativo, costeiro ou com paradas para banho. A rota e a operação dependem de validação.', duration: 'A confirmar', location: 'A confirmar', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar com a operação', bring: 'A confirmar antes da reserva', important: 'Não há embarcação, ponto de embarque ou disponibilidade anunciados como confirmados.' },
    { slug: 'esportes-de-prancha-rebocada', title: 'Wakeboard & esportes de prancha rebocada', category: 'ATIVIDADE NÁUTICA', description: 'Modalidade preparada para incluir wakeboard, kneeboard ou outras atividades, conforme equipamentos e operação efetivamente disponíveis.', image: '', status: 'Modalidade editável · disponibilidade a confirmar', details: 'As modalidades serão atualizadas conforme equipamentos, profissionais habilitados, condições de operação e segurança.', duration: 'A confirmar', location: 'A confirmar', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar', bring: 'A confirmar', important: 'Não anunciar ou reservar até confirmar equipamentos, habilitações e disponibilidade operacional.' },
    { slug: 'gastronomia-regional', title: 'Sabores da costa baiana', category: 'GASTRONOMIA', description: 'Frutos do mar, receitas regionais e momentos à mesa que celebram ingredientes e tradições da costa.', image: '/assets/images/01-gastronomia-prato-frutos-do-mar.PNG', status: 'Proposta em desenvolvimento', details: 'Possibilidades incluem caldeiradas e produtos locais como peguari, siriboia e sarnambi, conforme disponibilidade, procedência e regras aplicáveis.', duration: 'A confirmar', location: 'Espaço gastronômico a definir', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar', bring: 'A confirmar', important: 'Nenhum restaurante, espaço, anfitrião ou cardápio está anunciado como parceiro confirmado.' },
    { slug: 'cultura-e-comunidades', title: 'Cultura & comunidades locais', category: 'CULTURA', description: 'Paisagens, cultura pesqueira, gastronomia tradicional e encontros construídos com moradores e anfitriões locais.', image: '', status: 'Proposta em desenvolvimento', details: 'Experiências a construir em diálogo com as comunidades, com respeito à cultura, à privacidade e à disponibilidade local.', duration: 'A confirmar', location: 'A confirmar', price: 'Sob consulta', capacity: 'A confirmar', included: 'A confirmar', bring: 'A confirmar', important: 'Visitas e atividades dependem de autorização e alinhamento prévio com as pessoas e comunidades envolvidas.' }
  ],
  routes: [
    { region: 'Ilha de Itaparica & Vera Cruz', description: 'Mar Grande, Ponta de Areia, Porto Sobrado, Coroa do Limo, região da Reserva de Wenceslau e praias e comunidades tradicionais.', image: 'itaparica', places: ['Mar Grande', 'Ponta de Areia', 'Porto Sobrado', 'Coroa do Limo', 'Região da Reserva de Wenceslau', 'Praias e comunidades tradicionais'] },
    { region: 'Ilhas & Baía de Todos-os-Santos', description: 'Referências para experiências entre ilhas, paisagens e comunidades da baía.', image: 'baia', places: ['Ilha dos Frades', 'Bom Jesus dos Passos', 'Outros destinos e comunidades da Baía de Todos-os-Santos'] },
    { region: 'Salvador', description: 'Possibilidades de navegação contemplativa, gastronomia e integração entre mar e cultura.', image: 'salvador', places: ['Região do MAM e entorno da Baía', 'Experiências náuticas na orla', 'Passeios contemplativos', 'Roteiros gastronômicos'] }
  ]
};
window.SITE_CONTENT = SITE_CONTENT;

// Todo el contenido de la web. Para cambiar un texto, un teléfono o un horario,
// edita solo este archivo. Los datos marcados con "PENDIENTE" están por confirmar.

export const business = {
  name: 'La Perla',
  phoneMain: { display: '612 24 98 43', tel: '+34612249843' },
  // Único WhatsApp confirmado (pedidos de la cafetería). PENDIENTE: confirmar si el catering usa el mismo número.
  whatsapp: { display: '722 44 49 67', tel: '+34722444967', wa: '34722444967' },
  addressBakery: 'Ctra. de Valls, 102-104',
  addressCafe: 'Ctra. de Valls, 106',
  city: '43700 El Vendrell, Tarragona',
  // Horario según la tarjeta del negocio (confirmado por el cliente el 30/11/2026).
  hoursBakery: { open: 8, close: 23 },
  hoursCafe: { open: 7, close: 23 },
  rating: { value: '4,9', valueAr: '4.9', count: 35 },
  // Ficha real de Google Maps (comprobada el 30/11/2026): 4,9 con 35 opiniones.
  google: {
    placeId: 'ChIJl0DUJySLoxIRR2bvYX2Qshs',
    cid: '1995816453066942023',
    lat: 41.2253436, lng: 1.5336101,
    // Temas que más se repiten en las opiniones, según el resumen de Google.
    topics: ['tacos', 'sabor', 'sonrisa', 'batidos'],
  },
  // Reseñas destacadas, en su idioma original. Para añadir una: copia el texto de Google
  // y, si quieres que lleve a esa reseña concreta, pega su enlace de «Compartir» en url.
  reviews: [
    { text: 'La gente es muy amable y el servicio está súper bien.', author: '', url: '' },
  ],
  instagramCafe: { handle: '@cafeterialaperla_elvendrell', url: 'https://www.instagram.com/cafeterialaperla_elvendrell/' },
  // Redes sociales. Solo se muestran las que tienen url.
  // Instagram de la pastelería: cuenta «La Perla» que coincide con la tarjeta (comprobada el 30/11/2026).
  // PENDIENTE: que el cliente confirme cuál es la oficial; también existe @pastelerialaperlaelvendrell, sin el «._».
  // TikTok: PENDIENTE. No se ha encontrado ninguna cuenta; cuando la haya, rellena handle y url.
  social: [
    { network: 'instagram', key: 'pastry', handle: '@pastelerialaperlaelvendrell._', url: 'https://www.instagram.com/pastelerialaperlaelvendrell._/' },
    { network: 'instagram', key: 'cafe', handle: '@cafeterialaperla_elvendrell', url: 'https://www.instagram.com/cafeterialaperla_elvendrell/' },
    { network: 'tiktok', key: 'tiktok', handle: '', url: '' },
  ],
  mapsQuery: 'Carretera de Valls 104, 43700 El Vendrell',
  prices: { classic: 13, special: 18 },
  // Datos del titular para el aviso legal. PENDIENTE: el cliente debe facilitarlos.
  legal: {
    holder: '[PENDIENTE: nombre o razón social del titular]',
    nif: '[PENDIENTE: NIF/CIF]',
    address: 'Carretera de Valls, 102-104, 43700 El Vendrell (Tarragona)',
    email: '[PENDIENTE: correo electrónico de contacto]',
    phone: '612 24 98 43',
    registry: '', // si es una sociedad: datos del Registro Mercantil
    updated: '30/11/2026',
  },
};

// La ficha de Google figura en el número 100; con esta búsqueda el mapa marca La Perla con su tarjeta (nota y opiniones).
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent('La Perla, Ctra. de Valls, 100, 43700 El Vendrell')}&z=17&output=embed&hl=es`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('La Perla, ' + business.mapsQuery)}&destination_place_id=${business.google.placeId}`;
export const googleReviewsUrl = `https://search.google.com/local/reviews?placeid=${business.google.placeId}`;
export const googleWriteReviewUrl = `https://search.google.com/local/writereview?placeid=${business.google.placeId}`;
export const waLink = (text) => `https://wa.me/${business.whatsapp.wa}?text=${encodeURIComponent(text)}`;

// Fotos (extraídas de los catálogos del cliente, ver scripts/images.mjs).
export const images = {
  hero: 'hero', hero2: 'hero-2',
  kinds: ['kind-1', 'kind-2', 'kind-3', 'kind-4', 'kind-5'],
  catering: ['cat-1', 'cat-2', 'cat-3', 'cat-4', 'cat-5', 'cat-6', 'cat-7', 'cat-8'],
  classic: ['pas-1', 'pas-2', 'pas-3', 'pas-4'],
  special: ['pre-1', 'pre-2'],
  bread: ['pan-1', 'pan-2', 'pan-3'],
};

export const languages = [
  { code: 'es', label: 'ES', name: 'Castellano', flag: 'es' },
  { code: 'ca', label: 'CA', name: 'Català', flag: 'ca' },
  { code: 'ar', label: 'AR', name: 'العربية', flag: 'ma' },
];

export const t = {
  es: {
    meta: {
      title: 'La Perla · Catering para celebraciones en El Vendrell',
      description: 'Catering para tus celebraciones: bandejas saladas, platos tradicionales, mesas de fruta, zumos y postres. Pide presupuesto por WhatsApp. Pastelería y cafetería en la Ctra. de Valls, El Vendrell.',
    },
    skip: 'Saltar al contenido',
    langLabel: 'Idioma',
    nav: [['catering', 'Catering'], ['como-funciona', 'Cómo funciona'], ['pasteleria', 'Pastelería'], ['cafeteria', 'Cafetería'], ['visitanos', 'Visítanos']],
    menu: 'Menú', close: 'Cerrar',
    call: 'Llamar', quote: 'Presupuesto',
    hero: {
      eyebrow: 'Catering para celebraciones · El Vendrell',
      title: 'Momentos que celebras, sabores que recuerdas',
      lead: 'Bandejas saladas, platos tradicionales, mesas de fruta, zumos y postres para tu celebración. Cuéntanos la fecha y cuántos seréis: te preparamos una propuesta.',
      ctaQuote: 'Pedir presupuesto', ctaGallery: 'Ver nuestro catering',
      rating: 'en Google', reviews: 'reseñas',
      also: 'Y además, pastelería, panadería y cafetería en la Ctra. de Valls.',
    },
    catering: {
      eyebrow: 'Catering',
      title: 'Todo lo que ponemos en tu mesa',
      body: 'Salado y dulce, con la mezcla de cocina marroquí y repostería que nos define. Combínalo como quieras para tu celebración.',
      kinds: [
        ['Bandejas saladas', 'Bocados variados para picar de pie o en la mesa.'],
        ['Platos tradicionales', 'Recetas marroquíes para servir al centro.'],
        ['Mesas de fruta', 'Fruta cortada y presentada para que luzca.'],
        ['Zumos naturales', 'Servidos en copa, de naranja, fresa y más.'],
        ['Postres en vaso', 'Cremas, frutas y chocolate en formato individual.'],
      ],
      kindAlts: [
        'Bandeja de salados variados con empanadillas, rollitos y minipizzas',
        'Pollo dorado sobre arroz con especias',
        'Bandeja de fruta cortada con piña, uvas, kiwi y cítricos',
        'Copas de zumo de naranja con pajitas de rayas',
        'Vasitos de crema y chocolate con fresas',
      ],
      galleryTitle: 'Algunas de nuestras mesas',
      zoom: 'Ampliar foto', close: 'Cerrar', prev: 'Foto anterior', next: 'Foto siguiente', of: 'de',
      alts: [
        'Tarta de flan con nata y fresas',
        'Bandeja de ensaladas variadas con tomate cherry',
        'Copas de zumo de frutos rojos con pajitas',
        'Pastelitos con almendra laminada sobre pizarra',
        'Plato de fideos con canela, huevo y frutos secos',
        'Tartaletas de fruta variada',
        'Pastela redonda decorada con gambas y limón',
        'Vasitos de fruta en una mesa de celebración',
      ],
      stepsEyebrow: 'Cómo funciona', stepsTitle: 'Tu catering en tres pasos',
      steps: [
        ['Cuéntanos tu celebración', 'Fecha, número de personas y qué te apetece. Por WhatsApp, por teléfono o en la tienda.'],
        ['Te preparamos una propuesta', 'Te decimos qué bandejas y platos encajan con tu celebración y cuánto cuesta.'],
        ['Lo preparamos para tu día', 'Confirmas y nos ponemos manos a la obra para que todo esté a punto.'],
      ],
      form: {
        title: 'Pide tu presupuesto',
        intro: 'Rellena lo básico y te abrimos WhatsApp con el mensaje listo para enviar.',
        name: 'Nombre', date: 'Fecha del evento', guests: 'Número de personas', type: 'Tipo de celebración',
        types: ['Boda', 'Cumpleaños', 'Celebración familiar', 'Empresa', 'Otra'],
        message: '¿Qué te gustaría? (opcional)', placeholder: 'Por ejemplo: salado y dulce, mesa de fruta…',
        submit: 'Enviar por WhatsApp',
        orCall: 'o llama al',
        note: 'Se abrirá WhatsApp con tu mensaje. Esta web no guarda ningún dato.', privacyLink: 'Política de privacidad',
        build: (f) => `Hola, La Perla. Soy ${f.name}. Me gustaría un presupuesto de catering${f.date ? ` para el ${f.date}` : ''}${f.guests ? `, unas ${f.guests} personas` : ''}${f.type ? ` (${f.type})` : ''}.${f.message ? ` ${f.message}` : ''}`,
      },
    },
    shop: {
      eyebrow: 'Nuestra tienda',
      title: 'Y cada día, en la Ctra. de Valls',
      body: 'Pastelería, panadería y cafetería, abiertas todos los días.',
    },
    pastry: {
      title: 'Pastas marroquíes, al peso',
      body: 'Decenas de variedades en la vitrina, con almendra, sésamo, coco, mermelada o chocolate. También tartas, bizcochos y bollería.',
      classic: 'Pastas clásicas', special: 'Selección especial', perKg: '€/kg',
      alts: [
        'Pastas cubiertas de almendra picada con mermelada roja',
        'Pastas craqueladas con azúcar glas',
        'Pastas en forma de flor con frutos secos',
        'Barritas cubiertas de chocolate y frutos secos',
      ],
      specialAlts: ['Pastas verdes decoradas con una flor de azúcar', 'Pastas con almendra picada y una cereza confitada'],
    },
    bread: {
      title: 'Pan del día, de aquí y de allí',
      body: 'Panes redondos artesanos, panes tradicionales marroquíes y salados típicos para llevar. Desde las 8:00.',
      alts: ['Dos panes redondos con semillas', 'Panecillos marroquíes tostados en una cesta', 'Bollos dorados con sésamo sobre una rejilla'],
    },
    cafe: {
      eyebrow: 'Cafetería · Ctra. de Valls, 106',
      title: 'Un café desde las 7:00',
      body: 'Al lado de la pastelería: para desayunar con bollería o merendar con té marroquí servido en tetera plateada.',
      menu: [
        ['Café con leche y bollería', 'Como nuestra napolitana de chocolate'],
        ['Té marroquí', 'En bandeja y tetera plateadas'],
        ['Tacos franceses', 'Para tomar aquí o para llevar'],
        ['Batidos de fruta y milkshakes', 'Fríos y al momento'],
        ['Cheesecake', 'Para el antojo de la tarde'],
      ],
      order: 'Pedir por WhatsApp',
      waText: 'Hola, La Perla. Quería hacer un pedido a la cafetería: ',
      insta: 'Instagram de la cafetería',
    },
    reviews: {
      eyebrow: 'Opiniones', title: 'Lo que dicen de nosotros',
      count: 'opiniones en Google', source: 'Opinión en Google',
      seeAll: 'Ver todas las opiniones', write: 'Escribir una opinión',
      topics: 'Lo que más destacan', ratingLink: 'Ver las opiniones en Google',
      topicNames: { tacos: 'Tacos', sabor: 'Sabor', sonrisa: 'Sonrisa', batidos: 'Batidos' },
    },
    visit: {
      eyebrow: 'Visítanos', title: 'Ven a vernos',
      bakery: 'Panadería y pastelería', cafe: 'Cafetería',
      everyDay: 'Todos los días', orders: 'Pedidos y catering por teléfono y WhatsApp',
      directions: 'Cómo llegar', showMap: 'Aceptar cookies y ver el mapa',
      mapNote: 'El mapa de Google usa cookies de terceros. Solo se carga si las aceptas.',
      mapTitle: 'Mapa de La Perla en la Carretera de Valls, El Vendrell',
    },
    social: {
      eyebrow: 'Redes', title: 'Síguenos',
      body: 'Fotos de la vitrina, de la cafetería y de nuestras mesas de celebración.',
      labels: { pastry: 'Pastelería y catering', cafe: 'Cafetería', tiktok: 'TikTok' },
      follow: 'Seguir',
    },
    footer: { privacy: 'Sin analítica ni publicidad. Solo usamos las cookies de Google Maps si las aceptas.' },
    legal: { notice: 'Aviso legal', privacy: 'Política de privacidad', cookies: 'Política de cookies', settings: 'Configurar cookies', back: 'Volver al inicio', onlyEs: '', updated: 'Última actualización' },
    consent: {
      title: 'Cookies',
      text: 'Usamos cookies de terceros solo para mostrarte el mapa de Google Maps. No usamos analítica ni publicidad. Puedes aceptarlas o rechazarlas, y cambiar de opinión cuando quieras desde el pie de la página.',
      accept: 'Aceptar', reject: 'Rechazar',
    },
  },

  // Traducción al catalán: PENDIENTE de revisión por una persona nativa.
  ca: {
    meta: {
      title: 'La Perla · Càtering per a celebracions al Vendrell',
      description: 'Càtering per a les teves celebracions: safates salades, plats tradicionals, taules de fruita, sucs i postres. Demana pressupost per WhatsApp. Pastisseria i cafeteria a la Ctra. de Valls, el Vendrell.',
    },
    skip: 'Vés al contingut',
    langLabel: 'Idioma',
    nav: [['catering', 'Càtering'], ['como-funciona', 'Com funciona'], ['pasteleria', 'Pastisseria'], ['cafeteria', 'Cafeteria'], ['visitanos', 'Visita’ns']],
    menu: 'Menú', close: 'Tanca',
    call: 'Truca', quote: 'Pressupost',
    hero: {
      eyebrow: 'Càtering per a celebracions · El Vendrell',
      title: 'Moments que celebres, sabors que recordes',
      lead: 'Safates salades, plats tradicionals, taules de fruita, sucs i postres per a la teva celebració. Explica’ns la data i quants sereu: et preparem una proposta.',
      ctaQuote: 'Demana pressupost', ctaGallery: 'Mira el nostre càtering',
      rating: 'a Google', reviews: 'ressenyes',
      also: 'I a més, pastisseria, fleca i cafeteria a la Ctra. de Valls.',
    },
    catering: {
      eyebrow: 'Càtering',
      title: 'Tot el que posem a la teva taula',
      body: 'Salat i dolç, amb la barreja de cuina marroquina i pastisseria que ens defineix. Combina-ho com vulguis per a la teva celebració.',
      kinds: [
        ['Safates salades', 'Mossets variats per picar dempeus o a taula.'],
        ['Plats tradicionals', 'Receptes marroquines per servir al centre.'],
        ['Taules de fruita', 'Fruita tallada i presentada perquè llueixi.'],
        ['Sucs naturals', 'Servits en copa, de taronja, maduixa i més.'],
        ['Postres en got', 'Cremes, fruita i xocolata en format individual.'],
      ],
      kindAlts: [
        'Safata de salats variats amb empanades, rotllets i minipizzes',
        'Pollastre daurat sobre arròs amb espècies',
        'Safata de fruita tallada amb pinya, raïm, kiwi i cítrics',
        'Copes de suc de taronja amb canyetes de ratlles',
        'Gotets de crema i xocolata amb maduixes',
      ],
      galleryTitle: 'Algunes de les nostres taules',
      zoom: 'Amplia la foto', close: 'Tanca', prev: 'Foto anterior', next: 'Foto següent', of: 'de',
      alts: [
        'Pastís de flam amb nata i maduixes',
        'Safata d’amanides variades amb tomàquet cherry',
        'Copes de suc de fruits vermells amb canyetes',
        'Pastissets amb ametlla laminada sobre pissarra',
        'Plat de fideus amb canyella, ou i fruits secs',
        'Tartaletes de fruita variada',
        'Pastel·la rodona decorada amb gambes i llimona',
        'Gotets de fruita en una taula de celebració',
      ],
      stepsEyebrow: 'Com funciona', stepsTitle: 'El teu càtering en tres passos',
      steps: [
        ['Explica’ns la teva celebració', 'Data, nombre de persones i què et ve de gust. Per WhatsApp, per telèfon o a la botiga.'],
        ['Et preparem una proposta', 'Et diem quines safates i plats hi encaixen i quant costa.'],
        ['Ho preparem per al teu dia', 'Ho confirmes i ens hi posem perquè tot estigui a punt.'],
      ],
      form: {
        title: 'Demana el teu pressupost',
        intro: 'Omple el bàsic i t’obrim WhatsApp amb el missatge a punt per enviar.',
        name: 'Nom', date: 'Data de l’esdeveniment', guests: 'Nombre de persones', type: 'Tipus de celebració',
        types: ['Casament', 'Aniversari', 'Celebració familiar', 'Empresa', 'Una altra'],
        message: 'Què t’agradaria? (opcional)', placeholder: 'Per exemple: salat i dolç, taula de fruita…',
        submit: 'Envia per WhatsApp',
        orCall: 'o truca al',
        note: 'S’obrirà WhatsApp amb el teu missatge. Aquest web no desa cap dada.', privacyLink: 'Política de privadesa',
        build: (f) => `Hola, La Perla. Soc ${f.name}. Voldria un pressupost de càtering${f.date ? ` per al ${f.date}` : ''}${f.guests ? `, unes ${f.guests} persones` : ''}${f.type ? ` (${f.type})` : ''}.${f.message ? ` ${f.message}` : ''}`,
      },
    },
    shop: {
      eyebrow: 'La nostra botiga',
      title: 'I cada dia, a la Ctra. de Valls',
      body: 'Pastisseria, fleca i cafeteria, obertes cada dia.',
    },
    pastry: {
      title: 'Pastes marroquines, al pes',
      body: 'Desenes de varietats a la vitrina, amb ametlla, sèsam, coco, melmelada o xocolata. També pastissos, pa de pessic i brioixeria.',
      classic: 'Pastes clàssiques', special: 'Selecció especial', perKg: '€/kg',
      alts: [
        'Pastes cobertes d’ametlla picada amb melmelada vermella',
        'Pastes esquerdades amb sucre de llustre',
        'Pastes en forma de flor amb fruits secs',
        'Barretes cobertes de xocolata i fruits secs',
      ],
      specialAlts: ['Pastes verdes decorades amb una flor de sucre', 'Pastes amb ametlla picada i una cirera confitada'],
    },
    bread: {
      title: 'Pa del dia, d’aquí i d’allà',
      body: 'Pans rodons artesans, pans tradicionals marroquins i salats típics per emportar. Des de les 8:00.',
      alts: ['Dos pans rodons amb llavors', 'Panets marroquins torrats en una cistella', 'Brioixos daurats amb sèsam sobre una reixeta'],
    },
    cafe: {
      eyebrow: 'Cafeteria · Ctra. de Valls, 106',
      title: 'Un cafè des de les 7:00',
      body: 'Al costat de la pastisseria: per esmorzar amb brioixeria o berenar amb te marroquí servit en tetera platejada.',
      menu: [
        ['Cafè amb llet i brioixeria', 'Com la nostra napolitana de xocolata'],
        ['Te marroquí', 'En safata i tetera platejades'],
        ['Tacos francesos', 'Per prendre aquí o per emportar'],
        ['Batuts de fruita i milkshakes', 'Freds i al moment'],
        ['Cheesecake', 'Per al caprici de la tarda'],
      ],
      order: 'Demana per WhatsApp',
      waText: 'Hola, La Perla. Voldria fer una comanda a la cafeteria: ',
      insta: 'Instagram de la cafeteria',
    },
    reviews: {
      eyebrow: 'Opinions', title: 'El que diuen de nosaltres',
      count: 'opinions a Google', source: 'Opinió a Google (en castellà)',
      seeAll: 'Mostra totes les opinions', write: 'Escriu una opinió',
      topics: 'El que més destaquen', ratingLink: 'Mostra les opinions a Google',
      topicNames: { tacos: 'Tacos', sabor: 'Sabor', sonrisa: 'Somriure', batidos: 'Batuts' },
    },
    visit: {
      eyebrow: 'Visita’ns', title: 'Vine a veure’ns',
      bakery: 'Fleca i pastisseria', cafe: 'Cafeteria',
      everyDay: 'Cada dia', orders: 'Comandes i càtering per telèfon i WhatsApp',
      directions: 'Com arribar-hi', showMap: 'Accepta les galetes i mostra el mapa',
      mapNote: 'El mapa de Google fa servir galetes de tercers. Només es carrega si les acceptes.',
      mapTitle: 'Mapa de La Perla a la carretera de Valls, el Vendrell',
    },
    social: {
      eyebrow: 'Xarxes', title: 'Segueix-nos',
      body: 'Fotos de la vitrina, de la cafeteria i de les nostres taules de celebració.',
      labels: { pastry: 'Pastisseria i càtering', cafe: 'Cafeteria', tiktok: 'TikTok' },
      follow: 'Segueix',
    },
    footer: { privacy: 'Sense analítica ni publicitat. Només fem servir les galetes de Google Maps si les acceptes.' },
    legal: { notice: 'Avís legal', privacy: 'Política de privadesa', cookies: 'Política de galetes', settings: 'Configura les galetes', back: 'Torna a l’inici', onlyEs: 'Aquest text legal està disponible en castellà.', updated: 'Darrera actualització' },
    consent: {
      title: 'Galetes',
      text: 'Fem servir galetes de tercers només per mostrar-te el mapa de Google Maps. No fem servir analítica ni publicitat. Pots acceptar-les o rebutjar-les, i canviar d’opinió quan vulguis des del peu de la pàgina.',
      accept: 'Accepta', reject: 'Rebutja',
    },
  },

  // Traducción al árabe: PENDIENTE de revisión por una persona nativa.
  ar: {
    meta: {
      title: 'La Perla · خدمة المناسبات في إل فيندريل',
      description: 'خدمة تموين لمناسباتك: صوانٍ مالحة وأطباق تقليدية وموائد فواكه وعصائر وحلويات. اطلب عرض سعر عبر واتساب. حلويات ومقهى على طريق فالس، إل فيندريل.',
    },
    skip: 'انتقل إلى المحتوى',
    langLabel: 'اللغة',
    nav: [['catering', 'المناسبات'], ['como-funciona', 'كيف نعمل'], ['pasteleria', 'الحلويات'], ['cafeteria', 'المقهى'], ['visitanos', 'زورونا']],
    menu: 'القائمة', close: 'إغلاق',
    call: 'اتصل', quote: 'عرض سعر',
    hero: {
      eyebrow: 'خدمة تموين المناسبات · إل فيندريل',
      title: 'لحظات تحتفل بها، ونكهات تبقى في الذاكرة',
      lead: 'صوانٍ مالحة وأطباق تقليدية وموائد فواكه وعصائر وحلويات لمناسبتك. أخبرنا بالتاريخ وعدد الضيوف ونحضّر لك عرضًا.',
      ctaQuote: 'اطلب عرض سعر', ctaGallery: 'شاهد أعمالنا',
      rating: 'على Google', reviews: 'تقييمًا',
      also: 'وأيضًا حلويات ومخبز ومقهى على طريق فالس.',
    },
    catering: {
      eyebrow: 'خدمة المناسبات',
      title: 'كل ما نضعه على مائدتك',
      body: 'مالح وحلو، بمزيج المطبخ المغربي والحلويات الذي يميزنا. اختر ما يناسب مناسبتك.',
      kinds: [
        ['صوانٍ مالحة', 'لقيمات متنوعة للضيافة وقوفًا أو على المائدة.'],
        ['أطباق تقليدية', 'وصفات مغربية تُقدَّم في وسط المائدة.'],
        ['موائد فواكه', 'فواكه مقطعة ومقدمة بشكل أنيق.'],
        ['عصائر طبيعية', 'تُقدَّم في كؤوس: برتقال وفراولة وغيرها.'],
        ['حلويات في كؤوس', 'كريمات وفواكه وشوكولاتة بحصص فردية.'],
      ],
      kindAlts: [
        'صينية مملحات متنوعة',
        'دجاج محمّر على أرز بالتوابل',
        'صينية فواكه مقطعة بالأناناس والعنب والكيوي والحمضيات',
        'كؤوس عصير البرتقال',
        'كؤوس كريمة وشوكولاتة بالفراولة',
      ],
      galleryTitle: 'بعض موائدنا',
      zoom: 'تكبير الصورة', close: 'إغلاق', prev: 'الصورة السابقة', next: 'الصورة التالية', of: 'من',
      alts: [
        'كعكة فلان بالكريمة والفراولة',
        'صينية سلطات متنوعة بالطماطم الصغيرة',
        'كؤوس عصير الفواكه الحمراء',
        'معجنات باللوز المقطع على لوح حجري',
        'طبق شعرية بالقرفة والبيض والمكسرات',
        'تارت بالفواكه المتنوعة',
        'بسطيلة دائرية مزينة بالقمرون والليمون',
        'كؤوس فواكه على مائدة احتفال',
      ],
      stepsEyebrow: 'كيف نعمل', stepsTitle: 'خدمتك في ثلاث خطوات',
      steps: [
        ['أخبرنا عن مناسبتك', 'التاريخ وعدد الأشخاص وما تحب. عبر واتساب أو الهاتف أو في المحل.'],
        ['نحضّر لك عرضًا', 'نقترح عليك الصواني والأطباق المناسبة لمناسبتك والسعر.'],
        ['نجهّز كل شيء ليومك', 'تؤكد الطلب ونبدأ العمل ليكون كل شيء جاهزًا.'],
      ],
      form: {
        title: 'اطلب عرض سعر',
        intro: 'املأ المعلومات الأساسية ونفتح لك واتساب برسالة جاهزة للإرسال.',
        name: 'الاسم', date: 'تاريخ المناسبة', guests: 'عدد الأشخاص', type: 'نوع المناسبة',
        types: ['زفاف', 'عيد ميلاد', 'مناسبة عائلية', 'شركة', 'أخرى'],
        message: 'ماذا تريد؟ (اختياري)', placeholder: 'مثلًا: مالح وحلو، مائدة فواكه…',
        submit: 'أرسل عبر واتساب',
        orCall: 'أو اتصل على',
        note: 'سيفتح واتساب ورسالتك جاهزة. هذا الموقع لا يحفظ أي بيانات.', privacyLink: 'سياسة الخصوصية',
        build: (f) => `مرحبًا La Perla، أنا ${f.name}. أرغب في عرض سعر لخدمة المناسبات${f.date ? ` بتاريخ ${f.date}` : ''}${f.guests ? `، لحوالي ${f.guests} شخصًا` : ''}${f.type ? ` (${f.type})` : ''}.${f.message ? ` ${f.message}` : ''}`,
      },
    },
    shop: {
      eyebrow: 'محلّنا',
      title: 'وكل يوم على طريق فالس',
      body: 'حلويات ومخبز ومقهى، مفتوحة كل يوم.',
    },
    pastry: {
      title: 'حلويات مغربية بالوزن',
      body: 'عشرات الأنواع في الواجهة: باللوز والسمسم وجوز الهند والمربى والشوكولاتة. ونحضّر أيضًا الكعك والكيك والمعجنات.',
      classic: 'الحلويات الكلاسيكية', special: 'التشكيلة الخاصة', perKg: '€/كغ',
      alts: [
        'حلويات مغطاة باللوز المجروش مع مربى أحمر',
        'حلويات مشققة بالسكر الناعم',
        'حلويات على شكل وردة بالمكسرات',
        'أصابع مغطاة بالشوكولاتة والمكسرات',
      ],
      specialAlts: ['حلويات خضراء مزينة بوردة من السكر', 'حلويات باللوز المجروش وحبة كرز مسكرة'],
    },
    bread: {
      title: 'خبز اليوم، من هنا ومن هناك',
      body: 'خبز دائري حِرَفي وخبز مغربي تقليدي ومملحات تقليدية للأخذ. من الساعة 8:00.',
      alts: ['رغيفان دائريان بالبذور', 'خبز مغربي صغير محمّر في سلة', 'خبز ذهبي بالسمسم على شبكة'],
    },
    cafe: {
      eyebrow: 'المقهى · Ctra. de Valls, 106',
      title: 'قهوتك من الساعة 7:00',
      body: 'بجانب محل الحلويات: لفطور مع المعجنات أو لاستراحة العصر مع الشاي المغربي في براد فضي.',
      menu: [
        ['قهوة بالحليب ومعجنات', 'مثل النابوليتانا بالشوكولاتة'],
        ['شاي مغربي', 'في صينية وبراد فضيين'],
        ['تاكوس فرنسي', 'في المحل أو سفري'],
        ['عصائر فواكه وميلك شيك', 'باردة وتُحضَّر في الحال'],
        ['تشيز كيك', 'لحلوى ما بعد الظهر'],
      ],
      order: 'اطلب عبر واتساب',
      waText: 'مرحبًا La Perla، أريد أن أطلب من المقهى: ',
      insta: 'إنستغرام المقهى',
    },
    reviews: {
      eyebrow: 'آراء الزبائن', title: 'ماذا يقول زبائننا',
      count: 'تقييمًا على Google', source: 'تقييم على Google (بالإسبانية)',
      seeAll: 'عرض كل التقييمات', write: 'اكتب تقييمًا',
      topics: 'أكثر ما يمدحه الزبائن', ratingLink: 'عرض التقييمات على Google',
      topicNames: { tacos: 'التاكوس', sabor: 'النكهة', sonrisa: 'الابتسامة', batidos: 'العصائر' },
    },
    visit: {
      eyebrow: 'زورونا', title: 'تفضّلوا بزيارتنا',
      bakery: 'المخبز والحلويات', cafe: 'المقهى',
      everyDay: 'كل يوم', orders: 'الطلبات والمناسبات بالهاتف وواتساب',
      directions: 'كيف تصل إلينا', showMap: 'اقبل ملفات الارتباط واعرض الخريطة',
      mapNote: 'تستخدم خريطة Google ملفات ارتباط من طرف ثالث، ولا تُحمَّل إلا إذا قبلتها.',
      mapTitle: 'خريطة La Perla على طريق فالس في إل فيندريل',
    },
    social: {
      eyebrow: 'شبكات التواصل', title: 'تابعونا',
      body: 'صور من الواجهة والمقهى وموائد مناسباتنا.',
      labels: { pastry: 'الحلويات والمناسبات', cafe: 'المقهى', tiktok: 'تيك توك' },
      follow: 'تابِع',
    },
    footer: { privacy: 'لا تحليلات ولا إعلانات. نستخدم ملفات ارتباط Google Maps فقط إذا قبلتها.' },
    legal: { notice: 'الإشعار القانوني', privacy: 'سياسة الخصوصية', cookies: 'سياسة ملفات الارتباط', settings: 'إعدادات ملفات الارتباط', back: 'العودة إلى الصفحة الرئيسية', onlyEs: 'هذا النص القانوني متوفر باللغة الإسبانية.', updated: 'آخر تحديث' },
    consent: {
      title: 'ملفات تعريف الارتباط',
      text: 'نستخدم ملفات ارتباط من طرف ثالث فقط لعرض خريطة Google Maps. لا نستخدم أدوات تحليل ولا إعلانات. يمكنك قبولها أو رفضها، وتغيير رأيك متى شئت من أسفل الصفحة.',
      accept: 'قبول', reject: 'رفض',
    },
  },
};

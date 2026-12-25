// Todo el contenido de la web. Para cambiar un texto, un teléfono o un horario,
// edita solo este archivo. Los datos marcados con "PENDIENTE" están por confirmar.

export const business = {
  name: 'La Perla',
  phoneMain: { display: '612 24 98 43', tel: '+34612249843' },
  // Único WhatsApp confirmado (pedidos de la cafetería). PENDIENTE: confirmar si los Sabe3 usan el mismo número.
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
  // Instagram de la pastelería: PENDIENTE que el cliente confirme cuál es la oficial
  // (también existe @pastelerialaperlaelvendrell, sin el «._»).
  // TikTok: cuenta «LA PERLA» comprobada el 30/11/2026 (aparece en su vídeo del Sabe3).
  social: [
    { network: 'tiktok', key: 'tiktok', handle: '@laperla_panaderia', url: 'https://www.tiktok.com/@laperla_panaderia' },
    { network: 'instagram', key: 'pastry', handle: '@pastelerialaperlaelvendrell._', url: 'https://www.instagram.com/pastelerialaperlaelvendrell._/' },
    { network: 'instagram', key: 'cafe', handle: '@cafeterialaperla_elvendrell', url: 'https://www.instagram.com/cafeterialaperla_elvendrell/' },
  ],
  // Música opcional. Para quitarla, deja src vacío. Solo se carga si alguien le da al play.
  // PENDIENTE: título, artista y licencia de la canción (el audio viene de TikTok).
  music: { src: '/musica.mp3', credit: '[PENDIENTE: título y artista de la canción]' },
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

// Vídeos (ver README: cómo se generan desde source/eventos).
export const video = {
  wide: '/video/salon-ancho.mp4', widePoster: '/video/salon-ancho.webp',
  tall: '/video/salon-alto.mp4', tallPoster: '/video/salon-alto.webp',
  preview: '/video/sabe3-previa.mp4',
  film: '/video/sabe3-film.mp4', filmPoster: '/video/sabe3-film-poster.webp',
};

// Fotos (ver scripts/images.mjs). Los textos alternativos van en t[idioma].
export const images = {
  gallery: ['ev-salon', 'ev-deco', 'ev-detalle', 'ev-pastela', 'ev-mesa-fruta', 'ev-zumos', 'cat-1', 'cat-6', 'cat-3', 'cat-8'],
  wall: Array.from({ length: 14 }, (_, i) => `wall-${i + 1}`),
  bread: ['pan-1', 'pan-2'],
};

export const languages = [
  { code: 'es', label: 'ES', name: 'Castellano', flag: 'es' },
  { code: 'ca', label: 'CA', name: 'Català', flag: 'ca' },
  { code: 'ar', label: 'AR', name: 'العربية', flag: 'ma' },
];

export const t = {
  es: {
    meta: {
      title: 'La Perla · Sabe3 en El Vendrell: salón, decoración y comida',
      description: 'Organizamos el Sabe3 de tu bebé de principio a fin: salón, decoración, mesas y comida tradicional. Pastelería y cafetería en la Ctra. de Valls, El Vendrell.',
    },
    skip: 'Saltar al contenido',
    langLabel: 'Idioma',
    nav: [['sabe3', 'El Sabe3'], ['preparamos', 'Qué incluye'], ['video', 'El vídeo'], ['tienda', 'La tienda'], ['visitanos', 'Visítanos']],
    menu: 'Menú', close: 'Cerrar',
    call: 'Llamar', quote: 'Presupuesto',
    hero: {
      eyebrow: 'Celebraciones de Sabe3 · El Vendrell',
      srTitle: 'Sabe3: la celebración del nacimiento de tu bebé, en El Vendrell',
      claim: 'La bienvenida de tu bebé, preparada de principio a fin.',
      lead: 'Salón, decoración, mesas y comida tradicional para el Sabe3 de tu familia. Nosotros lo preparamos todo; tú solo tienes que invitar.',
      ctaQuote: 'Pedir presupuesto', ctaFilm: 'Ver el vídeo',
      reviews: 'opiniones en Google',
      videoLabel: 'Vídeo: un salón preparado para un Sabe3',
    },
    music: { on: 'Poner música', off: 'Quitar música', label: 'Música' },
    manifesto: {
      eyebrow: 'El Sabe3',
      text: 'Al séptimo día, la familia se reúne para dar la bienvenida al bebé y celebrar su nombre. Es un día que no se repite. Por eso lo preparamos entero: el salón, la decoración, las mesas y la comida, con el sabor de casa.',
      quote: 'Recuerda: no celebramos un día cualquiera.',
    },
    seventh: {
      ask: '¿Qué día nació tu bebé?', result: 'El séptimo día es', cta: 'Pedir presupuesto para ese día',
      note: 'Contamos el día del nacimiento como el primero. Si vuestra familia lo cuenta de otra forma, cambiad la fecha en el presupuesto.',
    },
    monta: {
      eyebrow: 'Monta tu Sabe3', title: 'Elige lo que quieres para tu día',
      body: 'Recorre cada categoría, mira nuestras fotos reales y añade lo que te guste. Lo pasamos a tu presupuesto.',
      tabsLabel: 'Categorías', choose: 'Ver', prev: 'Anterior', next: 'Siguiente',
      add: 'Lo quiero en mi Sabe3', added: 'En tu Sabe3', selection: 'Tu selección', cta: 'Pedir presupuesto',
      hint: 'Arrastra, desliza o usa las flechas',
      categories: [
        ['decoracion', 'Decoración', [
          ['ev-trono', 'Zona de fotos con sofá', 'Sofá de terciopelo, cortinas crema y arcos de hojas blancas.'],
          ['ev-deco', 'Rincón con globos', 'Globos en tonos tierra, arcos blancos y espejo dorado.'],
          ['ev-salon', 'El salón preparado', 'Mesas vestidas y centros de flores altos en todo el salón.'],
        ]],
        ['mesas', 'Mesas', [
          ['ev-mesa', 'Mesa redonda vestida', 'Bajoplato dorado, cristalería tallada y centro de flores.'],
          ['ev-detalle', 'Un detalle para cada invitado', 'Cajita de regalo y tarro de miel en cada cubierto.'],
        ]],
        ['dulce', 'Mesa dulce', [
          ['ev-mesadulce', 'Mesa dulce y bienvenida', 'Postres en vaso, zumos y dátiles con nuez en la entrada.'],
          ['cat-1', 'Tarta de flan', 'Con nata, fresas y pistacho.'],
          ['cat-6', 'Tartaletas de fruta', 'Con crema y fruta variada.'],
          ['cat-8', 'Vasitos de fruta', 'Fruta cortada en formato individual.'],
        ]],
        ['salados', 'Salados', [
          ['ev-salados', 'Minihamburguesas', 'Con tomate cherry, servidas por bandejas.'],
          ['sal-2', 'Bandeja variada', 'Empanadillas, rollitos y minipizzas.'],
          ['sal-3', 'Ensaladas', 'Bandejas de ensaladas variadas para compartir.'],
        ]],
        ['platos', 'Platos tradicionales', [
          ['plato-1', 'Pollo con especias', 'Pollo dorado sobre arroz.'],
          ['ev-pastela', 'Pastela de marisco', 'Con gambas y limón.'],
          ['plato-2', 'Fideos con canela', 'Con huevo, pasas y frutos secos.'],
        ]],
        ['pastas', 'Pastas', [
          ['ev-pastas', 'Bandeja surtida', 'Pastas marroquíes variadas para los invitados.'],
          ['pas-1', 'Pastas con mermelada', 'Cubiertas de almendra picada.'],
          ['pre-1', 'Pastas decoradas', 'Con una flor de azúcar.'],
          ['pas-2', 'Pastas craqueladas', 'Con azúcar glas.'],
        ]],
        ['fruta', 'Fruta y zumos', [
          ['ev-fruta', 'Bandejas de fruta', 'Fruta de temporada presentada en bandeja.'],
          ['ev-zumos', 'Zumos en copa', 'Naranja, fresa y piña.'],
          ['cat-3', 'Copas de frutos rojos', 'Zumo servido en copa alta.'],
          ['ev-mesa-fruta', 'Fruta en cada mesa', 'Bandeja de fruta y tarta para los invitados.'],
        ]],
      ],
    },
    plates: {
      title: 'Platos para compartir',
      items: [
        ['Pollo dorado en salsa', 'Con aceitunas, en fuente grande para toda la mesa.'],
        ['Pastela de marisco', 'Masa fina y crujiente, gambas y limón.'],
        ['Fideos con canela', 'Con huevo, pasas, orejones y frutos secos.'],
        ['Pastela de gambas', 'Con gambas enteras y rodajas de limón.'],
      ],
    },
    film: {
      eyebrow: 'El vídeo', title: 'Así preparamos un Sabe3',
      text: 'Acompáñanos a montar un Sabe3 completo, desde la mesa dulce hasta la última silla.',
      facts: [['11', 'mesas preparadas'], ['1', 'mesa dulce con bienvenida'], ['1', 'zona de fotos con sofá']],
      play: 'Ver el vídeo con sonido', note: 'El vídeo lleva subtítulos en castellano.',
      label: 'Vídeo: así preparamos un Sabe3',
    },
    gallery: {
      eyebrow: 'Galería', title: 'Momentos de nuestros Sabe3',
      zoom: 'Ampliar foto', close: 'Cerrar', prev: 'Foto anterior', next: 'Foto siguiente', of: 'de',
      alts: [
        'Salón con mesas redondas, sillas blancas y centros de flores altos',
        'Rincón decorado con globos, arcos blancos, sofá y espejo dorado',
        'Cubierto con copa tallada, tarro de miel y cajita de regalo',
        'Pastela de marisco con gambas y limón',
        'Mesa de invitados con tarta y bandeja de fruta',
        'Copas de zumo de naranja, fresa y piña sobre bandeja plateada',
        'Tarta de flan con nata y fresas',
        'Tartaletas de fruta variada',
        'Copas de zumo de frutos rojos',
        'Vasitos de fruta en una mesa de celebración',
      ],
    },
    process: {
      eyebrow: 'Cómo funciona', title: 'Tu Sabe3 en tres pasos',
      steps: [
        ['Cuéntanos la fecha', 'El día del Sabe3, cuántos invitados seréis y lo que os gustaría. Por WhatsApp, por teléfono o en la tienda.'],
        ['Te preparamos una propuesta', 'Te decimos qué incluye, cómo quedará y cuánto cuesta.'],
        ['Nosotros lo montamos', 'El día del Sabe3 lo dejamos todo listo. Solo faltan los invitados.'],
      ],
      form: {
        title: 'Pide tu presupuesto',
        intro: 'Rellena lo básico y te abrimos WhatsApp con el mensaje listo para enviar.',
        name: 'Nombre', date: 'Fecha del Sabe3', guests: 'Número de invitados',
        message: '¿Qué os gustaría? (opcional)', placeholder: 'Por ejemplo: salón y decoración, mesa dulce, platos tradicionales…',
        submit: 'Enviar por WhatsApp', orCall: 'o llama al',
        note: 'Se abrirá WhatsApp con tu mensaje. Esta web no guarda ningún dato.', privacyLink: 'Política de privacidad',
        picksTitle: 'Tu selección', picksIntro: 'Me interesa:', remove: 'Quitar',
        build: (f) => `Hola, La Perla. Soy ${f.name}. Me gustaría un presupuesto para un Sabe3${f.date ? ` el ${f.date}` : ''}${f.guests ? `, unos ${f.guests} invitados` : ''}.${f.message ? ` ${f.message}` : ''}`,
      },
    },
    reviews: {
      eyebrow: 'Opiniones', title: 'Lo que dicen de nosotros',
      count: 'opiniones en Google', source: 'Opinión en Google',
      seeAll: 'Ver todas las opiniones', write: 'Escribir una opinión',
      topics: 'Lo que más destacan', ratingLink: 'Ver las opiniones en Google',
      topicNames: { tacos: 'Tacos', sabor: 'Sabor', sonrisa: 'Sonrisa', batidos: 'Batidos' },
    },
    shop: {
      eyebrow: 'La tienda', title: 'Y cada día, en la Ctra. de Valls',
      body: 'Pastelería, panadería y cafetería, abiertas todos los días.',
      pastry: {
        title: 'Pastas marroquíes, al peso',
        text: 'Decenas de variedades en la vitrina, con almendra, sésamo, coco, mermelada o chocolate. También tartas, bizcochos y bollería.',
        classic: 'Pastas clásicas', special: 'Selección especial', perKg: '€/kg',
        alts: ['Pastas cubiertas de almendra picada con mermelada roja', 'Pastas verdes decoradas con una flor de azúcar', 'Pastas craqueladas con azúcar glas'],
      },
      bread: {
        title: 'Pan del día',
        text: 'Panes redondos artesanos, panes tradicionales marroquíes y salados típicos para llevar. Desde las 8:00.',
        alts: ['Dos panes redondos con semillas', 'Panecillos marroquíes tostados en una cesta'],
      },
      cafe: {
        title: 'Cafetería desde las 7:00',
        text: 'En el número 106: café con leche y bollería, té marroquí en tetera plateada, tacos franceses, batidos y cheesecake.',
        order: 'Pedir por WhatsApp', insta: 'Instagram de la cafetería',
        waText: 'Hola, La Perla. Quería hacer un pedido a la cafetería: ',
      },
    },
    social: {
      eyebrow: 'Redes', title: 'Síguenos',
      body: 'Vídeos de nuestros Sabe3, la vitrina del día y la cafetería.',
      labels: { tiktok: 'TikTok', pastry: 'Pastelería y Sabe3', cafe: 'Cafetería' },
      follow: 'Seguir',
    },
    visit: {
      eyebrow: 'Visítanos', title: 'Ven a vernos',
      bakery: 'Panadería y pastelería', cafe: 'Cafetería',
      everyDay: 'Todos los días', orders: 'Pedidos y Sabe3 por teléfono y WhatsApp',
      status: { open: 'Abierto ahora', closesAt: 'cierra a las', closed: 'Cerrado', opensAt: 'abre a las' },
      directions: 'Cómo llegar', showMap: 'Aceptar cookies y ver el mapa',
      mapNote: 'El mapa de Google usa cookies de terceros. Solo se carga si las aceptas.',
      mapTitle: 'Mapa de La Perla en la Carretera de Valls, El Vendrell',
    },
    footer: { privacy: 'Sin analítica ni publicidad. Solo usamos las cookies de Google Maps si las aceptas.', music: 'Música' },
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
      title: 'La Perla · Sabe3 al Vendrell: sala, decoració i menjar',
      description: 'Organitzem el Sabe3 del teu nadó de principi a fi: sala, decoració, taules i menjar tradicional. Pastisseria i cafeteria a la Ctra. de Valls, el Vendrell.',
    },
    skip: 'Vés al contingut',
    langLabel: 'Idioma',
    nav: [['sabe3', 'El Sabe3'], ['preparamos', 'Què inclou'], ['video', 'El vídeo'], ['tienda', 'La botiga'], ['visitanos', 'Visita’ns']],
    menu: 'Menú', close: 'Tanca',
    call: 'Truca', quote: 'Pressupost',
    hero: {
      eyebrow: 'Celebracions de Sabe3 · El Vendrell',
      srTitle: 'Sabe3: la celebració del naixement del teu nadó, al Vendrell',
      claim: 'La benvinguda del teu nadó, preparada de principi a fi.',
      lead: 'Sala, decoració, taules i menjar tradicional per al Sabe3 de la teva família. Nosaltres ho preparem tot; tu només has de convidar.',
      ctaQuote: 'Demana pressupost', ctaFilm: 'Mira el vídeo',
      reviews: 'opinions a Google',
      videoLabel: 'Vídeo: una sala preparada per a un Sabe3',
    },
    music: { on: 'Posa música', off: 'Treu la música', label: 'Música' },
    manifesto: {
      eyebrow: 'El Sabe3',
      text: 'Al setè dia, la família es reuneix per donar la benvinguda al nadó i celebrar el seu nom. És un dia que no es repeteix. Per això el preparem sencer: la sala, la decoració, les taules i el menjar, amb el gust de casa.',
      quote: 'Recorda: no celebrem un dia qualsevol.',
    },
    seventh: {
      ask: 'Quin dia va néixer el teu nadó?', result: 'El setè dia és', cta: 'Demana pressupost per a aquell dia',
      note: 'Comptem el dia del naixement com el primer. Si la vostra família ho compta d’una altra manera, canvieu la data al pressupost.',
    },
    monta: {
      eyebrow: 'Munta el teu Sabe3', title: 'Tria el que vols per al teu dia',
      body: 'Recorre cada categoria, mira les nostres fotos reals i afegeix el que t’agradi. Ho passem al teu pressupost.',
      tabsLabel: 'Categories', choose: 'Mira', prev: 'Anterior', next: 'Següent',
      add: 'Ho vull al meu Sabe3', added: 'Al teu Sabe3', selection: 'La teva selecció', cta: 'Demana pressupost',
      hint: 'Arrossega, llisca o fes servir les fletxes',
      categories: [
        ['decoracion', 'Decoració', [
          ['ev-trono', 'Racó de fotos amb sofà', 'Sofà de vellut, cortines de color crema i arcs de fulles blanques.'],
          ['ev-deco', 'Racó amb globus', 'Globus en tons terrosos, arcs blancs i mirall daurat.'],
          ['ev-salon', 'La sala preparada', 'Taules parades i centres de flors alts a tota la sala.'],
        ]],
        ['mesas', 'Taules', [
          ['ev-mesa', 'Taula rodona parada', 'Sotaplat daurat, cristalleria tallada i centre de flors.'],
          ['ev-detalle', 'Un detall per a cada convidat', 'Capseta de regal i pot de mel a cada cobert.'],
        ]],
        ['dulce', 'Taula dolça', [
          ['ev-mesadulce', 'Taula dolça i benvinguda', 'Postres en got, sucs i dàtils amb nou a l’entrada.'],
          ['cat-1', 'Pastís de flam', 'Amb nata, maduixes i festuc.'],
          ['cat-6', 'Tartaletes de fruita', 'Amb crema i fruita variada.'],
          ['cat-8', 'Gotets de fruita', 'Fruita tallada en format individual.'],
        ]],
        ['salados', 'Salats', [
          ['ev-salados', 'Minihamburgueses', 'Amb tomàquet cherry, servides per safates.'],
          ['sal-2', 'Safata variada', 'Empanades, rotllets i minipizzes.'],
          ['sal-3', 'Amanides', 'Safates d’amanides variades per compartir.'],
        ]],
        ['platos', 'Plats tradicionals', [
          ['plato-1', 'Pollastre amb espècies', 'Pollastre daurat sobre arròs.'],
          ['ev-pastela', 'Pastel·la de marisc', 'Amb gambes i llimona.'],
          ['plato-2', 'Fideus amb canyella', 'Amb ou, panses i fruits secs.'],
        ]],
        ['pastas', 'Pastes', [
          ['ev-pastas', 'Safata variada', 'Pastes marroquines variades per als convidats.'],
          ['pas-1', 'Pastes amb melmelada', 'Cobertes d’ametlla picada.'],
          ['pre-1', 'Pastes decorades', 'Amb una flor de sucre.'],
          ['pas-2', 'Pastes esquerdades', 'Amb sucre de llustre.'],
        ]],
        ['fruta', 'Fruita i sucs', [
          ['ev-fruta', 'Safates de fruita', 'Fruita de temporada presentada en safata.'],
          ['ev-zumos', 'Sucs en copa', 'Taronja, maduixa i pinya.'],
          ['cat-3', 'Copes de fruits vermells', 'Suc servit en copa alta.'],
          ['ev-mesa-fruta', 'Fruita a cada taula', 'Safata de fruita i pastís per als convidats.'],
        ]],
      ],
    },
    plates: {
      title: 'Plats per compartir',
      items: [
        ['Pollastre daurat en salsa', 'Amb olives, en plata gran per a tota la taula.'],
        ['Pastel·la de marisc', 'Massa fina i cruixent, gambes i llimona.'],
        ['Fideus amb canyella', 'Amb ou, panses, orellanes i fruits secs.'],
        ['Pastel·la de gambes', 'Amb gambes senceres i rodanxes de llimona.'],
      ],
    },
    film: {
      eyebrow: 'El vídeo', title: 'Així preparem un Sabe3',
      text: 'Acompanya’ns a muntar un Sabe3 complet, des de la taula dolça fins a l’última cadira.',
      facts: [['11', 'taules preparades'], ['1', 'taula dolça amb benvinguda'], ['1', 'racó de fotos amb sofà']],
      play: 'Mira el vídeo amb so', note: 'El vídeo té subtítols en castellà.',
      label: 'Vídeo: així preparem un Sabe3',
    },
    gallery: {
      eyebrow: 'Galeria', title: 'Moments dels nostres Sabe3',
      zoom: 'Amplia la foto', close: 'Tanca', prev: 'Foto anterior', next: 'Foto següent', of: 'de',
      alts: [
        'Sala amb taules rodones, cadires blanques i centres de flors alts',
        'Racó decorat amb globus, arcs blancs, sofà i mirall daurat',
        'Cobert amb copa tallada, pot de mel i capseta de regal',
        'Pastel·la de marisc amb gambes i llimona',
        'Taula de convidats amb pastís i safata de fruita',
        'Copes de suc de taronja, maduixa i pinya sobre safata platejada',
        'Pastís de flam amb nata i maduixes',
        'Tartaletes de fruita variada',
        'Copes de suc de fruits vermells',
        'Gotets de fruita en una taula de celebració',
      ],
    },
    process: {
      eyebrow: 'Com funciona', title: 'El teu Sabe3 en tres passos',
      steps: [
        ['Explica’ns la data', 'El dia del Sabe3, quants convidats sereu i què us agradaria. Per WhatsApp, per telèfon o a la botiga.'],
        ['Et preparem una proposta', 'Et diem què inclou, com quedarà i quant costa.'],
        ['Nosaltres ho muntem', 'El dia del Sabe3 ho deixem tot a punt. Només falten els convidats.'],
      ],
      form: {
        title: 'Demana el teu pressupost',
        intro: 'Omple el bàsic i t’obrim WhatsApp amb el missatge a punt per enviar.',
        name: 'Nom', date: 'Data del Sabe3', guests: 'Nombre de convidats',
        message: 'Què us agradaria? (opcional)', placeholder: 'Per exemple: sala i decoració, taula dolça, plats tradicionals…',
        submit: 'Envia per WhatsApp', orCall: 'o truca al',
        note: 'S’obrirà WhatsApp amb el teu missatge. Aquest web no desa cap dada.', privacyLink: 'Política de privadesa',
        picksTitle: 'La teva selecció', picksIntro: 'M’interessa:', remove: 'Treu',
        build: (f) => `Hola, La Perla. Soc ${f.name}. Voldria un pressupost per a un Sabe3${f.date ? ` el ${f.date}` : ''}${f.guests ? `, uns ${f.guests} convidats` : ''}.${f.message ? ` ${f.message}` : ''}`,
      },
    },
    reviews: {
      eyebrow: 'Opinions', title: 'El que diuen de nosaltres',
      count: 'opinions a Google', source: 'Opinió a Google (en castellà)',
      seeAll: 'Mostra totes les opinions', write: 'Escriu una opinió',
      topics: 'El que més destaquen', ratingLink: 'Mostra les opinions a Google',
      topicNames: { tacos: 'Tacos', sabor: 'Sabor', sonrisa: 'Somriure', batidos: 'Batuts' },
    },
    shop: {
      eyebrow: 'La botiga', title: 'I cada dia, a la Ctra. de Valls',
      body: 'Pastisseria, fleca i cafeteria, obertes cada dia.',
      pastry: {
        title: 'Pastes marroquines, al pes',
        text: 'Desenes de varietats a la vitrina, amb ametlla, sèsam, coco, melmelada o xocolata. També pastissos, pa de pessic i brioixeria.',
        classic: 'Pastes clàssiques', special: 'Selecció especial', perKg: '€/kg',
        alts: ['Pastes cobertes d’ametlla picada amb melmelada vermella', 'Pastes verdes decorades amb una flor de sucre', 'Pastes esquerdades amb sucre de llustre'],
      },
      bread: {
        title: 'Pa del dia',
        text: 'Pans rodons artesans, pans tradicionals marroquins i salats típics per emportar. Des de les 8:00.',
        alts: ['Dos pans rodons amb llavors', 'Panets marroquins torrats en una cistella'],
      },
      cafe: {
        title: 'Cafeteria des de les 7:00',
        text: 'Al número 106: cafè amb llet i brioixeria, te marroquí en tetera platejada, tacos francesos, batuts i cheesecake.',
        order: 'Demana per WhatsApp', insta: 'Instagram de la cafeteria',
        waText: 'Hola, La Perla. Voldria fer una comanda a la cafeteria: ',
      },
    },
    social: {
      eyebrow: 'Xarxes', title: 'Segueix-nos',
      body: 'Vídeos dels nostres Sabe3, la vitrina del dia i la cafeteria.',
      labels: { tiktok: 'TikTok', pastry: 'Pastisseria i Sabe3', cafe: 'Cafeteria' },
      follow: 'Segueix',
    },
    visit: {
      eyebrow: 'Visita’ns', title: 'Vine a veure’ns',
      bakery: 'Fleca i pastisseria', cafe: 'Cafeteria',
      everyDay: 'Cada dia', orders: 'Comandes i Sabe3 per telèfon i WhatsApp',
      status: { open: 'Obert ara', closesAt: 'tanca a les', closed: 'Tancat', opensAt: 'obre a les' },
      directions: 'Com arribar-hi', showMap: 'Accepta les galetes i mostra el mapa',
      mapNote: 'El mapa de Google fa servir galetes de tercers. Només es carrega si les acceptes.',
      mapTitle: 'Mapa de La Perla a la carretera de Valls, el Vendrell',
    },
    footer: { privacy: 'Sense analítica ni publicitat. Només fem servir les galetes de Google Maps si les acceptes.', music: 'Música' },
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
      title: 'La Perla · السبوع في إل فيندريل: القاعة والديكور والطعام',
      description: 'ننظّم سبوع مولودك من البداية إلى النهاية: القاعة والديكور والموائد والطعام التقليدي. حلويات ومقهى على طريق فالس، إل فيندريل.',
    },
    skip: 'انتقل إلى المحتوى',
    langLabel: 'اللغة',
    nav: [['sabe3', 'السبوع'], ['preparamos', 'ماذا نقدّم'], ['video', 'الفيديو'], ['tienda', 'المحل'], ['visitanos', 'زورونا']],
    menu: 'القائمة', close: 'إغلاق',
    call: 'اتصل', quote: 'عرض سعر',
    hero: {
      eyebrow: 'حفلات السبوع · إل فيندريل',
      srTitle: 'السبوع: الاحتفال بمولودك الجديد في إل فيندريل',
      claim: 'استقبال مولودك، مُحضَّر من البداية إلى النهاية.',
      lead: 'القاعة والديكور والموائد والطعام التقليدي لسبوع عائلتك. نحن نحضّر كل شيء، وما عليك إلا أن تدعو الضيوف.',
      ctaQuote: 'اطلب عرض سعر', ctaFilm: 'شاهد الفيديو',
      reviews: 'تقييمًا على Google',
      videoLabel: 'فيديو: قاعة مجهّزة لحفل سبوع',
    },
    music: { on: 'شغّل الموسيقى', off: 'أوقف الموسيقى', label: 'الموسيقى' },
    manifesto: {
      eyebrow: 'السبوع',
      text: 'في اليوم السابع تجتمع العائلة لاستقبال المولود والاحتفال باسمه. إنه يوم لا يتكرر، ولذلك نحضّره كاملًا: القاعة والديكور والموائد والطعام، بنكهة البيت.',
      quote: 'تذكّر: نحن لا نحتفل بيوم عادي.',
    },
    seventh: {
      ask: 'متى وُلد مولودك؟', result: 'اليوم السابع هو', cta: 'اطلب عرض سعر لهذا اليوم',
      note: 'نحسب يوم الولادة اليومَ الأول. إن كانت عائلتكم تحسبه بطريقة أخرى، غيّروا التاريخ في طلب عرض السعر.',
    },
    monta: {
      eyebrow: 'جهّز سبوعك', title: 'اختر ما تريده ليومك',
      body: 'تصفّح كل فئة، وشاهد صورنا الحقيقية، وأضف ما يعجبك. ونضيفه إلى عرض السعر.',
      tabsLabel: 'الفئات', choose: 'عرض', prev: 'السابق', next: 'التالي',
      add: 'أريده في سبوعي', added: 'في سبوعك', selection: 'اختيارك', cta: 'اطلب عرض سعر',
      hint: 'اسحب أو استخدم الأسهم',
      categories: [
        ['decoracion', 'الديكور', [
          ['ev-trono', 'ركن الصور بالأريكة', 'أريكة مخملية وستائر بلون الكريمة وأقواس من أوراق بيضاء.'],
          ['ev-deco', 'ركن البالونات', 'بالونات بألوان ترابية وأقواس بيضاء ومرآة ذهبية.'],
          ['ev-salon', 'القاعة جاهزة', 'موائد مجهّزة ومزهريات طويلة في أرجاء القاعة.'],
        ]],
        ['mesas', 'الموائد', [
          ['ev-mesa', 'مائدة دائرية مجهّزة', 'صحن تقديم ذهبي وكؤوس كريستال ووسط من الورود.'],
          ['ev-detalle', 'هدية لكل ضيف', 'علبة هدية وعلبة عسل صغيرة عند كل صحن.'],
        ]],
        ['dulce', 'مائدة الحلويات', [
          ['ev-mesadulce', 'مائدة الحلويات والاستقبال', 'حلويات في كؤوس وعصائر وتمر بالجوز عند المدخل.'],
          ['cat-1', 'كعكة الفلان', 'بالكريمة والفراولة والفستق.'],
          ['cat-6', 'تارت الفواكه', 'بالكريمة والفواكه المتنوعة.'],
          ['cat-8', 'كؤوس الفواكه', 'فواكه مقطعة بحصص فردية.'],
        ]],
        ['salados', 'المملحات', [
          ['ev-salados', 'برغر صغير', 'بالطماطم الكرزية، يُقدَّم في صوانٍ.'],
          ['sal-2', 'صينية متنوعة', 'فطائر ولفائف وبيتزا صغيرة.'],
          ['sal-3', 'سلطات', 'صوانٍ من السلطات المتنوعة للمشاركة.'],
        ]],
        ['platos', 'أطباق تقليدية', [
          ['plato-1', 'دجاج بالتوابل', 'دجاج محمّر على الأرز.'],
          ['ev-pastela', 'بسطيلة الحوت', 'بالقمرون والليمون.'],
          ['plato-2', 'شعرية بالقرفة', 'بالبيض والزبيب والمكسرات.'],
        ]],
        ['pastas', 'الحلويات المغربية', [
          ['ev-pastas', 'صينية متنوعة', 'حلويات مغربية متنوعة للضيوف.'],
          ['pas-1', 'حلويات بالمربى', 'مغطاة باللوز المجروش.'],
          ['pre-1', 'حلويات مزيّنة', 'بوردة من السكر.'],
          ['pas-2', 'حلويات مشققة', 'بالسكر الناعم.'],
        ]],
        ['fruta', 'فواكه وعصائر', [
          ['ev-fruta', 'صواني الفواكه', 'فواكه الموسم مقدَّمة في صينية.'],
          ['ev-zumos', 'عصائر في كؤوس', 'برتقال وفراولة وأناناس.'],
          ['cat-3', 'كؤوس الفواكه الحمراء', 'عصير يُقدَّم في كأس طويلة.'],
          ['ev-mesa-fruta', 'فواكه على كل مائدة', 'صينية فواكه وكعكة للضيوف.'],
        ]],
      ],
    },
    plates: {
      title: 'أطباق للمشاركة',
      items: [
        ['دجاج محمّر بالصلصة', 'بالزيتون، في طبق كبير لكل المائدة.'],
        ['بسطيلة الحوت', 'عجين رقيق مقرمش مع القمرون والليمون.'],
        ['شعرية بالقرفة', 'بالبيض والزبيب والمشمش المجفف والمكسرات.'],
        ['بسطيلة القمرون', 'بالقمرون الكامل وشرائح الليمون.'],
      ],
    },
    film: {
      eyebrow: 'الفيديو', title: 'هكذا نحضّر السبوع',
      text: 'رافقنا ونحن نجهّز سبوعًا كاملًا، من مائدة الحلويات إلى آخر كرسي.',
      facts: [['11', 'مائدة جاهزة'], ['1', 'مائدة حلويات واستقبال'], ['1', 'ركن صور بأريكة']],
      play: 'شاهد الفيديو بالصوت', note: 'الفيديو مترجم بالإسبانية.',
      label: 'فيديو: هكذا نحضّر السبوع',
    },
    gallery: {
      eyebrow: 'معرض الصور', title: 'لحظات من حفلات السبوع',
      zoom: 'تكبير الصورة', close: 'إغلاق', prev: 'الصورة السابقة', next: 'الصورة التالية', of: 'من',
      alts: [
        'قاعة بموائد دائرية وكراسٍ بيضاء ومزهريات طويلة',
        'ركن مزيّن ببالونات وأقواس بيضاء وأريكة ومرآة ذهبية',
        'صحن بكأس كريستال وعلبة عسل صغيرة وعلبة هدية',
        'بسطيلة الحوت بالقمرون والليمون',
        'مائدة ضيوف بكعكة وصينية فواكه',
        'كؤوس عصير البرتقال والفراولة والأناناس على صينية فضية',
        'كعكة فلان بالكريمة والفراولة',
        'تارت بالفواكه المتنوعة',
        'كؤوس عصير الفواكه الحمراء',
        'كؤوس فواكه على مائدة احتفال',
      ],
    },
    process: {
      eyebrow: 'كيف نعمل', title: 'سبوعك في ثلاث خطوات',
      steps: [
        ['أخبرنا بالتاريخ', 'يوم السبوع وعدد الضيوف وما تحبّونه. عبر واتساب أو الهاتف أو في المحل.'],
        ['نحضّر لك عرضًا', 'نخبرك بما يشمله وكيف سيبدو وكم يكلّف.'],
        ['نحن نجهّز كل شيء', 'في يوم السبوع نترك كل شيء جاهزًا. لا ينقص إلا الضيوف.'],
      ],
      form: {
        title: 'اطلب عرض سعر',
        intro: 'املأ المعلومات الأساسية ونفتح لك واتساب برسالة جاهزة للإرسال.',
        name: 'الاسم', date: 'تاريخ السبوع', guests: 'عدد الضيوف',
        message: 'ماذا تحبّون؟ (اختياري)', placeholder: 'مثلًا: القاعة والديكور، مائدة الحلويات، أطباق تقليدية…',
        submit: 'أرسل عبر واتساب', orCall: 'أو اتصل على',
        note: 'سيفتح واتساب ورسالتك جاهزة. هذا الموقع لا يحفظ أي بيانات.', privacyLink: 'سياسة الخصوصية',
        picksTitle: 'اختيارك', picksIntro: 'أنا مهتم بـ:', remove: 'إزالة',
        build: (f) => `مرحبًا La Perla، أنا ${f.name}. أرغب في عرض سعر لحفل سبوع${f.date ? ` بتاريخ ${f.date}` : ''}${f.guests ? `، لحوالي ${f.guests} ضيفًا` : ''}.${f.message ? ` ${f.message}` : ''}`,
      },
    },
    reviews: {
      eyebrow: 'آراء الزبائن', title: 'ماذا يقول زبائننا',
      count: 'تقييمًا على Google', source: 'تقييم على Google (بالإسبانية)',
      seeAll: 'عرض كل التقييمات', write: 'اكتب تقييمًا',
      topics: 'أكثر ما يمدحه الزبائن', ratingLink: 'عرض التقييمات على Google',
      topicNames: { tacos: 'التاكوس', sabor: 'النكهة', sonrisa: 'الابتسامة', batidos: 'العصائر' },
    },
    shop: {
      eyebrow: 'المحل', title: 'وكل يوم على طريق فالس',
      body: 'حلويات ومخبز ومقهى، مفتوحة كل يوم.',
      pastry: {
        title: 'حلويات مغربية بالوزن',
        text: 'عشرات الأنواع في الواجهة: باللوز والسمسم وجوز الهند والمربى والشوكولاتة. ونحضّر أيضًا الكعك والكيك والمعجنات.',
        classic: 'الحلويات الكلاسيكية', special: 'التشكيلة الخاصة', perKg: '€/كغ',
        alts: ['حلويات مغطاة باللوز المجروش مع مربى أحمر', 'حلويات خضراء مزينة بوردة من السكر', 'حلويات مشققة بالسكر الناعم'],
      },
      bread: {
        title: 'خبز اليوم',
        text: 'خبز دائري حِرَفي وخبز مغربي تقليدي ومملحات تقليدية للأخذ. من الساعة 8:00.',
        alts: ['رغيفان دائريان بالبذور', 'خبز مغربي صغير محمّر في سلة'],
      },
      cafe: {
        title: 'المقهى من الساعة 7:00',
        text: 'في الرقم 106: قهوة بالحليب ومعجنات، شاي مغربي في براد فضي، تاكوس فرنسي، عصائر وتشيز كيك.',
        order: 'اطلب عبر واتساب', insta: 'إنستغرام المقهى',
        waText: 'مرحبًا La Perla، أريد أن أطلب من المقهى: ',
      },
    },
    social: {
      eyebrow: 'شبكات التواصل', title: 'تابعونا',
      body: 'فيديوهات من حفلات السبوع، وواجهة اليوم، والمقهى.',
      labels: { tiktok: 'تيك توك', pastry: 'الحلويات والسبوع', cafe: 'المقهى' },
      follow: 'تابِع',
    },
    visit: {
      eyebrow: 'زورونا', title: 'تفضّلوا بزيارتنا',
      bakery: 'المخبز والحلويات', cafe: 'المقهى',
      everyDay: 'كل يوم', orders: 'الطلبات وحفلات السبوع بالهاتف وواتساب',
      status: { open: 'مفتوح الآن', closesAt: 'يغلق الساعة', closed: 'مغلق', opensAt: 'يفتح الساعة' },
      directions: 'كيف تصل إلينا', showMap: 'اقبل ملفات الارتباط واعرض الخريطة',
      mapNote: 'تستخدم خريطة Google ملفات ارتباط من طرف ثالث، ولا تُحمَّل إلا إذا قبلتها.',
      mapTitle: 'خريطة La Perla على طريق فالس في إل فيندريل',
    },
    footer: { privacy: 'لا تحليلات ولا إعلانات. نستخدم ملفات ارتباط Google Maps فقط إذا قبلتها.', music: 'الموسيقى' },
    legal: { notice: 'الإشعار القانوني', privacy: 'سياسة الخصوصية', cookies: 'سياسة ملفات الارتباط', settings: 'إعدادات ملفات الارتباط', back: 'العودة إلى الصفحة الرئيسية', onlyEs: 'هذا النص القانوني متوفر باللغة الإسبانية.', updated: 'آخر تحديث' },
    consent: {
      title: 'ملفات تعريف الارتباط',
      text: 'نستخدم ملفات ارتباط من طرف ثالث فقط لعرض خريطة Google Maps. لا نستخدم أدوات تحليل ولا إعلانات. يمكنك قبولها أو رفضها، وتغيير رأيك متى شئت من أسفل الصفحة.',
      accept: 'قبول', reject: 'رفض',
    },
  },
};

// Todos los textos de la web, en español e inglés.
// Para cambiar un texto, cambiadlo aquí y volved a compilar.

export const EMAIL = 'hola@afueratalent.com';
export const INSTAGRAM = 'https://www.instagram.com/afueratalent/';
export const TIKTOK = 'https://www.tiktok.com/@afueratalent';

// Mientras sea false, la web pide a Google que no la muestre en sus resultados.
// Ponedlo en true cuando el correo funcione y las condiciones estén confirmadas.
export const INDEXABLE = false;

// Rutas del globo de la portada, en el mismo orden que las filas del panel de salidas.
// [latitud, longitud] de origen y destino. "Casa" vuelve de Berlín a Madrid.
const CITY = {
  madrid: [40.42, -3.7], mexico: [19.43, -99.13], bogota: [4.71, -74.07], buenosAires: [-34.6, -58.38],
  sidney: [-33.87, 151.21], boston: [42.36, -71.06], lisboa: [38.72, -9.14], toronto: [43.65, -79.38], berlin: [52.52, 13.4],
};
export const ROUTES = [
  { from: CITY.buenosAires, to: CITY.sidney },
  { from: CITY.mexico, to: CITY.boston },
  { from: CITY.bogota, to: CITY.lisboa },
  { from: CITY.madrid, to: CITY.toronto },
  { from: CITY.mexico, to: CITY.berlin },
  { from: CITY.berlin, to: CITY.madrid },
];

// Plazas del primer grupo de creadores. "taken" son los asientos ya ocupados.
export const SEATS = { rows: 3, letters: ['A', 'B', 'C', 'D'], taken: ['1A'] };

// Panel de salidas de la portada. Son temas de la vida fuera, no creadores.
const board = {
  es: {
    title: 'Salidas',
    clock: 'Hora local',
    cols: ['Hora', 'Destino', 'Historia', 'Estado'],
    rows: [
      ['08:15', 'Sídney', 'Primer piso compartido', 'Embarcando', 'go'],
      ['09:40', 'Boston', 'Exámenes en inglés', 'A tiempo', 'ok'],
      ['11:05', 'Lisboa', 'Vivir con 900 euros', 'A tiempo', 'ok'],
      ['13:30', 'Toronto', 'Working holiday', 'Retrasado', 'late'],
      ['16:50', 'Berlín', 'Primer trabajo fuera', 'A tiempo', 'ok'],
      ['21:20', 'Casa', 'Volver por Navidad', 'Última llamada', 'go'],
    ],
  },
  en: {
    title: 'Departures',
    clock: 'Local time',
    cols: ['Time', 'Destination', 'Story', 'Status'],
    rows: [
      ['08:15', 'Sydney', 'First shared flat', 'Boarding', 'go'],
      ['09:40', 'Boston', 'Exams in English', 'On time', 'ok'],
      ['11:05', 'Lisbon', 'Living on 900 a month', 'On time', 'ok'],
      ['13:30', 'Toronto', 'Working holiday', 'Delayed', 'late'],
      ['16:50', 'Berlin', 'First job abroad', 'On time', 'ok'],
      ['21:20', 'Home', 'Back for Christmas', 'Final call', 'go'],
    ],
  },
};

export const t = {
  es: {
    lang: 'es',
    other: { code: 'EN', href: '/en/', name: 'English' },
    metaTitle: 'Afuera Talent | Agencia de talento para creadores que viven fuera',
    metaDesc: 'Representamos a creadores hispanohablantes que viven lejos de casa y los conectamos con marcas de viajes, dinero, estudios y tecnología.',
    nav: { creators: 'Creadores', brands: 'Marcas', terms: 'Condiciones', faq: 'Preguntas', cta: 'Reservar plaza' },
    hero: {
      h1: 'Agencia de talento para creadores que viven fuera.',
      sub: 'Representamos a creadores hispanohablantes que cuentan su vida lejos de casa. Les conseguimos marcas que encajan, negociamos por ellos y cobramos a tiempo.',
      creator: 'Soy creador',
      brand: 'Soy una marca',
    },
    board: board.es,
    pick: {
      creator: { small: 'Para creadores', big: 'Quiero que me representéis', p: 'Marcas, contratos y cobros. Tú sigues contando tu vida.' },
      brand: { small: 'Para marcas', big: 'Busco creadores para mi marca', p: 'Gente que habla a quien se acaba de mudar, estudia fuera o viaja.' },
    },
    reels: {
      h: 'Así se ve una campaña',
      p: 'Formatos que funcionan con quien está a punto de irse o acaba de llegar. Los graban creadores que lo están viviendo, no actores.',
      paid: 'Colaboración pagada',
      for: 'Para',
      items: [
        { city: 'Sídney', hook: ['Lo que gasté', 'mi primer mes', 'en Sídney'], sector: 'bancos y tarjetas', len: '0:48', tone: 'cobalt' },
        { city: 'Toronto', hook: ['Mi móvil funcionó', 'al aterrizar.', 'Así lo hice'], sector: 'eSIM y telefonía', len: '0:31', tone: 'night' },
        { city: 'Boston', hook: ['3 cosas que', 'nadie te cuenta', 'de estudiar', 'en EE.\u00a0UU.'], sector: 'cursos y seguros', len: '1:05', tone: 'amber' },
        { city: 'Lisboa', hook: ['Busqué piso', 'en Lisboa', 'sin estar allí'], sector: 'alojamiento', len: '0:57', tone: 'sky' },
        { city: 'Casa', hook: ['Volver por Navidad', 'con 23 kilos'], sector: 'aerolíneas', len: '0:39', tone: 'paper' },
      ],
    },
    seats: {
      h: 'Primer embarque',
      p: 'Estamos eligiendo a los 12 primeros creadores de la agencia. Vamos a trabajar con cada uno de cerca, por eso en este grupo no habrá más plazas.',
      lookH: 'Buscamos a gente que',
      look: [
        'vive, estudia o trabaja fuera de su país, o se va este año',
        'cuenta su vida en español',
        'publica cada semana',
        'tiene una comunidad que comenta, no solo seguidores',
      ],
      cabin: 'Mapa de asientos del primer grupo',
      free: 'Libre',
      taken: 'Ocupado',
      mine: 'Tu asiento',
      seat: 'Asiento',
      takenNote: 'Este es de nuestro fundador, que se muda de Estados Unidos a Australia en mayo y lo cuenta en sus redes.',
      empty: 'Elige un asiento libre para reservar tu plaza.',
      group: 'Grupo',
      groupV: '1',
      dep: 'Salida',
      depV: 'mayo de 2027',
      to: 'Destino',
      toV: 'Tus primeras marcas',
      book: 'Reservar este asiento',
      left: (n) => `Quedan ${n} de 12`,
    },
    fare: {
      h: 'Condiciones, sin letra pequeña',
      p: 'Antes de firmar nada, esto es lo que te ofrecemos. Lo mismo para todos los creadores del grupo.',
      ticket: 'Tarifa creador',
      rows: [
        ['Entrar', 'Gratis. Nunca te cobramos por estar en la agencia.'],
        ['Comisión', '20 % de las campañas que cerremos por ti. Lo que consigas tú solo es tuyo.'],
        ['Cobro', 'En 15 días desde que paga la marca, con el desglose de cada campaña.'],
        ['Duración', '12 meses. Si en 3 meses no te hemos conseguido ninguna campaña, te vas sin coste.'],
        ['Tus cuentas', 'Siguen siendo tuyas. Nunca te pediremos contraseñas.'],
        ['Exclusividad', 'Solo para campañas con marcas. Tu contenido y tus proyectos son libres.'],
      ],
    },
    brands: {
      h: 'Para marcas',
      p: 'Nuestra audiencia está en el momento exacto de necesitarte: acaba de aterrizar, está a punto de irse o vive entre dos países.',
      stepsH: 'Cómo funciona una campaña',
      steps: [
        ['Nos cuentas qué necesitas', 'Una llamada de 20 minutos: producto, mercado y presupuesto.'],
        ['Te proponemos creadores', 'En 72 horas, con precios cerrados y ejemplos de cada uno.'],
        ['Graban y tú revisas', 'Ves cada pieza antes de que se publique.'],
        ['Te damos los resultados', 'Alcance, clics y ventas con código, en un informe claro.'],
      ],
      sectorsH: 'Sectores con los que mejor encajamos',
      sectors: ['Telefonía y eSIM', 'Bancos y envío de dinero', 'Seguros de viaje y salud', 'Vuelos y alojamiento', 'Estudios, idiomas y visados', 'Mudanzas y trámites'],
      cta: 'Proponer una campaña',
    },
    faq: {
      h: 'Preguntas',
      items: [
        ['¿Cuántos seguidores necesito?', 'No hay un mínimo. Nos fijamos en si tu comunidad comenta y vuelve. Con unos pocos miles de seguidores fieles ya hay marcas que encajan.'],
        ['¿Tengo que vivir fuera ya?', 'No. Si te vas en los próximos meses, la preparación también es contenido y las marcas lo buscan.'],
        ['¿Cuánto cuesta entrar?', 'Nada. Solo ganamos dinero cuando tú ganas: un 20 % de las campañas que cerramos por ti.'],
        ['¿Dónde estáis?', 'Somos un equipo pequeño entre Estados Unidos y Australia. Trabajamos en remoto con marcas de España, Latinoamérica y donde haga falta.'],
        ['¿Cómo sé que sois de fiar?', 'Las condiciones están en esta página, todo va por contrato escrito y antes de firmar hacemos una videollamada para conocernos.'],
      ],
    },
    contact: {
      h: 'Hablemos',
      p: 'Contestamos en menos de 48 horas.',
      copy: 'Copiar',
      copied: 'Copiado',
      kinds: [['creador', 'Soy creador'], ['marca', 'Soy una marca'], ['trabajo', 'Quiero trabajar aquí']],
      who: { marca: 'Marca o empresa', creador: 'Tu usuario principal (@)', trabajo: '¿Qué te gustaría hacer?' },
      seat: 'Asiento reservado',
      name: 'Nombre',
      email: 'Email',
      msg: 'Cuéntanos',
      ok: 'Acepto que uséis mis datos solo para responder a este mensaje.',
      send: 'Enviar',
      need: 'Falta tu nombre, un email válido o aceptar el uso de datos.',
      sent: 'Recibido. Te contestamos en menos de 48 horas.',
      fail: 'No se ha podido enviar. Escríbenos a ' + EMAIL + '.',
      mail: 'Se ha abierto tu correo con el mensaje listo. Si no se abre, escríbenos a ' + EMAIL + '.',
    },
    foot: { where: 'Estados Unidos y Australia' },
  },
  en: {
    lang: 'en',
    other: { code: 'ES', href: '/', name: 'Español' },
    metaTitle: 'Afuera Talent | A talent agency for creators living abroad',
    metaDesc: 'We represent Spanish-speaking creators living far from home and connect them with travel, money, education and tech brands.',
    nav: { creators: 'Creators', brands: 'Brands', terms: 'Terms', faq: 'FAQ', cta: 'Book a seat' },
    hero: {
      h1: 'A talent agency for creators living abroad.',
      sub: 'We represent Spanish-speaking creators who share their life far from home. We find them brands that fit, negotiate for them and make sure they get paid on time.',
      creator: "I'm a creator",
      brand: "I'm a brand",
    },
    board: board.en,
    pick: {
      creator: { small: 'For creators', big: 'I want you to represent me', p: 'Brands, contracts and payments. You keep telling your story.' },
      brand: { small: 'For brands', big: "I'm looking for creators", p: 'People who speak to those who just moved, study abroad or travel.' },
    },
    reels: {
      h: 'What a campaign looks like',
      p: "Formats that work with people who are about to leave or just landed. They're made by creators who are living it, not actors.",
      paid: 'Paid partnership',
      for: 'For',
      items: [
        { city: 'Sydney', hook: ['What I spent', 'my first month', 'in Sydney'], sector: 'banks and cards', len: '0:48', tone: 'cobalt' },
        { city: 'Toronto', hook: ['My phone worked', 'the moment I landed.', "Here's how"], sector: 'eSIM and mobile', len: '0:31', tone: 'night' },
        { city: 'Boston', hook: ['3 things nobody', 'tells you about', 'studying in the US'], sector: 'courses and insurance', len: '1:05', tone: 'amber' },
        { city: 'Lisbon', hook: ['I found a flat', 'in Lisbon', 'without being there'], sector: 'housing', len: '0:57', tone: 'sky' },
        { city: 'Home', hook: ['Flying home', 'for Christmas', 'with 23 kilos'], sector: 'airlines', len: '0:39', tone: 'paper' },
      ],
    },
    seats: {
      h: 'First boarding',
      p: "We're choosing the agency's first 12 creators. We'll work closely with each of them, so there won't be more seats in this group.",
      lookH: "We're looking for people who",
      look: [
        'live, study or work outside their home country, or are leaving this year',
        'share their life in Spanish',
        'post every week',
        'have a community that comments, not just followers',
      ],
      cabin: 'Seat map for the first group',
      free: 'Free',
      taken: 'Taken',
      mine: 'Your seat',
      seat: 'Seat',
      takenNote: "This one belongs to our founder, who's moving from the US to Australia in May and sharing it online.",
      empty: 'Pick a free seat to book your place.',
      group: 'Group',
      groupV: '1',
      dep: 'Departure',
      depV: 'May 2027',
      to: 'Destination',
      toV: 'Your first brands',
      book: 'Book this seat',
      left: (n) => `${n} of 12 left`,
    },
    fare: {
      h: 'Terms, no small print',
      p: "Before you sign anything, here's what we offer. The same for every creator in the group.",
      ticket: 'Creator fare',
      rows: [
        ['Joining', "Free. We'll never charge you to be in the agency."],
        ['Commission', '20% of the campaigns we close for you. What you land on your own is yours.'],
        ['Payment', 'Within 15 days of the brand paying, with a breakdown of every campaign.'],
        ['Length', "12 months. If we haven't landed you a campaign in 3 months, you can leave at no cost."],
        ['Your accounts', "Stay yours. We'll never ask for your passwords."],
        ['Exclusivity', 'Only for brand campaigns. Your content and your projects are free.'],
      ],
    },
    brands: {
      h: 'For brands',
      p: "Our audience is at the exact moment they need you: they've just landed, they're about to leave, or they live between two countries.",
      stepsH: 'How a campaign works',
      steps: [
        ['Tell us what you need', 'A 20-minute call: product, market and budget.'],
        ['We suggest creators', 'Within 72 hours, with fixed prices and examples of each.'],
        ['They film, you review', 'You see every piece before it goes live.'],
        ['You get the results', 'Reach, clicks and code sales in a clear report.'],
      ],
      sectorsH: 'Sectors we fit best',
      sectors: ['Mobile and eSIM', 'Banking and money transfer', 'Travel and health insurance', 'Flights and stays', 'Study, languages and visas', 'Moving and paperwork'],
      cta: 'Pitch us a campaign',
    },
    faq: {
      h: 'FAQ',
      items: [
        ['How many followers do I need?', 'There is no minimum. We look at whether your community comments and comes back. A few thousand loyal followers is already enough for some brands.'],
        ['Do I need to live abroad already?', "No. If you're leaving in the next few months, getting ready is content too, and brands look for it."],
        ['How much does it cost to join?', 'Nothing. We only make money when you do: 20% of the campaigns we close for you.'],
        ['Where are you based?', "We're a small team between the United States and Australia. We work remotely with brands in Spain, Latin America and wherever it makes sense."],
        ['How do I know I can trust you?', 'The terms are on this page, everything goes in a written contract, and we have a video call to meet before anyone signs.'],
      ],
    },
    contact: {
      h: "Let's talk",
      p: 'We reply within 48 hours.',
      copy: 'Copy',
      copied: 'Copied',
      kinds: [['creador', "I'm a creator"], ['marca', "I'm a brand"], ['trabajo', 'I want to work here']],
      who: { marca: 'Brand or company', creador: 'Your main handle (@)', trabajo: 'What would you like to do?' },
      seat: 'Seat booked',
      name: 'Name',
      email: 'Email',
      msg: 'Tell us',
      ok: 'I agree you use my details only to reply to this message.',
      send: 'Send',
      need: 'Please add your name, a valid email and accept the data note.',
      sent: "Got it. We'll reply within 48 hours.",
      fail: "It couldn't be sent. Email us at " + EMAIL + '.',
      mail: "Your email app opened with the message ready. If it didn't, write to " + EMAIL + '.',
    },
    foot: { where: 'United States and Australia' },
  },
};

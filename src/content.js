// Todos los textos de la web, en español e inglés.
// Para cambiar un texto, cambiadlo aquí y volved a compilar.

export const EMAIL = 'hola@afueratalent.com';
export const INSTAGRAM = 'https://www.instagram.com/afueratalent/';
export const TIKTOK = 'https://www.tiktok.com/@afueratalent';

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
    other: { code: 'EN', href: '/en/' },
    metaTitle: 'Afuera Talent · Agencia de talento para creadores que viven fuera',
    metaDesc: 'Representamos a creadores hispanohablantes que viven lejos de casa y los conectamos con marcas de viajes, dinero, estudios y tecnología.',
    nav: { talent: 'Talento', brands: 'Marcas', about: 'Nosotros', contact: 'Contacto' },
    hero: {
      h1: 'Agencia de talento para creadores que viven fuera.',
      sub: 'Representamos a creadores hispanohablantes que cuentan su vida lejos de casa, y les conseguimos marcas que tienen sentido.',
      brand: 'Soy una marca',
      creator: 'Soy creador',
    },
    board: board.es,
    about: {
      big: 'Hay quien se va por estudios, por trabajo o porque sí. Lo que cuentan desde fuera es justo lo que miles de personas buscan antes de hacer la maleta.',
      a: 'Representamos a esos creadores. Les buscamos marcas que encajan con su vida, negociamos por ellos y producimos el contenido con el mismo cuidado que ponen en su canal.',
      b: 'Somos un equipo pequeño repartido entre Estados Unidos y Australia. Sabemos lo que es mudarse, porque lo estamos haciendo.',
    },
    talent: {
      h: 'Talento',
      p: 'Estamos formando el primer grupo de creadores. Si vives fuera de tu país y tu comunidad te escucha, queremos conocerte, tengas los seguidores que tengas.',
      doH: 'Qué hacemos por ti',
      do: ['Negociación con marcas y contratos', 'Estrategia de contenido', 'Marca personal y proyectos propios', 'Producción y edición'],
      lookH: 'En qué nos fijamos',
      look: ['Comunidad real, no solo números', 'Constancia publicando', 'Una historia propia fuera de casa', 'Ganas de trabajar con marcas bien elegidas'],
      cta: 'Quiero formar parte',
    },
    brands: {
      h: 'Para marcas',
      p: 'Nuestra audiencia está en el momento exacto de necesitarte: acaba de llegar a otro país, está a punto de irse o vive entre dos. Trabajamos sobre todo con estos sectores.',
      list: ['Telefonía y eSIM', 'Bancos y envío de dinero', 'Seguros de viaje y salud', 'Vuelos y alojamiento', 'Estudios, idiomas y visados'],
      process: 'De la idea al informe final: estrategia, selección de creadores, negociación, producción y medición. Con códigos de descuento y datos para que sepas qué ha funcionado.',
      cta: 'Proponer una campaña',
    },
    contact: {
      h: 'Hablemos',
      copy: 'Copiar',
      copied: 'Copiado',
      kinds: [['marca', 'Soy una marca'], ['creador', 'Soy creador'], ['trabajo', 'Quiero trabajar aquí']],
      who: { marca: 'Marca o empresa', creador: 'Tu usuario principal (@)', trabajo: '¿Qué te gustaría hacer?' },
      name: 'Nombre',
      email: 'Email',
      msg: 'Cuéntanos',
      ok: 'Acepto que uséis mis datos solo para responder a este mensaje.',
      send: 'Enviar',
      need: 'Falta tu nombre, un email válido o aceptar el uso de datos.',
      sent: 'Recibido. Te contestamos en unos días.',
      fail: 'No se ha podido enviar. Escríbenos a ' + EMAIL + '.',
      mail: 'Se ha abierto tu correo con el mensaje listo. Si no se abre, escríbenos a ' + EMAIL + '.',
    },
    foot: { where: 'Estados Unidos y Australia' },
  },
  en: {
    lang: 'en',
    other: { code: 'ES', href: '/' },
    metaTitle: 'Afuera Talent · A talent agency for creators living abroad',
    metaDesc: 'We represent Spanish-speaking creators living far from home and connect them with travel, money, education and tech brands.',
    nav: { talent: 'Talent', brands: 'Brands', about: 'About', contact: 'Contact' },
    hero: {
      h1: 'A talent agency for creators living abroad.',
      sub: 'We represent Spanish-speaking creators who share their life far from home, and we find them brands that make sense.',
      brand: "I'm a brand",
      creator: "I'm a creator",
    },
    board: board.en,
    about: {
      big: 'Some people leave to study, to work, or just because. What they share from abroad is exactly what thousands of people look up before they pack.',
      a: 'We represent those creators. We find them brands that fit their life, negotiate on their behalf and produce content with the same care they put into their own channel.',
      b: "We're a small team split between the United States and Australia. We know what moving abroad is like, because we're doing it.",
    },
    talent: {
      h: 'Talent',
      p: "We're putting together our first group of creators. If you live outside your home country and your community listens to you, we want to meet you, whatever your follower count.",
      doH: 'What we do for you',
      do: ['Brand negotiation and contracts', 'Content strategy', 'Personal brand and your own projects', 'Production and editing'],
      lookH: 'What we look for',
      look: ['Real community, not just numbers', 'Posting consistently', 'Your own story away from home', 'Wanting to work with well-chosen brands'],
      cta: 'I want in',
    },
    brands: {
      h: 'For brands',
      p: "Our audience is at the exact moment they need you: they've just arrived somewhere new, they're about to leave, or they live between two countries. These are the sectors we work with most.",
      list: ['Mobile and eSIM', 'Banking and money transfer', 'Travel and health insurance', 'Flights and stays', 'Study, languages and visas'],
      process: 'From the idea to the final report: strategy, creator selection, negotiation, production and measurement. With discount codes and data so you know what worked.',
      cta: 'Pitch us a campaign',
    },
    contact: {
      h: "Let's talk",
      copy: 'Copy',
      copied: 'Copied',
      kinds: [['marca', "I'm a brand"], ['creador', "I'm a creator"], ['trabajo', 'I want to work here']],
      who: { marca: 'Brand or company', creador: 'Your main handle (@)', trabajo: 'What would you like to do?' },
      name: 'Name',
      email: 'Email',
      msg: 'Tell us',
      ok: 'I agree you use my details only to reply to this message.',
      send: 'Send',
      need: 'Please add your name, a valid email and accept the data note.',
      sent: "Got it. We'll reply within a few days.",
      fail: "It couldn't be sent. Email us at " + EMAIL + '.',
      mail: "Your email app opened with the message ready. If it didn't, write to " + EMAIL + '.',
    },
    foot: { where: 'United States and Australia' },
  },
};

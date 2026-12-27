// Datos del club. Se cambian aquí una sola vez y se actualizan en todas las páginas.
export const sitio = {
  nombre: 'Club BASA',
  whatsapp: '527445887237',
  whatsappTexto: '744 588 7237',
  instagram: 'https://instagram.com/club.basa',
  mapa: 'https://g.page/clubbasa',
  menu: 'https://menu.club-basa.com',
  direccion: 'Av. Cuauhtémoc 322, La Garita, Acapulco',
  referencia: 'Reja verde, a un lado del Oxxo y frente a la iglesia de La Garita',
  horario: [
    ['Lunes a sábado', '7:00 a 13:00 y 19:00 a 21:00'],
    ['Domingo', '8:00 a 13:00'],
  ],
  primeraVisita: { precio: '$100', incluye: 'Desayuno Básico: malteada Formula 1, aloe, té N-R-G y proteína personalizada.' },
  // Cuando quieras mostrarlos, llena hora y lugar. Vacíos: se piden por WhatsApp.
  presentacion: { dia: 'sábado', hora: '', lugar: '' },
};

const mensajes = {
  visita: 'Hola Club BASA, quiero visitar el club. ¿Me ayudan a reservar?',
  equipo: 'Hola Club BASA, quiero enterarme de la próxima actividad del equipo.',
  negocio: 'Hola Luigi, vi la página de Club BASA y quiero saber la hora y el lugar de la presentación del sábado.',
};
export const wa = (tema) => `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensajes[tema])}`;

export const paginas = [
  ['/club', 'El club'],
  ['/herramientas', 'Herramientas'],
  ['/equipo', 'El equipo'],
  ['/negocio', 'El negocio'],
];

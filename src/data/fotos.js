import fiestas from '../fotos/fiestas.jpg';
import entrenamientos from '../fotos/entrenamientos.jpg';
import reconocimientos from '../fotos/reconocimientos.jpg';
import juntos from '../fotos/juntos.jpg';
// Fotos del equipo. Al poner una foto real, cambia el archivo y quita "ilustrativa".
// Las ilustrativas son de Unsplash (uso comercial libre).
export const momentos = [
  { titulo: 'Fiestas y convivencias', texto: 'Cumpleaños, aniversarios y cualquier buen pretexto para juntarnos.', foto: fiestas, alt: 'Globos de colores en una fiesta', ilustrativa: true },
  { titulo: 'Entrenamientos', texto: 'Clases de producto, redes sociales y uso de nuestras herramientas.', foto: entrenamientos, alt: 'Personas tomando notas alrededor de una mesa', ilustrativa: true },
  { titulo: 'Reconocimientos', texto: 'Celebramos el avance de cada persona, grande o pequeño.', foto: reconocimientos, alt: 'Micrófono frente a un salón con gente', ilustrativa: true },
  { titulo: 'Salidas en equipo', texto: 'También nos vemos fuera del club.', foto: juntos, alt: 'Cuatro amigos abrazados de espaldas al atardecer', ilustrativa: true },
];

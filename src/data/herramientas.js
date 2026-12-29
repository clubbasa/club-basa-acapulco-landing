import menu from '../fotos/app-menu.jpg';
import cotiza from '../fotos/app-cotiza.jpg';
import biocheck from '../fotos/app-biocheck.jpg';
// Para sumar una herramienta: copia un bloque y agrega su captura en src/fotos/.
// portada: true la muestra en la página de inicio (máximo tres, para no saturar).
export const herramientas = [
  { nombre: 'Menú digital', para: 'Para clientes', texto: 'Arma tu pedido, elige cómo recibirlo y envíalo por WhatsApp.', boton: 'Abrir menú', url: 'https://menu.club-basa.com', foto: menu, portada: true },
  { nombre: 'BioCheck', para: 'Para clientes', texto: 'Chequeo de composición corporal para comparar tu avance. Se agenda con el enlace de quien te invita. Es informativo, no un diagnóstico.', boton: 'Conocer BioCheck', url: 'https://biocheck.vap.mx', foto: biocheck, portada: true },
  { nombre: 'Cotiza', para: 'Para el equipo', texto: 'Consulta el catálogo, calcula precios y puntos, y manda la cotización por WhatsApp.', boton: 'Abrir Cotiza', url: 'https://cotiza.club-basa.com', foto: cotiza, portada: true },
];

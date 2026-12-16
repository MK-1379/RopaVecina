/**
 * Datos de ejemplo del prototipo.
 * En la web real vendrían de la base de datos a través de una API.
 */
const COMISION = 0.20; // RopaVecina se queda el 20 % de cada alquiler

const PRENDAS = [
  { id: 1, nombre: 'Vestido largo satinado', tipo: 'vestido-largo', categoria: 'Vestidos', color: '#4B1A2E',
    talla: 'M', marca: 'Mango', precioDia: 8, barrio: 'Centro', propietaria: 'Lucía', valoracion: 4.9, resenas: 12,
    ocasiones: ['Bodas', 'Graduaciones'], medidas: { Pecho: '88 cm', Cintura: '70 cm', Largo: '140 cm' },
    descripcion: 'Vestido largo de satén en granate con escote en pico y abertura lateral. Solo se ha usado en una boda.' },
  { id: 2, nombre: 'Traje azul marino slim', tipo: 'traje', categoria: 'Trajes', color: '#22395C',
    talla: '50', marca: 'Massimo Dutti', precioDia: 10, barrio: 'Cascajos', propietaria: 'Javier', valoracion: 4.8, resenas: 9,
    ocasiones: ['Bodas', 'Entrevistas', 'Cenas de empresa'], medidas: { Pecho: '100 cm', Cintura: '86 cm', 'Largo pantalón': '104 cm' },
    descripcion: 'Traje de dos piezas, corte slim. Ideal para bodas de día o entrevistas de trabajo.' },
  { id: 3, nombre: 'Vestido midi rosa empolvado', tipo: 'vestido', categoria: 'Vestidos', color: '#E3A6B8',
    talla: 'S', marca: 'Zara', precioDia: 7, barrio: 'El Cubo', propietaria: 'Marta', valoracion: 5.0, resenas: 7,
    ocasiones: ['Comuniones', 'Bodas'], medidas: { Pecho: '84 cm', Cintura: '66 cm', Largo: '115 cm' },
    descripcion: 'Vestido midi con vuelo y manga corta. Perfecto para comuniones y bodas de primavera.' },
  { id: 4, nombre: 'Mono negro de vestir', tipo: 'mono', categoria: 'Monos', color: '#1E1A1C',
    talla: 'M', marca: 'Bershka', precioDia: 6, barrio: 'Yagüe', propietaria: 'Andrea', valoracion: 4.7, resenas: 15,
    ocasiones: ['Cenas de empresa', 'Fiestas'], medidas: { Pecho: '88 cm', Cintura: '72 cm', Largo: '150 cm' },
    descripcion: 'Mono de pantalón ancho con cinturón. Elegante y cómodo para cenas y fiestas.' },
  { id: 5, nombre: 'Americana verde botella', tipo: 'chaqueta', categoria: 'Americanas', color: '#1F5C45',
    talla: 'L', marca: 'H&M', precioDia: 5, barrio: 'Centro', propietaria: 'Daniel', valoracion: 4.6, resenas: 5,
    ocasiones: ['Entrevistas', 'Cenas de empresa'], medidas: { Pecho: '104 cm', Hombros: '46 cm', Largo: '74 cm' },
    descripcion: 'Americana de lana con dos botones. Combina con vaqueros o con pantalón de vestir.' },
  { id: 6, nombre: 'Vestido de flores de invitada', tipo: 'vestido', categoria: 'Vestidos', color: '#C2477A',
    talla: 'L', marca: 'Sfera', precioDia: 7, barrio: 'Los Lirios', propietaria: 'Carmen', valoracion: 4.9, resenas: 11,
    ocasiones: ['Comuniones', 'Bodas'], medidas: { Pecho: '96 cm', Cintura: '80 cm', Largo: '120 cm' },
    descripcion: 'Vestido estampado con flores, tejido fluido y cinturón a juego.' },
  { id: 7, nombre: 'Traje gris claro', tipo: 'traje', categoria: 'Trajes', color: '#8C8F96',
    talla: '48', marca: 'Cortefiel', precioDia: 9, barrio: 'Varea', propietaria: 'Sergio', valoracion: 4.8, resenas: 6,
    ocasiones: ['Bodas', 'Comuniones'], medidas: { Pecho: '96 cm', Cintura: '82 cm', 'Largo pantalón': '102 cm' },
    descripcion: 'Traje gris claro de verano, muy fresco para bodas al aire libre.' },
  { id: 8, nombre: 'Vestido corto de lentejuelas', tipo: 'vestido', categoria: 'Vestidos', color: '#C9A227',
    talla: 'XS', marca: 'Zara', precioDia: 6, barrio: 'Centro', propietaria: 'Paula', valoracion: 4.7, resenas: 8,
    ocasiones: ['Fiestas', 'Graduaciones'], medidas: { Pecho: '80 cm', Cintura: '62 cm', Largo: '85 cm' },
    descripcion: 'Vestido dorado de lentejuelas para Nochevieja, graduaciones o San Mateo.' },
  { id: 9, nombre: 'Camisa blanca de vestir', tipo: 'camisa', categoria: 'Camisas', color: '#E9E4DF',
    talla: 'M', marca: 'Pedro del Hierro', precioDia: 3, barrio: 'El Cubo', propietaria: 'Álvaro', valoracion: 4.5, resenas: 4,
    ocasiones: ['Entrevistas', 'Graduaciones'], medidas: { Pecho: '102 cm', Cuello: '40 cm', Manga: '64 cm' },
    descripcion: 'Camisa de algodón con cuello italiano. Se entrega planchada.' },
  { id: 10, nombre: 'Vestido largo azul noche', tipo: 'vestido-largo', categoria: 'Vestidos', color: '#2E4A6B',
    talla: 'XL', marca: 'Mango', precioDia: 8, barrio: 'Cascajos', propietaria: 'Elena', valoracion: 4.9, resenas: 10,
    ocasiones: ['Bodas', 'Cenas de empresa'], medidas: { Pecho: '100 cm', Cintura: '84 cm', Largo: '145 cm' },
    descripcion: 'Vestido largo de gasa con manga francesa. Muy cómodo y favorecedor.' },
];

const OCASIONES = ['Bodas', 'Comuniones', 'Graduaciones', 'Cenas de empresa', 'Entrevistas', 'Fiestas'];
const CATEGORIAS = ['Vestidos', 'Trajes', 'Monos', 'Americanas', 'Camisas'];

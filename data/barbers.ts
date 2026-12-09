export interface BarberCut {
  imagen: string;
  label: string;
}

export interface Barber {
  id: number;
  nombre: string;
  apodo: string;
  especialidad: string;
  descripcion: string;
  imagen: string;
  instagram?: string;
  facebook?: string;
  yearsExperience: number;
  role: string;
  interests: string[];
  signatureCuts: BarberCut[];
  quote: string;
  imagePosition?: string;
}

export const barbersData: Barber[] = [
  {
    id: 1,
    nombre: 'Christofer Beltrán',
    apodo: 'Stofer',
    especialidad: 'Senior Barber',
    descripcion: 'Más de una década transformando estilos. Su visión creó Neo Barbería y su precisión define cada experiencia.',
    imagen: 'neobarberia_2026-01-28_09_23/barbers/cris.webp',
    instagram: 'https://www.instagram.com/stoferbarber/',
    yearsExperience: 10,
    role: 'FOUNDER',
    interests: ['Visión creativa', 'Atención al detalle', 'Experiencia premium', 'Estilo personalizado'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/400f4454-f75c-46c9-bd5c-c6e5a8661ea2_owfqid.webp', label: '' },
      { imagen: 'neobarberia_2026-01-28_09_23/barbers/Chris/IMG_6308_ydhab1.jpg?updatedAt=1769603096843', label: '' },

    ],
    quote: 'LA PRECISIÓN NO ES TÉCNICA, ES ACTITUD.',
  },
  {
    id: 2,
    nombre: 'Vicente Bravo',
    apodo: 'Viishon',
    especialidad: 'Senior Barber',
    descripcion: 'Creatividad y técnica en cada corte. Entiende lo que necesitás antes de que lo digas.',
    imagen: '/neobarberia_2026-01-28_09_23/barbers/vixo.webp',
    instagram: 'https://www.instagram.com/viishon.barber/',
    yearsExperience: 6,
    role: 'SENIOR BARBER',
    interests: ['Tendencias actuales', 'Asesoría de imagen', 'Estilo urbano', 'Innovación constante'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/5c78573f-3fde-4257-944d-b68f113e4b40_ctyy8e.webp', label: 'SKIN_FADE' },
      { imagen: '/neobarberia_2026-01-28_09_23/gallery/WhatsApp_Image_2025-12-01_at_09.19.43_1_zp0dzj.jpg?updatedAt=1769603095497', label: 'DROP_FADE' },
    ],
    quote: 'TU ESTILO HABLA ANTES QUE VOS.',
  },
  /*{
    id: 3,
    nombre: 'Julio Gómez',
    apodo: 'JC',
    especialidad: 'Barbero Profesional',
    descripcion: 'Más de 4 años de experiencia en el rubro. Cuenta con más de 3 diplomas de barbería que respaldan su técnica y dedicación.',
    imagen: '/neobarberia_2026-01-28_09_23/barbers/6f0f93b7-5801-4dc8-8562-007d59f28da6.jpg',
    imagePosition: '50% 30%',
    yearsExperience: 4,
    role: 'BARBER',
    interests: ['Técnica certificada', 'Precisión en fades', 'Atención profesional', 'Crecimiento constante'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/6f0f93b7-5801-4dc8-8562-007d59f28da6.jpg', label: '' },
    ],
    quote: 'LA DEDICACIÓN SE NOTA EN CADA DETALLE.',
  },*/
  /*// {
  //   id: 3,
  //   nombre: 'Fabián Garrido',
  //   apodo: 'Keo',
  //   especialidad: 'Barber',
  //   descripcion: 'Dedicación y pulcritud en cada detalle. Convierte cada visita en un momento para vos.',
  //   imagen: '/neobarberia_2026-01-28_09_23/barbers/576989ba-9099-4c0d-a430-69d314eedb44_jfph0o.webp',
  //   instagram: 'https://www.instagram.com/keo_barber.cl/',
  //   yearsExperience: 5,
  //   role: 'BARBER',
  //   interests: ['Acabados impecables', 'Cuidado personal', 'Confianza del cliente', 'Perfección en detalles'],
  //   signatureCuts: [
  //     { imagen: '/neobarberia_2026-01-28_09_23/barbers/576989ba-9099-4c0d-a430-69d314eedb44_jfph0o.webp', label: 'RAZOR_SHAVE' },
  //     { imagen: '/neobarberia_2026-01-28_09_23/gallery/WhatsApp_Image_2025-12-01_at_09.19.43_nqzjni.jpg?updatedAt=1769603095899', label: 'BEARD_SCULPT' },
  //   ],
  //   quote: 'LOS DETALLES HACEN LA DIFERENCIA.',
  // },*/
  /*{
    id: 4,
    nombre: 'Patricio Beltrán',
    apodo: 'Pato',
    especialidad: 'Creative Barber',
    descripcion: 'Donde otros ven un corte, él ve una oportunidad de expresión. Cada cliente sale con algo único.',
    imagen: '/neobarberia_2026-01-28_09_23/barbers/pato.webp',
    instagram: 'https://www.instagram.com/max_barber_s/',
    yearsExperience: 4,
    role: 'CREATIVE BARBER',
    interests: ['Expresión personal', 'Looks únicos', 'Visión artística', 'Identidad de estilo'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/pato.webp', label: 'HAIR_ART' },
    ],
    quote: 'CADA CORTE ES UNA DECLARACIÓN.',
  },*/
  {
    id: 5,
    nombre: 'Alejandro Gil',
    apodo: 'Alejo',
    especialidad: 'Creative Barber',
    descripcion: 'Especialista en degradados limpios, cortes clásicos y estilos modernos. Mi trabajo es simple: atención al detalle, acabado premium y que salgas mirándote al espejo diciendo\n' +
      '"quedó increíble".',
    imagen: '/neobarberia_2026-01-28_09_23/barbers/WhatsApp-Image-2026-11-01-at-01.08.27.webp',
    yearsExperience: 2,
    role: 'CREATIVE BARBER',
    interests: ['Expresión personal', 'Looks únicos', 'Visión artística', 'Identidad de estilo'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/WhatsApp-Image-2026-11-01-at-01.08.27.webp', label: 'HAIR_ART' },
      { imagen: '/neobarberia_2026-01-28_09_23/gallery/IMG_6675_oatii4.jpg', label: 'HAIR_ART' },
    ],
    quote: 'CADA CORTE ES UNA DECLARACIÓN.',
  },
  {
    id: 6,
    nombre: 'Lucas Pinto',
    apodo: 'Lucas',
    especialidad: 'Creative Barber',
    descripcion: 'Soy Lucas, barbero de NEO Barbería. Mi enfoque es ofrecer un servicio personalizado, cuidando cada detalle para lograr un corte que se adapte a tu estilo y personalidad. Busco combinar precisión, técnica y tendencias actuales para que disfrutes de una experiencia de barbería de primer nivel.',
    imagen: '/neobarberia_2026-01-28_09_23/barbers/WhatsApp-Image-2026-12-05-at-12.52.21.webp',
    yearsExperience: 2,
    role: 'CREATIVE BARBER',
    interests: ['Expresión personal', 'Looks únicos', 'Visión artística', 'Identidad de estilo'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/WhatsApp-Image-2026-12-05-at-12.52.21.webp', label: 'HAIR_ART' },
      { imagen: '/neobarberia_2026-01-28_09_23/gallery/IMG_6675_oatii4.jpg', label: 'HAIR_ART' },
    ],
    quote: 'CADA CORTE ES UNA DECLARACIÓN.',
  },
  {
    id: 7,
    nombre: 'Sebastián Oliva',
    apodo: 'Seba',
    especialidad: 'Creative Barber',
    descripcion: 'Hola soy Sebastián, Barbero de Neo barbería, soy especialista en degradados y cortes clásicos colegiales. Mi trabajo es para los que buscan verse siempre impecables: un degradado limpio, bien desvanecido, con contornos definidos y un acabado prolijo que se mantiene. Cortes precisos, estilo clásico y atención cercana, pensados para el día a día, el colegio, la pega o cualquier ocasión donde hay que llegar presentable.',
    imagen: '/neobarberia_2026-01-28_09_23/barbers/WhatsApp-Image-2026-12-09-at-12.31.55.webp',
    yearsExperience: 2,
    role: 'FADE BARBER',
    interests: ['Expresión personal', 'Looks únicos', 'Fades Atrevidos', 'Identidad de estilo'],
    signatureCuts: [
      { imagen: '/neobarberia_2026-01-28_09_23/barbers/WhatsApp-Image-2026-12-09-at-12.31.55.webp', label: 'HAIR_ART' },
      { imagen: '/neobarberia_2026-01-28_09_23/gallery/IMG_6675_oatii4.jpg', label: 'HAIR_ART' },
    ],
    quote: 'CADA CORTE ES UNA DECLARACIÓN.',
  },
];

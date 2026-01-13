import { 
  RodeioEvent, 
  RodeioNight, 
  RodeioCamarote, 
  RodeioPackage, 
  RodeioCota,
  RodeioArtist 
} from '@/types';

// Artistas do Rodeio
export const rodeioArtists: RodeioArtist[] = [
  { id: 'a1', name: 'Hugo & Guilherme', genre: 'Sertanejo' },
  { id: 'a2', name: 'Thiaguinho', genre: 'Sertanejo/Pagode' },
  { id: 'a3', name: 'Edson & Hudson', genre: 'Sertanejo' },
  { id: 'a4', name: 'Diego & Victor Hugo', genre: 'Sertanejo' },
  { id: 'a5', name: 'Zé Neto & Cristiano', genre: 'Sertanejo' },
  { id: 'a6', name: 'Os Menotti', genre: 'Sertanejo' },
];

// Noites do Rodeio (08/05 a 17/05/2026)
export const rodeioNights: RodeioNight[] = [
  {
    id: 'n1',
    date: new Date('2026-05-08T20:00:00'),
    dateLabel: '08/05 - Sexta-feira',
    artist: rodeioArtists[0], // Hugo & Guilherme
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
    description: 'Abertura oficial do evento',
  },
  {
    id: 'n2',
    date: new Date('2026-05-09T20:00:00'),
    dateLabel: '09/05 - Sábado',
    artist: rodeioArtists[1], // Thiaguinho
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n3',
    date: new Date('2026-05-10T20:00:00'),
    dateLabel: '10/05 - Domingo',
    artist: rodeioArtists[2], // Edson & Hudson
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n4',
    date: new Date('2026-05-11T20:00:00'),
    dateLabel: '11/05 - Segunda-feira',
    artist: rodeioArtists[3], // Diego & Victor Hugo
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n5',
    date: new Date('2026-05-12T20:00:00'),
    dateLabel: '12/05 - Terça-feira',
    artist: rodeioArtists[4], // Zé Neto & Cristiano
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n6',
    date: new Date('2026-05-13T20:00:00'),
    dateLabel: '13/05 - Quarta-feira',
    artist: rodeioArtists[5], // Os Menotti
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n7',
    date: new Date('2026-05-14T20:00:00'),
    dateLabel: '14/05 - Quinta-feira',
    artist: rodeioArtists[0], // Hugo & Guilherme
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n8',
    date: new Date('2026-05-15T20:00:00'),
    dateLabel: '15/05 - Sexta-feira',
    artist: rodeioArtists[1], // Thiaguinho
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n9',
    date: new Date('2026-05-16T20:00:00'),
    dateLabel: '16/05 - Sábado',
    artist: rodeioArtists[4], // Zé Neto & Cristiano
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
  },
  {
    id: 'n10',
    date: new Date('2026-05-17T20:00:00'),
    dateLabel: '17/05 - Domingo',
    artist: rodeioArtists[0], // Hugo & Guilherme
    gateOpenTime: '18:00',
    showStartTime: '21:00',
    status: 'confirmado',
    description: 'Encerramento do evento',
  },
];

// Camarotes do Rodeio
export const rodeioCamarotes: RodeioCamarote[] = [
  {
    id: 'c1',
    name: 'Camarote Prospere 01',
    type: 'corporativo',
    capacity: 15,
    location: 'Setor VIP - Lado Esquerdo',
    view: 'Vista privilegiada do palco principal',
    status: 'livre',
    availableNights: ['n1', 'n2', 'n3', 'n4', 'n5'],
    pricePerNight: 5000,
    features: ['Open Bar', 'Buffet Premium', 'Recepção'],
    coordinates: { x: 25, y: 30 },
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'c2',
    name: 'Camarote Prospere 02',
    type: 'corporativo',
    capacity: 15,
    location: 'Setor VIP - Lado Direito',
    view: 'Vista privilegiada do palco principal',
    status: 'livre',
    availableNights: ['n1', 'n2', 'n3', 'n6', 'n7'],
    pricePerNight: 5000,
    features: ['Open Bar', 'Buffet Premium', 'Recepção'],
    coordinates: { x: 75, y: 30 },
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'c3',
    name: 'Camarote Prospere Premium 01',
    type: 'premium',
    capacity: 20,
    location: 'Setor Premium - Centro',
    view: 'Vista frontal do palco',
    status: 'livre',
    availableNights: ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8'],
    pricePerNight: 8000,
    features: ['Open Bar Premium', 'Buffet Gourmet', 'Recepção VIP', 'Ativação de Marca'],
    coordinates: { x: 50, y: 20 },
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'c4',
    name: 'Camarote Prospere Premium 02',
    type: 'premium',
    capacity: 20,
    location: 'Setor Premium - Centro',
    view: 'Vista frontal do palco',
    status: 'reservado',
    availableNights: ['n9', 'n10'],
    pricePerNight: 8000,
    features: ['Open Bar Premium', 'Buffet Gourmet', 'Recepção VIP', 'Ativação de Marca'],
    coordinates: { x: 50, y: 25 },
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'c5',
    name: 'Camarote Prospere Master',
    type: 'backstage',
    capacity: 25,
    location: 'Backstage - Área Exclusiva',
    view: 'Vista exclusiva + acesso ao backstage',
    status: 'livre',
    availableNights: rodeioNights.map(n => n.id),
    pricePerNight: 15000,
    features: [
      'Open Bar Premium',
      'Buffet Gourmet',
      'Recepção VIP',
      'Acesso Backstage',
      'Encontro com Artistas',
      'LED Exclusivo',
      'Ativação de Marca Premium',
    ],
    coordinates: { x: 50, y: 10 },
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
];

// Pacotes do Rodeio
export const rodeioPackages: RodeioPackage[] = [
  {
    id: 'p1',
    name: 'Pacote Prospere Corporate Night',
    description: 'Experiência corporativa para uma noite no rodeio',
    price: 5000,
    numberOfNights: 1,
    maxGuests: 15,
    includes: {
      tickets: true,
      openBar: true,
      buffet: true,
      reception: true,
      security: true,
      parking: true,
      brandActivation: false,
      backstageAccess: false,
    },
    camaroteType: 'corporativo',
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'p2',
    name: 'Pacote Prospere Business Experience',
    description: 'Pacote completo para networking e negócios',
    price: 8000,
    numberOfNights: 1,
    maxGuests: 20,
    includes: {
      tickets: true,
      openBar: true,
      buffet: true,
      reception: true,
      security: true,
      parking: true,
      brandActivation: true,
      backstageAccess: false,
    },
    camaroteType: 'premium',
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'p3',
    name: 'Pacote Prospere Premium Festival',
    description: 'Experiência premium para múltiplas noites',
    price: 25000,
    numberOfNights: 3,
    maxGuests: 20,
    includes: {
      tickets: true,
      openBar: true,
      buffet: true,
      reception: true,
      security: true,
      parking: true,
      brandActivation: true,
      backstageAccess: false,
    },
    camaroteType: 'premium',
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'p4',
    name: 'Pacote Prospere Backstage Experience',
    description: 'Acesso exclusivo ao backstage e encontro com artistas',
    price: 15000,
    numberOfNights: 1,
    maxGuests: 25,
    includes: {
      tickets: true,
      openBar: true,
      buffet: true,
      reception: true,
      security: true,
      parking: true,
      brandActivation: true,
      backstageAccess: true,
    },
    camaroteType: 'backstage',
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
];

// Cotas do Rodeio
export const rodeioCotas: RodeioCota[] = [
  {
    id: 'cota1',
    name: 'Cota Prospere Master',
    tier: 'master',
    value: 600000,
    description: 'Cota Master - Nível máximo de patrocínio com todos os benefícios exclusivos',
    includes: [
      // Visibilidade e Branding
      'Destaque "Master" em todos os materiais de divulgação',
      'Marca em panfleto de divulgação',
      'Marca em cartazes de divulgação',
      'Marca no site oficial do evento',
      'Marca no ponto de venda oficial',
      'Marca em painéis de LED na arena',
      'Presença em redes sociais do evento',
      'Marca em jornal',
      'Marca em TVs comerciais da cidade',
      'Marca em outdoor',
      'Marca nos ingressos (passaporte e camarotes)',
      'LED em volta do palco (piso) - 8X destaque',
      'Marca no portal de entrada principal - Destaque',
      // Camarotes e Acesso
      'Camarote Backstage no palco (para 10 pessoas)',
      'Camarote VIP decorado para 10 pessoas',
      'Ingressos camarote VIP',
      'Acesso backstage em todas as noites',
      'Encontro com artistas após os shows',
      'Agradecimento do artista após os shows',
      // Espaços e Stands
      'Stand VIP (até 10x10 metros)',
      'Stand padrão (até 5x5m)',
      'Placa de arena 2x1m',
      'Carro de som',
      // Benefícios Exclusivos
      'Exclusividade no segmento',
      'Locutor comercial durante o evento',
      'Chopeira com 50L de chope por noite',
      'Open Bar Premium',
      'Buffet Gourmet',
      'Recepção VIP',
      'Concierge dedicado',
      'Estacionamento VIP',
      '25 convidados por noite',
      'Ativação de Marca Premium',
      'Branding exclusivo no evento',
    ],
    available: true,
    sold: false,
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
  {
    id: 'cota2',
    name: 'Cota Prospere Platina',
    tier: 'platina',
    value: 150000,
    description: 'Cota platina com 5 noites premium',
    includes: [
      'Camarote Premium para 5 noites',
      'Open Bar Premium',
      'Buffet Gourmet',
      'Recepção VIP',
      'Ativação de Marca',
      '20 convidados por noite',
      'Estacionamento VIP',
    ],
    available: true,
    sold: false,
    createdAt: new Date('2025-12-01'),
    updatedAt: new Date('2026-01-01'),
  },
];

// Evento completo do Rodeio
export const rodeioEvent: RodeioEvent = {
  id: 'rodeio-hortolandia-2026',
  name: 'Festa do Peão de Hortolândia 2026',
  startDate: new Date('2026-05-08'),
  endDate: new Date('2026-05-17'),
  estimatedAudience: 120000,
  area: 170000,
  structure: {
    vipBoxes: 40,
    corporateBoxes: 80,
  },
  nights: rodeioNights,
  camarotes: rodeioCamarotes,
  packages: rodeioPackages,
  cotas: rodeioCotas,
  createdAt: new Date('2025-12-01'),
  updatedAt: new Date('2026-01-01'),
};

// Helper functions
export function getRodeioNightById(id: string): RodeioNight | undefined {
  return rodeioNights.find(night => night.id === id);
}

export function getRodeioCamaroteById(id: string): RodeioCamarote | undefined {
  return rodeioCamarotes.find(camarote => camarote.id === id);
}

export function getRodeioPackageById(id: string): RodeioPackage | undefined {
  return rodeioPackages.find(pkg => pkg.id === id);
}

export function getRodeioCotaById(id: string): RodeioCota | undefined {
  return rodeioCotas.find(cota => cota.id === id);
}

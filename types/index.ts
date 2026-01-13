export type EventType = 
  | 'jogo' 
  | 'show' 
  | 'prospere-invest' 
  | 'prospere-imoveis' 
  | 'prospere-esportes' 
  | 'corporativo'
  | 'automobilismo';

export type EventStatus = 
  | 'planejado' 
  | 'aguardando-ingressos' 
  | 'confirmado' 
  | 'concluido';

export type EventPriority = 'alta' | 'media' | 'baixa';

export type GuestStatus = 
  | 'convidado' 
  | 'enviado' 
  | 'confirmado' 
  | 'presente' 
  | 'no-show';

export type GuestTag = 
  | 'investidor' 
  | 'parceiro' 
  | 'imoveis' 
  | 'esportes' 
  | 'influenciador' 
  | 'cliente-premium';

export type PackageType = 
  | 'ingresso' 
  | 'buffet' 
  | 'recepcao' 
  | 'seguranca' 
  | 'estacionamento';

export type BuffetType = 'standard' | 'superior' | 'show-day' | 'jogo';

export type ReceptionType = 'recepcionista' | 'balcao' | 'supervisor';

export type ParkingType = 'normal' | 'vvip';

export type PartnerTier = 'master' | 'premium' | 'apoiador';

export type UnitType = 'consorcios' | 'imoveis' | 'esportes';

export type ConsorcioInvestmentLevel = 
  | 'bronze'      // até R$ 100k
  | 'prata'       // R$ 100k - R$ 500k
  | 'ouro'        // R$ 500k - R$ 1M
  | 'platina'     // R$ 1M - R$ 2M
  | 'diamante';   // R$ 2M+

export interface TicketPrice {
  sector: string;
  meia?: number;
  inteira: number;
}

export interface EventTicketInfo {
  officialLink?: string;
  gateOpenTime?: string;
  eventStartTime: string;
  prices?: TicketPrice[];
  priceRange?: {
    min: number;
    max: number;
    average: number;
  };
}

export interface Event {
  id: string;
  type: EventType;
  name: string;
  description?: string;
  date: Date;
  time: string;
  priority: EventPriority;
  status: EventStatus;
  venue?: string;
  capacity: number;
  occupied: number;
  guests?: Guest[];
  packages?: Package[];
  budget?: number;
  revenue?: number;
  margin?: number;
  ticketInfo?: EventTicketInfo;
  inviteToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  position?: string;
  tags: GuestTag[];
  status: GuestStatus;
  eventId?: string;
  qrCode?: string;
  inviteToken?: string;
  confirmed?: boolean;
  preferences?: {
    dietary?: string;
    notes?: string;
  };
  opportunity?: Opportunity;
  createdAt: Date;
  updatedAt: Date;
}

export interface Partner {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  tier: PartnerTier;
  contractStart: Date;
  contractEnd: Date;
  contrapartidas: string[];
  reservedEvents: string[];
  status: 'ativo' | 'inativo' | 'pendente';
  createdAt: Date;
  updatedAt: Date;
}

export interface Reservation {
  id: string;
  eventId: string;
  partnerId?: string;
  unitType: UnitType;
  guestCount: number;
  packages: Package[];
  totalCost: number;
  status: 'solicitada' | 'aprovada' | 'rejeitada' | 'concluida';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Package {
  id: string;
  type: PackageType;
  name: string;
  description?: string;
  buffetType?: BuffetType;
  receptionType?: ReceptionType;
  parkingType?: ParkingType;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Opportunity {
  id: string;
  guestId: string;
  eventId: string;
  unit: UnitType;
  potentialValue: number;
  probability: number; // 0-100
  stage: 'lead' | 'proposta' | 'negociacao' | 'fechado' | 'perdido';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  eventId?: string;
  type: 'evento' | 'mensal' | 'anual' | 'proposta';
  data: Record<string, any>;
  pdfUrl?: string;
  createdAt: Date;
}

// ============================================================
// TIPOS PARA RODEIO DE HORTOLÂNDIA
// ============================================================

export type CamaroteType = 'corporativo' | 'premium' | 'backstage';
export type CamaroteStatus = 'livre' | 'reservado' | 'fechado';

export interface RodeioArtist {
  id: string;
  name: string;
  genre: string;
  image?: string;
}

export interface RodeioNight {
  id: string;
  date: Date;
  dateLabel: string; // Ex: "08/05 - Sexta-feira"
  artist: RodeioArtist;
  description?: string;
  gateOpenTime: string;
  showStartTime: string;
  status: 'planejado' | 'confirmado' | 'concluido';
}

export interface RodeioCamarote {
  id: string;
  name: string; // Ex: "Camarote Prospere 01", "Camarote Prospere Master"
  type: CamaroteType;
  capacity: number;
  location: string;
  view: string; // Descrição da visão
  status: CamaroteStatus;
  availableNights: string[]; // IDs das noites disponíveis
  pricePerNight?: number;
  totalPrice?: number;
  features: string[]; // Ex: ["Open Bar", "Buffet Premium", "Acesso Backstage"]
  coordinates?: {
    x: number;
    y: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface RodeioPackage {
  id: string;
  name: string; // Ex: "Pacote Prospere Corporate Night"
  description: string;
  price: number;
  numberOfNights: number;
  maxGuests: number;
  includes: {
    tickets: boolean;
    openBar: boolean;
    buffet: boolean;
    reception: boolean;
    security: boolean;
    parking: boolean;
    brandActivation: boolean;
    backstageAccess: boolean;
  };
  camaroteType: CamaroteType;
  createdAt: Date;
  updatedAt: Date;
}

export interface RodeioCota {
  id: string;
  name: string; // Ex: "Cota Prospere Backstage"
  tier: 'master' | 'platina' | 'ouro';
  value: number;
  description: string;
  includes: string[];
  available: boolean;
  sold: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface RodeioEvent {
  id: string;
  name: string; // "Festa do Peão de Hortolândia 2026"
  startDate: Date;
  endDate: Date;
  estimatedAudience: number;
  area: number; // m²
  structure: {
    vipBoxes: number;
    corporateBoxes: number;
  };
  nights: RodeioNight[];
  camarotes: RodeioCamarote[];
  packages: RodeioPackage[];
  cotas: RodeioCota[];
  createdAt: Date;
  updatedAt: Date;
}

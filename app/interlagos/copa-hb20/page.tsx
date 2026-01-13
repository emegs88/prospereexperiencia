"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  Flag, 
  Trophy, 
  Calendar, 
  Users, 
  MapPin, 
  Award, 
  TrendingUp,
  Camera,
  Star,
  ChevronRight,
  CheckCircle2,
  Clock,
  Target,
  Gem,
  Crown,
  Coins,
  X
} from "lucide-react";
import { KNOLogo } from "@/components/kno-logo";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CopaHB20Page() {
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);
  const [showKartModal, setShowKartModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  // Datas disponíveis para aula de kart (exemplo - pode vir de API)
  const availableDates = [
    { value: "2025-03-15", label: "15 de Março de 2025", available: true },
    { value: "2025-03-22", label: "22 de Março de 2025", available: true },
    { value: "2025-03-29", label: "29 de Março de 2025", available: true },
    { value: "2025-04-05", label: "05 de Abril de 2025", available: true },
    { value: "2025-04-12", label: "12 de Abril de 2025", available: true },
    { value: "2025-04-19", label: "19 de Abril de 2025", available: true },
  ];

  // Horários disponíveis (exemplo - pode vir de API)
  const availableTimes = [
    { value: "09:00", label: "09:00 - Manhã", available: true },
    { value: "10:30", label: "10:30 - Manhã", available: true },
    { value: "14:00", label: "14:00 - Tarde", available: true },
    { value: "15:30", label: "15:30 - Tarde", available: true },
    { value: "17:00", label: "17:00 - Final da Tarde", available: true },
  ];

  // Níveis de investimento em consórcio Prospere
  const investmentLevels = [
    {
      id: 'bronze',
      name: 'Bronze',
      min: 0,
      max: 100000,
      icon: Coins,
      color: 'text-amber-600',
      bgColor: 'bg-amber-500/20',
      borderColor: 'border-amber-500/50'
    },
    {
      id: 'prata',
      name: 'Prata',
      min: 100000,
      max: 500000,
      icon: Star,
      color: 'text-gray-300',
      bgColor: 'bg-gray-500/20',
      borderColor: 'border-gray-500/50'
    },
    {
      id: 'ouro',
      name: 'Ouro',
      min: 500000,
      max: 1000000,
      icon: Trophy,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500/50'
    },
    {
      id: 'platina',
      name: 'Platina',
      min: 1000000,
      max: 2000000,
      icon: Gem,
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/20',
      borderColor: 'border-cyan-500/50'
    },
    {
      id: 'diamante',
      name: 'Diamante',
      min: 2000000,
      max: Infinity,
      icon: Crown,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      borderColor: 'border-purple-500/50'
    }
  ];

  const experiences = [
    {
      id: "camarote-premium",
      title: "Camarote Prospere Premium",
      description: "Vista privilegiada da pista com experiência completa",
      requiredLevel: "bronze",
      requiredInvestment: "Até R$ 100k em consórcio",
      includes: [
        "Camarote com vista privilegiada",
        "Open bar e buffet",
        "Encontro com Rodrigo Vieira (pós-corrida)",
        "Transmissão ao vivo",
        "Estacionamento VIP",
        "Kit Prospere"
      ],
      icon: Star,
      color: "amber"
    },
    {
      id: "paddock-vip",
      title: "Experiência Paddock VIP",
      description: "Acesso exclusivo ao paddock, encontro com Rodrigo Vieira e equipe",
      requiredLevel: "prata",
      requiredInvestment: "R$ 100k - R$ 500k em consórcio",
      includes: [
        "Acesso ao paddock exclusivo",
        "Encontro com Rodrigo Vieira",
        "Foto oficial com o piloto",
        "Tour pela garagem",
        "Credencial VIP",
        "Brinde exclusivo Prospere"
      ],
      icon: Trophy,
      color: "purple"
    },
    {
      id: "grid-walk",
      title: "Grid Walk Experience",
      description: "Caminhe no grid antes da largada, ao lado do piloto",
      requiredLevel: "ouro",
      requiredInvestment: "R$ 500k - R$ 1M em consórcio",
      includes: [
        "Acesso ao grid antes da largada",
        "Caminhada com Rodrigo Vieira",
        "Foto no grid",
        "Acesso ao camarote Prospere",
        "Open bar e buffet premium",
        "Kit exclusivo Prospere"
      ],
      icon: Flag,
      color: "red"
    },
    {
      id: "experiencia-completa",
      title: "Experiência Completa Prospere",
      description: "Pacote completo: Paddock + Grid + Camarote + Encontro exclusivo",
      requiredLevel: "platina",
      requiredInvestment: "R$ 1M - R$ 2M em consórcio",
      includes: [
        "Todas as experiências anteriores",
        "Encontro exclusivo com Rodrigo Vieira",
        "Jantar com a equipe (opcional)",
        "Acesso ao pódio (se aplicável)",
        "Fotos profissionais",
        "Kit premium Prospere",
        "Concierge dedicado"
      ],
      icon: Award,
      color: "purple"
    },
    {
      id: "experiencia-diamante",
      title: "Experiência Diamante Prospere",
      description: "Experiência máxima: Todos os acessos + Experiências exclusivas",
      requiredLevel: "diamante",
      requiredInvestment: "Acima de R$ 2M em consórcio",
      includes: [
        "Todas as experiências anteriores",
        "Acesso ao box da equipe",
        "Encontro privado com Rodrigo Vieira",
        "Jantar exclusivo com a equipe",
        "Acesso ao pódio garantido",
        "Fotos profissionais ilimitadas",
        "Kit diamante Prospere",
        "Concierge 24/7 dedicado",
        "Helicóptero para o autódromo (opcional)",
        "Experiência personalizada"
      ],
      icon: Crown,
      color: "purple"
    },
    {
      id: "kartodromo-nova-odessa",
      title: "Aula Exclusiva de Kart com Rodrigo Vieira",
      description: "Dia completo no maior kartódromo do mundo com aula exclusiva do Campeão Brasileiro",
      requiredLevel: "ouro",
      requiredInvestment: "R$ 500k - R$ 1M em consórcio",
      includes: [
        "Aula exclusiva de pilotagem com Rodrigo Vieira (Campeão Brasileiro)",
        "Acesso exclusivo ao Kartódromo Nova Odessa",
        "Corrida de kart na maior pista do mundo (78.900m²)",
        "Volta de carona com Rodrigo Vieira no traçado do mês",
        "Instruções personalizadas de pilotagem",
        "Almoço ou jantar no kartódromo",
        "Fotos e vídeos profissionais",
        "Kit exclusivo Prospere + Kartódromo",
        "Certificado de participação assinado por Rodrigo Vieira",
        "Acesso à varanda VIP com vista para a pista",
        "Experiência personalizada"
      ],
      icon: Zap,
      color: "purple",
      special: true
    }
  ];

  const rodrigoInfo = {
    name: "Rodrigo Vieira",
    number: "#23",
    team: "Prospere Racing",
    category: "Copa HB20",
    kartodromo: {
      name: "Kartódromo Nova Odessa",
      title: "A maior pista de kart do mundo",
      area: "78.900m²",
      owner: true,
      website: "https://kartodromonovaodessa.com.br"
    },
    achievements: [
      "Piloto patrocinado pela Prospere",
      "Dono do maior kartódromo do mundo",
      "Campeão Brasileiro de Kart",
      "Múltiplas vitórias na categoria",
      "Top 3 no campeonato 2025",
      "Representante da marca Prospere"
    ],
    stats: {
      victories: 8,
      podiums: 15,
      poles: 5,
      points: 245
    }
  };

  const upcomingRaces = [
    {
      date: "23/03/2025",
      location: "Campo Grande - MS",
      event: "Etapa 1 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "13/04/2025",
      location: "Londrina - PR",
      event: "Etapa 2 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "18/05/2025",
      location: "Interlagos - SP",
      event: "Etapa 3 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "15/06/2025",
      location: "Tarumã - RS",
      event: "Etapa 4 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "13/07/2025",
      location: "Cascavel - PR",
      event: "Etapa 5 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "21/09/2025",
      location: "Curvelo - MG",
      event: "Etapa 6 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "02/11/2025",
      location: "Cascavel - PR",
      event: "Etapa 7 - Copa HB20 Pro",
      status: "confirmado"
    },
    {
      date: "07/12/2025",
      location: "Interlagos - SP",
      event: "Etapa 8 (Final) - Copa HB20 Pro",
      status: "confirmado"
    }
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-prospere-black">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center bg-gradient-to-b from-purple-900/20 via-prospere-black to-prospere-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(147,51,234,0.2),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-prospere-red/10 via-transparent to-purple-500/10"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 mb-6">
            <Zap className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">Copa HB20</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-purple-400 to-purple-500">
              Copa HB20 Pro
            </span>
            <br />
            <span className="text-white">Prospere Racing</span>
          </h1>
          
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-6"></div>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
            Experiências Premium com Rodrigo Vieira
          </p>
          
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Viva a emoção do automobilismo de perto. Acessos exclusivos, encontros com o piloto e experiências únicas na Copa Hyundai HB20 Pro - Calendário Oficial CBA 2025.
          </p>
          
          <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
            <span>Calendário Oficial CBA</span>
            <span>•</span>
            <span>8 Etapas em 2025</span>
            <span>•</span>
            <span>Campeonato Nacional</span>
          </div>
        </div>
      </section>

      {/* Piloto Rodrigo Vieira Section */}
      <section className="py-20 bg-gradient-to-b from-prospere-black via-gray-900 to-prospere-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Foto do Piloto */}
            <div className="relative">
              <div className="relative h-[500px] rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-2xl shadow-purple-500/20">
                <Image
                  src="/images/interlagos/rodrigo-silva/IMG_2375.JPG"
                  alt="Rodrigo Vieira #23 - Piloto Prospere Racing"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Overlay gradient para melhor legibilidade */}
                <div className="absolute inset-0 bg-gradient-to-t from-prospere-black/80 via-transparent to-transparent"></div>
              </div>
              
              {/* Badge do Número */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full w-24 h-24 flex items-center justify-center shadow-xl border-4 border-prospere-black z-10">
                <span className="text-3xl font-bold text-white">#23</span>
              </div>
            </div>

            {/* Informações do Piloto */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-prospere-red/20 border border-prospere-red/30 mb-6">
                <Trophy className="h-4 w-4 text-prospere-red" />
                <span className="text-sm text-prospere-red font-medium">Piloto Patrocinado</span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-300 to-purple-500 bg-clip-text text-transparent">
                {rodrigoInfo.name}
              </h2>
              
              <p className="text-xl text-gray-300 mb-4">
                Piloto oficial da <span className="text-prospere-red font-semibold">Prospere Racing</span> na Copa HB20
              </p>

              {/* Kartódromo Nova Odessa */}
              {rodrigoInfo.kartodromo && (
                <Card className="bg-gradient-to-br from-purple-900/30 to-prospere-black border-2 border-purple-500/30 mb-6">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <KNOLogo size="md" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">
                          {rodrigoInfo.kartodromo.name}
                        </h3>
                        <p className="text-sm text-purple-300 font-medium mb-2">
                          {rodrigoInfo.kartodromo.title}
                        </p>
                        <p className="text-xs text-gray-400 mb-2">
                          {rodrigoInfo.name} é dono do maior kartódromo do mundo com {rodrigoInfo.kartodromo.area} de área total
                        </p>
                        <a 
                          href={rodrigoInfo.kartodromo.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-xs text-purple-400 hover:text-purple-300 underline inline-flex items-center gap-1"
                        >
                          Visitar site do kartódromo
                          <ChevronRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Estatísticas */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-purple-900/30">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-1">{rodrigoInfo.stats.victories}</div>
                    <div className="text-sm text-gray-400">Vitórias</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-purple-900/30">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-1">{rodrigoInfo.stats.podiums}</div>
                    <div className="text-sm text-gray-400">Pódios</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-purple-900/30">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-1">{rodrigoInfo.stats.poles}</div>
                    <div className="text-sm text-gray-400">Poles</div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-purple-900/30">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-1">{rodrigoInfo.stats.points}</div>
                    <div className="text-sm text-gray-400">Pontos</div>
                  </CardContent>
                </Card>
              </div>

              {/* Conquistas */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-300 mb-3">Conquistas</h3>
                {rodrigoInfo.achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-400">
                    <CheckCircle2 className="h-4 w-4 text-purple-400" />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Níveis de Investimento */}
      <section className="py-20 bg-gradient-to-b from-prospere-black via-gray-900 to-prospere-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Níveis de <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-prospere-red">Investimento</span>
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-6"></div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Quanto maior seu investimento em consórcio Prospere, maior o acesso às experiências exclusivas
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-4 mb-16">
            {investmentLevels.map((level) => {
              const Icon = level.icon;
              return (
                <Card key={level.id} className={`bg-gradient-to-br from-gray-900 to-prospere-black border-2 ${level.borderColor} ${level.bgColor}`}>
                  <CardContent className="p-6 text-center">
                    <Icon className={`h-10 w-10 mx-auto mb-3 ${level.color}`} />
                    <h3 className="text-xl font-bold mb-2">{level.name}</h3>
                    <p className="text-sm text-gray-400">
                      {level.max === Infinity 
                        ? `Acima de ${formatCurrency(level.min)}`
                        : `${formatCurrency(level.min)} - ${formatCurrency(level.max)}`
                      }
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experiências Disponíveis */}
      <section className="py-20 bg-prospere-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Experiências <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-prospere-red">Exclusivas</span>
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-6"></div>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Escolha sua experiência premium baseada no seu nível de investimento em consórcio Prospere
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((experience) => {
              const Icon = experience.icon;
              const isSelected = selectedExperience === experience.id;
              const levelInfo = investmentLevels.find(l => l.id === experience.requiredLevel);
              const LevelIcon = levelInfo?.icon || Trophy;
              const isSpecial = experience.special;
              
              return (
                <Card
                  key={experience.id}
                  className={`bg-gradient-to-br from-gray-900 to-prospere-black border-2 transition-all duration-300 cursor-pointer group ${
                    isSpecial 
                      ? "border-purple-500/50 bg-gradient-to-br from-purple-900/20 to-prospere-black"
                      : ""
                  } ${
                    isSelected
                      ? `${levelInfo?.borderColor} shadow-2xl shadow-purple-500/30 scale-105`
                      : `${levelInfo?.borderColor} hover:shadow-xl hover:shadow-purple-500/20`
                  }`}
                  onClick={() => setSelectedExperience(experience.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-14 h-14 rounded-lg ${levelInfo?.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className={`h-7 w-7 ${levelInfo?.color || 'text-purple-400'}`} />
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-bold ${levelInfo?.color || 'text-purple-400'} mb-1`}>
                          Nível {levelInfo?.name}
                        </div>
                        <div className="text-xs text-gray-500 max-w-[120px]">
                          {experience.requiredInvestment}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-xl mb-2 group-hover:text-purple-400 transition-colors">
                      {experience.title}
                      {isSpecial && (
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-medium">
                          NOVO
                        </span>
                      )}
                    </CardTitle>
                    <CardDescription className="text-gray-400 text-sm leading-relaxed">
                      {experience.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${levelInfo?.bgColor} border ${levelInfo?.borderColor} mb-3`}>
                        <LevelIcon className={`h-4 w-4 ${levelInfo?.color}`} />
                        <span className={`text-xs font-medium ${levelInfo?.color}`}>
                          Requer: {experience.requiredInvestment}
                        </span>
                      </div>
                      {isSpecial && (
                        <div className="mb-3 p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
                          <div className="flex items-center gap-2 mb-2">
                            <KNOLogo size="sm" />
                          </div>
                          <p className="text-xs text-purple-300 font-medium">
                            ✨ Experiência exclusiva no maior kartódromo do mundo
                          </p>
                        </div>
                      )}
                      <h4 className="text-xs font-semibold text-gray-300 mb-2">Inclui:</h4>
                      {experience.includes.slice(0, 4).map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs text-gray-400">
                          <CheckCircle2 className="h-3 w-3 text-purple-400 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                      {experience.includes.length > 4 && (
                        <div className="text-xs text-gray-500 mt-1">
                          +{experience.includes.length - 4} benefícios adicionais
                        </div>
                      )}
                    </div>
                    <Button
                      className={`w-full text-sm ${
                        isSelected
                          ? "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                          : "bg-gray-800 hover:bg-gray-700 border border-purple-500/30"
                      }`}
                      asChild
                    >
                      <Link href={`/reservas?evento=copa-hb20&experiencia=${experience.id}`}>
                        Verificar Elegibilidade
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Próximas Corridas */}
      <section className="py-20 bg-gradient-to-b from-prospere-black via-gray-900 to-prospere-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Próximas <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-prospere-red">Corridas</span>
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {upcomingRaces.map((race, index) => (
              <Card key={index} className="bg-gradient-to-br from-gray-900 to-prospere-black border-purple-900/30 hover:border-purple-500/50 transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                      <CheckCircle2 className="h-3 w-3 text-green-400" />
                      <span className="text-xs text-green-300 font-medium">{race.status}</span>
                    </div>
                    <Calendar className="h-5 w-5 text-purple-400" />
                  </div>
                  <CardTitle className="text-xl mb-2">{race.event}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Clock className="h-4 w-4 text-purple-400" />
                      <span>{race.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="h-4 w-4 text-purple-400" />
                      <span>{race.location}</span>
                    </div>
                    <Button variant="outline" className="w-full mt-4 border-purple-500/30 hover:border-purple-500 hover:bg-purple-500/10" asChild>
                      <Link href={`/reservas?evento=copa-hb20&data=${race.date}`}>
                        Reservar para esta data
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-prospere-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-gradient-to-br from-purple-900/30 to-prospere-black border-2 border-purple-500/30">
            <CardContent className="p-12">
              <Trophy className="h-16 w-16 text-purple-400 mx-auto mb-6" />
              <h2 className="text-4xl font-bold mb-4">
                Viva a Emoção do Automobilismo
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Experiências exclusivas com Rodrigo Vieira e a equipe Prospere Racing. 
                Reserve agora e garanta seu lugar na próxima corrida.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700" asChild>
                  <Link href="/reservas?evento=copa-hb20">
                    Reservar Experiência
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-purple-500/50 hover:border-purple-500 hover:bg-purple-500/10" asChild>
                  <Link href="/interlagos">
                    Voltar para Interlagos
                  </Link>
                </Button>
              </div>
              
              {/* Botão Destaque - Aula Exclusiva com Rodrigo */}
              <div className="mt-8 pt-8 border-t border-purple-500/30">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <KNOLogo size="sm" showText={false} />
                  <div className="h-6 w-px bg-purple-500/30"></div>
                  <Zap className="h-6 w-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-purple-300">
                  Aula Exclusiva de Kart com Rodrigo Vieira
                </h3>
                <p className="text-gray-400 mb-6 max-w-xl mx-auto">
                  Experiência única no maior kartódromo do mundo com o Campeão Brasileiro
                </p>
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg shadow-purple-500/50"
                  onClick={() => setShowKartModal(true)}
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Selecionar Experiência com Kart
                </Button>
                <p className="text-xs text-gray-500 mt-3">
                  Disponível exclusivamente para clientes nível Diamante
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Modal de Seleção de Data e Horário - Apenas Diamante */}
      {showKartModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <Card className="w-full max-w-2xl mx-4 bg-gradient-to-br from-gray-900 to-prospere-black border-2 border-purple-500/30 max-h-[90vh] overflow-y-auto">
            <CardHeader className="relative">
              <button
                onClick={() => {
                  setShowKartModal(false);
                  setSelectedDate("");
                  setSelectedTime("");
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <KNOLogo size="sm" showText={false} />
                <div>
                  <CardTitle className="text-2xl">Aula Exclusiva de Kart</CardTitle>
                  <CardDescription className="text-purple-300">
                    Selecione data e horário - Nível Diamante
                  </CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-500/30 w-fit">
                <Crown className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-purple-300 font-medium">
                  Exclusivo para investidores Diamante (R$ 2M+)
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Seleção de Data */}
              <div>
                <Label className="text-base font-semibold mb-3 block">
                  <Calendar className="inline h-4 w-4 mr-2" />
                  Selecione a Data
                </Label>
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                  <SelectTrigger className="w-full bg-gray-800 border-gray-700">
                    <SelectValue placeholder="Escolha uma data disponível" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-gray-700">
                    {availableDates.map((date) => (
                      <SelectItem 
                        key={date.value} 
                        value={date.value}
                        disabled={!date.available}
                        className="hover:bg-gray-800"
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{date.label}</span>
                          {date.available && (
                            <CheckCircle2 className="h-4 w-4 text-green-400 ml-2" />
                          )}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Seleção de Horário */}
              {selectedDate && (
                <div>
                  <Label className="text-base font-semibold mb-3 block">
                    <Clock className="inline h-4 w-4 mr-2" />
                    Selecione o Horário
                  </Label>
                  <Select value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger className="w-full bg-gray-800 border-gray-700">
                      <SelectValue placeholder="Escolha um horário" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border-gray-700">
                      {availableTimes.map((time) => (
                        <SelectItem 
                          key={time.value} 
                          value={time.value}
                          disabled={!time.available}
                          className="hover:bg-gray-800"
                        >
                          <div className="flex items-center justify-between w-full">
                            <span>{time.label}</span>
                            {time.available && (
                              <CheckCircle2 className="h-4 w-4 text-green-400 ml-2" />
                            )}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Resumo da Reserva */}
              {selectedDate && selectedTime && (
                <Card className="bg-purple-900/20 border-purple-500/30">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 text-purple-300">Resumo da Reserva</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Experiência:</span>
                        <span className="text-white font-medium">Aula Exclusiva de Kart com Rodrigo Vieira</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Data:</span>
                        <span className="text-white font-medium">
                          {availableDates.find(d => d.value === selectedDate)?.label}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Horário:</span>
                        <span className="text-white font-medium">
                          {availableTimes.find(t => t.value === selectedTime)?.label}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Local:</span>
                        <span className="text-white font-medium">Kartódromo Nova Odessa</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Nível Requerido:</span>
                        <span className="text-purple-300 font-medium">Diamante</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Botões de Ação */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  className="flex-1 border-gray-700 hover:bg-gray-800"
                  onClick={() => {
                    setShowKartModal(false);
                    setSelectedDate("");
                    setSelectedTime("");
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700"
                  disabled={!selectedDate || !selectedTime}
                  asChild
                >
                  <Link href={`/reservas?evento=kart-aula-exclusiva&data=${selectedDate}&horario=${selectedTime}`}>
                    Confirmar Reserva
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

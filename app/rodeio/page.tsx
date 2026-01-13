"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, MapPin, Music, DollarSign, Star, Ticket } from "lucide-react";
import { rodeioEvent } from "@/lib/rodeio-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function RodeioPage() {
  const availableBoxes = rodeioEvent.camarotes.filter(c => c.status === 'livre').length;
  const reservedBoxes = rodeioEvent.camarotes.filter(c => c.status === 'reservado').length;
  const totalNights = rodeioEvent.nights.length;

  const stats = [
    {
      label: 'Noites de Evento',
      value: totalNights,
      icon: Calendar,
      color: 'text-yellow-400',
    },
    {
      label: 'Camarotes Disponíveis',
      value: availableBoxes,
      icon: MapPin,
      color: 'text-green-400',
    },
    {
      label: 'Camarotes Reservados',
      value: reservedBoxes,
      icon: Ticket,
      color: 'text-blue-400',
    },
    {
      label: 'Público Estimado',
      value: `${(rodeioEvent.estimatedAudience / 1000).toFixed(0)}k`,
      icon: Users,
      color: 'text-prospere-red',
    },
  ];

  return (
    <div className="min-h-screen bg-prospere-black">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-amber-950/30 via-prospere-black to-amber-950/20 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(217,119,6,0.1),transparent_70%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6">
              <Star className="h-4 w-4 text-amber-400" />
              <span className="text-sm text-amber-300 font-medium">Rodeio Premium</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 leading-tight">
              Camarote Prospere
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
              Rodeio de Hortolândia 2026
            </h2>
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl text-gray-300 mb-4 font-light">
              {formatDate(rodeioEvent.startDate)} a {formatDate(rodeioEvent.endDate)}
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Experiência premium no maior evento sertanejo da região
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-600/90 hover:to-amber-700/90 text-white px-8 py-6 text-lg font-medium shadow-lg shadow-amber-600/50 hover:shadow-xl hover:shadow-amber-600/50 transition-all duration-300 hover:scale-105"
                asChild
              >
                <Link href="/rodeio/mapa">Ver Camarotes</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-amber-600/50 hover:border-amber-500 hover:bg-amber-500/10 text-white px-8 py-6 text-lg font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105"
                asChild
              >
                <Link href="/rodeio/agenda">Ver Agenda</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-prospere-black via-gray-950 to-prospere-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-gray-900 to-prospere-black border border-amber-900/30 hover:border-amber-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/20"
              >
                <CardContent className="p-6 text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-amber-500/20 mb-4`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-2 text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-gradient-to-b from-gray-950 to-prospere-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(217,119,6,0.05),transparent_50%)]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-300 to-amber-500 bg-clip-text text-transparent">
              Explore o Rodeio
            </h2>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/rodeio/mapa">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-amber-600/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-amber-900/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-amber-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <MapPin className="h-6 w-6 text-amber-400" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-amber-400 transition-colors">Mapa de Camarotes</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Visualize e escolha seu camarote
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/rodeio/agenda">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-amber-600/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-amber-900/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-amber-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Calendar className="h-6 w-6 text-amber-400" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-amber-400 transition-colors">Agenda de Shows</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Programação completa do evento
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/rodeio/pacotes">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-amber-600/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-amber-900/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-amber-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Ticket className="h-6 w-6 text-amber-400" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-amber-400 transition-colors">Pacotes & Cotas</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Experiências premium disponíveis
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/rodeio/cotas">
              <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-gray-800 hover:border-amber-600/50 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-amber-900/20 hover:-translate-y-1 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/20 to-amber-900/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Star className="h-6 w-6 text-amber-400" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-amber-400 transition-colors">Cotas Especiais</CardTitle>
                  <CardDescription className="text-gray-400 text-sm leading-relaxed">
                    Cota Prospere Backstage e outras
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Event Info */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border border-amber-900/30">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center gap-3">
                <Music className="h-8 w-8 text-amber-400" />
                Sobre o Evento
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-gray-300">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-white mb-2">Estrutura</h3>
                  <ul className="space-y-2 text-sm">
                    <li>{rodeioEvent.structure.vipBoxes} Camarotes VIP</li>
                    <li>{rodeioEvent.structure.corporateBoxes} Camarotes Corporativos</li>
                    <li>{rodeioEvent.area.toLocaleString('pt-BR')} m² de área total</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">Público</h3>
                  <ul className="space-y-2 text-sm">
                    <li>{(rodeioEvent.estimatedAudience / 1000).toFixed(0)}.000 pessoas estimadas</li>
                    <li>{totalNights} noites de evento</li>
                    <li>Grandes nomes do sertanejo</li>
                  </ul>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-800">
                <h3 className="font-semibold text-white mb-3">Artistas Confirmados</h3>
                <div className="flex flex-wrap gap-2">
                  {rodeioEvent.nights.slice(0, 6).map((night, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-sm"
                    >
                      {night.artist.name}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

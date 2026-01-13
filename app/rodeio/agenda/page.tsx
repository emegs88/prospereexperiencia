"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Music, MapPin, Clock, Users, Ticket } from "lucide-react";
import { rodeioEvent } from "@/lib/rodeio-data";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default function RodeioAgendaPage() {
  const [selectedNight, setSelectedNight] = useState<string | null>(null);

  return (
    <div className="min-h-screen py-20 bg-prospere-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 border border-amber-500/30 mb-6">
            <Music className="h-4 w-4 text-amber-400" />
            <span className="text-sm text-amber-300 font-medium">Festa do Peão de Hortolândia 2026</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">
            Agenda do Rodeio
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Calendário completo das 10 noites de evento
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-amber-900/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Total de Noites</p>
                  <p className="text-3xl font-bold text-amber-400">{rodeioEvent.nights.length}</p>
                </div>
                <Calendar className="h-12 w-12 text-amber-400/30" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-amber-900/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Artistas Confirmados</p>
                  <p className="text-3xl font-bold text-amber-400">
                    {new Set(rodeioEvent.nights.map(n => n.artist.id)).size}
                  </p>
                </div>
                <Music className="h-12 w-12 text-amber-400/30" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-gray-900 to-prospere-black border-amber-900/30">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Camarotes Disponíveis</p>
                  <p className="text-3xl font-bold text-green-400">
                    {rodeioEvent.camarotes.filter(c => c.status === 'livre').length}
                  </p>
                </div>
                <MapPin className="h-12 w-12 text-green-400/30" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Nights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rodeioEvent.nights.map((night) => {
            const availableBoxes = rodeioEvent.camarotes.filter(
              c => c.availableNights.includes(night.id) && c.status === 'livre'
            ).length;
            
            return (
              <Card
                key={night.id}
                className={`bg-gradient-to-br from-gray-900 to-prospere-black border transition-all cursor-pointer hover:scale-105 ${
                  selectedNight === night.id
                    ? 'border-amber-500 shadow-lg shadow-amber-500/20'
                    : 'border-amber-900/30 hover:border-amber-700/50'
                }`}
                onClick={() => setSelectedNight(selectedNight === night.id ? null : night.id)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-amber-400 mb-1">{night.dateLabel}</CardTitle>
                      <CardDescription className="text-gray-400">
                        {formatDate(new Date(night.date))}
                      </CardDescription>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      night.status === 'confirmado' 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                    }`}>
                      {night.status}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Artist */}
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-amber-500/20 flex items-center justify-center">
                      <Music className="h-6 w-6 text-amber-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{night.artist.name}</p>
                      <p className="text-sm text-gray-400">{night.artist.genre}</p>
                    </div>
                  </div>

                  {/* Times */}
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>Portões: {night.gateOpenTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Music className="h-4 w-4" />
                      <span>Show: {night.showStartTime}</span>
                    </div>
                  </div>

                  {/* Available Boxes */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <MapPin className="h-4 w-4" />
                      <span>{availableBoxes} camarotes disponíveis</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      className="flex-1 border-amber-600/50 hover:border-amber-500 hover:bg-amber-500/10 text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Navegar para página de reserva com a noite selecionada
                      }}
                      asChild
                    >
                      <Link href={`/reservas?evento=rodeio-${night.id}`}>
                        Reservar Camarote
                      </Link>
                    </Button>
                    <Button
                      variant="default"
                      className="flex-1 bg-amber-600 hover:bg-amber-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Criar experiência Prospere
                      }}
                    >
                      Criar Experiência
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-amber-900/20 to-amber-800/20 border-amber-700/50">
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-2 text-amber-400">Interessado em múltiplas noites?</h3>
              <p className="text-gray-400 mb-6">
                Entre em contato para pacotes especiais e cotas exclusivas
              </p>
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700" asChild>
                <Link href="/parceiros">Ver Cotas Disponíveis</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
